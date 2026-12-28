import type { Job, ScriptEvent } from "./prototypeScript";

export type Mode = "auto" | "manual" | "paused";

export type Entry =
  | { id: number; kind: "event"; event: ScriptEvent; step: number; choice: number | null; pressed: boolean; by: "auto" | "you" }
  | { id: number; kind: "question"; text: string };

export type JobState = { log: Entry[]; queue: ScriptEvent[]; nextId: number };

export type PrototypeState = { mode: Mode; current: number; jobs: JobState[] };

export type Action =
  | { type: "tick" }
  | { type: "open"; index: number }
  | { type: "choose"; option: number }
  | { type: "ask"; text: string; answer: ScriptEvent }
  | { type: "mode"; mode: Mode };

export type JobStatus = "todo" | "running" | "waiting" | "done";

function eventEntry(id: number, event: ScriptEvent, by: "auto" | "you"): Entry {
  return { id, kind: "event", event, step: 0, choice: null, pressed: false, by };
}

/** The opening message is already there, so the window never starts empty. */
function freshJob(job: Job): JobState {
  return { log: [eventEntry(0, job.events[0], "auto")], queue: job.events.slice(1), nextId: 1 };
}

export function initialState(jobs: Job[]): PrototypeState {
  return { mode: "auto", current: 0, jobs: jobs.map(freshJob) };
}

function unfinishedWork(job: JobState): number {
  return job.log.findIndex(
    (entry) => entry.kind === "event" && entry.event.kind === "work" && entry.step < entry.event.steps.length,
  );
}

function openApproval(job: JobState): number {
  return job.log.findIndex(
    (entry) => entry.kind === "event" && entry.event.kind === "approval" && entry.choice === null,
  );
}

export function jobStatus(job: JobState): JobStatus {
  if (job.log.length === 1 && job.queue.length > 0) return "todo";
  if (openApproval(job) >= 0) return "waiting";
  return job.queue.length > 0 || unfinishedWork(job) >= 0 ? "running" : "done";
}

/** Milliseconds before the next step, or null when the job waits for a person. */
export function nextDelay(state: PrototypeState): number | null {
  if (state.mode === "paused") return null;
  const job = state.jobs[state.current];
  if (unfinishedWork(job) >= 0) return 1150;
  if (job.queue.length > 0) {
    const kind = job.queue[0].kind;
    if (kind === "work") return 1100;
    return kind === "table" || kind === "approval" ? 750 : 500;
  }
  if (state.mode !== "auto") return null;
  const approval = openApproval(job);
  if (approval < 0) return 3600;
  const entry = job.log[approval];
  return entry.kind === "event" && entry.pressed ? 320 : 2800;
}

function patchEntry(job: JobState, index: number, patch: Partial<Extract<Entry, { kind: "event" }>>): JobState {
  return {
    ...job,
    log: job.log.map((entry, i) => (i === index && entry.kind === "event" ? { ...entry, ...patch } : entry)),
  };
}

function choose(job: JobState, option: number, by: "auto" | "you"): JobState {
  const index = openApproval(job);
  if (index < 0) return job;
  const entry = job.log[index];
  if (entry.kind !== "event" || entry.event.kind !== "approval") return job;
  const picked = entry.event.options[option];
  if (!picked) return job;
  return { ...patchEntry(job, index, { choice: option, by }), queue: [...job.queue, ...picked.then] };
}

function tickJob(job: JobState): JobState {
  const work = unfinishedWork(job);
  if (work >= 0) {
    const entry = job.log[work];
    return entry.kind === "event" ? patchEntry(job, work, { step: entry.step + 1 }) : job;
  }
  const [event, ...queue] = job.queue;
  // "Approved by" on a result follows whoever took the last decision.
  const lastChoice = [...job.log].reverse().find((e) => e.kind === "event" && e.choice !== null);
  const by = lastChoice?.kind === "event" ? lastChoice.by : "auto";
  return { log: [...job.log, eventEntry(job.nextId, event, by)], queue, nextId: job.nextId + 1 };
}

export function createReducer(script: Job[]) {
  return function reducer(state: PrototypeState, action: Action): PrototypeState {
    const job = state.jobs[state.current];
    const withJob = (next: JobState, mode = state.mode): PrototypeState => ({
      ...state,
      mode,
      jobs: state.jobs.map((item, i) => (i === state.current ? next : item)),
    });

    switch (action.type) {
      case "tick": {
        if (unfinishedWork(job) >= 0 || job.queue.length > 0) return withJob(tickJob(job));
        if (state.mode !== "auto") return state;
        const approval = openApproval(job);
        if (approval >= 0) {
          const entry = job.log[approval];
          return entry.kind === "event" && entry.pressed
            ? withJob(choose(job, 0, "auto"))
            : withJob(patchEntry(job, approval, { pressed: true }));
        }
        const next = state.jobs.findIndex((item, i) => i > state.current && jobStatus(item) !== "done");
        return next >= 0 ? { ...state, current: next } : initialState(script);
      }
      case "open":
        return {
          ...state,
          mode: "manual",
          current: action.index,
          // Opening a finished job runs it again, so there is always something to decide.
          jobs: state.jobs.map((item, i) =>
            i === action.index && i !== state.current && jobStatus(item) === "done" ? freshJob(script[i]) : item,
          ),
        };
      case "choose":
        return withJob(choose(job, action.option, "you"), "manual");
      case "ask":
        return withJob(
          {
            log: [...job.log, { id: job.nextId, kind: "question", text: action.text }],
            queue: [action.answer, ...job.queue],
            nextId: job.nextId + 1,
          },
          "manual",
        );
      case "mode":
        return { ...state, mode: action.mode };
    }
  };
}

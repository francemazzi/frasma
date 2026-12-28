import { describe, expect, it } from "vitest";
import { PROTOTYPE_SCRIPT } from "./prototypeScript";
import { createReducer, initialState, jobStatus, nextDelay, type PrototypeState } from "./prototypeState";

describe.each(["it", "en"] as const)("homepage prototype (%s)", (lang) => {
  const { jobs } = PROTOTYPE_SCRIPT[lang];
  const reduce = createReducer(jobs);
  const runUntilIdle = (start: PrototypeState) => {
    let state = start;
    for (let i = 0; i < 100 && nextDelay(state) !== null; i += 1) state = reduce(state, { type: "tick" });
    return state;
  };

  it("runs every job on its own, then starts over", () => {
    let state = initialState(jobs);
    let total = 0;
    const finished = new Set<number>();
    for (let i = 0; i < 300; i += 1) {
      const wait = nextDelay(state);
      expect(wait).not.toBeNull();
      total += wait ?? 0;
      if (jobStatus(state.jobs[state.current]) === "done") finished.add(state.current);
      state = reduce(state, { type: "tick" });
      if (finished.size === jobs.length && state.current === 0) break;
    }
    expect(finished.size).toBe(jobs.length);
    expect(state).toEqual(initialState(jobs));
    expect(total).toBeLessThan(75_000);
  });

  it("waits for the visitor's decision and follows either option", () => {
    jobs.forEach((_, index) => {
      [0, 1].forEach((option) => {
        const waiting = runUntilIdle(reduce(initialState(jobs), { type: "open", index }));
        expect(jobStatus(waiting.jobs[index])).toBe("waiting");
        const end = runUntilIdle(reduce(waiting, { type: "choose", option }));
        expect(end.mode).toBe("manual");
        expect(end.current).toBe(index);
        expect(jobStatus(end.jobs[index])).toBe("done");
        const done = end.jobs[index].log.find((e) => e.kind === "event" && e.event.kind === "done");
        expect(done?.kind === "event" && done.by).toBe("you");
      });
    });
  });

  it("answers a question without losing the pending decision", () => {
    const waiting = runUntilIdle(reduce(initialState(jobs), { type: "open", index: 0 }));
    const { q, a } = jobs[0].questions[0];
    const asked = runUntilIdle(reduce(waiting, { type: "ask", text: q, answer: { kind: "say", text: a } }));
    const last = asked.jobs[0].log.at(-1);
    expect(last?.kind === "event" && last.event).toEqual({ kind: "say", text: a });
    expect(jobStatus(asked.jobs[0])).toBe("waiting");
  });

  it("stops while paused", () => {
    expect(nextDelay(reduce(initialState(jobs), { type: "mode", mode: "paused" }))).toBeNull();
  });
});

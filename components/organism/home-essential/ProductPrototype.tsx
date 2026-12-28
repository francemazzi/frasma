"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useReducer, useRef, useState, type FormEvent } from "react";
import { ArrowUp, Check, ChevronDown, CircleAlert, FileText, Pause, Play, X } from "lucide-react";
import { useLang } from "../../../lib/i18n/context";
import { PROTOTYPE_SCRIPT, type ScriptEvent, type SourceDoc } from "./prototypeScript";
import { createReducer, initialState, jobStatus, nextDelay, type Entry, type JobStatus } from "./prototypeState";

type Ui = (typeof PROTOTYPE_SCRIPT)["it"]["ui"];

const normalise = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export default function ProductPrototype() {
  const { lang } = useLang();
  // Remounting on a language change restarts the script in the new language.
  return <Prototype key={lang} lang={lang} />;
}

function Prototype({ lang }: { lang: "it" | "en" }) {
  const { ui, jobs } = PROTOTYPE_SCRIPT[lang];
  const reducer = useMemo(() => createReducer(jobs), [jobs]);
  const [state, dispatch] = useReducer(reducer, jobs, initialState);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [docOpen, setDocOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const openDocRef = useRef<HTMLButtonElement>(null);
  const closeDocRef = useRef<HTMLButtonElement>(null);
  const stick = useRef(true);
  const inputId = useId();

  const current = state.current;
  const job = jobs[current];
  const jobState = state.jobs[current];
  const auto = state.mode === "auto";
  // Questions refer to the result, so they show up once there is one.
  const status = jobStatus(jobState);
  const canAsk = status === "waiting" || status === "done";

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setReduced(query.matches);
      // No self-running demo: the job is laid out up to the decision and waits.
      if (query.matches) dispatch({ type: "mode", mode: "manual" });
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const wait = nextDelay(state);
    if (wait === null) return;
    const timer = window.setTimeout(() => dispatch({ type: "tick" }), reduced ? 0 : wait);
    return () => window.clearTimeout(timer);
  }, [state, visible, reduced]);

  useEffect(() => {
    stick.current = true;
    const node = logRef.current;
    if (node) node.scrollTop = 0;
  }, [current]);

  // Follow new content inside the window only; the page itself never moves.
  useEffect(() => {
    const node = logRef.current;
    if (!node || !stick.current) return;
    node.scrollTo({ top: node.scrollHeight, behavior: reduced ? "auto" : "smooth" });
  }, [jobState, reduced]);

  const activeWork = jobState.log.find(
    (entry) => entry.kind === "event" && entry.event.kind === "work" && entry.step < entry.event.steps.length,
  );
  const flagged = jobState.log.flatMap((entry) =>
    entry.kind === "event" && entry.event.kind === "table" ? [entry.event.rows[entry.event.flag].mark ?? ""] : [],
  );
  const marks = hovered
    ? [hovered]
    : activeWork?.kind === "event" && activeWork.event.kind === "work"
      ? activeWork.event.steps[activeWork.step].marks
      : flagged;

  const ask = (text: string) => {
    const question = text.trim();
    if (!question) return;
    const known = job.questions.find((item) => normalise(item.q) === normalise(question));
    stick.current = true;
    dispatch({ type: "ask", text: question, answer: known ? { kind: "say", text: known.a } : { kind: "unknown" } });
    setDraft("");
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    ask(draft);
  };

  const showDoc = (open: boolean) => {
    if (auto && open) dispatch({ type: "mode", mode: "manual" });
    setDocOpen(open);
    window.requestAnimationFrame(() => (open ? closeDocRef : openDocRef).current?.focus());
  };

  const openJob = (index: number) => {
    setDocOpen(false);
    setHovered(null);
    dispatch({ type: "open", index });
  };

  return (
    <figure ref={rootRef} aria-label={ui.region} className="m-0">
      <div className="relative overflow-hidden rounded-2xl bg-paper-3 p-2.5 pt-6 sm:p-8 sm:pb-0 lg:px-12 lg:pt-12">
        <Image
          src="/image/home/esempio-produzione.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1200px) 100vw, 1120px"
          className="object-cover object-center"
        />
        <div className="relative flex h-[640px] flex-col overflow-hidden rounded-xl bg-paper shadow-[0_24px_60px_-20px_rgba(30,34,20,0.55)] sm:h-[660px] sm:rounded-b-none md:flex-row">
          <JobList ui={ui} jobs={jobs} statuses={state.jobs.map(jobStatus)} current={current} onOpen={openJob} />

          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <div className="flex min-h-[56px] items-center justify-between gap-3 border-b border-ink/10 pl-4 pr-2 sm:pl-6">
              <p className="min-w-0 truncate text-[15px] font-medium text-ink">{job.title}</p>
              <div className="flex shrink-0 items-center">
                <button
                  ref={openDocRef}
                  type="button"
                  onClick={() => showDoc(true)}
                  aria-label={ui.openSource}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:text-ink lg:hidden"
                >
                  <FileText size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "mode", mode: auto ? "paused" : "auto" })}
                  className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-[14px] font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {auto ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                  <span className="sr-only sm:not-sr-only">{auto ? ui.pause : ui.play}</span>
                </button>
              </div>
            </div>

            <div className="relative flex min-h-0 flex-1">
              <div className="flex min-w-0 flex-1 flex-col">
                <div
                  ref={logRef}
                  role="log"
                  aria-label={ui.log}
                  aria-live={auto ? "off" : "polite"}
                  tabIndex={0}
                  onScroll={(event) => {
                    const node = event.currentTarget;
                    stick.current = node.scrollHeight - node.scrollTop - node.clientHeight < 140;
                  }}
                  onWheel={(event) => {
                    if (event.deltaY < 0) stick.current = false;
                  }}
                  className="min-h-0 flex-1 overflow-y-auto [scrollbar-color:#CFCBC4_transparent] [scrollbar-width:thin] px-4 py-6 sm:px-6"
                >
                  <div key={job.id} className="mx-auto flex max-w-[560px] flex-col gap-5">
                    {jobState.log.map((entry) => (
                      <LogEntry
                        key={entry.id}
                        entry={entry}
                        ui={ui}
                        docName={job.doc.name}
                        onOpenDoc={() => showDoc(true)}
                        onHover={setHovered}
                        onChoose={(option) => {
                          stick.current = true;
                          dispatch({ type: "choose", option });
                          logRef.current?.focus({ preventScroll: true });
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div className="border-t border-ink/10 px-4 pb-4 pt-3 sm:px-6">
                  <div className="mx-auto max-w-[560px]">
                    <ul aria-label={ui.suggestions} inert={!canAsk}
                      className={`flex min-h-[36px] list-none gap-x-5 gap-y-0 overflow-x-auto transition-opacity duration-200 motion-reduce:transition-none sm:flex-wrap ${
                        canAsk ? "opacity-100" : "opacity-0"
                      }`}>
                      {job.questions.map((item) => (
                        <li key={item.q} className="shrink-0">
                          <button
                            type="button"
                            onClick={() => ask(item.q)}
                            className="min-h-[36px] text-left text-[14px] text-accent underline decoration-accent/[0.35] decoration-1 underline-offset-4 transition-colors duration-150 hover:text-ink"
                          >
                            {item.q}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <form
                      onSubmit={onSubmit}
                      className="mt-1.5 flex items-center gap-2 rounded-xl border border-ink/20 bg-paper pl-4 pr-1.5 transition-colors duration-150 focus-within:border-accent"
                    >
                      <label htmlFor={inputId} className="sr-only">{ui.ask}</label>
                      <input
                        id={inputId}
                        value={draft}
                        maxLength={200}
                        autoComplete="off"
                        placeholder={ui.ask}
                        onFocus={() => auto && dispatch({ type: "mode", mode: "manual" })}
                        onChange={(event) => setDraft(event.target.value)}
                        className="he-bare h-12 min-w-0 flex-1 bg-transparent text-[16px] text-ink placeholder:text-ink-muted"
                      />
                      <button
                        type="submit"
                        aria-label={ui.send}
                        disabled={!draft.trim()}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent text-paper transition-colors duration-150 hover:bg-accent-2 disabled:bg-paper-3 disabled:text-ink-muted"
                      >
                        <ArrowUp size={18} aria-hidden="true" />
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              <aside aria-label={ui.source} className="hidden w-[310px] shrink-0 overflow-y-auto border-l border-ink/10 bg-paper-3 p-5 lg:block">
                <SourcePaper key={job.id} doc={job.doc} marks={marks} label={ui.source} />
              </aside>

              {docOpen ? (
                <div
                  role="dialog"
                  aria-label={ui.source}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") showDoc(false);
                  }}
                  className="absolute inset-0 z-10 overflow-y-auto bg-paper-3 p-4 sm:p-6 lg:hidden"
                >
                  <div className="mb-2 flex justify-end">
                    <button
                      ref={closeDocRef}
                      type="button"
                      onClick={() => showDoc(false)}
                      className="inline-flex h-11 items-center gap-2 px-2 text-[15px] font-medium text-ink"
                    >
                      <X size={18} aria-hidden="true" />
                      {ui.closeSource}
                    </button>
                  </div>
                  <SourcePaper doc={job.doc} marks={marks} label={ui.source} />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 max-w-[90ch] text-[14px] leading-[1.5] text-ink-muted">{ui.note}</figcaption>
    </figure>
  );
}

function StatusMark({ status, ui }: { status: JobStatus; ui: Ui }) {
  return (
    <span className="flex h-5 w-4 shrink-0 items-center justify-center">
      {status === "done" ? <Check size={15} className="text-accent-leaf" aria-hidden="true" /> : null}
      {status === "running" ? <span className="he-pulse h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> : null}
      {status === "waiting" ? <span className="h-2 w-2 rounded-full bg-working" aria-hidden="true" /> : null}
      {status === "todo" ? <span className="h-2 w-2 rounded-full border border-ink/[0.35]" aria-hidden="true" /> : null}
      <span className="sr-only">{ui[status]}</span>
    </span>
  );
}

function JobList({
  ui,
  jobs,
  statuses,
  current,
  onOpen,
}: {
  ui: Ui;
  jobs: (typeof PROTOTYPE_SCRIPT)["it"]["jobs"];
  statuses: JobStatus[];
  current: number;
  onOpen: (index: number) => void;
}) {
  const listRef = useRef<HTMLUListElement>(null);

  // On phones the jobs are a sideways strip: keep the current one in sight.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[current];
    if (list && item instanceof HTMLElement) list.scrollTo({ left: item.offsetLeft - 8 });
  }, [current]);

  return (
    <div className="shrink-0 border-b border-ink/10 bg-paper-2 md:w-[232px] md:border-b-0 md:border-r">
      <p className="hidden min-h-[56px] items-center gap-3 px-4 text-[15px] font-medium text-ink md:flex">
        <Image src="/logo-frasma.png" alt="" width={24} height={24} className="h-6 w-6 rounded-full object-cover" />
        {ui.company}
      </p>
      <p className="hidden px-4 pb-2 pt-4 text-[14px] text-ink-muted md:block">{ui.jobs}</p>
      <ul ref={listRef} className="relative flex list-none gap-1 overflow-x-auto p-2 [scrollbar-width:none] md:flex-col md:pt-0">
        {jobs.map((item, i) => (
          <li key={item.id} className="shrink-0">
            <button
              type="button"
              aria-current={i === current ? "true" : undefined}
              onClick={() => onOpen(i)}
              className={`flex min-h-[44px] w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition-colors duration-150 md:items-start ${
                i === current ? "bg-ink/[0.07]" : "hover:bg-ink/[0.04]"
              }`}
            >
              <StatusMark status={statuses[i]} ui={ui} />
              <span className="min-w-0">
                <span className="block text-[15px] font-medium leading-5 text-ink">{item.area}</span>
                <span className="mt-0.5 hidden text-[14px] leading-[1.35] text-ink-muted md:block">{item.title}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SourcePaper({ doc, marks, label }: { doc: SourceDoc; marks: string[]; label: string }) {
  return (
    <>
      <p className="mb-3 text-[14px] text-ink-muted">{label}</p>
      <div className="rounded-[3px] bg-paper p-5 text-[14px] leading-[1.5] text-ink-2 shadow-[0_1px_2px_rgba(40,32,24,0.08),0_12px_28px_-16px_rgba(40,32,24,0.22)]">
        <p>{doc.from}</p>
        <p className="mt-3 text-[18px] font-medium leading-snug tracking-[-0.015em] text-ink">{doc.title}</p>
        <dl className="mb-2 mt-5">
          {doc.lines.map((line) => (
            <div
              key={line.text}
              className={`-mx-2 flex items-baseline justify-between gap-3 rounded px-2 py-2 transition-colors duration-200 ${
                line.mark && marks.includes(line.mark) ? "bg-accent/[0.15]" : "bg-transparent"
              }`}
            >
              <dt>{line.text}</dt>
              <dd className="m-0 whitespace-nowrap font-medium tabular-nums text-ink">{line.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-3 text-[14px] text-ink-muted">{doc.name}</p>
    </>
  );
}

type LogEntryProps = {
  entry: Entry;
  ui: Ui;
  docName: string;
  onOpenDoc: () => void;
  onHover: (mark: string | null) => void;
  onChoose: (option: number) => void;
};

function LogEntry({ entry, ui, docName, onOpenDoc, onHover, onChoose }: LogEntryProps) {
  if (entry.kind === "question") return <Bubble from={ui.you} text={entry.text} />;

  const { event } = entry;
  switch (event.kind) {
    case "message":
      return (
        <Bubble from={event.from} text={event.text}>
          {event.file ? (
            <>
              <button
                type="button"
                onClick={onOpenDoc}
                className="mt-2 inline-flex min-h-[36px] items-center gap-2 text-[14px] font-medium text-accent underline decoration-accent/[0.35] underline-offset-4 lg:hidden"
              >
                <FileText size={16} aria-hidden="true" />
                {docName}
              </button>
              <span className="mt-2 hidden items-center gap-2 text-[14px] font-medium text-ink-muted lg:inline-flex">
                <FileText size={16} aria-hidden="true" />
                {docName}
              </span>
            </>
          ) : null}
        </Bubble>
      );
    case "work":
      return <WorkEntry event={event} step={entry.step} ui={ui} />;
    case "say":
      return <p className="he-enter text-[16px] leading-[1.55] text-ink">{event.text}</p>;
    case "unknown":
      return (
        <p className="he-enter text-[16px] leading-[1.55] text-ink">
          {ui.unknown}{" "}
          <Link href="/raccontami" className="font-medium text-accent underline decoration-1 underline-offset-4 hover:text-ink">
            {ui.unknownLink}
          </Link>
          .
        </p>
      );
    case "table":
      return (
        <table className="he-enter w-full border-collapse text-left text-[14px] tabular-nums sm:text-[15px]">
          <thead>
            <tr className="border-b border-ink/25 text-ink-muted">
              {event.head.map((cell, i) => (
                <th key={cell} scope="col" className={`py-2 font-normal ${i ? "pl-3 text-right" : ""}`}>{cell}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {event.rows.map((row, r) => (
              <tr
                key={row.cells[0]}
                onPointerEnter={() => onHover(row.mark ?? null)}
                onPointerLeave={() => onHover(null)}
                className={`border-b border-ink/10 ${r === event.flag ? "font-medium text-ink" : "text-ink-2"}`}
              >
                {row.cells.map((cell, i) => (
                  <td key={i} className={`py-2.5 ${i ? "whitespace-nowrap pl-3 text-right" : ""}`}>
                    {i === 0 && r === event.flag ? (
                      <span className="inline-flex items-center gap-1.5">
                        <CircleAlert size={15} className="shrink-0 text-accent" aria-hidden="true" />
                        {cell}
                      </span>
                    ) : (
                      cell
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "approval":
      return (
        <div className="he-enter">
          <p className="text-[16px] font-medium leading-[1.5] text-ink">{event.question}</p>
          {entry.choice === null ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {event.options.map((option, i) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => onChoose(i)}
                  className={`he-btn !min-h-[44px] !px-4 !text-[15px] ${i === 0 ? "he-btn-accent" : "he-btn-quiet"} ${
                    entry.pressed && i === 0 ? "he-pressed" : ""
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-1 text-[15px] text-ink-muted">{event.options[entry.choice].label}</p>
          )}
        </div>
      );
    case "draft":
      return (
        <div className="he-enter rounded-xl border border-ink/[0.15] p-4">
          <p className="text-[14px] text-ink-muted">{event.title}</p>
          <p className="mt-2 text-[15px] leading-[1.55] text-ink">{event.text}</p>
        </div>
      );
    case "done":
      return (
        <p className="he-enter flex gap-2.5 text-[16px] leading-[1.55] text-ink">
          <Check size={19} className="mt-[3px] shrink-0 text-accent-leaf" aria-hidden="true" />
          <span>
            <span className="font-medium">{event.text}</span>{" "}
            <span className="text-ink-muted">{entry.by === "you" ? ui.approvedYou : ui.approvedAuto}</span>
          </span>
        </p>
      );
  }
}

function Bubble({ from, text, children }: { from: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="he-enter ml-auto max-w-[88%]">
      <p className="mb-1.5 text-right text-[14px] text-ink-muted">{from}</p>
      <div className="rounded-2xl bg-paper-3 px-4 py-3 text-[16px] leading-[1.5] text-ink">
        <p>{text}</p>
        {children}
      </div>
    </div>
  );
}

function WorkEntry({ event, step, ui }: { event: Extract<ScriptEvent, { kind: "work" }>; step: number; ui: Ui }) {
  if (step < event.steps.length) {
    return (
      <p className="he-enter flex items-center gap-2.5 text-[15px] text-ink-muted">
        <span className="he-pulse h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        <span key={step} className="he-enter">{event.steps[step].label}</span>
      </p>
    );
  }
  return (
    <details className="he-steps text-[15px] text-ink-muted">
      <summary className="inline-flex min-h-[32px] cursor-pointer list-none items-center gap-1.5 transition-colors duration-150 hover:text-ink">
        {event.steps.length} {ui.steps}
        <ChevronDown size={16} aria-hidden="true" />
      </summary>
      <ol className="mt-1 list-none space-y-1.5">
        {event.steps.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <Check size={15} className="shrink-0 text-accent-leaf" aria-hidden="true" />
            {item.label}
          </li>
        ))}
      </ol>
    </details>
  );
}

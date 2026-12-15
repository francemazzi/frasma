"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { FIELD_LABEL_CLASS, INPUT_CLASS, TEXTAREA_CLASS } from "../../atoms/formClasses";
import { CONTACT, PHONE_HREF } from "../../../lib/contact";
import { useLang } from "../../../lib/i18n/context";
import { quoteCopy } from "../../../lib/quoteEstimateCopy";
import {
  asksDeployment,
  buildQuote,
  formatEuro,
  formatEuroRange,
  normalizeOptionalEmail,
  normalizePhone,
  phoneIsRequired,
  stepPath,
  type Budget,
  type Deployment,
  type Headcount,
  type Problem,
  type QuoteAnswers,
  type QuoteResult,
  type Step,
  type Volume,
} from "../../../lib/quoteEstimate";
import type { ProblemLandingId } from "../../../lib/problemLandings";

const CHOICE_CLASS =
  "w-full rounded-2xl border border-hairline-strong bg-paper px-4 py-4 text-left transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

type Choice<T extends string> = { id: T; label: string; hint?: string };

function ChoiceList<T extends string>({
  options,
  onChoose,
}: {
  options: Choice<T>[];
  onChoose: (id: T) => void;
}) {
  return (
    <ul className="mt-6 grid gap-3">
      {options.map((option) => (
        <li key={option.id}>
          <button type="button" onClick={() => onChoose(option.id)} className={CHOICE_CLASS}>
            <span className="block text-[16px] font-medium text-ink">{option.label}</span>
            {option.hint ? (
              <span className="mt-1 block text-[14px] font-normal leading-[1.5] text-ink-soft">
                {option.hint}
              </span>
            ) : null}
          </button>
        </li>
      ))}
    </ul>
  );
}

function PriceBlock({
  label,
  range,
  monthly,
  monthlyLabel,
  locale,
}: {
  label: string;
  range: { min: number; max: number };
  monthly: number;
  monthlyLabel: string;
  locale: "it" | "en";
}) {
  return (
    <div className="rounded-2xl border border-hairline-strong bg-paper px-4 py-4">
      <p className="text-[13px] font-medium text-ink-soft">{label}</p>
      <p className="mt-1 text-[28px] font-medium tracking-[-0.04em] text-ink">
        {formatEuroRange(range, locale)}
      </p>
      <p className="mt-3 text-[13px] font-medium text-ink-soft">{monthlyLabel}</p>
      <p className="mt-1 text-[20px] font-medium tracking-[-0.03em] text-ink">
        {formatEuro(monthly, locale)}
      </p>
    </div>
  );
}

export default function QuoteEstimate({ problem: lockedProblem }: { problem?: ProblemLandingId }) {
  const { lang } = useLang();
  const copy = quoteCopy(lang);
  const uid = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const skipInitialFocus = useRef(true);
  const [step, setStep] = useState<Step>(lockedProblem ? "volume" : "problem");
  const [answers, setAnswers] = useState<QuoteAnswers>(
    lockedProblem ? { problem: lockedProblem } : {},
  );
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "local">("idle");

  const path = stepPath(answers).filter(
    (item) => item !== "done" && !(lockedProblem && item === "problem"),
  );
  const stepIndex = Math.max(0, path.indexOf(step));
  const result: QuoteResult | undefined = buildQuote(
    step === "note" ? { ...answers, note } : answers,
  );

  useEffect(() => {
    if (skipInitialFocus.current) {
      skipInitialFocus.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  function go(next: Step, patch: QuoteAnswers) {
    setError("");
    setAnswers(patch);
    setStep(next);
  }

  function back() {
    const previous = path[stepIndex - 1];
    if (!previous) return;
    setError("");
    setStep(previous);
  }

  function chooseProblem(problem: Problem) {
    setNote("");
    go(problem === "other" ? "note" : "volume", { problem });
  }

  function chooseVolume(volume: Volume) {
    go("headcount", { ...answers, volume, headcount: undefined, deployment: undefined, budget: undefined });
  }

  function chooseHeadcount(headcount: Headcount) {
    const problem = answers.problem;
    if (!problem || problem === "other") return;
    const next: Step =
      headcount === "over80" ? "estimate" : asksDeployment(problem) ? "deployment" : "estimate";
    go(next, {
      ...answers,
      headcount,
      deployment: headcount === "over80" ? undefined : answers.deployment,
      budget: undefined,
    });
  }

  function chooseDeployment(deployment: Deployment) {
    go("estimate", { ...answers, deployment, budget: undefined });
  }

  function chooseBudget(budget: Budget) {
    go("contact", { ...answers, budget });
  }

  function continueFromNote() {
    if (note.trim().length < 8) {
      setError(copy.errorNote);
      return;
    }
    go("contact", { ...answers, note: note.trim() });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || !result) return;
    const formData = new FormData(event.currentTarget);
    const website = formData.get("website");
    const nextName = name.trim();
    const nextCompany = company.trim();
    const nextPhone = phone.trim();
    const nextEmail = email.trim();

    if (nextName.length < 2) {
      setError(copy.errorName);
      return;
    }
    if (nextCompany.length < 2) {
      setError(copy.errorCompany);
      return;
    }
    if (nextEmail && !normalizeOptionalEmail(nextEmail)) {
      setError(copy.errorEmail);
      return;
    }
    if (nextPhone && !normalizePhone(nextPhone)) {
      setError(copy.errorPhone);
      return;
    }
    if (phoneIsRequired(result) && !normalizePhone(nextPhone)) {
      setError(copy.errorPhone);
      return;
    }
    if (!normalizePhone(nextPhone) && !normalizeOptionalEmail(nextEmail)) {
      setError(copy.errorContact);
      return;
    }

    setStatus("submitting");
    setError("");
    try {
      const response = await fetch("/api/quote-estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: nextName,
          company: nextCompany,
          phone: nextPhone,
          email: nextEmail,
          problem: answers.problem,
          note: answers.note ?? "",
          volume: answers.volume ?? "",
          headcount: answers.headcount ?? "",
          deployment: answers.deployment ?? "",
          budget: answers.budget ?? "",
          sourceUrl: window.location.href,
          website: typeof website === "string" ? website : "",
        }),
      });
      const payload = (await response.json().catch(() => null)) as
        | { ok: true; delivered?: boolean }
        | { ok: false }
        | null;
      if (!response.ok || !payload || payload.ok !== true) {
        setStatus("idle");
        setError(copy.errorSend);
        return;
      }
      setStatus(payload.delivered === false ? "local" : "sent");
      setStep("done");
    } catch {
      setStatus("idle");
      setError(copy.errorSend);
    }
  }

  function restart() {
    setAnswers(lockedProblem ? { problem: lockedProblem } : {});
    setStep(lockedProblem ? "volume" : "problem");
    setNote("");
    setName("");
    setCompany("");
    setPhone("");
    setEmail("");
    setError("");
    setStatus("idle");
  }

  const showBack = stepIndex > 0 && step !== "done";
  const priced = result?.outcome === "estimate" ? result : undefined;
  const phoneRequired = result ? phoneIsRequired(result) : true;

  return (
    <section id="stima" className="section-farm scroll-mt-24 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl rounded-3xl border border-hairline-strong bg-paper-2 p-5 sm:p-8">
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-accent">{copy.eyebrow}</p>
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="mt-3 max-w-[18ch] text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-ink outline-none sm:text-[44px]"
        >
          {copy.title}
        </h2>
        {step === "problem" || (lockedProblem && step === "volume") ? (
          <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.6] text-ink-soft">{copy.intro}</p>
        ) : null}

        {answers.problem && step !== "done" ? (
          <p className="mt-6 text-[13px] font-medium text-ink-soft">
            {copy.step.replace("{n}", String(stepIndex + 1)).replace("{total}", String(path.length))}
          </p>
        ) : null}

        {step === "problem" ? (
          <>
            <h3 className="mt-4 text-[18px] font-medium text-ink">{copy.problemTitle}</h3>
            <ChoiceList options={copy.problems} onChoose={chooseProblem} />
          </>
        ) : null}

        {step === "note" ? (
          <div className="mt-4">
            <h3 className="text-[18px] font-medium text-ink">{copy.noteTitle}</h3>
            <p className="mt-2 text-[15px] leading-[1.5] text-ink-soft">{copy.noteHint}</p>
            <label htmlFor={`${uid}-note`} className="sr-only">
              {copy.noteTitle}
            </label>
            <textarea
              id={`${uid}-note`}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={copy.notePlaceholder}
              className={`${TEXTAREA_CLASS} mt-4 min-h-[120px]`}
            />
            <button type="button" onClick={continueFromNote} className="btn-ink mt-4">
              {copy.continue}
            </button>
          </div>
        ) : null}

        {step === "volume" && answers.problem && answers.problem !== "other" ? (
          <>
            <h3 className="mt-4 text-[18px] font-medium text-ink">
              {copy.volumeTitle[answers.problem]}
            </h3>
            <ChoiceList options={copy.volumes[answers.problem]} onChoose={chooseVolume} />
          </>
        ) : null}

        {step === "headcount" ? (
          <>
            <h3 className="mt-4 text-[18px] font-medium text-ink">{copy.headcountTitle}</h3>
            <ChoiceList options={copy.headcounts} onChoose={chooseHeadcount} />
          </>
        ) : null}

        {step === "deployment" ? (
          <>
            <h3 className="mt-4 text-[18px] font-medium text-ink">{copy.deploymentTitle}</h3>
            <ChoiceList options={copy.deployments} onChoose={chooseDeployment} />
          </>
        ) : null}

        {step === "estimate" && priced ? (
          <div className="mt-4">
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-accent">
              {copy.estimateKicker}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <PriceBlock
                label={copy.setupLabel}
                range={priced.setup}
                monthly={priced.monthly}
                monthlyLabel={copy.monthlyLabel}
                locale={lang}
              />
              <div className="rounded-2xl border border-hairline-strong bg-paper px-4 py-4">
                <p className="text-[15px] leading-[1.55] text-ink">
                  {answers.problem && answers.problem !== "other" ? copy.included[answers.problem] : null}
                </p>
                <p className="mt-3 text-[14px] leading-[1.5] text-ink-soft">
                  {priced.deployment === "onPrem" ? copy.onPremNote : copy.cloudNote}
                </p>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[13px] font-medium text-ink">{copy.assumptionsTitle}</p>
                <ul className="mt-2 grid gap-1 text-[14px] leading-[1.5] text-ink-soft">
                  {copy.assumptions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[13px] font-medium text-ink">{copy.excludedTitle}</p>
                <ul className="mt-2 grid gap-1 text-[14px] leading-[1.5] text-ink-soft">
                  {copy.excluded.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-4 text-[14px] leading-[1.5] text-ink-soft">{copy.disclaimer}</p>
            <button type="button" onClick={() => setStep("budget")} className="btn-ink mt-5">
              {copy.toBudget}
            </button>
          </div>
        ) : null}

        {step === "estimate" && result?.outcome === "manual" ? (
          <div className="mt-4">
            <p className="max-w-[52ch] text-[16px] leading-[1.6] text-ink">
              {result.reason === "other" ? copy.manualOther : copy.manualHeadcount}
            </p>
            <button type="button" onClick={() => setStep("contact")} className="btn-ink mt-5">
              {copy.toContact}
            </button>
          </div>
        ) : null}

        {step === "budget" ? (
          <>
            <h3 className="mt-4 text-[18px] font-medium text-ink">{copy.budgetTitle}</h3>
            <ChoiceList options={copy.budgets} onChoose={chooseBudget} />
          </>
        ) : null}

        {step === "contact" && result ? (
          <form onSubmit={onSubmit} noValidate className="mt-4">
            <h3 className="text-[18px] font-medium text-ink">{copy.contactTitle}</h3>
            <p className="mt-2 max-w-[58ch] text-[15px] leading-[1.55] text-ink-soft">
              {result.outcome === "manual"
                ? result.reason === "other"
                  ? copy.manualOther
                  : copy.manualHeadcount
                : result.fit === "aligned"
                  ? copy.fitAligned
                  : result.fit === "above"
                    ? copy.fitAbove
                    : result.fit === "unknown"
                      ? copy.fitUnknown
                      : result.pilot
                        ? copy.fitBelowPilot
                        : copy.fitBelow}
            </p>
            {priced ? (
              <p className="mt-3 text-[15px] font-medium text-ink">
                {formatEuroRange(priced.setup, lang)}
                {" · "}
                {formatEuro(priced.monthly, lang)}
              </p>
            ) : null}
            {priced?.pilot ? (
              <p className="mt-2 text-[14px] text-ink-soft">
                {copy.pilotLabel}: {formatEuroRange(priced.pilot, lang)}
                {" · "}
                {formatEuro(priced.pilot.monthly, lang)}
              </p>
            ) : null}
            {result.outcome === "estimate" && result.fit === "below" ? (
              <Link
                href={result.guide}
                className="mt-3 inline-block text-[14px] font-medium text-ink underline-offset-4 hover:underline"
              >
                {copy.guideLabel}
              </Link>
            ) : null}

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${uid}-name`} className={FIELD_LABEL_CLASS}>
                  {copy.name}
                </label>
                <input
                  id={`${uid}-name`}
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-company`} className={FIELD_LABEL_CLASS}>
                  {copy.company}
                </label>
                <input
                  id={`${uid}-company`}
                  name="company"
                  autoComplete="organization"
                  value={company}
                  onChange={(event) => setCompany(event.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-phone`} className={FIELD_LABEL_CLASS}>
                  {phoneRequired ? copy.phone : copy.phoneOptional}
                </label>
                <input
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor={`${uid}-email`} className={FIELD_LABEL_CLASS}>
                  {copy.email}
                </label>
                <input
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={INPUT_CLASS}
                />
                <p className="mt-1 text-[13px] text-ink-soft">{copy.emailHint}</p>
              </div>
            </div>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute h-0 w-0 overflow-hidden opacity-0"
              defaultValue=""
            />
            <button type="submit" className="btn-ink mt-5" disabled={status === "submitting"}>
              {status === "submitting" ? copy.sending : phoneRequired ? copy.submitCall : copy.submitKeep}
            </button>
          </form>
        ) : null}

        {step === "done" ? (
          <div className="mt-4">
            <h3 className="text-[18px] font-medium text-ink">{copy.successTitle}</h3>
            <p className="mt-2 max-w-[52ch] text-[16px] leading-[1.6] text-ink">
              {phone.trim() ? copy.successCall : copy.successKeep}
            </p>
            {email.trim() ? (
              <p className="mt-2 text-[15px] leading-[1.5] text-ink-soft">{copy.successMail}</p>
            ) : null}
            {status === "local" ? (
              <p className="mt-2 text-[15px] leading-[1.5] text-ink-soft">{copy.successLocal}</p>
            ) : null}
            {priced ? (
              <p className="mt-4 text-[18px] font-medium text-ink">
                {formatEuroRange(priced.setup, lang)}
                {" · "}
                {formatEuro(priced.monthly, lang)}
              </p>
            ) : null}
            <p className="mt-4 text-[14px] text-ink-soft">
              <a href={PHONE_HREF} className="font-medium text-ink hover:text-accent">
                {CONTACT.phoneDisplay}
              </a>
            </p>
            <button type="button" onClick={restart} className="btn-ink-ghost mt-5">
              {copy.restart}
            </button>
          </div>
        ) : null}

        {error ? (
          <p className="mt-4 text-[14px] text-accent" role="alert">
            {error}{" "}
            {error === copy.errorSend ? (
              <a href={PHONE_HREF} className="font-medium underline">
                {CONTACT.phoneDisplay}
              </a>
            ) : null}
          </p>
        ) : null}

        {showBack ? (
          <button
            type="button"
            onClick={back}
            className="mt-4 text-[14px] font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            {copy.back}
          </button>
        ) : null}
      </div>
    </section>
  );
}

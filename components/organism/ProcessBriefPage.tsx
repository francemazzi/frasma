"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/router";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import DictationButton from "../atoms/DictationButton";
import { INPUT_CLASS, TEXTAREA_CLASS } from "../atoms/formClasses";
import { readAttribution } from "../../lib/attribution";
import { whatsappHrefFromText } from "../../lib/contact";
import { useLang, useT } from "../../lib/i18n/context";
import { trackWhatsappClick } from "../../lib/analytics/events";
import { buildProcessContactMessage } from "../../lib/processContact";

type FormState = {
  name: string;
  clientEmail: string;
  company: string;
  role: string;
  process: string;
  systems: string;
  volume: string;
  honeypot: string;
};

type DictatableField = "process" | "systems" | "volume";
type Step = 1 | 2 | 3 | 4;
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const TOTAL_STEPS = 4;
/** The thank-you page fires the conversion signals, as for the "Valuta un processo" form. */
const DISCOUNT_PATH = "/discount?conv=contact";
const FINAL_SUBMIT_GUARD_MS = 400;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM: FormState = {
  name: "",
  clientEmail: "",
  company: "",
  role: "",
  process: "",
  systems: "",
  volume: "",
  honeypot: "",
};

const FIELD_MAX: Record<DictatableField, number> = {
  process: 2000,
  systems: 500,
  volume: 500,
};

export default function ProcessBriefPage() {
  const t = useT();
  const { lang } = useLang();
  const router = useRouter();
  const [step, setStep] = useState<Step>(1);
  const [choosing, setChoosing] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitReady, setSubmitReady] = useState(false);

  useEffect(() => {
    if (!choosing) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- re-arms the double-submit guard when the step closes
      setSubmitReady(false);
      return;
    }
    const timer = window.setTimeout(() => setSubmitReady(true), FINAL_SUBMIT_GUARD_MS);
    return () => window.clearTimeout(timer);
  }, [choosing]);

  const patchForm = (patch: Partial<FormState>) => {
    setForm((current) => ({ ...current, ...patch }));
    setStatus("idle");
    setErrorMessage("");
  };

  const appendDictation = useCallback((field: DictatableField, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setForm((current) => {
      const existing = current[field].trim();
      const next = existing ? `${existing} ${trimmed}` : trimmed;
      return { ...current, [field]: next.slice(0, FIELD_MAX[field]) };
    });
  }, []);

  const validateStep = (current: Step): string | null => {
    if (current === 1 && !form.name.trim()) return t("assessment.validation.name");
    if (current === 1 && !EMAIL_PATTERN.test(form.clientEmail.trim())) {
      return t("assessment.validation.email");
    }
    if (current === 2 && form.process.trim().length < 20) {
      return t("assessment.validation.process");
    }
    return null;
  };

  const goNext = () => {
    const error = validateStep(step);
    if (error) {
      setStatus("error");
      setErrorMessage(error);
      return;
    }
    setStatus("idle");
    setErrorMessage("");
    if (step === TOTAL_STEPS) {
      setChoosing(true);
      return;
    }
    setStep((current) => (current + 1) as Step);
  };

  const goBack = () => {
    setStatus("idle");
    setErrorMessage("");
    if (choosing) {
      setChoosing(false);
      return;
    }
    setStep((current) => (current > 1 ? ((current - 1) as Step) : current));
  };

  const message = buildProcessContactMessage(
    {
      name: form.name,
      clientEmail: form.clientEmail,
      company: form.company,
      role: form.role,
      process: form.process,
      systems: form.systems,
      volume: form.volume,
    },
    lang,
  );

  const sendEmail = async () => {
    if (!submitReady || status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");
    try {
      const response = await fetch("/api/request-process-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang, ...(readAttribution() ?? {}) }),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok: true }
        | { ok: false; error: string }
        | null;
      if (!response.ok || !result || result.ok !== true) {
        setStatus("error");
        setErrorMessage(
          response.status === 429
            ? t("assessment.error.rate")
            : t("assessment.error.generic"),
        );
        return;
      }
      setStatus("success");
      void router.push(DISCOUNT_PATH);
    } catch {
      setStatus("error");
      setErrorMessage(t("assessment.error.network"));
    }
  };

  const stepLabel = t("assessment.step")
    .replace("{n}", choosing ? String(TOTAL_STEPS) : String(step))
    .replace("{total}", String(TOTAL_STEPS));

  const stepTitle = choosing
    ? t("assessment.channel.title")
    : step === 1
      ? t("assessment.title")
      : step === 2
        ? t("assessment.process")
        : step === 3
          ? t("assessment.systems")
          : t("assessment.volume");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!choosing) goNext();
  };

  return (
    <section className="section-farm py-16 sm:py-24">
      <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-hairline-strong bg-paper">
        <div className="border-b border-hairline p-5 sm:p-6">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
            {t("assessment.eyebrow")}
          </p>
          {status !== "success" ? (
            <div className="mb-3">
              <p className="text-xs font-medium text-ink-soft">{stepLabel}</p>
              <div
                className="mt-2 flex gap-1.5"
                role="progressbar"
                aria-valuemin={1}
                aria-valuemax={TOTAL_STEPS}
                aria-valuenow={choosing ? TOTAL_STEPS : step}
                aria-label={stepLabel}
              >
                {Array.from({ length: TOTAL_STEPS }, (_, index) => {
                  const item = (index + 1) as Step;
                  const active = choosing || item <= step;
                  return (
                    <span
                      key={item}
                      className={`h-1.5 flex-1 rounded-full ${active ? "bg-accent" : "bg-hairline-strong"}`}
                    />
                  );
                })}
              </div>
            </div>
          ) : null}
          <h1 className="text-[26px] font-semibold tracking-[-0.04em] text-ink sm:text-[32px]">
            {status === "success" ? t("assessment.success.title") : stepTitle}
          </h1>
          {status !== "success" && step === 1 && !choosing ? (
            <p className="mt-2 max-w-[56ch] text-sm leading-[1.55] text-ink-soft">
              {t("assessment.subtitle")}
            </p>
          ) : null}
          {choosing && status !== "success" ? (
            <p className="mt-2 max-w-[56ch] text-sm leading-[1.55] text-ink-soft">
              {t("assessment.channel.body")}
            </p>
          ) : null}
        </div>

        {status === "success" ? (
          <div className="p-6 sm:p-8">
            <CheckCircle2 size={38} className="mb-5 text-accent" aria-hidden="true" />
            <p className="max-w-[54ch] text-[15px] leading-[1.65] text-ink-2">
              {t("assessment.success.description")}
            </p>
          </div>
        ) : (
          <form lang={lang} onSubmit={onSubmit}>
            <div className="space-y-4 p-5 sm:p-6">
              {!choosing && step === 1 ? (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-ink">{t("assessment.name")} *</span>
                      <input
                        className={INPUT_CLASS}
                        value={form.name}
                        maxLength={120}
                        autoComplete="name"
                        required
                        onChange={(event) => patchForm({ name: event.currentTarget.value })}
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-ink">{t("assessment.email")} *</span>
                      <input
                        type="email"
                        required
                        className={INPUT_CLASS}
                        value={form.clientEmail}
                        maxLength={254}
                        autoComplete="email"
                        inputMode="email"
                        placeholder={t("assessment.emailPlaceholder")}
                        onChange={(event) =>
                          patchForm({ clientEmail: event.currentTarget.value })
                        }
                      />
                    </label>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-sm font-medium text-ink">{t("assessment.company")}</span>
                      <input
                        className={INPUT_CLASS}
                        value={form.company}
                        maxLength={120}
                        autoComplete="organization"
                        onChange={(event) => patchForm({ company: event.currentTarget.value })}
                      />
                    </label>
                    <label className="block">
                      <span className="text-sm font-medium text-ink">{t("assessment.role")}</span>
                      <input
                        className={INPUT_CLASS}
                        value={form.role}
                        maxLength={120}
                        autoComplete="organization-title"
                        onChange={(event) => patchForm({ role: event.currentTarget.value })}
                      />
                    </label>
                  </div>
                </>
              ) : null}

              {!choosing && step === 2 ? (
                <label className="block">
                  <span className="sr-only">{t("assessment.process")} *</span>
                  <div className="relative">
                    <textarea
                      required
                      minLength={20}
                      maxLength={2000}
                      className={TEXTAREA_CLASS}
                      value={form.process}
                      placeholder={t("assessment.processPlaceholder")}
                      onChange={(event) => patchForm({ process: event.currentTarget.value })}
                    />
                    <DictationButton
                      enabled={status !== "submitting"}
                      onTranscript={(text) => appendDictation("process", text)}
                    />
                  </div>
                </label>
              ) : null}

              {!choosing && step === 3 ? (
                <label className="block">
                  <span className="sr-only">{t("assessment.systems")}</span>
                  <div className="relative">
                    <textarea
                      maxLength={500}
                      className={TEXTAREA_CLASS}
                      value={form.systems}
                      placeholder={t("assessment.systemsPlaceholder")}
                      onChange={(event) => patchForm({ systems: event.currentTarget.value })}
                    />
                    <DictationButton
                      enabled={status !== "submitting"}
                      onTranscript={(text) => appendDictation("systems", text)}
                    />
                  </div>
                </label>
              ) : null}

              {!choosing && step === 4 ? (
                <>
                  <label className="block">
                    <span className="sr-only">{t("assessment.volume")}</span>
                    <div className="relative">
                      <textarea
                        maxLength={500}
                        className={TEXTAREA_CLASS}
                        value={form.volume}
                        placeholder={t("assessment.volumePlaceholder")}
                        onChange={(event) => patchForm({ volume: event.currentTarget.value })}
                      />
                      <DictationButton
                        enabled={status !== "submitting"}
                        onTranscript={(text) => appendDictation("volume", text)}
                      />
                    </div>
                  </label>
                  <p className="text-xs leading-[1.55] text-ink-soft">
                    {t("assessment.privacy")}{" "}
                    <a
                      href="/privacy"
                      className="underline underline-offset-2 hover:text-accent"
                    >
                      {t("assessment.privacyLink")}
                    </a>
                  </p>
                </>
              ) : null}

              {choosing ? (
                <pre className="whitespace-pre-wrap rounded-2xl bg-paper-2 p-4 font-sans text-[14px] leading-[1.6] text-ink">
                  {message.text}
                </pre>
              ) : null}

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="pointer-events-none absolute h-0 w-0 opacity-0"
                value={form.honeypot}
                onChange={(event) => patchForm({ honeypot: event.currentTarget.value })}
              />

              {status === "error" && errorMessage ? (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {errorMessage}
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-3 border-t border-hairline p-5 sm:flex-row sm:items-center sm:justify-end sm:p-6">
              {step > 1 || choosing ? (
                <button type="button" className="btn-ink-ghost w-full sm:w-auto" onClick={goBack}>
                  {t("assessment.back")}
                </button>
              ) : null}
              {!choosing ? (
                <button type="button" className="btn-ink w-full sm:w-auto" onClick={goNext}>
                  {t("assessment.next")}
                </button>
              ) : (
                <>
                  <a
                    href={whatsappHrefFromText(message.text)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsappClick("cta")}
                    className="btn-ink w-full sm:w-auto"
                  >
                    {t("assessment.channel.whatsapp")}
                    <ArrowUpRight size={16} className="shrink-0" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="btn-ink-ghost w-full disabled:opacity-60 sm:w-auto"
                    disabled={!submitReady || status === "submitting"}
                    onClick={() => {
                      void sendEmail();
                    }}
                  >
                    {status === "submitting"
                      ? t("assessment.sending")
                      : t("assessment.channel.email")}
                  </button>
                </>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

/**
 * Standard project bands for the landing estimate.
 * Figures are typical ranges for one process. A call on a real sample closes the number.
 */

import { CONTACT } from "./contact";

export const PROBLEMS = ["ddt", "quotes", "job", "quality", "other"] as const;
export type Problem = (typeof PROBLEMS)[number];

export const VOLUMES = ["low", "mid", "high"] as const;
export type Volume = (typeof VOLUMES)[number];

export const HEADCOUNTS = ["to10", "to30", "to80", "over80"] as const;
export type Headcount = (typeof HEADCOUNTS)[number];

export const DEPLOYMENTS = ["cloud", "onPrem"] as const;
export type Deployment = (typeof DEPLOYMENTS)[number];

export const BUDGETS = ["under3", "band3", "band7", "over15", "unknown"] as const;
export type Budget = (typeof BUDGETS)[number];

export const STEPS = [
  "problem",
  "note",
  "volume",
  "headcount",
  "deployment",
  "estimate",
  "budget",
  "contact",
  "done",
] as const;
export type Step = (typeof STEPS)[number];

export type MoneyRange = { min: number; max: number };

export type PackagePrice = MoneyRange & { monthly: number };

export type BudgetFit = "aligned" | "below" | "above" | "unknown";

export type QuoteAnswers = {
  problem?: Problem;
  note?: string;
  volume?: Volume;
  headcount?: Headcount;
  deployment?: Deployment;
  budget?: Budget;
};

export type QuoteResult =
  | {
      outcome: "estimate";
      setup: MoneyRange;
      monthly: number;
      deployment: Deployment;
      fit?: BudgetFit;
      pilot?: PackagePrice;
      guide: string;
    }
  | {
      outcome: "manual";
      reason: "other" | "headcount";
      guide?: string;
    };

const ON_PREM_SETUP = { min: 4000, max: 8000 };
const ON_PREM_MONTHLY = 150;

const SETUP: Record<
  Exclude<Problem, "other">,
  Record<Volume, PackagePrice>
> = {
  ddt: {
    low: { min: 3000, max: 7000, monthly: 200 },
    mid: { min: 7000, max: 15000, monthly: 280 },
    high: { min: 15000, max: 25000, monthly: 400 },
  },
  quotes: {
    low: { min: 7000, max: 15000, monthly: 280 },
    mid: { min: 15000, max: 25000, monthly: 400 },
    high: { min: 20000, max: 35000, monthly: 500 },
  },
  job: {
    low: { min: 7000, max: 15000, monthly: 280 },
    mid: { min: 15000, max: 28000, monthly: 400 },
    high: { min: 20000, max: 40000, monthly: 550 },
  },
  quality: {
    low: { min: 3000, max: 7000, monthly: 200 },
    mid: { min: 7000, max: 15000, monthly: 280 },
    high: { min: 15000, max: 25000, monthly: 400 },
  },
};

/** Half-open upper bounds, so adjacent answers do not both claim the same euro. */
const BUDGET_RANGE: Record<
  Exclude<Budget, "unknown">,
  { min: number; max: number | null }
> = {
  under3: { min: 0, max: 2999 },
  band3: { min: 3000, max: 6999 },
  band7: { min: 7000, max: 14999 },
  over15: { min: 15000, max: null },
};

export const GUIDE: Record<Exclude<Problem, "other">, string> = {
  ddt: "/blog/automatizzare-ddt-email-intelligenza-artificiale",
  quotes: "/blog/software-preventivi-lavorazioni-meccaniche",
  job: "/blog/software-calcolo-costi-produzione-officina",
  quality: "/blog/lotti-haccp-tracciabilita-alimentare",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function assertNever(value: never): never {
  throw new Error(`Unexpected quote value: ${String(value)}`);
}

export function isProblem(value: string): value is Problem {
  return (PROBLEMS as readonly string[]).includes(value);
}

export function asksDeployment(problem: Problem): boolean {
  switch (problem) {
    case "ddt":
    case "quotes":
    case "quality":
      return true;
    case "job":
    case "other":
      return false;
    default:
      return assertNever(problem);
  }
}

export function packageFor(
  problem: Exclude<Problem, "other">,
  volume: Volume,
  deployment: Deployment,
): PackagePrice {
  const base = SETUP[problem][volume];
  if (deployment === "cloud" || !asksDeployment(problem)) return base;
  return {
    min: base.min + ON_PREM_SETUP.min,
    max: base.max + ON_PREM_SETUP.max,
    monthly: base.monthly + ON_PREM_MONTHLY,
  };
}

export function budgetFit(setup: MoneyRange, budget: Budget): BudgetFit {
  if (budget === "unknown") return "unknown";
  const band = BUDGET_RANGE[budget];
  const bandMax = band.max ?? Number.POSITIVE_INFINITY;
  if (bandMax < setup.min) return "below";
  if (band.min > setup.max) return "above";
  return "aligned";
}

export function stepPath(answers: QuoteAnswers): Step[] {
  if (!answers.problem) return ["problem"];
  if (answers.problem === "other") return ["problem", "note", "contact", "done"];

  const steps: Step[] = ["problem", "volume", "headcount"];
  if (answers.headcount === "over80") return [...steps, "estimate", "contact", "done"];
  if (asksDeployment(answers.problem)) steps.push("deployment");
  return [...steps, "estimate", "budget", "contact", "done"];
}

export function buildQuote(answers: QuoteAnswers): QuoteResult | undefined {
  if (!answers.problem) return undefined;
  if (answers.problem === "other") {
    if (!answers.note || answers.note.trim().length < 8) return undefined;
    return { outcome: "manual", reason: "other" };
  }
  if (!answers.volume || !answers.headcount) return undefined;
  if (answers.headcount === "over80") {
    return {
      outcome: "manual",
      reason: "headcount",
      guide: GUIDE[answers.problem],
    };
  }

  const deployment = asksDeployment(answers.problem)
    ? answers.deployment
    : "cloud";
  if (!deployment) return undefined;

  const setup = packageFor(answers.problem, answers.volume, deployment);
  const fit = answers.budget ? budgetFit(setup, answers.budget) : undefined;
  const lowPackage =
    answers.volume === "low"
      ? undefined
      : packageFor(answers.problem, "low", deployment);
  const pilot =
    lowPackage && answers.budget && fit === "below" && budgetFit(lowPackage, answers.budget) !== "below"
      ? lowPackage
      : undefined;

  return {
    outcome: "estimate",
    setup: { min: setup.min, max: setup.max },
    monthly: setup.monthly,
    deployment,
    ...(fit ? { fit } : {}),
    ...(pilot ? { pilot } : {}),
    guide: GUIDE[answers.problem],
  };
}

export function phoneIsRequired(result: QuoteResult): boolean {
  if (result.outcome === "manual") return true;
  return result.fit !== "below";
}

function groupDigits(amount: number, locale: "it" | "en"): string {
  const separator = locale === "it" ? "." : ",";
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

export function formatEuroRange(range: MoneyRange, locale: "it" | "en"): string {
  return `${groupDigits(range.min, locale)}–${groupDigits(range.max, locale)} €`;
}

export function formatEuro(amount: number, locale: "it" | "en"): string {
  return `${groupDigits(amount, locale)} €`;
}

function cleanLine(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

export function normalizePhone(value: unknown): string | undefined {
  const trimmed = cleanLine(value, 24);
  if (!/^[+\d][\d\s()./-]*$/.test(trimmed)) return undefined;
  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return undefined;
  return trimmed;
}

export function normalizeOptionalEmail(value: unknown): string | undefined {
  const email = cleanLine(value, 120).toLowerCase();
  if (!email) return undefined;
  if (!EMAIL_PATTERN.test(email)) return undefined;
  return email;
}

export type QuoteLead = {
  name: string;
  company: string;
  phone?: string;
  email?: string;
  answers: QuoteAnswers & { problem: Problem };
  result: QuoteResult;
};

export function parseQuoteLead(body: {
  name?: unknown;
  company?: unknown;
  phone?: unknown;
  email?: unknown;
  problem?: unknown;
  note?: unknown;
  volume?: unknown;
  headcount?: unknown;
  deployment?: unknown;
  budget?: unknown;
}): QuoteLead | undefined {
  const name = cleanLine(body.name, 80);
  const company = cleanLine(body.company, 80);
  if (name.length < 2 || company.length < 2) return undefined;

  const problem = cleanLine(body.problem, 20);
  if (!isProblem(problem)) return undefined;

  const answers: QuoteAnswers = { problem };
  const note = cleanLine(body.note, 400);
  if (note) answers.note = note;
  const volume = cleanLine(body.volume, 10);
  if ((VOLUMES as readonly string[]).includes(volume)) answers.volume = volume as Volume;
  const headcount = cleanLine(body.headcount, 10);
  if ((HEADCOUNTS as readonly string[]).includes(headcount)) {
    answers.headcount = headcount as Headcount;
  }
  const deployment = cleanLine(body.deployment, 10);
  if ((DEPLOYMENTS as readonly string[]).includes(deployment)) {
    answers.deployment = deployment as Deployment;
  }
  const budget = cleanLine(body.budget, 10);
  if ((BUDGETS as readonly string[]).includes(budget)) answers.budget = budget as Budget;

  const result = buildQuote(answers);
  if (!result || !answers.problem) return undefined;
  if (result.outcome === "estimate" && !answers.budget) return undefined;

  const phone = normalizePhone(body.phone);
  const emailRaw = cleanLine(body.email, 120);
  const email = emailRaw ? normalizeOptionalEmail(emailRaw) : undefined;
  if (emailRaw && !email) return undefined;
  if (phoneIsRequired(result) && !phone) return undefined;
  if (!phone && !email) return undefined;

  return {
    name,
    company,
    ...(phone ? { phone } : {}),
    ...(email ? { email } : {}),
    answers: { ...answers, problem },
    result,
  };
}

const VOLUME_TEXT: Record<Exclude<Problem, "other">, Record<Volume, string>> = {
  ddt: {
    low: "Sotto 20 documenti a settimana",
    mid: "Da 20 a 80 documenti a settimana",
    high: "Oltre 80 documenti a settimana",
  },
  quotes: {
    low: "Sotto 10 preventivi al mese",
    mid: "Da 10 a 40 preventivi al mese",
    high: "Oltre 40 preventivi al mese",
  },
  job: {
    low: "Sotto 15 commesse aperte",
    mid: "Da 15 a 50 commesse aperte",
    high: "Oltre 50 commesse aperte",
  },
  quality: {
    low: "Sotto 20 controlli a settimana",
    mid: "Da 20 a 80 controlli a settimana",
    high: "Oltre 80 controlli a settimana",
  },
};

const HEADCOUNT_TEXT: Record<Headcount, string> = {
  to10: "Fino a 10 persone",
  to30: "Da 11 a 30 persone",
  to80: "Da 31 a 80 persone",
  over80: "Oltre 80 persone",
};

const DEPLOYMENT_TEXT: Record<Deployment, string> = {
  cloud: "Possono uscire dall'azienda",
  onPrem: "Devono restare in sede",
};

const BUDGET_TEXT: Record<Budget, string> = {
  under3: "Sotto i 3.000 €",
  band3: "Da 3.000 a 7.000 €",
  band7: "Da 7.000 a 15.000 €",
  over15: "Oltre 15.000 €",
  unknown: "Non definito",
};

function problemLabel(problem: Problem): string {
  switch (problem) {
    case "ddt":
      return "DDT, ordini e bolle";
    case "quotes":
      return "Preventivi da disegno";
    case "job":
      return "Commessa";
    case "quality":
      return "Qualità e documenti";
    case "other":
      return "Altro";
    default:
      return assertNever(problem);
  }
}

function fitLabel(fit: BudgetFit): string {
  switch (fit) {
    case "aligned":
      return "Budget nella fascia";
    case "below":
      return "Budget sotto la fascia";
    case "above":
      return "Budget sopra la fascia";
    case "unknown":
      return "Budget non definito";
    default:
      return assertNever(fit);
  }
}

export function quoteLeadMessage(
  lead: QuoteLead,
  sourceUrl: string,
): { subject: string; text: string; replyTo: string } {
  const lines = [
    "Stima dalla landing.",
    "",
    `Nome: ${lead.name}`,
    `Azienda: ${lead.company}`,
    `Telefono: ${lead.phone ?? "—"}`,
    `Email: ${lead.email ?? "—"}`,
    `Problema: ${problemLabel(lead.answers.problem)}`,
  ];
  if (lead.answers.note) lines.push(`Nota: ${lead.answers.note}`);
  if (lead.answers.volume && lead.answers.problem !== "other") {
    lines.push(`Volume: ${VOLUME_TEXT[lead.answers.problem][lead.answers.volume]}`);
  }
  if (lead.answers.headcount) lines.push(`Dipendenti: ${HEADCOUNT_TEXT[lead.answers.headcount]}`);
  if (lead.answers.deployment) lines.push(`Dati: ${DEPLOYMENT_TEXT[lead.answers.deployment]}`);
  if (lead.answers.budget) lines.push(`Budget: ${BUDGET_TEXT[lead.answers.budget]}`);

  if (lead.result.outcome === "estimate") {
    lines.push(
      `Avvio: ${formatEuroRange(lead.result.setup, "it")}`,
      `Canone: ${formatEuro(lead.result.monthly, "it")} al mese`,
      `Esito: ${lead.result.fit ? fitLabel(lead.result.fit) : "—"}`,
    );
    if (lead.result.pilot) {
      lines.push(
        `Pilota: ${formatEuroRange(lead.result.pilot, "it")}, poi ${formatEuro(lead.result.pilot.monthly, "it")} al mese`,
      );
    }
  } else {
    lines.push(
      `Esito: da vedere a mano (${lead.result.reason === "other" ? "altro problema" : "oltre 80 persone"})`,
    );
  }
  lines.push(`Pagina: ${sourceUrl}`);

  return {
    subject: `Stima landing — ${lead.company}`,
    text: lines.join("\n"),
    replyTo: lead.email || CONTACT.email,
  };
}

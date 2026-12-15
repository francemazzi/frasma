import type { Problem } from "./quoteEstimate";
import type { WhatsappTopic } from "./contact";

export type ProblemLandingId = Exclude<Problem, "other">;

type LandingCopy = {
  label: string;
  title1: string;
  title2: string;
  strip: readonly [string, string, string];
  seoTitle: string;
  seoDescription: string;
  crumb: string;
};

export type ProblemLanding = {
  slug: string;
  problem: ProblemLandingId;
  scene: "documents" | "quotes";
  whatsappTopic: WhatsappTopic;
  it: LandingCopy;
  en: LandingCopy;
};

export const PROBLEM_LANDINGS: readonly ProblemLanding[] = [
  {
    slug: "ordini-ddt",
    problem: "ddt",
    scene: "documents",
    whatsappTopic: "ddt",
    it: {
      label: "DDT e ordini",
      title1: "Ordini, DDT e distinte nel gestionale.",
      title2: "Senza ricopiarli a mano.",
      strip: [
        "Ordini e DDT letti da email e PDF",
        "Una persona conferma prima dell'import",
        "Distinte da disegni ed Excel, con i codici giusti",
      ],
      seoTitle: "Ordini, DDT e distinte nel gestionale | Frasma",
      seoDescription:
        "Leggiamo ordini, DDT e distinte da PDF, email e disegni. Una persona conferma, il gestionale li riceve.",
      crumb: "Ordini e DDT",
    },
    en: {
      label: "Delivery notes and orders",
      title1: "Orders, delivery notes and BOMs into your ERP.",
      title2: "Without retyping them.",
      strip: [
        "Orders and delivery notes read from email and PDF",
        "A person confirms before the import",
        "BOMs from drawings and spreadsheets, with the right codes",
      ],
      seoTitle: "Orders, delivery notes and BOMs into your ERP | Frasma",
      seoDescription:
        "We read orders, delivery notes and BOMs from PDFs, email and drawings. A person confirms, your ERP receives them.",
      crumb: "Orders and delivery notes",
    },
  },
  {
    slug: "preventivi",
    problem: "quotes",
    scene: "quotes",
    whatsappTopic: "generic",
    it: {
      label: "Preventivi da disegno",
      title1: "Il preventivo esce dal disegno.",
      title2: "Una persona conferma il prezzo.",
      strip: [
        "Tempi e materiale proposti dal disegno",
        "Excel non resta l'unica fonte",
        "Conferma prima dell'invio al cliente",
      ],
      seoTitle: "Preventivi da disegno | Frasma",
      seoDescription:
        "Dal disegno a una proposta di tempi e prezzo. Una persona conferma prima che il preventivo parta.",
      crumb: "Preventivi",
    },
    en: {
      label: "Quotes from drawings",
      title1: "The quote starts from the drawing.",
      title2: "A person confirms the price.",
      strip: [
        "Time and material proposed from the drawing",
        "The spreadsheet stops being the only source",
        "Confirmation before it is sent to the customer",
      ],
      seoTitle: "Quotes from drawings | Frasma",
      seoDescription:
        "From the drawing to a time-and-price proposal. A person confirms before the quote is sent.",
      crumb: "Quotes",
    },
  },
  {
    slug: "commesse",
    problem: "job",
    scene: "documents",
    whatsappTopic: "generic",
    it: {
      label: "Commesse",
      title1: "La commessa si vede.",
      title2: "Stato, avanzamento e costo.",
      strip: [
        "A che punto è il lavoro",
        "Cosa lo blocca",
        "Quanto sta costando",
      ],
      seoTitle: "Commessa, avanzamento e costo | Frasma",
      seoDescription:
        "Una vista per ufficio e officina: stato della commessa, cosa la blocca e quanto sta costando.",
      crumb: "Commesse",
    },
    en: {
      label: "Jobs",
      title1: "The job is visible.",
      title2: "Status, progress and cost.",
      strip: [
        "Where the work stands",
        "What is blocking it",
        "What it is costing",
      ],
      seoTitle: "Job status, progress and cost | Frasma",
      seoDescription:
        "One view for the office and the shop floor: job status, what blocks it, and what it is costing.",
      crumb: "Jobs",
    },
  },
  {
    slug: "qualita",
    problem: "quality",
    scene: "documents",
    whatsappTopic: "generic",
    it: {
      label: "Qualità e HACCP",
      title1: "Etichette, schede e HACCP.",
      title2: "Con una persona che approva.",
      strip: [
        "Documenti da far approvare",
        "Eccezioni visibili",
        "Un responsabile per ogni passaggio",
      ],
      seoTitle: "Qualità, etichette e HACCP | Frasma",
      seoDescription:
        "Registri e documenti da approvare, con le eccezioni visibili e una persona responsabile.",
      crumb: "Qualità",
    },
    en: {
      label: "Quality and HACCP",
      title1: "Labels, sheets and HACCP.",
      title2: "With a person who approves.",
      strip: [
        "Documents waiting for approval",
        "Exceptions stay visible",
        "One owner for each step",
      ],
      seoTitle: "Quality, labels and HACCP | Frasma",
      seoDescription:
        "Logs and documents to approve, with exceptions visible and one person responsible.",
      crumb: "Quality",
    },
  },
];

export function problemLandingBySlug(slug: string): ProblemLanding | undefined {
  return PROBLEM_LANDINGS.find((landing) => landing.slug === slug);
}

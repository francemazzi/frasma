import type { Budget, Deployment, Headcount, Problem, Volume } from "./quoteEstimate";

export type QuoteLocale = "it" | "en";

type Choice<T extends string> = { id: T; label: string; hint?: string };

export type QuoteCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  step: string;
  back: string;
  continue: string;
  sending: string;
  restart: string;
  problemTitle: string;
  problems: Choice<Problem>[];
  noteTitle: string;
  noteHint: string;
  notePlaceholder: string;
  volumeTitle: Record<Exclude<Problem, "other">, string>;
  volumes: Record<Exclude<Problem, "other">, Choice<Volume>[]>;
  headcountTitle: string;
  headcounts: Choice<Headcount>[];
  deploymentTitle: string;
  deployments: Choice<Deployment>[];
  estimateKicker: string;
  setupLabel: string;
  monthlyLabel: string;
  assumptionsTitle: string;
  assumptions: string[];
  excludedTitle: string;
  excluded: string[];
  onPremNote: string;
  cloudNote: string;
  disclaimer: string;
  manualOther: string;
  manualHeadcount: string;
  toBudget: string;
  toContact: string;
  budgetTitle: string;
  budgets: Choice<Budget>[];
  fitAligned: string;
  fitAbove: string;
  fitUnknown: string;
  fitBelow: string;
  fitBelowPilot: string;
  pilotLabel: string;
  guideLabel: string;
  contactTitle: string;
  name: string;
  company: string;
  phone: string;
  phoneOptional: string;
  email: string;
  emailHint: string;
  submitCall: string;
  submitKeep: string;
  errorName: string;
  errorCompany: string;
  errorPhone: string;
  errorEmail: string;
  errorContact: string;
  errorSend: string;
  errorNote: string;
  successTitle: string;
  successCall: string;
  successMail: string;
  successKeep: string;
  successLocal: string;
  included: Record<Exclude<Problem, "other">, string>;
};

const it: QuoteCopy = {
  eyebrow: "Stima",
  title: "Calcola una stima",
  intro:
    "Due minuti. Una fascia di avvio e il canone, sui pacchetti standard. La cifra si chiude in una call di 20 minuti, su un campione vero.",
  step: "Passo {n} di {total}",
  back: "Indietro",
  continue: "Continua",
  sending: "Invio in corso",
  restart: "Fai un'altra stima",
  problemTitle: "Qual è il problema principale?",
  problems: [
    {
      id: "ddt",
      label: "DDT, ordini e bolle ricopiati nel gestionale",
      hint: "Email, PDF, poi una persona conferma",
    },
    {
      id: "quotes",
      label: "Preventivi da disegno lenti",
      hint: "Excel, tempi a occhio, offerta che parte tardi",
    },
    {
      id: "job",
      label: "La commessa non si vede",
      hint: "A che punto è, o quanto è costata",
    },
    {
      id: "quality",
      label: "Qualità, etichette, HACCP",
      hint: "Documenti da far approvare, eccezioni perse",
    },
    { id: "other", label: "Altro", hint: "Un processo che non è in questa lista" },
  ],
  noteTitle: "Racconta il processo in due righe",
  noteHint: "Così capiamo se entra in un pacchetto oppure va visto a mano.",
  notePlaceholder: "Cosa succede oggi, e dove si ferma.",
  volumeTitle: {
    ddt: "Quanti documenti a settimana?",
    quotes: "Quanti preventivi al mese?",
    job: "Quante commesse aperte?",
    quality: "Quanti controlli o registri a settimana?",
  },
  volumes: {
    ddt: [
      { id: "low", label: "Sotto 20" },
      { id: "mid", label: "Da 20 a 80" },
      { id: "high", label: "Oltre 80" },
    ],
    quotes: [
      { id: "low", label: "Sotto 10" },
      { id: "mid", label: "Da 10 a 40" },
      { id: "high", label: "Oltre 40" },
    ],
    job: [
      { id: "low", label: "Sotto 15" },
      { id: "mid", label: "Da 15 a 50" },
      { id: "high", label: "Oltre 50" },
    ],
    quality: [
      { id: "low", label: "Sotto 20" },
      { id: "mid", label: "Da 20 a 80" },
      { id: "high", label: "Oltre 80" },
    ],
  },
  headcountTitle: "Quante persone lavorano in azienda?",
  headcounts: [
    { id: "to10", label: "Fino a 10" },
    { id: "to30", label: "Da 11 a 30" },
    { id: "to80", label: "Da 31 a 80" },
    { id: "over80", label: "Oltre 80" },
  ],
  deploymentTitle: "I documenti dove devono essere elaborati?",
  deployments: [
    {
      id: "cloud",
      label: "Possono uscire dall'azienda",
      hint: "Elaborazione fuori sede, sul flusso concordato",
    },
    {
      id: "onPrem",
      label: "Devono restare in sede",
      hint: "Progetto in locale. L'hardware si quota a parte",
    },
  ],
  estimateKicker: "Fascia tipica",
  setupLabel: "Avvio, una tantum",
  monthlyLabel: "Poi, al mese",
  assumptionsTitle: "Regge se",
  assumptions: [
    "C'è già un gestionale, e resta lui il sistema ufficiale.",
    "Si parte da un solo processo.",
    "Una persona conferma prima che il dato diventi ufficiale.",
  ],
  excludedTitle: "Resta fuori",
  excluded: [
    "Un secondo processo.",
    "Sostituire il gestionale.",
    "L'hardware, anche quando i dati restano in sede.",
  ],
  onPremNote: "I dati restano in sede. Il canone parte dopo l'avvio e include ore di assistenza.",
  cloudNote: "Il canone parte dopo l'avvio e include ore di assistenza.",
  disclaimer:
    "Fascia tipica di progetti così. La cifra si chiude in una call di 20 minuti, su un campione vero.",
  manualOther:
    "Questo non entra nei pacchetti standard. Lascia il telefono: di solito Francesco risponde entro un giorno lavorativo.",
  manualHeadcount:
    "Sopra le 80 persone la fascia standard non basta. Lascia il telefono e guardiamo il perimetro insieme.",
  toBudget: "Confronta con il budget",
  toContact: "Lascia un contatto",
  budgetTitle: "Rispetto a questi numeri, oggi avete in mente",
  budgets: [
    { id: "under3", label: "Sotto i 3.000 €" },
    { id: "band3", label: "Da 3.000 a 7.000 €" },
    { id: "band7", label: "Da 7.000 a 15.000 €" },
    { id: "over15", label: "Oltre 15.000 €" },
    { id: "unknown", label: "Non l'abbiamo ancora definito" },
  ],
  fitAligned: "La fascia e il budget si incontrano. Francesco ti chiama per capire come procedere.",
  fitAbove: "Il budget copre questa fascia e lascia spazio a un secondo processo, da vedere in call.",
  fitUnknown: "Il budget non è ancora definito: la call serve a quello.",
  fitBelow:
    "Sotto questa soglia non avviamo il collegamento al gestionale. La guida qui sotto racconta il problema. Il telefono è facoltativo.",
  fitBelowPilot: "Il volume che hai indicato sta sopra il budget. Sul volume più basso il pilota è questo.",
  pilotLabel: "Pilota",
  guideLabel: "Leggi la guida su questo problema",
  contactTitle: "Come ti raggiungiamo",
  name: "Nome",
  company: "Azienda",
  phone: "Telefono",
  phoneOptional: "Telefono, facoltativo",
  email: "Email, facoltativa",
  emailHint: "Se la lasci, ti mandiamo questa stima.",
  submitCall: "Chiedi di essere chiamato",
  submitKeep: "Invia la stima",
  errorName: "Scrivi il nome.",
  errorCompany: "Scrivi l'azienda.",
  errorPhone: "Scrivi un telefono valido.",
  errorEmail: "Scrivi un'email valida, oppure lasciala vuota.",
  errorContact: "Lascia il telefono oppure l'email.",
  errorSend: "La richiesta non è partita. Riprova tra poco, oppure chiama.",
  errorNote: "Scrivi almeno una frase.",
  successTitle: "Stima registrata",
  successCall: "Francesco ti chiama a questo numero per capire come procedere.",
  successMail: "Il riepilogo arriva anche a questa email.",
  successKeep: "Tieni questa pagina come riferimento. Se hai lasciato un recapito, ti scriviamo noi.",
  successLocal:
    "In questo ambiente locale la mail a Frasma non parte. La stima resta su questa pagina.",
  included: {
    ddt: "Lettura dei DDT, configurazione sul tracciato del gestionale, collaudo e formazione di una persona.",
    quotes:
      "Dal disegno a una proposta di tempi e prezzo, con una persona che conferma prima dell'invio.",
    job: "Stato della commessa, avanzamento e costo, in una vista per ufficio e officina.",
    quality:
      "Registri e documenti da approvare, con le eccezioni visibili e una persona responsabile.",
  },
};

const en: QuoteCopy = {
  eyebrow: "Estimate",
  title: "Get an estimate",
  intro:
    "Two minutes. A setup range and the monthly fee, on the standard packages. The figure closes in a 20-minute call, on a real sample.",
  step: "Step {n} of {total}",
  back: "Back",
  continue: "Continue",
  sending: "Sending",
  restart: "Start another estimate",
  problemTitle: "What is the main problem?",
  problems: [
    {
      id: "ddt",
      label: "Delivery notes and orders retyped into the ERP",
      hint: "Email, PDF, then a person confirms",
    },
    {
      id: "quotes",
      label: "Quotes from drawings are slow",
      hint: "Spreadsheets, guessed times, offers that leave late",
    },
    {
      id: "job",
      label: "The job is hard to see",
      hint: "Where it stands, or what it cost",
    },
    {
      id: "quality",
      label: "Quality, labels, HACCP",
      hint: "Documents waiting for approval, exceptions that disappear",
    },
    { id: "other", label: "Something else", hint: "A process that is not in this list" },
  ],
  noteTitle: "Describe the process in a couple of lines",
  noteHint: "So we can tell whether it fits a package or needs a manual look.",
  notePlaceholder: "What happens today, and where it gets stuck.",
  volumeTitle: {
    ddt: "How many documents a week?",
    quotes: "How many quotes a month?",
    job: "How many open jobs?",
    quality: "How many checks or logs a week?",
  },
  volumes: {
    ddt: [
      { id: "low", label: "Under 20" },
      { id: "mid", label: "20 to 80" },
      { id: "high", label: "Over 80" },
    ],
    quotes: [
      { id: "low", label: "Under 10" },
      { id: "mid", label: "10 to 40" },
      { id: "high", label: "Over 40" },
    ],
    job: [
      { id: "low", label: "Under 15" },
      { id: "mid", label: "15 to 50" },
      { id: "high", label: "Over 50" },
    ],
    quality: [
      { id: "low", label: "Under 20" },
      { id: "mid", label: "20 to 80" },
      { id: "high", label: "Over 80" },
    ],
  },
  headcountTitle: "How many people work at the company?",
  headcounts: [
    { id: "to10", label: "Up to 10" },
    { id: "to30", label: "11 to 30" },
    { id: "to80", label: "31 to 80" },
    { id: "over80", label: "Over 80" },
  ],
  deploymentTitle: "Where should the documents be processed?",
  deployments: [
    {
      id: "cloud",
      label: "They can leave the company",
      hint: "Processing off site, on the agreed flow",
    },
    {
      id: "onPrem",
      label: "They must stay on site",
      hint: "A local project. Hardware is quoted separately",
    },
  ],
  estimateKicker: "Typical range",
  setupLabel: "Setup, one-off",
  monthlyLabel: "Then, per month",
  assumptionsTitle: "This holds if",
  assumptions: [
    "An ERP is already in use, and it stays the system of record.",
    "You start from one process.",
    "A person confirms before the data becomes official.",
  ],
  excludedTitle: "Not included",
  excluded: [
    "A second process.",
    "Replacing the ERP.",
    "Hardware, including when the data stays on site.",
  ],
  onPremNote: "The data stays on site. The fee starts after setup and includes support hours.",
  cloudNote: "The fee starts after setup and includes support hours.",
  disclaimer:
    "A typical range for projects like this. The figure closes in a 20-minute call, on a real sample.",
  manualOther:
    "This does not fit the standard packages. Leave a phone number: Francesco usually replies within one working day.",
  manualHeadcount:
    "Above 80 people the standard range is not enough. Leave a phone number and we look at the scope together.",
  toBudget: "Compare with your budget",
  toContact: "Leave a contact",
  budgetTitle: "Against these figures, what do you have in mind?",
  budgets: [
    { id: "under3", label: "Under €3,000" },
    { id: "band3", label: "€3,000 to €7,000" },
    { id: "band7", label: "€7,000 to €15,000" },
    { id: "over15", label: "Over €15,000" },
    { id: "unknown", label: "We have not defined it yet" },
  ],
  fitAligned: "The range and the budget meet. Francesco calls you to see how to proceed.",
  fitAbove: "The budget covers this range and leaves room for a second process, to discuss on the call.",
  fitUnknown: "The budget is not defined yet: that is what the call is for.",
  fitBelow:
    "Below this threshold we do not start an ERP connection. The guide below covers the problem. The phone number is optional.",
  fitBelowPilot: "The volume you picked sits above the budget. On the lower volume the pilot is this.",
  pilotLabel: "Pilot",
  guideLabel: "Read the guide on this problem",
  contactTitle: "How we reach you",
  name: "Name",
  company: "Company",
  phone: "Phone",
  phoneOptional: "Phone, optional",
  email: "Email, optional",
  emailHint: "If you leave it, we send this estimate.",
  submitCall: "Ask for a call",
  submitKeep: "Send the estimate",
  errorName: "Enter your name.",
  errorCompany: "Enter the company.",
  errorPhone: "Enter a valid phone number.",
  errorEmail: "Enter a valid email, or leave it empty.",
  errorContact: "Leave a phone number or an email.",
  errorSend: "The request did not go through. Try again in a moment, or call.",
  errorNote: "Write at least one sentence.",
  successTitle: "Estimate saved",
  successCall: "Francesco calls you on this number to see how to proceed.",
  successMail: "The summary also goes to this email.",
  successKeep: "Keep this page as a reference. If you left a contact, we write to you.",
  successLocal: "In this local environment the email to Frasma is not sent. The estimate stays on this page.",
  included: {
    ddt: "Delivery-note reading, configuration on your ERP layout, acceptance test and training for one person.",
    quotes: "From the drawing to a time-and-price proposal, with a person confirming before it is sent.",
    job: "Job status, progress and cost, in one view for the office and the shop floor.",
    quality: "Logs and documents to approve, with exceptions visible and one person responsible.",
  },
};

export function quoteCopy(locale: QuoteLocale): QuoteCopy {
  return locale === "en" ? en : it;
}

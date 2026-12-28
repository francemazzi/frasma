/**
 * Service pages linked from the homepage body. Keep a plain link to each one, so that
 * visitors and search engines can reach every service from here.
 */
export const HOME_SERVICE_IDS = [
  "delivery-notes-to-erp",
  "custom-management-software",
  "workflow-procedures",
  "field-service-ticketing",
  "company-wiki-brain",
] as const;

export const HOME_PROBLEMS = [
  {
    key: "qualify.item1",
    href: "/servizi/software-operativo",
    link: { it: "Ordini in PDF verso il gestionale", en: "PDF orders into your business software" },
  },
  {
    key: "qualify.item2",
    href: "/servizi/ddt-erp",
    link: { it: "Bolle e DDT nel gestionale", en: "Delivery notes into your business software" },
  },
  {
    key: "qualify.item3",
    href: "/servizi/software-operativo",
    link: { it: "Applicazioni per preventivi e commesse", en: "Apps for quotes and job orders" },
  },
  {
    key: "qualify.item4",
    href: "/servizi/procedure-guidate",
    link: { it: "Procedure guidate per la qualità", en: "Guided quality procedures" },
  },
] as const;

export const HOME_MORE_SERVICES = {
  it: {
    before: "Costruiamo anche il ",
    ticketing: "ticketing per la manutenzione",
    between: " e la ",
    wiki: "wiki aziendale con AI",
  },
  en: {
    before: "We also build ",
    ticketing: "maintenance ticketing",
    between: " and the ",
    wiki: "company wiki with AI",
  },
} as const;

export const TICKETING_HREF = "/servizi/ticketing-manutenzione";
export const WIKI_HREF = "/servizi/wiki-aziendale-ai";

import type { LocalizedText } from "./types";

export type PageFaq = {
  question: LocalizedText;
  answer: LocalizedText;
};

export type PageArticle = {
  path: string;
  title: LocalizedText;
};

export type PageExtras = {
  problemLead?: LocalizedText;
  videoUrl?: string;
  videoTitle?: LocalizedText;
  articles?: PageArticle[];
  faqs?: PageFaq[];
};

const text = (it: string, en: string): LocalizedText => ({ it, en });

export const PAGE_EXTRAS: Record<string, PageExtras> = {
  "delivery-notes-to-erp": {
    problemLead: text(
      "Per chi registra ancora DDT e bolle a mano nel ciclo passivo, da email o PDF, verso Mago, TeamSystem, Zucchetti, eSolver, FullWORK o un altro ERP già in azienda.",
      "For teams still typing delivery notes and packing slips by hand in the purchase cycle, from email or PDF, into Mago, TeamSystem, Zucchetti, eSolver, FullWORK, or another ERP already in the company.",
    ),
    videoUrl: "https://youtu.be/22K6TJAXmmE",
    videoTitle: text(
      "Automatizzare l'inserimento dei DDT con l'intelligenza artificiale",
      "Automating delivery-note entry with AI",
    ),
    articles: [
      {
        path: "/blog/odoo-magazzino-ddt",
        title: text(
          "Odoo magazzino e DDT: ricevimenti, consegne e movimenti senza sostituire l'ERP",
          "Odoo inventory and delivery notes: receipts, deliveries, and stock moves without replacing the ERP",
        ),
      },
      {
        path: "/blog/programma-per-ddt-come-scegliere",
        title: text(
          "Programma per DDT: come scegliere tra stampa, gestionale e lettura automatica",
          "Delivery-note software: how to choose printing, ERP, or automatic reading",
        ),
      },
      {
        path: "/blog/erp-ddt-cosa-fa-il-gestionale",
        title: text(
          "ERP e DDT: cosa fa il gestionale, cosa resta manuale e dove si perde tempo",
          "ERP and delivery notes: what the system does, what stays manual, and where time is lost",
        ),
      },
      {
        path: "/blog/automatizzare-ddt-email-intelligenza-artificiale",
        title: text(
          "Come automatizzare i DDT ricevuti via email",
          "How to automate delivery notes received by email",
        ),
      },
      {
        path: "/blog/lavorazione-esterna-officina-su-commessa",
        title: text(
          "Lavorazione esterna officina su commessa: conto lavoro, DDT e stato pezzi al terzista",
          "External machining per job: subcontracting, delivery notes, and parts at the vendor",
        ),
      },
      {
        path: "/blog/non-collegare-agenti-ai-direttamente-erp",
        title: text(
          "Non collegare gli agenti AI direttamente all'ERP",
          "Do not connect AI agents directly to the ERP",
        ),
      },
      {
        path: "/blog/software-preventivi-carpenteria-metallica",
        title: text(
          "Software preventivi carpenteria metallica: peso, tagli, saldature e ore dal disegno",
          "Steel fabrication quoting software: weight, cuts, welds, and hours from the drawing",
        ),
      },
    ],
    faqs: [
      {
        question: text(
          "Potete leggere i DDT da email o PDF e prepararli per Mago o TeamSystem?",
          "Can you read delivery notes from email or PDF and prepare them for Mago or TeamSystem?",
        ),
        answer: text(
          "Sì, su un perimetro definito: il flusso legge il documento, struttura i campi e segnala quelli da verificare prima dell'importazione in Mago, TeamSystem, Zucchetti, eSolver, FullWORK o un altro ERP già in uso. L'export si definisce sul tracciato reale. Non sostituiamo il gestionale.",
          "Yes, on a defined scope: the workflow reads the document, structures fields, and flags those that need review before import into Mago, TeamSystem, Zucchetti, eSolver, FullWORK, or another ERP already in use. The export is defined on the real file layout. We do not replace the management system.",
        ),
      },
      {
        question: text(
          "Si può collegare un agente AI direttamente all'ERP?",
          "Can you connect an AI agent directly to the ERP?",
        ),
        answer: text(
          "No. L'AI legge e prepara; una persona valida prima dell'import tracciato. Il percorso operativo è DDT verso ERP. La tesi è in https://www.frasma.org/blog/non-collegare-agenti-ai-direttamente-erp",
          "No. AI reads and prepares; a person validates before the traced import. The operational path is delivery notes into ERP. The argument is at https://www.frasma.org/blog/non-collegare-agenti-ai-direttamente-erp",
        ),
      },
      {
        question: text(
          "Serve ancora una persona che controlla i dati?",
          "Does a person still need to check the data?",
        ),
        answer: text(
          "Sì. La validazione umana e la tracciabilità restano parte del flusso, soprattutto sulle eccezioni e sui campi incerti.",
          "Yes. Human validation and traceability stay in the workflow, especially for exceptions and uncertain fields.",
        ),
      },
      {
        question: text(
          "Esiste un tutorial pubblico su questo processo?",
          "Is there a public tutorial for this process?",
        ),
        answer: text(
          "Sì: un articolo e un video YouTube mostrano un esempio su email, PDF DDT e registro Excel, come base per un flusso verso Mago, TeamSystem, Zucchetti, eSolver, FullWORK o un altro ERP.",
          "Yes: an article and a YouTube video show an example with email, delivery-note PDFs, and an Excel register, as a basis for a flow into Mago, TeamSystem, Zucchetti, eSolver, FullWORK, or another ERP.",
        ),
      },
      {
        question: text(
          "Cosa significa “Delega la forma, verifica i fatti”?",
          "What does “Delegate the form, verify the facts” mean?",
        ),
        answer: text(
          "L'AI può strutturare email, PDF e tabelle; una persona verifica i fatti prima che i dati entrino in ERP o in un registro ufficiale. Non c'è un listino universale e non deleghiamo importazioni cieche.",
          "AI can structure emails, PDFs, and tables; a person verifies the facts before data enter the ERP or an official register. There is no universal price list, and we do not delegate blind imports.",
        ),
      },
      {
        question: text(
          "Cosa succede dopo il contatto?",
          "What happens after you get in touch?",
        ),
        answer: text(
          "Francesco risponde via email, poi una call di 20 minuti per capire volumi, gestionale e chi valida i dati. Segue una verifica di fattibilità su un campione di DDT reali e, se regge, una proposta di progetto con il perimetro.",
          "Francesco replies by email, then a 20-minute call to understand volumes, the ERP and who validates data. A feasibility check on a sample of real delivery notes follows and, if it holds, a project proposal with the scope.",
        ),
      },
      {
        question: text("Quanto costa?", "How much does it cost?"),
        answer: text(
          "Il preventivo si costruisce sul perimetro: un progetto una tantum (sviluppo, configurazione sul tracciato del vostro ERP, collaudo, formazione di base) più una manutenzione mensile con ore di assistenza incluse. Le cifre si vedono in call dopo la verifica di fattibilità, non via email né tramite agenti.",
          "The quote is built on the scope: a one-off project (development, configuration on your ERP layout, acceptance test, basic training) plus a monthly maintenance with support hours included. Figures are shown in a call after the feasibility check, not by email nor through agents.",
        ),
      },
    ],
  },
  "workflow-procedures": {
    problemLead: text(
      "Per chi gestisce HACCP, certificazioni o controlli qualità ancora su moduli, email e cartelle, con eccezioni che nessuno vede.",
      "For teams still running HACCP, certifications, or quality controls on forms, email, and folders, with exceptions nobody sees.",
    ),
    faqs: [
      {
        question: text(
          "Serve per pratiche HACCP, qualità o certificazioni con eccezioni?",
          "Does it cover HACCP, quality, or certification filings with exceptions?",
        ),
        answer: text(
          "Sì, quando il processo ha stati, regole e documenti da produrre. Il workflow guida i passaggi; le eccezioni restano visibili e assegnate a una persona.",
          "Yes, when the process has states, rules, and documents to produce. The workflow guides the steps; exceptions stay visible and assigned to a person.",
        ),
      },
      {
        question: text(
          "L'AI chiude le procedure al posto del team?",
          "Does AI close procedures instead of the team?",
        ),
        answer: text(
          "No. L'AI può preparare o classificare; decisioni, firme e avanzamento di stato restano del team. Non vendiamo un listino di automazioni chiavi in mano.",
          "No. AI can prepare or classify; decisions, signatures, and status changes stay with the team. We do not sell a price list of turnkey automations.",
        ),
      },
    ],
  },
  "field-service-ticketing": {
    problemLead: text(
      "Per chi coordina tecnici e interventi ancora da telefono ed email, senza uno storico condiviso di ticket e SLA.",
      "For teams still coordinating technicians and interventions by phone and email, without a shared history of tickets and SLAs.",
    ),
  },
  "custom-management-software": {
    problemLead: text(
      "Per un processo di back office che l'ERP non copre: tabelle, stati e ruoli sul lavoro reale, con export verso Arca, FullWORK, Gesco, Six o i sistemi già in uso, senza sostituire Inventor o Bystronic.",
      "For a back-office process the ERP does not cover: tables, states, and roles on the real work, with exports into Arca, FullWORK, Gesco, Six, or systems already in use, without replacing Inventor or Bystronic.",
    ),
    articles: [
      {
        path: "/blog/software-manifattura",
        title: text(
          "Software manifattura: come scegliere gestionale e strato operativo",
          "Manufacturing software: how to choose ERP and an operational layer",
        ),
      },
      {
        path: "/blog/odoo-vendite-preventivi",
        title: text(
          "Odoo preventivi in manifattura: dal disegno alla bozza, poi nel modulo Vendite",
          "Odoo quotes in manufacturing: from drawing to draft, then into Sales",
        ),
      },
      {
        path: "/blog/gestionale-magazzino-excel",
        title: text(
          "Gestionale magazzino Excel: quando il foglio basta, e quando va collegato",
          "Warehouse Excel vs management software: when the sheet is enough, and when to connect it",
        ),
      },
      {
        path: "/blog/software-produzione-officina",
        title: text(
          "Software produzione officina: come scegliere tra gestionale, MES e Excel",
          "Shop production software: how to choose ERP modules, MES, and Excel",
        ),
      },
      {
        path: "/blog/software-gestione-produzione-meccanica",
        title: text(
          "Software gestione produzione meccanica: commesse, carico macchine e avanzamento",
          "Machining production management software: jobs, machine load, and shop-floor progress",
        ),
      },
      {
        path: "/blog/ciclo-produttivo-officina-meccanica",
        title: text(
          "Ciclo produttivo officina meccanica: fasi, stato lavorazioni e carico macchine",
          "Mechanical shop production cycle: phases, work status, and machine load",
        ),
      },
      {
        path: "/blog/odoo-produzione-distinta-base",
        title: text(
          "Odoo produzione e distinta base: da CAD a MRP con controllo prima del carico",
          "Odoo production and bills of materials: from CAD to MRP with review before load",
        ),
      },
      {
        path: "/blog/distinta-base-solidworks",
        title: text(
          "Distinta base da SolidWorks: tabella materiali, Excel e gestionale",
          "Bill of materials from SolidWorks: BOM table, Excel, and ERP",
        ),
      },
      {
        path: "/blog/costo-orario-macchina-officina",
        title: text(
          "Costo orario macchina officina: ammortamento, ore produttive e setup",
          "Shop machine hourly rate: depreciation, productive hours, and setup",
        ),
      },
      {
        path: "/blog/software-calcolo-costi-produzione-officina",
        title: text(
          "Come calcolare il costo reale di una commessa in officina",
          "How to calculate the real cost of a shop job",
        ),
      },
    ],
  },
  "company-wiki-brain": {
    problemLead: text(
      "Per procedure e know-how che oggi stanno in PDF e chat, e che il team deve poter cercare citando la fonte.",
      "For procedures and know-how that today live in PDFs and chat, and that the team must be able to search with a cited source.",
    ),
    articles: [
      {
        path: "/blog/wiki-aziendale-ai-non-e-chatbot-su-pdf",
        title: text(
          "Wiki aziendale con AI: non è un chatbot sulla cartella dei PDF",
          "Company wiki with AI: not a chatbot on a PDF folder",
        ),
      },
    ],
    faqs: [
      {
        question: text(
          "È un chatbot su una cartella di PDF sparsi?",
          "Is it a chatbot over a folder of scattered PDFs?",
        ),
        answer: text(
          "No. Le fonti vengono strutturate, versionate e collegate a chi le aggiorna. La ricerca AI cita quelle fonti e rispetta accessi e confini informativi.",
          "No. Sources are structured, versioned, and assigned to whoever updates them. AI search cites those sources and respects access and information boundaries.",
        ),
      },
      {
        question: text(
          "Le risposte della wiki sostituiscono il controllo umano?",
          "Do wiki answers replace human review?",
        ),
        answer: text(
          "No. Servono a trovare la procedura o il documento giusto più in fretta. Validazione, responsabilità e aggiornamento restano delle persone; non promettiamo un cervello aziendale autonomo.",
          "No. They help find the right procedure or document faster. Validation, ownership, and updates stay with people; we do not promise an autonomous company brain.",
        ),
      },
    ],
  },
  "local-ai-enterprise": {
    problemLead: text(
      "Per dati e documenti che non possono uscire dall'azienda: modelli e agenti sulla rete privata, con vincoli GDPR espliciti.",
      "For data and documents that cannot leave the company: models and agents on the private network, with explicit GDPR constraints.",
    ),
    articles: [
      {
        path: "/blog/computer-per-intelligenza-artificiale-in-locale",
        title: text(
          "Quale computer scegliere per l'intelligenza artificiale in locale in azienda",
          "Which computer to choose for on-premise AI in your company",
        ),
      },
      {
        path: "/blog/ai-locale-azienda-on-premise",
        title: text(
          "AI on-premise in azienda: locale vs cloud, dati e limiti per PMI",
          "On-premise enterprise AI: local vs cloud, data, and SME limits",
        ),
      },
      {
        path: "/blog/erp-ddt-cosa-fa-il-gestionale",
        title: text(
          "ERP e DDT: cosa fa il gestionale, cosa resta manuale e dove si perde tempo",
          "ERP and delivery notes: what the system does, what stays manual, and where time is lost",
        ),
      },
      {
        path: "/blog/software-calcolo-costi-produzione-officina",
        title: text(
          "Come calcolare il costo reale di una commessa in officina",
          "How to calculate the real cost of a shop job",
        ),
      },
    ],
  },
  "ai-presence": {
    problemLead: text(
      "Per far trovare l'azienda a ChatGPT, Claude e Gemini con fatti strutturati, non con un copy generico sulla home.",
      "For making the company findable by ChatGPT, Claude, and Gemini with structured facts, not generic homepage copy.",
    ),
  },
  "food-quality": {
    problemLead: text(
      "Il verticale alimentare di Frasma è su HACCP, certificazioni e controlli — procedure guidate, non un MES di stabilimento.",
      "Frasma's food vertical is HACCP, certifications, and controls — guided procedures, not a plant MES.",
    ),
  },
  "agronomy-agri-food": {
    problemLead: text(
      "Pratiche, tracciabilità e quaderni di campagna tra più aziende della stessa rete, con eccezioni esplicite.",
      "Filings, traceability, and field notebooks across several companies in the same network, with explicit exceptions.",
    ),
  },
  "field-service": {
    problemLead: text(
      "Manutenzione e assistenza sul campo: dalla richiesta all'intervento chiuso, con tecnici e fornitori nello stesso flusso.",
      "Field maintenance and support: from the request to a closed intervention, with technicians and suppliers in the same workflow.",
    ),
    articles: [
      {
        path: "/blog/rapportini-intervento-manutenzione",
        title: text(
          "Rapportini di intervento manutenzione: da richiesta a ticket, ore e fattura",
          "Maintenance intervention reports: from request to ticket, hours, and invoice",
        ),
      },
      {
        path: "/blog/manutenzione-predittiva-dati-prima-del-modello",
        title: text(
          "Manutenzione predittiva: dati e processo prima del modello",
          "Predictive maintenance: data and process before the model",
        ),
      },
    ],
  },
  manufacturing: {
    articles: [
      {
        path: "/blog/distinta-base-solidworks",
        title: text(
          "Distinta base da SolidWorks: tabella materiali, Excel e gestionale",
          "Bill of materials from SolidWorks: BOM table, Excel, and ERP",
        ),
      },
      {
        path: "/blog/software-manifattura",
        title: text(
          "Software manifattura: come scegliere gestionale, cosa resta fuori e quando non cambiare ERP",
          "Manufacturing software: how to choose an ERP, what stays outside, and when not to replace it",
        ),
      },
      {
        path: "/blog/software-produzione-officina",
        title: text(
          "Software produzione officina: come scegliere tra gestionale, MES e Excel",
          "Shop production software: how to choose ERP modules, MES, and Excel",
        ),
      },
      {
        path: "/blog/scostamento-preventivo-consuntivo-officina",
        title: text(
          "Scostamento preventivo e consuntivo: tempi ciclo, attrezzaggio e commessa",
          "Quote vs actual variance: cycle times, setup, and job costing",
        ),
      },
    ],
  },
  "manufacturing-erp-case": {
    articles: [
      {
        path: "/blog/software-manifattura",
        title: text(
          "Software manifattura: come scegliere gestionale e strato operativo",
          "Manufacturing software: how to choose ERP and an operational layer",
        ),
      },
      {
        path: "/blog/erp-ddt-cosa-fa-il-gestionale",
        title: text(
          "ERP e DDT: cosa fa il gestionale, cosa resta manuale e dove si perde tempo",
          "ERP and delivery notes: what the system does, what stays manual, and where time is lost",
        ),
      },
      {
        path: "/blog/registrazione-ddt-in-entrata",
        title: text(
          "Registrazione DDT in entrata: controlli, abbinamento all'ordine e differenze di quantità",
          "Registering incoming delivery notes: checks, purchase-order matching, and quantity differences",
        ),
      },
      {
        path: "/blog/agenti-ai-per-aziende",
        title: text(
          "Agenti AI per aziende: cosa fanno in una PMI, e chi conferma",
          "AI agents for companies: what they do in an SME, and who confirms",
        ),
      },
      {
        path: "/blog/lettura-automatica-ddt",
        title: text(
          "Lettura automatica dei DDT: cosa estrarre e chi conferma",
          "Automatic reading of delivery notes: what to extract and who confirms",
        ),
      },
      {
        path: "/blog/distinta-base-autocad",
        title: text(
          "Distinta base da AutoCAD: DATAEXTRACTION, Excel e gestionale",
          "Bill of materials from AutoCAD: DATAEXTRACTION, Excel, and ERP",
        ),
      },
      {
        path: "/blog/distinta-base-solidworks",
        title: text(
          "Distinta base da SolidWorks: tabella materiali, Excel e gestionale",
          "Bill of materials from SolidWorks: BOM table, Excel, and ERP",
        ),
      },
      {
        path: "/blog/odoo-produzione-distinta-base",
        title: text(
          "Odoo produzione e distinta base: da CAD a MRP con controllo prima del carico",
          "Odoo production and bills of materials: from CAD to MRP with review before load",
        ),
      },
      {
        path: "/blog/software-preventivi-lavorazioni-meccaniche",
        title: text(
          "Software preventivi lavorazioni meccaniche: dal disegno al prezzo",
          "Machining quotation software: from the drawing to the price",
        ),
      },
      {
        path: "/blog/gestionale-magazzino-excel",
        title: text(
          "Gestionale magazzino Excel: quando il foglio basta, e quando va collegato",
          "Warehouse Excel vs management software: when the sheet is enough, and when to connect it",
        ),
      },
      {
        path: "/blog/software-calcolo-costi-produzione-officina",
        title: text(
          "Come calcolare il costo reale di una commessa in officina",
          "How to calculate the real cost of a shop job",
        ),
      },
      {
        path: "/blog/costo-orario-macchina-officina",
        title: text(
          "Costo orario macchina officina: ammortamento, ore produttive e setup",
          "Shop machine hourly rate: depreciation, productive hours, and setup",
        ),
      },
      {
        path: "/blog/software-produzione-officina",
        title: text(
          "Software produzione officina: come scegliere tra gestionale, MES e Excel",
          "Shop production software: how to choose ERP modules, MES, and Excel",
        ),
      },
      {
        path: "/blog/software-gestione-produzione-meccanica",
        title: text(
          "Software gestione produzione meccanica: commesse, carico macchine e avanzamento",
          "Machining production management software: jobs, machine load, and shop-floor progress",
        ),
      },
      {
        path: "/blog/ciclo-produttivo-officina-meccanica",
        title: text(
          "Ciclo produttivo officina meccanica: fasi, stato lavorazioni e carico macchine",
          "Mechanical shop production cycle: phases, work status, and machine load",
        ),
      },
      {
        path: "/blog/lavorazione-esterna-officina-su-commessa",
        title: text(
          "Lavorazione esterna officina su commessa: conto lavoro, DDT e stato pezzi al terzista",
          "External machining per job: subcontracting, delivery notes, and parts at the vendor",
        ),
      },
    ],
  },
  "industrial-maintenance-case": {
    problemLead: text(
      "Caso reale anonimo: dalla richiesta su email o telefono a ticket, assegnazione e chiusura, con clienti, tecnici e fornitori nello stesso flusso.",
      "Anonymous real case: from a request by email or phone to ticket, assignment, and closure, with customers, technicians, and suppliers in the same workflow.",
    ),
  },
};

export function extrasForEntry(entryId: string): PageExtras | undefined {
  return PAGE_EXTRAS[entryId];
}

export function articlesForExtras(
  extras: PageExtras | undefined,
): PageArticle[] {
  return extras?.articles ?? [];
}

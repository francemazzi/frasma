/** Scripted content of the homepage prototype. Every name and number is invented. */

export type ScriptEvent =
  | { kind: "message"; from: string; text: string; file?: boolean }
  | { kind: "work"; steps: { label: string; marks: string[] }[] }
  | { kind: "say"; text: string }
  | { kind: "table"; head: string[]; rows: { cells: string[]; mark?: string }[]; flag: number }
  | { kind: "approval"; question: string; options: { label: string; then: ScriptEvent[] }[] }
  | { kind: "draft"; title: string; text: string }
  | { kind: "done"; text: string }
  | { kind: "unknown" };

export type SourceDoc = {
  name: string;
  from: string;
  title: string;
  lines: { text: string; value?: string; mark?: string }[];
};

export type Job = {
  id: string;
  area: string;
  title: string;
  doc: SourceDoc;
  events: ScriptEvent[];
  questions: { q: string; a: string }[];
};

type Script = {
  ui: Record<
    | "region" | "company" | "jobs" | "source" | "openSource" | "closeSource" | "pause" | "play"
    | "running" | "waiting" | "done" | "todo" | "you" | "steps" | "approvedYou" | "approvedAuto"
    | "ask" | "send" | "note" | "unknown" | "unknownLink" | "log" | "suggestions",
    string
  >;
  jobs: Job[];
};

const it: Script = {
  ui: {
    region: "Prototipo Frasma",
    company: "Officina Esempio",
    jobs: "Lavori di oggi",
    source: "Documento di partenza",
    openSource: "Apri il documento",
    closeSource: "Chiudi il documento",
    pause: "Metti in pausa",
    play: "Fai girare da solo",
    running: "in corso",
    waiting: "da approvare",
    done: "completato",
    todo: "da iniziare",
    you: "Tu",
    steps: "passaggi completati",
    approvedYou: "Approvato da te.",
    approvedAuto: "Approvato da Giulia.",
    ask: "Fai una domanda su questo lavoro",
    send: "Invia la domanda",
    note: "Esempio con dati inventati, provalo pure: non viene inviato nulla. Il tuo lo costruiamo sui tuoi documenti e sul gestionale che usi già.",
    unknown: "In questo prototipo rispondo solo alle domande suggerite qui sotto. Per parlare dei tuoi documenti,",
    unknownLink: "raccontami un processo",
    log: "Conversazione",
    suggestions: "Domande suggerite",
  },
  jobs: [
    {
      id: "bolla",
      area: "Acquisti",
      title: "Bolla 1842, Acciai Lombardi",
      doc: {
        name: "Bolla 1842.pdf",
        from: "Acciai Lombardi S.p.A.",
        title: "Documento di trasporto 1842",
        lines: [
          { text: "Data", value: "12/05/2026", mark: "testa" },
          { text: "Vostro ordine", value: "376", mark: "ordine" },
          { text: "Lamiera zincata 3 mm", value: "1.200 kg", mark: "r0" },
          { text: "Lamiera inox 2 mm", value: "640 kg", mark: "r1" },
          { text: "Tubo quadro 40 × 40", value: "48 pz", mark: "r2" },
        ],
      },
      events: [
        { kind: "message", from: "Marco, magazzino", text: "È arrivata la bolla di Acciai Lombardi. La confronti con l’ordine 376?", file: true },
        {
          kind: "work",
          steps: [
            { label: "Leggo la bolla", marks: ["testa"] },
            { label: "Cerco l’ordine 376 nel gestionale", marks: ["ordine"] },
            { label: "Confronto le tre righe", marks: ["r0", "r1", "r2"] },
          ],
        },
        { kind: "say", text: "Due righe su tre coincidono. Di lamiera inox ne sono arrivati 40 kg in più." },
        {
          kind: "table",
          head: ["Articolo", "Bolla", "Ordine"],
          rows: [
            { cells: ["Lamiera zincata 3 mm", "1.200 kg", "1.200 kg"], mark: "r0" },
            { cells: ["Lamiera inox 2 mm", "640 kg", "600 kg"], mark: "r1" },
            { cells: ["Tubo quadro 40 × 40", "48 pz", "48 pz"], mark: "r2" },
          ],
          flag: 1,
        },
        {
          kind: "approval",
          question: "Quale quantità registro per la lamiera inox?",
          options: [
            { label: "Registra 640 kg", then: [{ kind: "done", text: "Bolla 1842 registrata nel gestionale con 640 kg." }] },
            {
              label: "Registra 600 kg",
              then: [
                { kind: "done", text: "Bolla 1842 registrata con 600 kg. Gli altri 40 kg restano segnati come contestati." },
                {
                  kind: "draft",
                  title: "Bozza per Acciai Lombardi, non inviata",
                  text: "Buongiorno, sulla bolla 1842 risultano 640 kg di lamiera inox 2 mm. Nell’ordine 376 erano 600 kg. Come gestiamo i 40 kg in più?",
                },
              ],
            },
          ],
        },
      ],
      questions: [
        { q: "Perché hai segnalato la lamiera inox?", a: "Sulla bolla sono 640 kg, nell’ordine 376 erano 600 kg. La differenza supera la tolleranza del 2% scelta dall’azienda." },
        { q: "Cosa resta salvato?", a: "La bolla originale, il confronto con l’ordine, la quantità scelta e il nome di chi ha approvato." },
      ],
    },
    {
      id: "ordine",
      area: "Vendite",
      title: "Ordine via email, Rossi Impianti",
      doc: {
        name: "Email di Rossi Impianti",
        from: "Rossi Impianti S.r.l.",
        title: "Conferma ordine",
        lines: [
          { text: "Staffe ST-40", value: "20 pz", mark: "r0" },
          { text: "Piastre PB-12", value: "12 pz", mark: "r1" },
          { text: "Consegna entro", value: "18/05/2026", mark: "consegna" },
        ],
      },
      events: [
        { kind: "message", from: "Email da Rossi Impianti", text: "Buongiorno, confermo 20 staffe ST-40 e 12 piastre PB-12. Consegna entro il 18 maggio. Grazie.", file: true },
        {
          kind: "work",
          steps: [
            { label: "Leggo l’email", marks: ["r0", "r1", "consegna"] },
            { label: "Cerco i codici nel listino", marks: ["r0", "r1"] },
            { label: "Preparo l’ordine cliente", marks: ["consegna"] },
          ],
        },
        { kind: "say", text: "L’ordine è quasi pronto. Il codice PB-12 non esiste nel listino: il più vicino è PB-120." },
        {
          kind: "table",
          head: ["Richiesto", "A listino", "Quantità"],
          rows: [
            { cells: ["ST-40", "ST-40", "20 pz"], mark: "r0" },
            { cells: ["PB-12", "PB-120", "12 pz"], mark: "r1" },
          ],
          flag: 1,
        },
        {
          kind: "approval",
          question: "Uso PB-120 per le 12 piastre?",
          options: [
            { label: "Usa PB-120", then: [{ kind: "done", text: "Ordine cliente 511 inserito nel gestionale, consegna 18 maggio." }] },
            {
              label: "Chiedi al cliente",
              then: [
                { kind: "done", text: "Ordine cliente 511 in attesa. La riga delle piastre è sospesa." },
                { kind: "draft", title: "Bozza per Rossi Impianti, non inviata", text: "Buongiorno, per le 12 piastre intende il codice PB-120? Appena conferma, completiamo l’ordine." },
              ],
            },
          ],
        },
      ],
      questions: [
        { q: "Da dove viene il codice PB-120?", a: "Dal listino in uso. È l’unico codice che comincia con PB-12." },
        { q: "Quando va consegnato?", a: "Entro il 18 maggio, come scritto nell’email del cliente." },
      ],
    },
    {
      id: "preventivo",
      area: "Preventivi",
      title: "Preventivo per 50 carter inox",
      doc: {
        name: "Scheda carter.pdf",
        from: "Ufficio tecnico",
        title: "Carter di protezione",
        lines: [
          { text: "Quantità", value: "50 pz", mark: "qta" },
          { text: "Materiale", value: "Inox 2 mm", mark: "mat" },
          { text: "Peso al pezzo", value: "3,2 kg", mark: "mat" },
          { text: "Pieghe al pezzo", value: "4", mark: "pieghe" },
          { text: "Saldatura totale", value: "5 ore", mark: "sald" },
        ],
      },
      events: [
        { kind: "message", from: "Luca, ufficio tecnico", text: "Mi prepari il preventivo per 50 carter in inox? Le misure sono nella scheda.", file: true },
        {
          kind: "work",
          steps: [
            { label: "Leggo la scheda tecnica", marks: ["qta", "mat"] },
            { label: "Prendo i prezzi dal listino", marks: ["mat"] },
            { label: "Calcolo le lavorazioni", marks: ["pieghe", "sald"] },
          ],
        },
        { kind: "say", text: "Il totale è 1.150 €. Il prezzo dell’inox a listino però è fermo da più di 60 giorni." },
        {
          kind: "table",
          head: ["Voce", "Calcolo", "Importo"],
          rows: [
            { cells: ["Materiale", "160 kg × 4,50 €", "720 €"], mark: "mat" },
            { cells: ["Piegatura", "200 × 1,20 €", "240 €"], mark: "pieghe" },
            { cells: ["Saldatura", "5 h × 38 €", "190 €"], mark: "sald" },
          ],
          flag: 0,
        },
        {
          kind: "approval",
          question: "Quale prezzo uso per l’inox?",
          options: [
            { label: "Tieni 4,50 € al kg", then: [{ kind: "done", text: "Preventivo 88 salvato in bozza: 1.150 €, cioè 23 € al pezzo." }] },
            { label: "Passa a 4,80 € al kg", then: [{ kind: "done", text: "Preventivo 88 ricalcolato e salvato in bozza: 1.198 €, cioè 23,96 € al pezzo." }] },
          ],
        },
      ],
      questions: [
        { q: "Come hai calcolato il materiale?", a: "50 pezzi da 3,2 kg fanno 160 kg. Li moltiplico per il prezzo al kg." },
        { q: "Lo mandi tu al cliente?", a: "No. Resta in bozza finché una persona non lo controlla e lo invia." },
      ],
    },
    {
      id: "reclamo",
      area: "Qualità",
      title: "Reclamo sui fori, Bianchi Macchine",
      doc: {
        name: "Email di Bianchi Macchine",
        from: "Bianchi Macchine S.n.c.",
        title: "Segnalazione fori fuori misura",
        lines: [
          { text: "Lotto", value: "L-208", mark: "lotto" },
          { text: "Pezzi con difetto", value: "8", mark: "pezzi" },
          { text: "Foro misurato", value: "8,5 mm", mark: "foro" },
          { text: "Foro richiesto", value: "8 mm", mark: "foro" },
        ],
      },
      events: [
        { kind: "message", from: "Email da Bianchi Macchine", text: "Negli 8 pezzi ricevuti del lotto L-208 i fori sono da 8,5 mm invece di 8 mm.", file: true },
        {
          kind: "work",
          steps: [
            { label: "Leggo la segnalazione", marks: ["pezzi", "foro"] },
            { label: "Cerco il lotto L-208", marks: ["lotto"] },
            { label: "Recupero il controllo finale", marks: ["foro"] },
          ],
        },
        { kind: "say", text: "Il lotto è di 40 pezzi: 8 consegnati, 32 ancora in magazzino. Al controllo finale ne sono stati misurati solo 5." },
        {
          kind: "table",
          head: ["Lotto L-208", "Pezzi", "Foro"],
          rows: [
            { cells: ["Controllo finale", "5", "8 mm"], mark: "lotto" },
            { cells: ["Segnalati dal cliente", "8", "8,5 mm"], mark: "pezzi" },
            { cells: ["In magazzino", "32", "da misurare"], mark: "lotto" },
          ],
          flag: 2,
        },
        {
          kind: "approval",
          question: "Apro la non conformità e blocco i 32 pezzi?",
          options: [
            { label: "Apri e blocca i pezzi", then: [{ kind: "done", text: "Non conformità 27 aperta. I 32 pezzi sono bloccati in attesa di misura." }] },
            { label: "Apri senza bloccare", then: [{ kind: "done", text: "Non conformità 27 aperta. I 32 pezzi restano disponibili e il rischio è annotato nella scheda." }] },
          ],
        },
      ],
      questions: [
        { q: "Perché bloccare i pezzi in magazzino?", a: "Vengono dallo stesso lotto e nessuno ha ancora misurato quei fori." },
        { q: "Il cliente riceve una risposta?", a: "Solo quando una persona la scrive o approva una bozza. Da qui non parte nulla in automatico." },
      ],
    },
  ],
};

const en: Script = {
  ui: {
    region: "Frasma prototype",
    company: "Officina Esempio",
    jobs: "Today’s work",
    source: "Source document",
    openSource: "Open the document",
    closeSource: "Close the document",
    pause: "Pause",
    play: "Let it run",
    running: "in progress",
    waiting: "needs approval",
    done: "completed",
    todo: "not started",
    you: "You",
    steps: "steps completed",
    approvedYou: "Approved by you.",
    approvedAuto: "Approved by Giulia.",
    ask: "Ask a question about this job",
    send: "Send the question",
    note: "An example with made-up data, feel free to try it: nothing is sent. We build yours around your documents and the business software you already use.",
    unknown: "In this prototype I only answer the suggested questions below. To talk about your own documents,",
    unknownLink: "tell me about a process",
    log: "Conversation",
    suggestions: "Suggested questions",
  },
  jobs: [
    {
      id: "bolla",
      area: "Purchasing",
      title: "Delivery note 1842, Acciai Lombardi",
      doc: {
        name: "Delivery note 1842.pdf",
        from: "Acciai Lombardi S.p.A.",
        title: "Delivery note 1842",
        lines: [
          { text: "Date", value: "12/05/2026", mark: "testa" },
          { text: "Your order", value: "376", mark: "ordine" },
          { text: "Galvanised sheet 3 mm", value: "1,200 kg", mark: "r0" },
          { text: "Stainless sheet 2 mm", value: "640 kg", mark: "r1" },
          { text: "Square tube 40 × 40", value: "48 pcs", mark: "r2" },
        ],
      },
      events: [
        { kind: "message", from: "Marco, warehouse", text: "The Acciai Lombardi delivery note is here. Can you check it against order 376?", file: true },
        {
          kind: "work",
          steps: [
            { label: "Reading the delivery note", marks: ["testa"] },
            { label: "Finding order 376 in the ERP", marks: ["ordine"] },
            { label: "Comparing the three lines", marks: ["r0", "r1", "r2"] },
          ],
        },
        { kind: "say", text: "Two of three lines match. The stainless sheet is 40 kg over." },
        {
          kind: "table",
          head: ["Item", "Note", "Order"],
          rows: [
            { cells: ["Galvanised sheet 3 mm", "1,200 kg", "1,200 kg"], mark: "r0" },
            { cells: ["Stainless sheet 2 mm", "640 kg", "600 kg"], mark: "r1" },
            { cells: ["Square tube 40 × 40", "48 pcs", "48 pcs"], mark: "r2" },
          ],
          flag: 1,
        },
        {
          kind: "approval",
          question: "Which quantity should I record for the stainless sheet?",
          options: [
            { label: "Record 640 kg", then: [{ kind: "done", text: "Delivery note 1842 recorded in the ERP with 640 kg." }] },
            {
              label: "Record 600 kg",
              then: [
                { kind: "done", text: "Delivery note 1842 recorded with 600 kg. The other 40 kg are marked as disputed." },
                {
                  kind: "draft",
                  title: "Draft for Acciai Lombardi, not sent",
                  text: "Hello, delivery note 1842 lists 640 kg of 2 mm stainless sheet. Order 376 was for 600 kg. How should we handle the extra 40 kg?",
                },
              ],
            },
          ],
        },
      ],
      questions: [
        { q: "Why did you flag the stainless sheet?", a: "The note says 640 kg and order 376 says 600 kg. The difference is above the 2% tolerance the company chose." },
        { q: "What is kept on file?", a: "The original note, the comparison with the order, the chosen quantity and the name of who approved it." },
      ],
    },
    {
      id: "ordine",
      area: "Sales",
      title: "Email order, Rossi Impianti",
      doc: {
        name: "Email from Rossi Impianti",
        from: "Rossi Impianti S.r.l.",
        title: "Order confirmation",
        lines: [
          { text: "ST-40 brackets", value: "20 pcs", mark: "r0" },
          { text: "PB-12 plates", value: "12 pcs", mark: "r1" },
          { text: "Deliver by", value: "18/05/2026", mark: "consegna" },
        ],
      },
      events: [
        { kind: "message", from: "Email from Rossi Impianti", text: "Hello, I confirm 20 ST-40 brackets and 12 PB-12 plates. Delivery by 18 May. Thank you.", file: true },
        {
          kind: "work",
          steps: [
            { label: "Reading the email", marks: ["r0", "r1", "consegna"] },
            { label: "Finding the codes in the price list", marks: ["r0", "r1"] },
            { label: "Preparing the customer order", marks: ["consegna"] },
          ],
        },
        { kind: "say", text: "The order is almost ready. Code PB-12 is not in the price list: the closest is PB-120." },
        {
          kind: "table",
          head: ["Requested", "Price list", "Quantity"],
          rows: [
            { cells: ["ST-40", "ST-40", "20 pcs"], mark: "r0" },
            { cells: ["PB-12", "PB-120", "12 pcs"], mark: "r1" },
          ],
          flag: 1,
        },
        {
          kind: "approval",
          question: "Should I use PB-120 for the 12 plates?",
          options: [
            { label: "Use PB-120", then: [{ kind: "done", text: "Customer order 511 entered in the ERP, delivery 18 May." }] },
            {
              label: "Ask the customer",
              then: [
                { kind: "done", text: "Customer order 511 is on hold. The plates line is suspended." },
                { kind: "draft", title: "Draft for Rossi Impianti, not sent", text: "Hello, for the 12 plates do you mean code PB-120? Once you confirm, we will complete the order." },
              ],
            },
          ],
        },
      ],
      questions: [
        { q: "Where does code PB-120 come from?", a: "From the current price list. It is the only code starting with PB-12." },
        { q: "When is delivery due?", a: "By 18 May, as written in the customer’s email." },
      ],
    },
    {
      id: "preventivo",
      area: "Quotes",
      title: "Quote for 50 stainless guards",
      doc: {
        name: "Guard sheet.pdf",
        from: "Technical office",
        title: "Protective guard",
        lines: [
          { text: "Quantity", value: "50 pcs", mark: "qta" },
          { text: "Material", value: "Stainless 2 mm", mark: "mat" },
          { text: "Weight each", value: "3.2 kg", mark: "mat" },
          { text: "Bends each", value: "4", mark: "pieghe" },
          { text: "Total welding", value: "5 hours", mark: "sald" },
        ],
      },
      events: [
        { kind: "message", from: "Luca, technical office", text: "Can you prepare the quote for 50 stainless guards? The measurements are in the sheet.", file: true },
        {
          kind: "work",
          steps: [
            { label: "Reading the technical sheet", marks: ["qta", "mat"] },
            { label: "Taking prices from the price list", marks: ["mat"] },
            { label: "Calculating the work", marks: ["pieghe", "sald"] },
          ],
        },
        { kind: "say", text: "The total is €1,150. The stainless price in the list has not changed for over 60 days, though." },
        {
          kind: "table",
          head: ["Item", "Calculation", "Amount"],
          rows: [
            { cells: ["Material", "160 kg × €4.50", "€720"], mark: "mat" },
            { cells: ["Bending", "200 × €1.20", "€240"], mark: "pieghe" },
            { cells: ["Welding", "5 h × €38", "€190"], mark: "sald" },
          ],
          flag: 0,
        },
        {
          kind: "approval",
          question: "Which stainless price should I use?",
          options: [
            { label: "Keep €4.50 per kg", then: [{ kind: "done", text: "Quote 88 saved as a draft: €1,150, or €23 each." }] },
            { label: "Change to €4.80 per kg", then: [{ kind: "done", text: "Quote 88 recalculated and saved as a draft: €1,198, or €23.96 each." }] },
          ],
        },
      ],
      questions: [
        { q: "How did you calculate the material?", a: "50 pieces at 3.2 kg make 160 kg. I multiply that by the price per kg." },
        { q: "Do you send it to the customer?", a: "No. It stays a draft until a person checks it and sends it." },
      ],
    },
    {
      id: "reclamo",
      area: "Quality",
      title: "Hole size complaint, Bianchi Macchine",
      doc: {
        name: "Email from Bianchi Macchine",
        from: "Bianchi Macchine S.n.c.",
        title: "Holes out of size",
        lines: [
          { text: "Batch", value: "L-208", mark: "lotto" },
          { text: "Faulty pieces", value: "8", mark: "pezzi" },
          { text: "Measured hole", value: "8.5 mm", mark: "foro" },
          { text: "Required hole", value: "8 mm", mark: "foro" },
        ],
      },
      events: [
        { kind: "message", from: "Email from Bianchi Macchine", text: "In the 8 pieces we received from batch L-208 the holes are 8.5 mm instead of 8 mm.", file: true },
        {
          kind: "work",
          steps: [
            { label: "Reading the report", marks: ["pezzi", "foro"] },
            { label: "Finding batch L-208", marks: ["lotto"] },
            { label: "Retrieving the final inspection", marks: ["foro"] },
          ],
        },
        { kind: "say", text: "The batch has 40 pieces: 8 delivered, 32 still in stock. Only 5 were measured at final inspection." },
        {
          kind: "table",
          head: ["Batch L-208", "Pieces", "Hole"],
          rows: [
            { cells: ["Final inspection", "5", "8 mm"], mark: "lotto" },
            { cells: ["Reported by customer", "8", "8.5 mm"], mark: "pezzi" },
            { cells: ["In stock", "32", "to measure"], mark: "lotto" },
          ],
          flag: 2,
        },
        {
          kind: "approval",
          question: "Should I open the non-conformity and block the 32 pieces?",
          options: [
            { label: "Open and block", then: [{ kind: "done", text: "Non-conformity 27 opened. The 32 pieces are blocked until measured." }] },
            { label: "Open without blocking", then: [{ kind: "done", text: "Non-conformity 27 opened. The 32 pieces stay available and the risk is noted on file." }] },
          ],
        },
      ],
      questions: [
        { q: "Why block the pieces in stock?", a: "They come from the same batch and nobody has measured those holes yet." },
        { q: "Does the customer get a reply?", a: "Only when a person writes one or approves a draft. Nothing goes out from here on its own." },
      ],
    },
  ],
};

export const PROTOTYPE_SCRIPT = { it, en } as const;

---
slug: software-manifattura
title: "Software manifattura: come scegliere gestionale, cosa resta fuori e quando non cambiare ERP"
seoTitle: "Software manifattura: gestionale produzione e PMI | Frasma"
seoDescription: "Software per aziende manifatturiere: cosa fa l'ERP, cosa resta in CAD, Excel e documenti, domande prima di cambiare gestionale e quando serve uno strato operativo con conferma umana."
excerpt: "Chi cerca software manifattura di solito confronta gestionali. Prima serve capire cosa registra l'ERP, cosa resta fuori, e se manca un flusso tra ufficio tecnico e produzione."
coverImage: /images/blog/cover-software-manifattura.png
publishedAt: "2026-12-01"
updatedAt: "2026-12-01"
tags:
  - intelligenza-artificiale
  - manifattura
  - erp
  - excel
status: published
---

Il gestionale funziona. Magazzino, ordini e fatture ci sono. Eppure ogni settimana qualcuno ricopia distinte su Excel, chiede lo stato commessa in corridoio, apre tre PDF per un preventivo, registra a mano un DDT che è già arrivato via email.

Chi digita **software manifattura**, **software per le aziende manifatturiere**, **software gestionale produzione manifatturiera** o **software gestionale per imprese manifatturiere** di solito sta confrontando programmi. La domanda giusta parte da un altro punto: **dove si rompe il flusso** tra commerciale, ufficio tecnico, acquisti, magazzino e produzione, e se serve un nuovo ERP o qualcosa che lavori **accanto** a quello che già usate.

Questa guida è sulla **scelta**. Non ripete la presentazione di offerta: per problemi tipici, aree di intervento e il modo in cui Frasma lavora in manifattura c'è la pagina dedicata [software operativo per aziende manifatturiere](/manifattura). Qui si distingue gestionale, documenti, fogli condivisi e automazioni con persona che conferma.

## Cosa si intende per software manifattura (in una PMI)

La query è larga. In azienda il lavoro è più stretto.

In una PMI manifatturiera «software» può voler dire:

- l'**ERP** o gestionale già in uso (Mago, TeamSystem, Zucchetti, eSolver, FullWORK, Odoo, Enterprise manufacturing, altro);
- un **CAD** o un sistema tecnico (Inventor, SolidWorks, AutoCAD, CAM, nesting);
- **fogli Excel** che tengono insieme reparti;
- un **MES** o un modulo di produzione venduto dal fornitore del gestionale;
- un **percorso documentale** (DDT, certificazioni, schede, RFQ);
- uno **strato operativo** che prepara dati e propone, poi una persona conferma e il gestionale registra.

Non è un unico programma che fa tutto. È una mappa di strumenti con confini chiari.

Tre guide sorelle, se il problema è già più stretto:

- officina tornitura e fresatura, commesse e carico macchine: [software gestione produzione meccanica](/blog/software-gestione-produzione-meccanica);
- magazzino che vive ancora su foglio: [gestionale magazzino Excel](/blog/gestionale-magazzino-excel);
- preventivo da disegno meccanico (PDF, DXF, STEP): [software preventivi lavorazioni meccaniche](/blog/software-preventivi-lavorazioni-meccaniche).

Se invece il dubbio è solo «cosa fa il gestionale con le bolle», partite da [ERP e DDT](/blog/erp-ddt-cosa-fa-il-gestionale).

## Cosa fa il gestionale (ERP) e cosa resta fuori

L'ERP in manifattura è il **sistema di registrazione**. Ordine cliente, ordine fornitore, magazzino, fatture, contabilità, a volte distinte e ordini di produzione se il modulo c'è ed è usato.

Fa bene ciò che è **strutturato**: codici articolo, movimenti, numerazioni, listini, stati contabili.

Resta fuori, quasi sempre:

### CAD e disegno

Il file tecnico non è il gestionale. Il modello 3D, il disegno 2D, il CAM restano nei loro ambienti. La **distinta** può nascere dal disegno, ma qualcuno la chiude, la versiona e decide cosa importare. Da AutoCAD il percorso tipico è diverso da un solo click in ERP: vedi [distinta base da AutoCAD](/blog/distinta-base-autocad). Odoo Manufacturing, se lo usate, ha la sua logica MRP: [Odoo produzione e distinta base](/blog/odoo-produzione-distinta-base).

### Preventivo da tecnica

Il preventivo al cliente non è «listino × quantità» per ogni commessa. Spesso si costruisce da tempi, materiale, cicli, lavorazioni esterne. Il gestionale **registra** l'offerta chiusa; la bozza nasce prima, tra tecnico e commerciale. In Odoo Vendite il passo è simile: [Odoo preventivi](/blog/odoo-vendite-preventivi).

### Excel tra uffici

Excel usato come **ponte** tra ERP, ufficio tecnico e produzione non è un errore di gioventù. È dove vivono carico reparto, RFQ, avanzamento commessa, controlli che il gestionale non mostra in quel modo. Il punto non è «abolire Excel», ma capire quando il foglio è **registro di lavoro** e quando serve **export verso l'ERP** dopo conferma, come in [gestionale magazzino Excel](/blog/gestionale-magazzino-excel).

### Documenti come il DDT

Il DDT (e in genere PDF da fornitori o verso clienti) non si sostituisce con l'ERP. Il gestionale registra **effetti**: carico, evasione ordine, giacenza, riferimento fattura. Contare colli, mappare codici fornitore, decidere su una differenza resta umano. La mappa è in [ERP e DDT](/blog/erp-ddt-cosa-fa-il-gestionale); l'automazione con lettura e registro prima dell'import è nei post su email, lettura e registrazione in entrata.

Confondere questi pezzi porta a due acquisti sbagliati: un ERP nuovo «perché non fa il preventivo da PDF», oppure un modulo produzione che nessuno in reparto apre.

## Domande da porsi prima di cambiare gestionale

Cambiare ERP è un progetto lungo. Prima di una demo comparativa, vale la pena rispondere a poche domande sul **processo reale**:

1. **Dove nasce il ritardo?** Preventivo, distinta, acquisti, magazzino, sequenza in produzione, documenti, consuntivo?
2. **Quante volte lo stesso dato si scrive?** Ordine in gestionale, commessa su Excel, avanzamento a voce, DDT ricopiato?
3. **Chi tiene insieme il flusso quando funziona?** Se la risposta è «due persone precise», il problema può essere tracciabilità e handoff, non solo software.
4. **Il modulo che avete già (produzione, MRP, vendite) è configurato e usato?** Spesso il gestionale ha la funzione ma il reparto lavora altrove.
5. **Quali integrazioni sono obbligatorie?** Export verso il tracciato reale del vostro ERP, non un CSV inventato.
6. **Cosa deve restare invariato?** CAD, macchine, numerazioni fiscali, ruoli che non volete spostare.

Se il collo di bottiglia è **solo officina meccanica** (cicli, carico macchine, avanzamento tornitura/fresatura), la guida specifica è [software gestione produzione meccanica](/blog/software-gestione-produzione-meccanica). Se è **margine e costo pezzo**, è [software calcolo costi produzione officina](/blog/software-calcolo-costi-produzione-officina). Questo articolo resta sulla **manifattura in generale**: più reparti, più documenti, più passaggi tra sistemi.

## Sostituire l'ERP oppure aggiungere uno strato operativo

Non sempre serve un nuovo gestionale. Spesso serve uno **strato operativo** sul processo che oggi passa da mail, PDF ed Excel:

- legge o riceve il documento;
- struttura campi controllabili;
- segnala eccezioni visibili;
- una **persona conferma**;
- poi **export sul tracciato reale** verso l'ERP già in uso.

È lo stesso schema descritto su [Frasma per la manifattura](/manifattura): non si sostituiscono ERP né CAD; si collegano ufficio tecnico, acquisti e produzione senza un secondo cervello contabile.

Quando ha senso lo strato invece del cambio ERP:

- il gestionale registra bene ma **manca il passaggio** tra tecnico e commerciale, o tra magazzino e produzione;
- i dati tecnici arrivano in PDF o DWG e finiscono su fogli prima dell'anagrafica;
- RFQ e richieste fornitori vivono in mail senza stato;
- avanzamento commessa non è nello schermo che guarda chi produce.

Quando ha più senso valutare ERP nuovo o modulo grande:

- anagrafica articoli e magazzino non sono affidabili;
- non ci sono codici, unità di misura e depositi coerenti;
- la contabilità e il ciclo ordine-fattura sono il vero blocco.

In mezzo c'è spesso Odoo o altri gestionali già scelti: articoli dedicati su [magazzino e DDT](/blog/odoo-magazzino-ddt), [vendite e preventivi](/blog/odoo-vendite-preventivi) e [produzione e distinta](/blog/odoo-produzione-distinta-base) spiegano **dove** finisce Odoo, non sostituiscono la scelta di processo di questa guida.

[Confronta il tuo flusso con i casi tipici in manifattura](/manifattura)

## Agenti AI: proposta, eccezione visibile, conferma umana

Negli ultimi mesi molte ricerche includono «AI» nel software manifattura. In Frasma l'AI non scrive nel gestionale da sola.

Un agente utile in PMI **prepara** il lavoro: legge email o PDF, propone righe, distinte o registrazioni, mette in evidenza ciò che non torna. Una persona conferma. Poi arriva l'import tracciato, come per i DDT e per i preventivi da documento.

La mappa generale sta in [agenti AI per aziende](/blog/agenti-ai-per-aziende). Il confine con l'ERP è esplicito in [non collegare gli agenti AI direttamente all'ERP](/blog/non-collegare-agenti-ai-direttamente-erp): delega la forma, verifica i fatti.

Esempi di ambito (non promesse di risultato):

- DDT in entrata: lettura, registro, eccezioni, poi magazzino;
- preventivo: bozza da dati tecnici e listini, poi modulo vendite;
- distinta: estrazione da disegno o tabella, poi controllo umano prima dell'anagrafica.

Se il fornitore vi propone «l'agente che aggiorna Mago in autonomia», chiedete dove si fermano errore, audit e responsabilità. Il gestionale resta il libro mastro operativo.

## Come scegliere, senza lista preconfezionata

Non c'è un nome prodotto unico per tutte le PMI manifatturiere. C'è un ordine di verifica:

1. **Disegnate il flusso** di una commessa tipo, dall'ordine alla consegna, con i sistemi che usate oggi.
2. **Segnate i passaggi manuali** ripetuti e chi li fa.
3. **Separatete registrazione** (ERP) da **preparazione** (documenti, Excel, tecnica).
4. **Scegliete un primo processo** stretto (es. un tipo di DDT, un tipo di preventivo, un avanzamento commessa), non «digitalizzare tutto».
5. **Chiedete export sul vostro tracciato**, prove di eccezione e ruolo della conferma umana.
6. **Misurate l'uso**: un piano che il reparto non apre è spreco, anche se costato poco in licenza.

Frasma lavora così su applicazioni operative e integrazioni: processo reale, stati e ruoli sul lavoro, collegamento a ERP e strumenti già in uso. Il dettaglio per settore e servizi è su [manifattura](/manifattura) e in [software operativo](/servizi/software-operativo). Il caso documenti, preventivi e ERP è raccontato in [Documenti ERP e preventivi manifatturieri](/casi/documenti-erp-manifattura).

## FAQ

### Un software manifattura sostituisce il gestionale?

No, se il gestionale registra correttamente ordini e magazzino. Lo strato operativo prepara e collega; l'ERP resta sistema di registrazione. Cambiare ERP ha senso quando il problema è anagrafica, magazzino o ciclo contabile, non un solo foglio Excel in produzione.

### Devo partire da produzione, da magazzino o da preventivi?

Dipende da dove perdete tempo ogni settimana. Magazzino su Excel: [gestionale magazzino Excel](/blog/gestionale-magazzino-excel). Bolle fornitori: [ERP e DDT](/blog/erp-ddt-cosa-fa-il-gestionale). Officina CNC e carico: [software gestione produzione meccanica](/blog/software-gestione-produzione-meccanica). Preventivo da disegno: [software preventivi lavorazioni meccaniche](/blog/software-preventivi-lavorazioni-meccaniche).

### Excel è «sbagliato» in manifattura?

No. È un problema quando è l'unica fonte di verità **senza** regole su chi aggiorna e quando esportare verso il gestionale. Excel come banco di lavoro con conferma e import tracciato è coerente con come descriviamo i flussi Frasma.

### L'AI può scegliere il gestionale al posto nostro?

No. Può accelerare lettura e preparazione campi. La scelta del processo, della fornitura e della conferma resta in azienda. Vedi [agenti AI per aziende](/blog/agenti-ai-per-aziende).

### Dove finisce questa guida e dove inizia il confronto operativo?

Questa pagina è divulgativa: scelta, confini ERP, domande, strato operativo. Per problemi concreti, aree di intervento e richiesta di verifica di fattibilità sul vostro flusso, usate [Frasma manifattura](/manifattura).

## Questa settimana

Prendete **una commessa chiusa di recente** e riscrivete sulla carta i passaggi tra gestionale, fogli, mail e reparto, senza nomi di software nuovi. Segnate dove lo stesso numero compare due volte. Quello è il candidato al primo progetto: non «ERP nuovo», ma un handoff con stato e conferma.

Se il ritardo è sempre lo stesso documento (bolla, preventivo, distinta), cercate la guida sorella nel blog. Se il quadro è più largo, aprite [manifattura](/manifattura) e portate un processo reale alla verifica di fattibilità.

[Richiedi la verifica di fattibilità sul tuo flusso manifatturiero](/manifattura)

---

**Autore:** Francesco Saverio Mazzi — Frasma
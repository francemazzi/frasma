---
slug: ai-locale-azienda-on-premise
title: "AI on-premise in azienda: quando tenerla in locale, dati, hardware e limiti per PMI"
seoTitle: "AI on-premise aziendale: locale vs cloud per PMI | Frasma"
seoDescription: "AI in locale per aziende manifatturiere: quando ha senso on-premise vs cloud, quali documenti trattare, hardware a grandi linee, modelli open source e collegamento al gestionale con conferma umana."
excerpt: "L'AI on-premise non è paranoia: è scelta quando disegni, DDT e offerte non devono uscire dalla rete. Serve hardware adatto, modelli aperti e una persona che conferma prima del gestionale."
coverImage: /images/blog/cover-ai-locale-azienda-on-premise.png
publishedAt: "2026-12-12"
updatedAt: "2026-12-12"
tags:
  - intelligenza-artificiale
  - manifattura
  - automazione-documentale
status: published
---

Chi cerca **AI on-premise aziendale**, **AI in locale per aziende** o confronta **AI on premise vs cloud** di solito parte da una paura concreta: disegni, listini, DDT e contratti che non devono finire in un servizio esterno. In una PMI manifatturiera il dubbio non è «quale modellino scaricare». È se **tenere modelli e dati sulla rete privata** permette di fare lo stesso lavoro utile che fate già con email, PDF e Excel, senza aprire un buco su GDPR, segreto commerciale o clausole cliente.

Questa guida è per il titolare o l'ufficio tecnico che valuta **server AI aziendale** o workstation dedicate, senza lista prezzi e senza numeri di prestazione inventati. Per schede video, memoria e confronti tra chip c'è [computer per intelligenza artificiale in locale](/blog/computer-per-intelligenza-artificiale-in-locale). Per il principio «proposta sì, verifica umana sì» c'è [AI in azienda: delega la forma, verifica i fatti](/blog/ai-in-azienda-delega-la-forma-verifica-i-fatti). Per panoramica agenti in officina, [agenti AI per aziende](/blog/agenti-ai-per-aziende). Qui: **quando locale**, **quali documenti**, **che hardware a livello di categorie**, **modelli open source**, **collegamento al gestionale**, **limiti**.

## Locale o cloud: una scelta per processo, non per ideologia

Non esiste un vincitore unico. Esiste il perimetro giusto.

**Ha senso puntare sull'AI in locale** quando:

- i file contengono **disegni**, codici cliente, prezzi interni, accordi con terzisti;
- un contratto o una certificazione **vieta l'upload** verso API pubbliche;
- volete **tracciabilità**: chi ha chiesto cosa al modello, su quale documento, con quale esito prima della conferma;
- il carico è **ripetitivo e prevedibile** (decine di DDT, centinaia di tavole simili, stesso tipo di rapportino), non chat sporadica su argomenti aperti.

**Il cloud resta ragionevole** quando:

- servono ragionamenti lunghi e rari, senza dati sensibili nel prompt;
- state **provando** un flusso nuovo su documenti anonimizzati;
- manca ancora personale per mantenere un server (patch, backup, monitoraggio).

In Frasma il filo non cambia tra locale e cloud: l'automazione **prepara**, la persona **conferma**, il gestionale riceve solo ciò che è approvato. La differenza è **dove girano i pesi del modello** e **dove restano i file sorgente**. Il servizio è descritto in [AI on-premise](/servizi/ai-on-premise).

## Quali documenti: dove l'AI in locale paga il investimento

In manifattura i casi che vedo più spesso non sono «chat generica sulla strategia». Sono flussi documentali con campi ripetitivi.

**Disegni e PDF tecnici.** Codice, revisione, note, quote critiche per preventivo o per verifica prima del CAM. Non sostituiscono l'ufficio tecnico: riducono copia-incolla e dimenticanze. Vicino a [preventivi lavorazioni meccaniche](/blog/software-preventivi-lavorazioni-meccaniche) e [officina intorno al modello](/blog/ai-manifattura-officina-intorno-al-modello).

**DDT e documenti di trasporto** in entrata o in uscita. Righe, quantità, riferimenti ordine. La lettura automatica con revisione umana è in [lettura automatica DDT](/blog/lettura-automatica-ddt); il principio «non scrivere sull'ERP da solo» in [non collegare agenti AI direttamente all'ERP](/blog/non-collegare-agenti-ai-direttamente-erp).

**Procedure, istruzioni, schede sicurezza.** Ricerca con citazione della fonte, non risposta inventata. Diverso da una cartella PDF con chat sopra: [wiki aziendale con AI](/blog/wiki-aziendale-ai-non-e-chatbot-su-pdf).

**Offerte fornitore e email commerciali** con estrazione verso bozza ordine o confronto con distinta.

**Rapportini, verbali, check-list** da campo o reparto, verso ticket o commessa.

Se il vostro perimetro è solo «fare domande sul bilancio una volta al trimestre», un server locale grande è spesso sovradimensionato. Se il perimetro è **documenti ogni giorno** che oggi passano da tre persone in copia-incolla, locale e automazione guidata hanno senso insieme.

[Valuta AI on-premise sul tuo perimetro documentale](/servizi/ai-on-premise)

## Hardware: categorie, non shopping list

Senza prezzi e senza benchmark: cosa decidete prima di comprare.

**Workstation o mini server sotto scrivania.** Per prove, un ufficio tecnico, un flusso vision su PDF. RAM e storage contano più della marca. Modelli piccoli e medi per estrazione testo e immagini; per limiti di memoria vedete il post hardware.

**Server in rack o armadio tecnico.** Quando più utenti, più processi in coda, backup centralizzato, integrazione con Active Directory o VPN. Serve ventilazione, UPS e qualcuno che applichi aggiornamenti.

**GPU dedicata vs CPU vs acceleratori integrati.** Modelli linguaggio grandi in locale beneficiano di **molta memoria** e banda verso quella memoria; non tutti i carichi richiedono la scheda più costosa. Modelli embedding e piccoli per classificazione possono girare su macchine più modeste.

**Storage separato dal compute.** I documenti restano su NAS o file server aziendale; il server AI legge copie o mount controllati, non diventa l'unico archivio.

**Rete.** VLAN o segmento che isola il server dall'ospiti Wi-Fi; accesso dai client solo alle API interne, non alle porte amministrative esposte.

**Backup e aggiornamenti.** Un modello locale senza backup configurazione e senza piano patch è un altro silos che nessuno osa toccare.

Per scegliere chip e quantizzazione, passate dal [computer per AI in locale](/blog/computer-per-intelligenza-artificiale-in-locale). Questo articolo resta sulla **categoria** di investimento: prova su una torre, consolidamento su server, o ibrido con cloud solo per ciò che non è sensibile.

## Modelli open source: cosa significa per una PMI

**Open source** qui significa pesi e licenza che permettono di **eseguire il modello sulla vostra macchina**, senza mandare il documento a un terzo. Non significa «gratis senza costi»: avete costi di hardware, elettricità, tempo di chi lo mantiene.

Famiglie che compaiono spesso in progetti documentali (verificate sempre licenza e versione sul repository ufficiale):

- modelli **multimodali** per PDF e tavole (estratti campi, descrizioni);
- modelli **testo** per classificazione email, sintesi procedure, bozze risposta;
- modelli **embedding** per indicizzare manuali e cercare paragrafi citabili;
- modelli **specializzati codice** solo se avete automazioni interne con revisione IT.

Preferite licenze che il vostro consulente privacy accetta (Apache, MIT, ed altre con condizioni esplicite). Alcuni modelli hanno clausole commerciali o geografiche: leggetele prima della produzione.

L'AI locale **non impara da sola** dai vostri dati solo perché è in casa. Senza RAG ben fatto o senza fine-tuning controllato, il modello non «ricorda» l'officina. L'indice aggiornato e le fonti versionate restano lavoro umano; il modello propone sul contesto che gli date.

## Collegamento al gestionale: sempre con approvazione

Il rischio maggiore non è il modello che sbaglia una virgola. È il modello che **scrive** su Mago, TeamSystem, Danea, Zucchetti, Odoo senza passaggio umano.

Schema che ripetiamo:

1. Documento o export CNC entra nel perimetro locale.
2. Il modello (o un agente orchestrato) produce **bozza strutturata**: campi, righe, dubbi evidenziati.
3. Una persona con ruolo **corregge** in una schermata dedicata.
4. Solo dopo conferma: **import tracciato** verso ERP, o PDF verso cliente, o aggiornamento commessa sul registro reparto.

Stesso schema per DDT, distinte, costi commessa. Per il consuntivo officina non è diverso da [scostamento preventivo e consuntivo](/blog/scostamento-preventivo-consuntivo-officina): i numeri proposti non diventano ufficiali finché qualcuno non li chiude.

Un **server AI aziendale** può stare accanto al gestionale, non dentro. API interne, coda lavori, log delle richieste. Niente password ERP nel prompt del modello.

## Limiti da mettere nero su bianco

**Allucinazioni.** Il modello può inventare una voce di distinta o una data di consegna. La UI deve mostrare estratto e campo affiancati, non solo la risposta chat.

**Contesto lungo.** Manuali interi in un colpo solo saturano memoria e degradano qualità. Meglio pezzi indicizzati e citazioni.

**Aggiornamenti modello.** Cambiare versione senza test sui vostri documenti può rompere un flusso che andava. Ambiente di prova separato.

**Responsabilità.** La firma su offerta, DDT verso cliente e registrazione contabile resta persona fisica o ruolo aziendale.

**Sicurezza interna.** Locale non significa sicuro se chiunque in rete può interrogare il server senza autenticazione.

**Manutenzione.** Senza owner IT o fornitore con SLA, il server diventa obsoleto mentre i documenti aumentano.

Il cloud migliore non risolve questi limiti; li sposta. In locale li vedete in bolletta elettrica e in agenda di chi fa patch.

## Questa settimana: perimetro e dati, non il listino

Scegliete **un solo flusso** (esempio: DDT fornitore in entrata, o estrazione codice-revisione da PDF commessa). Elencate dieci documenti reali. Segnate quali campi oggi copiate a mano nel gestionale o in Excel. Chiedetevi se quei file possono uscire verso un'API pubblica: se no, **AI on-premise aziendale** è candidata. Se sì, potete provare in cloud su copie anonimizzate prima di investire in server.

Solo dopo il perimetro, aprite il confronto hardware con [computer per AI in locale](/blog/computer-per-intelligenza-artificiale-in-locale). Per implementazione con vincoli GDPR e integrazione controllata, il passo operativo è [AI on-premise](/servizi/ai-on-premise).

## FAQ

### L'AI locale sostituisce il gestionale?

No. Legge, classifica, propone righe. Ordini, magazzino ufficiale e fattura restano nel sistema che già usate, con import dopo conferma.

### Serve sempre la GPU?

No. Dipende da modello e carico. Molta estrazione documentale usa modelli piccoli o medi; per dimensionamento reale partite dal post hardware, non da un acquisto a sentimento.

### Open source significa che i dati restano segreti?

I dati restano sulla rete se **voi** non li inviate altrove e se accessi e backup sono configurati bene. Il modello open va comunque scaricato e aggiornato da repository noti; verificate integrità e licenza.

### Possiamo mescolare locale e cloud?

Sì, per processo. Documenti sensibili in locale; brainstorming commerciale senza file allegati in cloud. Scrivete la policy per reparto, non caso per caso a voce.

### Come si collega alla manifattura e ai costi commessa?

Stesso registro di conferma: bozze da documenti verso commessa e consuntivo sono in [manifattura](/manifattura) e nelle guide su costi e ciclo citate sopra.

[Valuta AI on-premise sul tuo perimetro documentale](/servizi/ai-on-premise)

---

**Fonti:** Yuan, Z., et al., *LLM Inference Unveiled: Survey and Roofline Model Insights*, arXiv:2402.16363, 2024, <https://arxiv.org/abs/2402.16363>. Belcak, P., et al., *Small Language Models are the Future of Agentic AI*, arXiv:2506.02153, 2025, <https://arxiv.org/abs/2506.02153>. In caso di differenza tra questo articolo e le fonti, prevalgono i testi originali.

**Autore:** Francesco Saverio Mazzi, Frasma
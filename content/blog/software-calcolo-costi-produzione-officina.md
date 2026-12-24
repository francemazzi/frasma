---
slug: software-calcolo-costi-produzione-officina
title: "Come calcolare il costo reale di una commessa in officina"
seoTitle: "Software calcolo costi produzione officina: esempio | Frasma"
seoDescription: "Esempio con cifre su una commessa: grezzo, setup, minuti macchina e terzisti. Come un software costi produzione officina allinea distinta e consuntivo."
excerpt: "Il costo per pezzo nasce da materiale, ciclo, setup ripartito e lavori fuori: non dal preventivo al cliente."
coverImage: /images/blog/cover-software-calcolo-costi-produzione-officina.png
publishedAt: "2026-11-02"
updatedAt: "2026-12-09"
tags:
  - intelligenza-artificiale
  - manifattura
  - excel
  - erp
status: published
---

Chi cerca un **software calcolo costi produzione officina** di solito ha già il prezzo al cliente. Manca il **costo commessa**: quanto quel lotto ha consumato in grezzo, minuti sui centri giusti, attrezzaggio e fatture dei terzisti. Senza quel numero il margine resta una sensazione.

Sotto c'è un **esempio illustrativo**, commessa da venti flangie. Le cifre sono ipotetiche: non provengono da un cliente Frasma e non sono medie di settore. Servono solo a far scorrere i passaggi fino al **costo per pezzo** e al totale.

| Passaggio | Base di calcolo | Totale commessa | Costo per pezzo |
| --- | --- | --- | --- |
| Materiale (grezzo) | 20 pz × 25 € | 500 € | 25,00 € |
| Setup tornitura | 60 min, costo orario macchina 50 €/h | 50 € | 2,50 € |
| Ciclo tornitura | 20 pz × 15 min/pz, 50 €/h | 250 € | 12,50 € |
| Setup fresatura | 30 min, 60 €/h | 30 € | 1,50 € |
| Ciclo fresatura | 20 pz × 8 min/pz, 60 €/h | 160 € | 8,00 € |
| Trattamento termico (terzista) | 20 pz × 8 € | 160 € | 8,00 € |
| Rettifica esterna (terzista) | 20 pz × 5 € | 100 € | 5,00 € |
| **Totale** | | **1 250 €** | **62,50 €** |

Il setup non sta «nel minuto ciclo»: si accumula sul lotto e si divide per la quantità prodotta. I terzisti sono righe a parte, agganciate alla stessa commessa. Moltiplicate 62,50 € per venti pezzi e ottenete 1 250 €. Se una voce manca sul foglio, il totale è ottimistico.

Se il sospetto è che il margine sparisce prima ancora di aprire la scheda, partite da [costi nascosti officina metalmeccanica per commessa](/blog/costi-nascosti-commessa-officina-metalmeccanica). Qui si costruisce il consuntivo riga per riga. Non è il [preventivo da disegno](/blog/software-preventivi-lavorazioni-meccaniche): lì si decide se prendere il lavoro. Qui il pezzo va in macchina o è già uscito, e serve il costo vero.

Se il dubbio precede il consuntivo (cosa deve fare il gestionale, cosa resta in CAD ed Excel, se cambiare ERP o no), la mappa più larga è [software manifattura](/blog/software-manifattura). Per **software produzione officina** e cosa chiedere in demo tra ERP, MES e Excel, c'è [software produzione officina](/blog/software-produzione-officina). Se mancano **fasi, stato lavorazioni e carico macchine** tra reparto e gestionale, partite da [ciclo produttivo officina meccanica](/blog/ciclo-produttivo-officina-meccanica). Se la distinta parte da un assieme SolidWorks, il percorso export e controllo è in [distinta base SolidWorks](/blog/distinta-base-solidworks).

## Cosa deve fare un programma costi produzione officina meccanica

La ricerca su Google è commerciale. In officina il compito è stretto: per *questa* commessa, sommare le voci che avete già pagato con tempo e denaro, con tracciabilità. Poi il capo officina o l'ufficio tecnico corregge e conferma. Solo dopo quel numero è «il costo».

Tre confini utili.

Non sostituisce il [preventivo lavorazioni meccaniche](/blog/software-preventivi-lavorazioni-meccaniche). Il prezzo mandato al cliente può essere già partito.

Non risolve [tolleranze, revisione e ciclo](/blog/ciclo-e-revisione-non-escono-dallo-step) al posto del programmatore. Il costo arriva dopo i minuti veri, non prima.

Non è un modulo magico nell'ERP. Se oggi il consuntivo nasce su Excel, un'aggiunta nel gestionale non toglie il foglio finché non avete un flusso condiviso.

## La formula (e dove si incastra il setup)

In officina il costo di un lotto si legge così:

`tempo lotto = (quantità × tempo ciclo per pezzo) + setup`

`costo pezzo = materiale + (minuti macchina × tariffa del centro) + (setup ÷ quantità) + terzisti + indiretti che avete deciso di mettere`

Il **costo orario macchina** non è uguale su tornio, centro di lavoro e rettificatrice. Una tariffa unica di officina è una media che non descrive nessun pezzo. Come costruirla, voce per voce, è in [costo orario macchina officina](/blog/costo-orario-macchina-officina).

Quattro abitudini che valgono anche senza software nuovo.

**Voci separate.** Materiale, macchina per operazione, setup, esterno. Un «totale pezzo» unico nasconde il buco.

**Tariffa del centro che ha lavorato.** Lo stesso disegno su due macchine diverse non costa uguale sul foglio.

**Memoria dell'officina.** Stesso codice e stessa revisione: la proposta parte dai rapportini precedenti, non da un ciclo da catalogo generico.

**Persona che conferma.** Il gestionale registra dopo. Non inventa il consuntivo.

## Errori tipici sul foglio Excel

Il pezzo esce. Il costo no.

Setup nella testa di chi ha attrezzato, mai in cella. Trattamento termico pagato e registrato in contabilità, non sulla commessa. Minuti preventivati moltiplicati per una tariffa unica che vale per tutto il reparto.

**Voci corte.** Avete venduto sotto costo e lo notate tardi, se lo notate: ciclo più lungo, secondo attrezzaggio, lotto più piccolo del previsto.

**Voci gonfiate.** I lavori facili sembrano cari, quelli che tengono occupato il centro costoso sembrano regalo. Nessuno dei due racconta la commessa vera.

In letteratura sulla stima tempi in PMI di lavorazione, Silva e colleghi (*Build-Up an Economical Tool for Machining Operations Cost Estimation*, Metals 2022) confrontano tempi stimati e reali su fresatura: il messaggio utile per voi è che la stima non è il consuntivo, non un benchmark da applicare alla vostra officina. Il paper è in fondo all'articolo.

## Come un software tiene insieme distinta, cicli e terzisti

Un **software calcolo costi produzione officina** utile non chiede di rifare il gestionale. Legge ciò che avete già chiuso: distinta o scheda commessa, ciclo con operazioni, rapportini o export macchina, prelievi magazzino, fatture e DDT dei terzisti. Propone righe allineate all'esempio in tabella: materiale, minuti per centro con il **costo orario macchina** giusto, setup sul lotto, esterni con fonte.

Quando manca un pezzo, lo stato resta «da verificare». Non si chiude a indovinare. Chi conferma vede da dove è nata la proposta: riga magazzino, rapportino, PDF del fornitore.

Il collegamento con il [ciclo produttivo officina meccanica](/blog/ciclo-produttivo-officina-meccanica) è pratico: stesse fasi in pianificazione e in consuntivo, stessi codici commessa. Se il ciclo vive solo in chat, il costo torna su Excel duplicato.

[Vediamolo su una tua commessa](/manifattura)

## Proposta di costo non è ancora costo

I minuti possono essere convincenti e sbagliati: revisione nuova con ciclo vecchio, grezzo senza sovrametallo, setup contato una volta quando in macchina ne servivano due, lavoro esterno pagato e non agganciato.

Chi chiude controlla fatti, non etichette: revisione del pezzo, materiale coerente con prelievo o acquisto, minuti della macchina che ha lavorato, setup e terzisti in riga o segnati come incerti.

È la stessa disciplina di [non collegare agenti in scrittura diretta sull'ERP](/blog/non-collegare-agenti-ai-direttamente-erp): qui non c'è ancora movimento di magazzino, c'è un numero che decide se la commessa era in piedi.

Il banco operativo, documenti e persona che ferma il campo incerto, è quello di [l'officina intorno al modello](/blog/ai-manifattura-officina-intorno-al-modello).

## Il consuntivo non è il preventivo al cliente

L'uscita di questo flusso è il costo interno. Si confronta con l'offerta solo dopo, se serve capire dove si è allargato lo scostamento.

Quando al cliente manca ancora il prezzo, il lavoro è altrove: tempi proposti, controllo umano, invio. Qui misurate un lotto che state eseguendo o avete chiuso.

Excel può restare il registro di lavoro, come nel [magazzino sul foglio](/blog/gestionale-magazzino-excel). Non è la fonte. Tre versioni del file sul desktop non sono un consuntivo.

## Questa settimana

Prendete tre commesse chiuse. Una che «andava bene», una dove il reparto ha tirato più ore del previsto, una con terzisti. Sul tavolo: foglio costi, rapportini, fatture esterne. Segnate quali voci sono nate da documenti e quali a occhio. Se il setup non è in nessuna riga, il problema è il flusso, non la mancanza di un nome prodotto.

Se rapportini e PDF fornitori viaggiano ancora a mano tra email ed Excel, il racconto più vicino è [Documenti ERP e preventivi manifatturieri](/casi/documenti-erp-manifattura).

## FAQ

### Un software di calcolo costi sostituisce chi chiude i consuntivi?

No. Accelera l'aggancio delle voci leggibili. Chi ha il ruolo conferma, recupera setup mancanti e decide cosa entra nella tariffa. La responsabilità del numero in commessa resta umana.

### Excel può restare il programma costi produzione officina meccanica?

Sì, come foglio di lavoro controllato. Serve separazione delle voci, tariffa per centro e tracciamento terzisti. Poi, se serve, import nel gestionale già in uso.

### I costi finiscono da soli nel gestionale?

No. Proposta, conferma, import sul tracciato che il gestionale accetta. Nessuna scrittura automatica che sostituisce Mago, TeamSystem o Danea.

### Cosa fare se manca il setup o il terzista?

Segnare «da verificare» e tenere la fonte agganciata alla riga. Non riempire per chiudere la pratica.

### Da dove si parte in pratica?

Poche commesse reali, elenco delle voci che già mettete nel costo, una persona al punto di conferma. Il contesto operativo è [Frasma per la manifattura](/manifattura).

[Vediamolo su una tua commessa](/manifattura)

---

**Fonti:** Silva, Sousa, Pinto, Ferreira, Pereira, *Build-Up an Economical Tool for Machining Operations Cost Estimation*, Metals 12(7):1205, 2022, <https://www.mdpi.com/2075-4701/12/7/1205>. Il paper valida uno strumento di stima tempi e costo su fresatura in contesto PMI, confrontando stime e tempi reali. Non descrive la vostra officina. In caso di differenza tra questo articolo e il testo originale, prevale il paper.

**Autore:** Francesco Saverio Mazzi, Frasma
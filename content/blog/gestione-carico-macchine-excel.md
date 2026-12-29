---
slug: gestione-carico-macchine-excel
title: "Gestione carico macchine: calcolo delle ore e foglio Excel"
seoDescription: "Come calcolare il carico macchine in officina: ore disponibili, ore impegnate, attrezzaggi e residuo. Con un foglio Excel di partenza e un esempio."
excerpt: "Come calcolare il carico macchine in officina: ore disponibili, ore impegnate, attrezzaggi e residuo. Con un foglio Excel di partenza e un esempio."
coverImage: /images/blog/cover-gestione-carico-macchine-excel.png
publishedAt: "2026-12-29"
updatedAt: "2026-12-29"
tags:
  - intelligenza-artificiale
  - manifattura
  - excel
  - erp
status: published
---

Un cliente chiede se può avere i pezzi per venerdì. Per rispondere serve sapere quante ore sono già impegnate sul tornio e quante ne restano. Se il dato sta nella testa del capo officina, la risposta dipende da chi risponde al telefono.

La gestione del carico macchine parte da un confronto: ore disponibili e ore impegnate, per ogni centro di lavoro, in un periodo. Qui trovate come calcolarle, come impostare il foglio Excel e come tenerlo aggiornato.

Se dovete ancora mettere in ordine fasi e stati, partite dal [ciclo produttivo in officina meccanica](/blog/ciclo-produttivo-officina-meccanica). Se state valutando un programma, c'è la guida al [software di gestione produzione meccanica](/blog/software-gestione-produzione-meccanica).

## Ore disponibili: partite dal turno, poi togliete

Le ore di turno non sono tutte ore di lavoro. Per ogni centro togliete:

- manutenzione e pulizia già previste;
- fermi ricorrenti, stimati sui vostri rapportini;
- ore in cui manca l'operatore che sa usare quella macchina.

**Ore disponibili = ore di turno - manutenzione - fermi - ore senza operatore**

Se un operatore segue due macchine, controllate anche le sue ore. Non serve partire da tutto il reparto: bastano i centri dove i lavori si mettono in coda.

## Ore impegnate: l'attrezzaggio va contato a parte

Per ogni fase aperta:

**Ore impegnate = attrezzaggio residuo + (pezzi residui x minuti a pezzo / 60)**

L'attrezzaggio non dipende dal numero di pezzi. Se lo spalmate sul tempo a pezzo, su un lotto più piccolo lo sottostimate.

I minuti a pezzo devono comprendere carico, scarico e controlli a macchina ferma. Il solo tempo del programma non basta.

## Un esempio con i numeri

I numeri sono inventati per mostrare il calcolo. Non sono dati di un'officina reale.

Tornio 1, settimana da 40 ore di turno. Togliamo 2 ore di manutenzione il venerdì e 4 ore di fermi, 0,8 al giorno. Restano **34 ore disponibili**.

| Commessa | Attrezzaggio | Pezzi | Minuti a pezzo | Ore impegnate |
|---|---:|---:|---:|---:|
| A | 1,5 h | 120 | 4 | 9,5 h |
| B | 2 h | 300 | 3 | 17 h |
| C | 1 h | 90 | 5 | 8,5 h |
| **Totale** | **4,5 h** | | | **35 h** |

Il carico è 35 / 34, circa il 103%. Manca un'ora.

Senza gli attrezzaggi il totale sarebbe 30,5 ore, circa il 90%. Il foglio direbbe che c'è spazio, e la settimana sarebbe già piena.

Se i tempi di partenza non sono affidabili, confrontateli con quelli registrati: vedi [scostamento tra preventivo e consuntivo](/blog/scostamento-preventivo-consuntivo-officina).

**[Vedi come Frasma lavora con le officine su tempi, commesse e gestionale](/manifattura)**

## Il foglio Excel di partenza

Bastano due fogli.

**«Fasi», una riga per fase aperta.** Colonne: A centro, B commessa, C fase, D settimana, E attrezzaggio residuo in ore, F pezzi residui, G minuti a pezzo, H ore impegnate, I stato. In H2:

```
=E2+F2*G2/60
```

**«Centri», una riga per centro e settimana.** Colonne: A centro, B settimana, C ore di turno, D manutenzione, E fermi e ore senza operatore, F ore disponibili, G ore impegnate, H carico. In F2, G2 e H2:

```
=C2-D2-E2
=SOMMA.PIÙ.SE(Fasi!$H:$H;Fasi!$A:$A;A2;Fasi!$D:$D;B2)
=SE(F2>0;G2/F2;"da verificare")
```

Scrivete centro e settimana sempre nello stesso modo. «Tornio 1» e «Tornio1» per Excel sono due macchine diverse. Un elenco a discesa evita il problema.

Se una fase passa da una settimana all'altra, dividetela in due righe. L'attrezzaggio va solo dove lo fate davvero.

## Aggiornate il residuo

Un piano fatto il lunedì invecchia in fretta. A fine turno servono tre dati: attrezzaggio fatto o no, pezzi buoni ancora da produrre, problemi aperti.

Riprendiamo l'esempio. Martedì sera la commessa A è chiusa. La B è attrezzata e ha 50 pezzi fatti. Restano:

- B: 250 pezzi x 3 minuti = 12,5 ore;
- C: 1 ora di attrezzaggio + 7,5 ore = 8,5 ore;
- totale: **21 ore**.

Da mercoledì a venerdì il turno è di 24 ore. Tolte 2 ore di manutenzione e 2,4 di fermi, ne restano **19,6**. Il carico è salito a circa il 107%.

Mancano 1,4 ore, e lo sapete martedì sera. C'è ancora tempo per spostare un lotto, organizzare ore in più o avvisare il cliente.

## Prima di promettere una data

Il totale della settimana non basta. Controllate anche:

1. **La fase precedente.** Il tornio può essere libero mentre il materiale è ancora al taglio.
2. **Le lavorazioni esterne.** Non occupano la vostra macchina, ma i giorni di attesa spostano la consegna.
3. **La sequenza.** Due lotti con la stessa attrezzatura, messi vicini, possono risparmiare un attrezzaggio.
4. **Il margine.** Un centro al 100% non assorbe un'urgenza né una rilavorazione. Per decidere quanto tenerne, guardate le ultime settimane.

## Quando il foglio non basta più

Excel va bene se le commesse sono poche e una persona lo aggiorna ogni giorno. Diventa fragile quando:

- girano più copie dello stesso file;
- pezzi e ore vengono ricopiati dai rapportini;
- gli ordini cambiano nel gestionale e il foglio non lo sa.

Prima di cambiare strumento, decidete da dove arriva ogni dato. Ordini e quantità dal gestionale. Tempi dal ciclo confermato. Avanzamento dal reparto.

## Cosa può preparare l'AI e cosa confermate voi

Un agente AI può leggere ordini e rapportini, ricalcolare il residuo e segnalare i centri sopra capacità. Può anche proporre uno spostamento e mostrare quali consegne tocca.

La decisione resta a chi gestisce la produzione e sa se quel lotto può aspettare. Solo dopo la conferma il piano cambia e il dato passa al gestionale. Il motivo è in [non collegare gli agenti AI direttamente all'ERP](/blog/non-collegare-agenti-ai-direttamente-erp).

## Da dove partire questa settimana

Scegliete il centro con più coda. Scrivete le fasi aperte, separate gli attrezzaggi e calcolate le ore disponibili. Aggiornate il residuo ogni sera per cinque giorni.

Alla fine confrontate ore previste e ore fatte. Se la differenza è grande, correggete prima i tempi. Le stesse ore vi servono per il [calcolo dei costi di produzione](/blog/software-calcolo-costi-produzione-officina).

## Domande frequenti

### Come si calcola il carico macchine in percentuale?

Dividete le ore impegnate per le ore disponibili dello stesso centro e periodo, poi moltiplicate per 100.

### Ogni quanto va aggiornato?

Almeno a fine giornata sui centri con più coda, e quando entra un'urgenza o si ferma una macchina.

**[Partiamo da un centro di lavoro e dal foglio che usate oggi](/manifattura)**

---
slug: distinta-base-solidworks
title: "Distinta base da SolidWorks: tabella materiali, Excel e carico nel gestionale"
seoTitle: "Distinta base SolidWorks: da assieme a Excel e gestionale | Frasma"
seoDescription: "Come ottenere la distinta base in SolidWorks, esportarla in Excel, controllare codici e quantità e importarla nel gestionale solo dopo conferma umana."
excerpt: "La distinta resta nel modello o nel disegno finché non la esportate. Excel è il registro di controllo; il gestionale riceve la lista dopo che qualcuno l'ha chiusa."
coverImage: /images/blog/cover-distinta-base-solidworks.png
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
tags:
  - intelligenza-artificiale
  - manifattura
  - erp
  - excel
status: published
---

In ufficio tecnico il modello dell'assieme è già in SolidWorks. I componenti ci sono, con quantità e struttura. La domanda pratica è: **come si ottiene una distinta base da SolidWorks**, la si porta in Excel e poi in Mago, TeamSystem, Odoo o nel gestionale che usate già, senza riscrivere ogni riga a mano?

Non è la stessa situazione del cliente che manda solo il complessivo. Lì i particolari non esistono ancora e vanno scomposti. Quel perimetro è in [la distinta da un disegno non è un carico](/blog/distinta-da-disegno-non-e-un-carico). Non è neanche il DWG con blocchi e attributi: per AutoCAD e DATAEXTRACTION c'è [distinta base da AutoCAD](/blog/distinta-base-autocad). Qui parliamo dell'assieme 3D, della tabella distinta materiali e dell'export verso un foglio controllato.

La tentazione è trattare **Salva con nome** su Excel come se fosse già l'import in anagrafica. Il file non è ancora la distinta nel gestionale.

## Distinta su tabella o basata su Excel

SolidWorks distingue due famiglie di distinta. Nel disegno di un assieme potete avere una **distinta su tabella**, basata sulle tabelle native di SolidWorks, oppure una **distinta basata su Excel**. **Non entrambe nello stesso disegno**: la documentazione lo dice nella [panoramica distinta materiali](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials1.htm).

La distinta su tabella supporta modelli, ancoraggi, quantità per configurazione, componenti esclusi, ordine assieme, blocco della distinta e apertura dei file dalla riga. La distinta basata su Excel richiede Microsoft Excel installato (versione compatibile con i [requisiti di sistema](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm) SolidWorks).

Potete inserire una distinta su tabella **direttamente nell'assieme o nel particolare**, senza passare dal disegno. La procedura è **Inserisci > Tabelle > Distinta materiali**, PropertyManager, poi clic in area grafica per piazzare la tabella. La distinta compare nella cartella **Tabelle** dell'albero FeatureManager; dopo il salvataggio dell'assieme potete portarla nel disegno e, se serve, collegarla. Dettagli in [distinte negli assiemi](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/c_Bills_of_Material_in_Assembly_DocumentsOH.htm) e in [inserimento in assieme o particolare](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/t_inserting_bom_assembly_part.htm).

Nel disegno la sequenza è: comando **Distinta materiali**, scelta della vista, proprietà nel PropertyManager, posizionamento del foglio se non usate l'ancora. Vedi [inserimento nel disegno](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Inserting_a_Bill_of_Materials_into_a_Drawing.htm).

Tolleranze, indice di revisione e ciclo di lavorazione non escono da questa tabella da soli. Se la domanda è quella, il riferimento resta [ciclo e revisione non escono dallo STEP](/blog/ciclo-e-revisione-non-escono-dallo-step).

## Tipo di distinta: cosa vedete in colonna

Nel **Bill of Materials PropertyManager** il campo **BOM Type** decide quali righe compaiono. Dassault Systèmes elenca almeno queste opzioni per la distinta su tabella ([PropertyManager](https://help.solidworks.com/2026/english/Solidworks/sldworks/HIDD_DVE_INSERT_BOM.htm)):

| Tipo | Effetto operativo |
| --- | --- |
| Top-level only | Elenca particolari e sottoassiemi, non i componenti dentro i sottoassiemi |
| Parts only | Elenca i componenti dei sottoassiemi come righe singole; non elenca i sottoassiemi come righe |
| Indented | Mostra la gerarchia: i componenti sono rientrati sotto il sottoassieme |
| Flattened | Tutti i componenti in lista piatta, senza rientro |
| Detailed cut list | Per assiemi con **strutture saldate**: dettaglio da elenco tagli |

Per un **carico gestionale piatto** spesso serve **Parts only** o **Flattened**, a seconda di come strutturate gli articoli in anagrafica. Per verificare la struttura reale del montaggio, **Indented** è più leggibile. Se cambiate tipo su una distinta già inserita, il file può crescere e rallentare; l'help suggerisce di cancellare e reinserire la distinta con il tipo giusto.

Sulla **distinta su tabella**, per unire righe uguali non contate solo sulla tabella così com'è: con tipo **Indented** potete usare **Combine Identical Components** dalla colonna struttura assieme ([Combinare voci uguali](https://help.solidworks.com/2026/english/SolidWorks/sldworks/t_combining_like_items_boms.htm)). Due istanze con proprietà personalizzate diverse restano righe separate finché non le trattate esplicitamente.

Sulla **distinta basata su Excel**, l'help nella sezione dedicata segnala che le righe si combinano quando tutti i campi coincidono, tranne il numero di posizione ([Bill of Materials - Overview](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm)). Se vi aspettate una quantità e ne esce un'altra, controllate prima la fusione automatica sul foglio Excel.

## Proprietà personalizzate e configurazioni

Il codice articolo che vi serve in Mago o in Odoo di solito non è il nome file del `.sldprt`. Va messo in **proprietà personalizzate** o **specifiche di configurazione** su ogni particolare o sottoassieme: **File > Proprietà**, schede Custom o Configuration Specific. L'help su [proprietà personalizzate e configurazione](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/HIDD_CUSTOM_PROPERTIES.htm) spiega che potete includere dimensioni associative e massa; i valori in distinta si aggiornano se cambiate il modello.

Per le colonne della distinta su tabella scegliete un **modello** (template) all'inserimento: le colonne seguono il modello scelto. Cosa mostrare nella colonna codice parte si imposta per configurazione ([Part Number Column](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Part_Number_Column.htm)).

Sulla **distinta basata su Excel**, colonne aggiuntive si definiscono nel file modello (ad esempio `Bomtemp.xls` nella cartella lingua di installazione): intestazione in Excel, nome proprietà nel **Name Box** senza spazi, come da [Bill of Materials - Custom Properties](https://help.solidworks.com/2026/english/SolidWorks/sldworks/c_Bill_of_Materials_-_Custom_Properties.htm). Se userete una proprietà come colonna in distinta: per la distinta basata su Excel il **Property Name** non deve contenere spazi; per la distinta su tabella gli spazi nel nome proprietà sono accettabili ([Custom Properties and Configuration-Specific Properties](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/HIDD_CUSTOM_PROPERTIES.htm)).

Nel PropertyManager, la sezione **Configurations** elenca le quantità per le configurazioni selezionate dell'assieme. Potete collegare la distinta a uno **stato di visualizzazione** così che in tabella compaiano solo i componenti di quello stato ([PropertyManager, Configurations](https://help.solidworks.com/2026/english/Solidworks/sldworks/HIDD_DVE_INSERT_BOM.htm)). Prima dell'export decidete **quale configurazione** rappresenta la commessa; altrimenti le quantità sul foglio non sono quelle del PF che mandate in produzione.

Con l'opzione **Automatic update of BOM** in **Strumenti > Opzioni > Proprietà documento > Tabelle > Distinta materiali**, la distinta segue aggiunte, eliminazioni e modifiche alle proprietà. L'help lo descrive per le distinte inserite in assieme, particolare o disegno ([Bill of Materials - Overview](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm)). Se l'aggiornamento automatico è spento, per aggiornare eliminate e reinserite la distinta.

## Esportare la distinta in Excel

L'export non è un connettore verso l'ERP. È un file da controllare.

Su una **distinta su tabella** (in assieme, particolare o disegno): tasto destro sulla tabella, **Salva con nome**. In **Salva come tipo** scegliete il formato, cartella e nome file ([Exporting BOMs](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Saving_BOMs.htm)). Per Microsoft Excel sono disponibili **Excel 2007 (\*.xlsx)** e **Excel (\*.xls)**. Opzionalmente potete spuntare **Thumbnails** per includere le miniature dei componenti nel foglio.

L'help indica che in export Excel si conservano font, allineamento, a capo del testo, rotazione e celle unite.

Su una **distinta basata su Excel** nel disegno: selezionate la tabella sul foglio, **File > Salva con nome**, nome file e salva ([Save as Excel File](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Save_as_Excel_File.htm)). Il file salvato **non è collegato** alla distinta nel disegno: modifiche su uno non aggiornano l'altro.

Nessun passaggio qui crea articoli in anagrafica né mappa i codici cliente sui vostri.

## Excel è il registro, non l'arrivo

Tratto il foglio come registro di controllo, con la stessa disciplina dei documenti in ingresso: ogni riga ha fonte, stato, eccezioni visibili.

Colonne che in officina tornano utili, indipendentemente dal gestionale:

| Campo | Perché serve |
| --- | --- |
| Codice / PART NO. | Il vostro articolo; in distinta su tabella, testo in colonna codice parte da [Part Number Column](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Part_Number_Column.htm). Nella **distinta basata su Excel** la colonna PART NO. non si può eliminare ([Bill of Materials - Overview](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm)) |
| Descrizione | Quando il codice manca o non coincide con l'anagrafica |
| Quantità | Da confrontare con l'assieme e con la configurazione scelta |
| Unità di misura | pz, kg, m: conta per import e magazzino |
| Materiale | Se compilato in proprietà personalizzate |
| Configurazione | Se la stessa parte entra con config diverse |
| Nome file / percorso | Tracciabilità verso il modello |
| Stato verifica | Completo, da controllare, codice assente, revisione da chiudere |

Il tracciato vero lo definisce l'ERP già in uso. Se un campo non ha destinazione nell'import, non serve aggiungerlo «per sicurezza» all'export.

[Valuta il passaggio da SolidWorks a distinta e gestionale](/manifattura)

## Una persona conferma, poi si importa

Salvare in Excel non sostituisce il controllo. Una riga può essere formalmente pulita e comunque sbagliata per il vostro magazzino: codice cliente non mappato, quantità sommata su due configurazioni diverse, particolare soppresso in SolidWorks ma ancora in anagrafica, sottoassieme che in ERP è un articolo finito e in export esce piatto.

Chi conferma controlla fatti che, una volta scritti, diventano distinta e fabbisogno:

- il codice è il vostro, o è mappato sul vostro senza omonimia;
- la quantità è quella della configurazione commessa;
- i componenti esclusi dalla distinta o a quantità zero sono intenzionali;
- l'articolo già noto non viene ricreato;
- la revisione, se serve, viene dal disegno o dalle proprietà, non dal nome file.

È la stessa regola di [non collegare un agente in scrittura diretta sull'ERP](/blog/non-collegare-agenti-ai-direttamente-erp): si prepara, si conferma, poi arriva un import tracciato.

Se il gestionale è **Odoo Manufacturing**, il perimetro distinta e componenti dopo la conferma è in [Odoo produzione e distinta base](/blog/odoo-produzione-distinta-base). Per gli altri ERP vale lo stesso schema: file o CSV sul tracciato che quel sistema accetta.

## Il gestionale riceve la lista già chiusa

Solo dopo la conferma preparate l'import verso il modulo produzione o l'anagrafica articoli. Non serve una scrittura diretta dal PC di progettazione. Non serve sostituire il gestionale.

**Articolo già noto.** Si controlla codice e revisione. Non si ricrea l'anagrafica se la geometria è cambiata senza che il cliente l'abbia scritto: confronto indice e modello come in [ciclo e revisione](/blog/ciclo-e-revisione-non-escono-dallo-step).

**Articolo nuovo.** Si confermano codice, descrizione, quantità, eventuale livello (sottoassieme vs componente). Poi si crea in ERP.

**Lista piatta vs multilevel.** Dal CAD può uscire tutto in un unico livello. In gestionale a volte il sottoassieme è un articolo con distinta propria. Quella decisione è ufficio tecnico, non il comando Salva con nome.

Quando manca del tutto la struttura (solo PDF del complessivo, STEP senza distinta), non recuperate il problema con l'export della distinta: tornate a [scomporre l'assieme](/blog/distinta-da-disegno-non-e-un-carico).

## Limiti da sapere prima di automatizzare

**Fusione righe.** Su distinta su tabella e tipo Indented, l'unione passa da **Combine Identical Components** o da operazioni nella colonna struttura assieme ([Restructuring BOMs](https://help.solidworks.com/2026/english/solidworks/sldworks/c_restructuring_boms.htm)). Su **distinta basata su Excel**, l'help segnala la combinazione automatica quando tutti i campi coincidono tranne il numero di posizione ([Bill of Materials - Overview](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm)). Il foglio va letto, non fidato al 100%.

**Configurazioni multiple.** Una distinta può mostrare più configurazioni dell'assieme in colonne separate. L'import ERP di solito ne vuole una alla volta.

**Strutture saldate e taglio.** Il tipo Detailed cut list e le opzioni di raggruppamento hanno regole proprie nel PropertyManager. Se non lavorate con strutture saldate, non è il tipo giusto.

**Distinta Excel salvata dal disegno.** Il file esportato e la distinta nel disegno divergono. Archiviate il file esterno che controllate.

**PDM e distinte calcolate.** In SOLIDWORKS PDM Professional potete aprire distinte in Excel da Esplora file, con colonna **Level** sulle strutture rientrate ([Opening Indented BOMs in Excel](https://help.solidworks.com/2026/english/EnterprisePDM/fileexplorer/t_opening_BOMs_in_Excel.htm)). Serve PDM a parte rispetto al solo posto SolidWorks CAD: non date per scontato di averlo se non è nel contratto.

**Niente anagrafica automatica.** Esportare «BRACKET_12» non lo collega al codice interno. La mappatura resta lavoro vostro.

## Cosa fare questa settimana

1. Aprite un assieme reale, recente, con sottoassiemi e almeno una configurazione.
2. Inserite una distinta su tabella con il **tipo** che usate davvero in produzione (Parts only, Indented o Flattened).
3. Verificate che i codici siano in **proprietà personalizzate**, non solo nei nomi file.
4. Esportate in **xlsx**, confrontate il foglio con la distinta che avreste scritto a mano.
5. Segnate le righe dove il gestionale chiederebbe decisione umana (codice vuoto, sottoassieme, revisione).
6. Solo dopo definite chi conferma e quale tracciato accetta il vostro ERP.

Il passaggio tra ufficio tecnico, acquisti e produzione è il contesto di [Frasma per la manifattura](/manifattura). Per documenti, distinte e preventivi verso l'ERP resta utile il caso [Documenti ERP e preventivi manifatturieri](/casi/documenti-erp-manifattura).

## FAQ

### La distinta esportata finisce da sola nel gestionale?

No. SolidWorks produce una tabella o un file Excel. L'anagrafica e la distinta in ERP nascono dopo conferma umana e import sul tracciato che usate già.

### Meglio distinta nell'assieme o nel disegno?

Potete creare la distinta su tabella nell'assieme e poi copiarla o collegarla al disegno. Per l'export verso Excel conta la tabella che controllate, assieme o disegno, purché rifletta la configurazione giusta.

### Qual è la differenza tra Parts only e Top-level only?

**Top-level only** elenca particolari e sottoassiemi, non i pezzi dentro i sottoassiemi. **Parts only** espande i componenti dei sottoassiemi e non lista i sottoassiemi come righe. La scelta dipende da come registrate gli articoli in gestionale ([PropertyManager](https://help.solidworks.com/2026/english/Solidworks/sldworks/HIDD_DVE_INSERT_BOM.htm)).

### Il file Excel resta aggiornato se cambio il modello?

La distinta **nel modello** può aggiornarsi con **Automatic update of BOM** se attivo. Il file Excel già salvato su disco **non** si aggiorna da solo: va riesportato o tenuto come snapshot controllato.

### E se il cliente ha mandato solo il PDF del complessivo?

L'export della distinta non sostituisce la scomposizione. Partite da [distinta da disegno non è un carico](/blog/distinta-da-disegno-non-e-un-carico).

Se oggi ricopiate la distinta a mano dalla finestra di SolidWorks, un assieme vero e un foglio controllato bastano per misurare quanto tempo risparmiate prima di toccare l'ERP.

[Valuta il passaggio da SolidWorks a distinta e gestionale](/manifattura)

---

**Fonti**

- Dassault Systèmes, *Bill of Materials Overview*, SOLIDWORKS Design Help 2026. [https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials1.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials1.htm)
- Dassault Systèmes, *Bill of Materials - Overview*, SOLIDWORKS Design Help 2026 (sezione Excel-based BOM: aggiornamento automatico, fusione righe, colonna PART NO.). [https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/c_Bill_of_Materials_-_Overview2.htm)
- Dassault Systèmes, *Combining Like Items in BOMs*, SOLIDWORKS Design Help 2026 (distinta su tabella, tipo Indented). [https://help.solidworks.com/2026/english/SolidWorks/sldworks/t_combining_like_items_boms.htm](https://help.solidworks.com/2026/english/SolidWorks/sldworks/t_combining_like_items_boms.htm)
- Dassault Systèmes, *Restructuring BOMs*, SOLIDWORKS Design Help 2026. [https://help.solidworks.com/2026/english/solidworks/sldworks/c_restructuring_boms.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/c_restructuring_boms.htm)
- Dassault Systèmes, *Bill of Materials - Part Number Column*, SOLIDWORKS Design Help 2026. [https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Part_Number_Column.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Part_Number_Column.htm)
- Dassault Systèmes, *Bill of Materials PropertyManager*, SOLIDWORKS Design Help 2026 (tipi distinta, configurazioni). [https://help.solidworks.com/2026/english/Solidworks/sldworks/HIDD_DVE_INSERT_BOM.htm](https://help.solidworks.com/2026/english/Solidworks/sldworks/HIDD_DVE_INSERT_BOM.htm)
- Dassault Systèmes, *Inserting a Bill of Materials into a Drawing*, SOLIDWORKS Design Help 2026. [https://help.solidworks.com/2026/english/solidworks/sldworks/t_Inserting_a_Bill_of_Materials_into_a_Drawing.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Inserting_a_Bill_of_Materials_into_a_Drawing.htm)
- Dassault Systèmes, *Inserting a Bill of Materials into an Assembly or Part*, SOLIDWORKS Design Help 2026. [https://help.solidworks.com/2026/english/SolidWorks/Sldworks/t_inserting_bom_assembly_part.htm](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/t_inserting_bom_assembly_part.htm)
- Dassault Systèmes, *Bills of Materials in Assembly Documents*, SOLIDWORKS Design Help 2026. [https://help.solidworks.com/2026/english/SolidWorks/Sldworks/c_Bills_of_Material_in_Assembly_DocumentsOH.htm](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/c_Bills_of_Material_in_Assembly_DocumentsOH.htm)
- Dassault Systèmes, *Creating Bills of Materials from Parts or Assemblies*, SOLIDWORKS Design Help 2025 (Parts only e Top-level only senza disegno). [https://help.solidworks.com/2025/English/Solidworks/sldworks/t_creating_boms_parts_assemblies.htm](https://help.solidworks.com/2025/English/Solidworks/sldworks/t_creating_boms_parts_assemblies.htm)
- Dassault Systèmes, *Exporting BOMs*, SOLIDWORKS Design Help 2026 (formati Excel, miniature). [https://help.solidworks.com/2026/english/solidworks/sldworks/t_Saving_BOMs.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Saving_BOMs.htm)
- Dassault Systèmes, *Bill of Materials - Save as Excel File*, SOLIDWORKS Design Help 2026 (distinta basata su Excel, file non collegato). [https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Save_as_Excel_File.htm](https://help.solidworks.com/2026/english/solidworks/sldworks/t_Bill_of_Materials_-_Save_as_Excel_File.htm)
- Dassault Systèmes, *Bill of Materials - Custom Properties*, SOLIDWORKS Design Help 2026 (solo distinta basata su Excel). [https://help.solidworks.com/2026/english/SolidWorks/sldworks/c_Bill_of_Materials_-_Custom_Properties.htm](https://help.solidworks.com/2026/english/SolidWorks/sldworks/c_Bill_of_Materials_-_Custom_Properties.htm)
- Dassault Systèmes, *Custom Properties and Configuration-Specific Properties*, SOLIDWORKS Design Help 2026 (spazi nel Property Name per tipo distinta). [https://help.solidworks.com/2026/english/SolidWorks/Sldworks/HIDD_CUSTOM_PROPERTIES.htm](https://help.solidworks.com/2026/english/SolidWorks/Sldworks/HIDD_CUSTOM_PROPERTIES.htm)
- Dassault Systèmes, *Opening Indented BOMs in Excel*, SOLIDWORKS PDM Help 2026. [https://help.solidworks.com/2026/english/EnterprisePDM/fileexplorer/t_opening_BOMs_in_Excel.htm](https://help.solidworks.com/2026/english/EnterprisePDM/fileexplorer/t_opening_BOMs_in_Excel.htm)

In caso di differenza tra questo articolo e le pagine Dassault Systèmes, prevalgono i testi originali.

**Autore:** Francesco Saverio Mazzi — Frasma
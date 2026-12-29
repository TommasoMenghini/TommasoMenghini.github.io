---
ref: article-samples
layout: article
title: Campioni probabilistici e non probabilistici a confronto
description: Come vengono costruiti, quali errori comportano e quando possono essere utilizzati.
date: 2026-12-29
---

## Due modi di selezionare un campione

Un sondaggio raccoglie informazioni su una parte della popolazione, il **campione**, per trarre conclusioni sulla popolazione intera. L'affidabilità di queste conclusioni dipende in larga misura da come il campione viene selezionato.

In un **campione probabilistico** le unità sono estratte casualmente e ogni persona della popolazione ha una probabilità nota, e maggiore di zero, di essere inclusa. In un **campione non probabilistico** questa probabilità è sconosciuta. Spesso le persone si autoselezionano, per esempio cliccando su un annuncio o iscrivendosi a un panel.

<div class="art-table"><table><thead><tr><th></th><th>Probabilistico</th><th>Non probabilistico</th></tr>
</thead>
<tbody>
<tr><th>Selezione</th><td>Casuale</td><td>Non casuale</td></tr>
<tr><th>Sampling frame</th><td>Presente</td><td>Assente</td></tr>
<tr><th>Probabilità di inclusione</th><td>Nota e maggiore di zero</td><td>Sconosciuta</td></tr>
<tr><th>Inferenza</th><td>Fondata sulla teoria del campionamento</td><td>Dipende dalle assunzioni di un modello</td></tr>
<tr><th>Costi e tempi</th><td>Elevati</td><td>Ridotti</td></tr>
<tr><th>Criticità principale</th><td>Non risposta</td><td>Selection bias</td></tr>
</tbody>
</table></div>

### Il ruolo del sampling frame

Il **sampling frame** è l'elenco delle unità della popolazione da cui viene estratto il campione, come un registro anagrafico o una lista di indirizzi. Un campione non probabilistico ne è privo. Anche un panel online dispone di un elenco di iscritti, ma questo contiene solo chi ha scelto di farne parte.

L'assenza di un sampling frame ha tre conseguenze:

<div class="art-cards art-three"><div><h3>Nessuna estrazione casuale</h3>
<p>Senza un elenco della popolazione non è possibile affidare la selezione al caso.</p>
</div>
<div><h3>Nessun design weight</h3>
<p>Questi pesi sono l’inverso della probabilità di inclusione, che in questo caso non è nota.</p>
</div>
<div><h3>Errori indistinguibili</h3>
<p>Non si può stabilire se una persona manchi perché non raggiunta o perché non ha risposto.</p>
</div>
</div>

## Quando gli errori diventano selection bias

Tutti i sondaggi soffrono di una larga varietà di errori, di campionamento e non. Collettivamente ci si riferisce a questi errori come **total survey error**: gli errori di misurazione e di rappresentazione che si verificano lungo l'intero ciclo di vita di un sondaggio. I principali sono:

<dl class="art-terms"><dt>Errore di copertura</dt>
<dd>Il sampling frame non coincide con la popolazione target. Un sondaggio telefonico, ad esempio, non potrà mai raggiungere chi non possiede un telefono.</dd>
<dt>Errore di campionamento</dt>
<dd>Se 1000 persone sono selezionate a caso, è inverosimile che le loro opinioni corrispondano esattamente a quelle dell’intera popolazione. È l’errore più gestibile, in quanto si riduce aumentando la numerosità del campione.</dd>
<dt>Errore di non risposta</dt>
<dd>Chi non risponde differisce sistematicamente da chi risponde.</dd>
<dd class="art-aside">Un caso particolare è la <strong>non risposta differenziale</strong>: nei sondaggi elettorali i sostenitori di un partito che sta ottenendo buoni risultati sono più propensi a rispondere, mentre quelli di un partito in calo mostrano una minore disponibilità a partecipare.</dd>
<dt>Errore di misurazione</dt>
<dd>Lo strumento di intervista influisce sulla risposta, per esempio attraverso la formulazione della domanda.</dd>
</dl>

In un campione probabilistico è possibile studiare questi errori separatamente. In un campione non probabilistico, invece, i primi tre non sono più distinguibili e si parla complessivamente di **selection bias**.

<div class="art-errors"><p class="art-head">Campione probabilistico</p>
<span></span><p class="art-head art-head-right">Campione non probabilistico</p>
<ul><li>Copertura</li>
<li>Campionamento</li>
<li>Non risposta<span>anche differenziale</span></li>
</ul>
<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M3 17h26M19 7l10 10-10 10" fill="none" stroke="currentColor" stroke-width="4"/></svg>
<div class="art-merged">Selection bias</div>
<p class="art-both"><strong>Errore di misurazione:</strong> presente in entrambi i casi</p>
</div>

Si consideri un questionario promosso su Facebook. Chi non ha accesso a Internet, chi non usa Facebook o chi ha ignorato l'annuncio è automaticamente escluso dall'indagine. Le informazioni disponibili riguardano solo i partecipanti, dunque non è possibile quantificare il peso di ciascuna esclusione.

Aumentare il numero di risposte non risolve il problema: la stima diventa più precisa, ma il selection bias rimane.

## Da dove arrivano i campioni non probabilistici

Esistono diverse modalità per ottenere un campione non probabilistico, spesso combinate tra loro. Tra le più comuni:

<div class="art-cards"><div><svg viewBox="0 0 240 74" aria-hidden="true"><circle cx="30" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M21 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="54" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M45 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="78" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M69 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="102" cy="31" r="5.5" fill="var(--global-theme-color)"/><path d="M93 51a9 11 0 0 1 18 0z" fill="var(--global-theme-color)"/><circle cx="138" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M129 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="162" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M153 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="186" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M177 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="210" cy="31" r="5.5" fill="var(--global-text-color)"/><path d="M201 51a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><path d="M20 62h92M128 62h92" stroke="var(--global-text-color-light)" stroke-width="3"/></svg>
<h3>Campionamento per quote</h3>
<p>Si stabilisce la composizione del campione, per esempio per genere ed età, e si raccolgono risposte fino a completare ogni quota.</p>
</div>
<div><svg viewBox="0 0 240 74" aria-hidden="true"><path d="M0 26q30-14 60 0t60 0 60 0 60 0M0 60q30-14 60 0t60 0 60 0 60 0" fill="none" stroke="var(--global-text-color-light)" stroke-width="3"/><circle cx="34" cy="35" r="5.5" fill="var(--global-text-color)"/><path d="M25 55a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="82" cy="35" r="5.5" fill="var(--global-text-color)"/><path d="M73 55a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="206" cy="35" r="5.5" fill="var(--global-text-color)"/><path d="M197 55a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><rect x="122" y="18" width="50" height="40" rx="5" fill="var(--global-theme-color)"/><path d="M131 32h32M131 43h20" stroke="var(--button-text)" stroke-width="4"/></svg>
<h3>River sampling</h3>
<p>Un banner o un pop-up invita chi sta visitando un sito a compilare il questionario.</p>
</div>
<div><svg viewBox="0 0 240 74" aria-hidden="true"><path d="M22 32l34-16v44l-34-16z" fill="var(--global-theme-color)"/><path d="M66 30l26-9M66 38h28M66 46l26 9" stroke="var(--global-theme-color)" stroke-width="4"/><circle cx="122" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M113 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="150" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M141 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="178" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M169 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/><circle cx="206" cy="33" r="5.5" fill="var(--global-text-color)"/><path d="M197 53a9 11 0 0 1 18 0z" fill="var(--global-text-color)"/></svg>
<h3>Reclutamento tramite annunci</h3>
<p>I partecipanti sono raggiunti con inserzioni sui social media, rivolte a gruppi specifici.</p>
</div>
<div><svg viewBox="0 0 240 74" aria-hidden="true"><path d="M34 38L100 18M34 38L100 58M100 18L172 12M100 18L172 36M100 58L172 60" stroke="var(--global-text-color-light)" stroke-width="3"/><circle cx="34" cy="38" r="10" fill="var(--global-theme-color)"/><circle cx="100" cy="18" r="8" fill="var(--global-text-color)"/><circle cx="100" cy="58" r="8" fill="var(--global-text-color)"/><circle cx="172" cy="12" r="7" fill="var(--global-text-color)"/><circle cx="172" cy="36" r="7" fill="var(--global-text-color)"/><circle cx="172" cy="60" r="7" fill="var(--global-text-color)"/></svg>
<h3>Snowball sampling</h3>
<p>Chi ha partecipato invita i propri conoscenti. È utile per popolazioni difficili da raggiungere.</p>
</div>
</div>

Il campionamento per quote può ricordare quello stratificato, dal quale si distingue per l'assenza di un sampling frame e di una selezione casuale. Le quote garantiscono la somiglianza con la popolazione solo rispetto alle variabili scelte.

## Il campione probabilistico è ancora il gold standard?

Anche i campioni probabilistici presentano delle criticità. Negli Stati Uniti il tasso di risposta di molti sondaggi politici è inferiore al 10%, e un campione estratto casualmente può quindi non essere più rappresentativo una volta raccolte le risposte. Da qui la domanda: se entrambi i campioni richiedono aggiustamenti, ha ancora senso sostenere i costi di quello probabilistico?

Cornesse et al. (2020) hanno esaminato gli studi che confrontano i due approcci con dati di riferimento esterni, come censimenti e risultati elettorali.

<div class="art-figure"><h3>In 17 studi su 25 il campione probabilistico è più accurato</h3>
<div class="art-dots" role="img" aria-label="25 punti, uno per studio: 17 a favore del campione probabilistico, 8 senza una superiorità generale"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i><i class="art-hollow"></i></div>
<div class="art-legend"><div><i></i><span><strong>17</strong> campione probabilistico più accurato</span></div>
<div class="art-hollow"><i></i><span><strong>8</strong> nessuna superiorità generale del campione probabilistico</span></div>
</div>
<p>Stime univariate, come medie e percentuali. Conteggio basato sulla Tabella 1 di Cornesse et al. (2020).</p>
</div>

Il vantaggio è meno evidente quando si studiano le relazioni tra variabili. Nella maggior parte dei casi, inoltre, la ponderazione non è stata sufficiente a eliminare il bias dei campioni non probabilistici. La raccomandazione degli autori è di continuare ad affidarsi ai campioni probabilistici.

Questo non esclude l'utilizzo di un campione non probabilistico, che può essere adatto per:

- testare un questionario;
- esplorare un fenomeno e formulare ipotesi;
- condurre esperimenti con assegnazione casuale ai gruppi;
- studiare popolazioni difficili da raggiungere.

### Integrare i due campioni

I due approcci possono anche essere combinati, in due direzioni:

<div class="art-cards art-pair"><div><h3>Il probabilistico corregge</h3>
<p>Un campione probabilistico di qualità fa da riferimento per calcolare i pesi da assegnare alle unità di quello non probabilistico.</p>
</div>
<div><h3>Il non probabilistico supporta</h3>
<p>Quando il campione probabilistico è piccolo, i dati non probabilistici aggiungono informazione e possono rendere le stime più precise, a costi contenuti.</p>
</div>
</div>

Anche l'integrazione si basa su assunzioni, in particolare sul fatto che le variabili disponibili spieghino il meccanismo di selezione. Il campione probabilistico rimane dunque il riferimento per fare inferenza su una popolazione, mentre quello non probabilistico può affiancarlo o essere utilizzato per obiettivi diversi.

<div class="art-refs"><p><strong>Riferimenti</strong></p>
<p>Cornesse, C. et al. (2020). <a href="https://doi.org/10.1093/jssam/smz041">A review of conceptual approaches and empirical evidence on probability and nonprobability sample survey research</a>. <i>Journal of Survey Statistics and Methodology</i>, 8, 4–36.</p>
<p>Gelman, A. (2021). <a href="https://doi.org/10.1080/2330443X.2021.1971126">Failure and success in political polling and election forecasting</a>. <i>Statistics and Public Policy</i>, 8(1), 67–72.</p>
<p>Rohr, B. et al. (2024). <a href="https://doi.org/10.15465/gesis-sg_en_050">When are non-probability surveys fit for my purpose?</a> GESIS Survey Guidelines.</p>
<p>Salvatore, C. <i>Survey Data Integration, Day 1: Nonprobability samples</i>. Slide del corso GESIS.</p>
<p>Wiśniowski, A. et al. (2020). <a href="https://doi.org/10.1093/jssam/smz051">Integrating probability and nonprobability samples for survey inference</a>. <i>Journal of Survey Statistics and Methodology</i>, 8, 120–147.</p>
</div>

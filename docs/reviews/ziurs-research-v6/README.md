# Neodvisni pregled raziskave ZIURS, različica 6

**English abstract.** This folder prepares the sixth independent review of the ZIURS case study. The
candidate is commit `b386bb49e8054c6c7ece03c42dfdc01a70acc6a2` on `main`. The brief and the prompt are
the same for any reviewer; the owner chose one review, by Codex only (2 December 2026).

Version 6 differs from version 5 (`c2a880f`) in four ways:
- it answers the findings of the fifth review (Codex only)
  ([`../ziurs-research-v5/response.md`](../ziurs-research-v5/response.md));
- it adds research done later on 2 December 2026, listed below;
- the top-level, case-study, evidence and sources READMEs were brought up to date;
- every English abstract of the living documents was checked again against its text by three
  fresh-context agents; 37 discrepancies (mostly lost qualifications and omitted findings, one stale
  count) were corrected, together with stale status lines in the bodies and one wrong date.

The new research:
- a review of the RTV referendum archive (73 articles besides the organisers' chats), with nine articles
  captured: the Government's announced budget revision, the retailers' pass-through pledge and a draft
  price decree, two legal scholars on what a rejection means for the tax provisions, the doctors'
  organisations, a tax adviser on lump-sum filers, and both sides on employer recovery claims;
- Constitutional Court decision U-I-181/16 (2018) with its two concurring opinions, found through one of
  those articles: ZIURS narrows the ZZZS's recovery claims against employers but leaves the parallel
  article 191 of ZPIZ-2 unchanged;
- evidence on VAT pass-through (a Croatian Tax Administration survey of the 2022 food cut, an IMF working
  paper on the euro area, a CESifo working paper on Germany's 2020 cut), which makes full pass-through
  an upper bound in the distribution scenarios;
- the Fiscal Council president's reading of the ministry's EUR 647 million estimate, and two more
  economists (Damijan, Mrak).

The brief asks reviewers, above all, to check four things:
- whether the version 5 corrections hold;
- whether the new findings follow from the captured sources, keep their labels (reported, opinion, own
  conclusion) and show both sides;
- whether the pass-through evidence is read fairly, including the evidence that points the other way;
- whether the abstracts, READMEs and deliverables match the evidence.

These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `b386bb49e8054c6c7ece03c42dfdc01a70acc6a2` |
| prejšnji kandidat | `c2a880f35e2b9cdeef268ba2f6d0e469ed16d3eb` (različica 5; razlika je 32 commitov, od tega 17 po odzivu na peti pregled, `10d3d87`) |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `655e82e` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); sama metoda ni predmet pregleda, njena uporaba je |
| stanje ob pripravi | 2. 12. 2026; referendum o ZIURS je 6. 12. 2026, izid v kandidatu ni zajet |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (2. 12. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| zunanji programi | `node tools/check-tools.mjs` (koren) | vseh 7 prisotnih (Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`) |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:809d8b7f…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 27 od 27 |
| viri | `node ../../tools/capture-source.mjs --verify` | 321 vrstic, 0 težav (en zasebni vir ni na tem računalniku) |
| razredi pravic | `node ../../tools/rights-register.mjs` | razred 1: 90, razred 2: 52, razred 3: 179; javnih 142 |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne (27, 52 in 29 trditev v odgovoru), izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 185, fiskalnih 18, cilj 15) |
| pregled odvisnosti | `node analysis/dependency-review-coverage.mjs` | 117 zapisov, 11 sklopov, 3 odprti zapisi |
| trditve v kampanji | `node analysis/campaign-claims-summary.mjs` | strani: zagovorniki 184 vrstic (1 v nasprotju), nasprotniki 380 (4); klepeti: 384 (1) in 496 (6) |
| ponovljivost | vseh 18 skriptov v `tools/` in `analysis/` znova pognanih (brez `diff-articles.mjs`, ki ne piše), izrisi preiskav znova izdelani | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 142 javnih virov, 1 zadetek (besedilo ZPIZ-2 »naslov prebivališča«, ni osebni podatek) |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 1044 od 1044 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt).

## Kaj pregledati, po prioriteti

1. **Ali popravki po petem pregledu držijo.** [`../ziurs-research-v5/response.md`](../ziurs-research-v5/response.md)
   navaja za vsako ugotovitev N1–N9 in preostanek v4 N7 presojo, commit in spremembo. Preverite, ali je
   popravek narejen, pravilen in brez nove napake. Posebej: ali je vrstica 4za.si zdaj pravilno »v
   nasprotju« in ali so od nje odvisna števila povsod popravljena.
2. **Regresni zahtevki in U-I-181/16.**
   [`evidence/government-objections.md`](../../../case-studies/slovenia-ziurs-2026/evidence/government-objections.md),
   razdelek »Regresni zahtevek ZZVZZ«:
   - ali je odločba (`usrs-u-i-181-16-odlocba`, str. 1, 8–10, 13, 15) prebrana pravilno, posebej 27. točka,
     ki je zapisana kot mimogrede izrečeno stališče in ne kot zapoved;
   - ali res drži, da ZIURS 191. člena ZPIZ-2 ne spremeni (`ul-2022-48-zpiz2-upb18`, str. 88;
     `pisrs-zpiz2-npb-400298307`), in ali je razlika ZZZS/ZPIZ pravilno opisana;
   - ali je `Q-REGRES-USTAVA` pravilno odprto vprašanje za stroko.
3. **Prenos DDV v cene.** [`evidence/distribution.md`](../../../case-studies/slovenia-ziurs-2026/evidence/distribution.md),
   razdelek o prenosu: hrvaška analiza (`hr-porezna-2023-analiza-cijena-pdv`, str. 1–2, zajeta prek
   Internet Archive), delovni dokument IMF 15/214 (str. 2) in CESifo 12922 (PDF str. 4). Ali so viri
   povzeti pošteno, vključno z nemškim dokazom, ki kaže v drugo smer; ali je sklep »popoln prenos je
   zgornja meja« upravičen lasten sklep; ali so meje hrvaške ankete navedene.
4. **Javne finance in Fiskalni svet.** [`evidence/fiscal-estimates.md`](../../../case-studies/slovenia-ziurs-2026/evidence/fiscal-estimates.md):
   napovedani rebalans (`news-rtv-798789-mf-ocena`, `news-rtv-799990-sircelj-rebalans`) in izjava
   predsednika Fiskalnega sveta (`news-rtv-798831-kracun-mrak`). Ali je sklep »blizu po velikosti, ne po
   času« podprt; ali so navedbe iz medijev označene kot navedbe.
5. **Pravniki in ekonomisti iz medijev.** [`evidence/constitutional-court.md`](../../../case-studies/slovenia-ziurs-2026/evidence/constitutional-court.md)
   (Avbelj, Kukavica) in [`evidence/stakeholder-positions.md`](../../../case-studies/slovenia-ziurs-2026/evidence/stakeholder-positions.md)
   (Damijan, Mrak, zdravniki, davčni svetovalec, delodajalci in sindikati o regresnih zahtevkih): ali je izbor
   iz arhiva RTV opisan pošteno in ali so mnenja ločena od dejstev.
6. **Angleški povzetki, README in sinteza.** Povzetki so bili 2. 12. 2026 ponovno preverjeni. Ali
   povzetek ali README trdi kaj, česar besedilo ne trdi, ali izpusti kaj bistvenega. Ali poročilo (A),
   povzetek (B), pregled hipotez (E) in esej (I) ohranijo oznake dokazov in nevtralnost pred referendumom.
7. **Zajem prek brskalnika in pravila pravic.** Novi pravili v
   [`tools/rights-register.mjs`](../../../tools/rights-register.mjs) (`cesifo-`, `hr-porezna-`) in vrstice
   manifesta za vire, shranjene prek brskalnika ali iz Internet Archive: ali so omejitve zapisane.

Zunaj obsega: pripeti semantic-core sam po sebi, oblika in slog.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout b386bb49e8054c6c7ece03c42dfdc01a70acc6a2
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`.
- **Viri, ki jih `--fetch-missing` ne obnovi z enakimi bajti:**
  - viri, shranjeni prek brskalnika (IMF, OECD, CESifo, pogoji OECD); orodje jih le našteje;
  - dinamične strani (kampanja, klepeti in novice RTV, Siol, strani strank, `gov.si`, ESS, strani DS,
    dobesedni zapis odbora na strani DZ, PISRS JSON z novejšim prečiščenim besedilom): danes lahko vrnejo
    druge bajte.
- Hrvaška analiza je zajeta iz posnetka Internet Archive z dne 8. 6. 2026; izvirni naslov na
  porezna-uprava.gov.hr je 2. 12. 2026 vrnil stran 404.
- Navedek ali številko preverite ob sliki strani: `pdftoppm -r 100 -f N -l N -png <pdf> <predpona>`.
  Besedilna plast in OCR sta izpeljavi, ne vir.
- Preiskave: iz `semantic-core/` `node tools/inquiry.mjs validate|render <pot>`. Testiranja z mutacijami
  izvajajte v ločeni kopiji metode, nikoli v pripetem drevesu.
- Pravila raziskave: [`AGENTS.md`](../../../AGENTS.md),
  [`case-studies/slovenia-ziurs-2026/AGENTS.md`](../../../case-studies/slovenia-ziurs-2026/AGENTS.md); naloga:
  [`prompts/2026-11-30-initial-research-prompt.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md);
  odločitve lastnika v [`prompts/`](../../../prompts/).

## Kar je že znano

Te omejitve so v raziskavi zapisane. Presodite, ali so zapisane dovolj jasno in ali spreminjajo sklepe.

- Novi viri iz arhiva RTV so novinarska poročila; izjave ministra, predsednika Fiskalnega sveta, pravnikov
  in ekonomistov so navedbe, kot jih povzema MMC. Osnutek uredbe o cenah ni zajet.
- Hrvaška analiza temelji na prijavah trgovcev za izbrane dneve, brez kontrolne skupine; delovna dokumenta
  IMF in CESifo nista recenzirana objava IMF; CESifo uporablja zaupne mikropodatke, ki jih raziskava nima.
- Za Slovenijo ni podatkov o prenosu; indeksi porazdelitve so relativni in od enakega deleža prenosa niso
  odvisni, zneski v evrih pa so.
- `Q-REGRES-USTAVA` je pravno vprašanje; ali ZZZS v praksi zahteva povračilo tudi ob izvedenih ukrepih
  (trditev OZS), register ne more preveriti.
- Ostaja iz prejšnjih različic: zapisnik ESS 17. 4. 2026 ni objavljen; zneski ZZZS o izpadu pri dolgotrajni
  oskrbi so iz poročila MMC; finančni načrt ZZZS za 2027 še ni sprejet; branji kapice in prispevka za DO
  sta odprti; izbor interventnih zakonov je po naslovu in širina ni primerjana; objave ZZDej-N v Uradnem
  listu nismo videli; `Q-132` in prenos U-I-146/12 sta pravni vprašanji; trije zapisi odvisnosti ostajajo
  odprti; prečiščena besedila iz PISRS so neuradna.
- Trditve v kampanji so izluščili in presodili agenti; slepo je ponovno presojenih 60 vrstic klepetov.
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregled: [`../ziurs-research-v5/codex/`](../ziurs-research-v5/codex/) in odziv nanj. Pri prioriteti 1
ga berite; pri prioritetah 2 do 7 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo (npr. `codex/` ali `gemini/`). Datoteka `README.md` v podmapi
naj vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po petem pregledu**: za vsako ugotovitev iz `../ziurs-research-v5/response.md`
   ena vrstica (drži / delno / ne drži, z dokazom, kjer ne drži).
3. **Nove ugotovitve**, vsaka z oznako (P1 = sklep ne drži ali je bistveno zavajajoč; P2 = pomembna
   pomanjkljivost, ki jo je treba popraviti; P3 = manjša), datoteko in vrstico ali poglavje, dokazom
   (vir, stran, ukaz) in predlogom popravka.
4. **Kar ste preverili in drži**, z velikostjo in načinom izbire vzorca, kjer ste vzorčili.
5. **Česa niste preverili.**
6. Izjavo, da je pregled s pomočjo AI, in s katerim modelom.

Pregledovalec ne popravlja raziskave. Popravke na podlagi ugotovitev naredi raziskava v ločenih
commitih z odzivom na vsako ugotovitev.

## Navodilo za pregledovalca (enako za vse pregledovalce)

```
You are an independent reviewer of a research candidate in the repository
https://github.com/mihafreenode/state-in-production, commit b386bb49e8054c6c7ece03c42dfdc01a70acc6a2 (branch main).
Read docs/reviews/ziurs-research-v6/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the sixth review. First check whether the corrections made after the fifth review
(docs/reviews/ziurs-research-v5/response.md) hold. Then review the new material in the priority
order the brief gives: employer recovery claims and decision U-I-181/16, the VAT pass-through
evidence, the budget revision and the Fiscal Council president's statement, the legal scholars and
economists taken from media reports, the English abstracts, READMEs and deliverables, and the
browser and Internet Archive captures with their rights rules. Rerun the scripts that produce the
numbers you rely on, check quotations and numbers against page images, and judge whether conclusions
follow from the evidence, whether both sides are shown, and whether qualifications were lost.
Successful validation of an inquiry is not evidence that its conclusion is right. For priorities 2
to 7, form your own findings before reading the earlier review.

Do not modify the research or the pinned semantic-core tree. Write your review only to
docs/reviews/ziurs-research-v6/<your-name>/README.md in Slovenian with an English abstract, in the
format the brief specifies (recommendation; a verdict on each finding of the fifth review; new
findings graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds, with
your sample sizes; what you did not check; a statement that the review is AI-assisted, with the
model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

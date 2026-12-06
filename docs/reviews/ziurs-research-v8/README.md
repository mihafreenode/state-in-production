# Neodvisni pregled raziskave ZIURS, različica 8

**English abstract.** This folder prepares the eighth independent review of the ZIURS case study. The
candidate is commit `5e63be551ebaaaf8897350764f4a0252639c3481` on `main`. The brief and the prompt are the same for any reviewer; the owner chose one review, by Claude Fable only (6 December 2026, because of quotas).

Version 8 differs from version 7 (`86e6ad5`) in four ways:
- it answers the findings of the seventh review (Codex only)
  ([`../ziurs-research-v7/response.md`](../ziurs-research-v7/response.md));
- it adds research done from 4 to 6 December 2026, listed below;
- the deliverables and READMEs were brought up to date with that research;
- every English abstract and status line of the documents changed since version 7 was checked against its
  text by two fresh-context agents; of 35 discrepancies, 34 were corrected before the candidate (among them stale
  abstracts that still called later-reproduced figures unverified, one debate count after the Belgian
  correction, and stale corpus counts; the language of the status entries was left as it is); the rights rows of four election-commission pages, missing from an
  earlier commit, were added.

The new research:
- **breadth and precedent (H6, H8):** a comparison of ZIURS with 22 other intervention laws, then 83 intervention,
  measures and budget laws (policy-field spread and written ties between fields), then, by the owner's
  decision, a census of all 1,395 laws the National Assembly adopted in terms VI to X; ten amend nine or more
  other standing acts, nine of them Government laws, and ZIURS is 10th and the only members' bill among them;
  referendum outcomes of three other adopted laws from the State Electoral Commission;
- **primary checks of commentators' and Razvojnik's claims:** housing needs, unoccupied dwellings, migration
  and migrants' education, the IMD ranks, the AHK survey, trust, digital skills and deprivation, income-tax
  concentration, ZPIZ pension recipients, ZZZS access, recovery and budget data, teacher shortage;
- **Constitutional Court decisions** U-I-79/25 (concessionaires' surpluses) and U-I-158/24 (presumptive tax and
  new-resident relief), with separate opinions;
- **campaign and commentary claims:** the whole ZaZakon site and both calculators (163 rows), the Delo
  calculator, further RTV, Delo and 24ur articles and a LinkedIn article, checked by the campaign rules;
- **the EU contribution-ceiling count** corrected from 18 to 19 of 27 with a Belgian national source.

The brief asks reviewers, above all, to check five things:
- whether the version 7 corrections hold;
- whether the breadth measures and the census are a fair reading of the adopted texts and support the
  conclusion that a broad permanent omnibus is not new while a members' bill of this breadth is;
- whether the primary checks keep descriptive figures apart from causal claims and record what stays open;
- whether the claim checks apply the campaign rules consistently to both sides;
- whether the abstracts, READMEs and deliverables match the evidence.

These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `5e63be551ebaaaf8897350764f4a0252639c3481` |
| prejšnji kandidat | `86e6ad5171d63b57dd7cee0a338680d3cdc68ed2` (različica 7; razlika je 95 commitov, od tega 85 po zadnjem popravku po sedmem pregledu, `512fcb2`) |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `655e82e` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); sama metoda ni predmet pregleda, njena uporaba je |
| stanje ob pripravi | 6. 12. 2026, na dan referenduma o ZIURS; izid v kandidatu ni zajet |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (6. 12. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| zunanji programi | `node tools/check-tools.mjs` (koren) | vseh 7 prisotnih (Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`) |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:809d8b7f…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 31 od 31 |
| viri | `node ../../tools/capture-source.mjs --verify` | 1.950 vrstic, 1.940 datotek prisotnih in pravilnih, en zasebni vir ni na tem računalniku, 0 težav |
| razredi pravic | `node ../../tools/rights-register.mjs` | razred 1: 1.497, razred 2: 97, razred 3: 300, razred 4: 56; javnih 282 |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne (27, 60 in 29 trditev v odgovoru) |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 185, fiskalnih 18, cilj 15) |
| pregled odvisnosti | `node analysis/dependency-review-coverage.mjs` | 117 zapisov, 11 sklopov, 3 odprti zapisi |
| trditve | `node analysis/campaign-claims-summary.mjs` | zagovorniki 347 vrstic (5 v nasprotju), nasprotniki 380, klepeti 880, razprava v DZ 309 (4), TV soočenje 41 (2); komentatorji (`commentary-claims.csv`, ni v štetju) 302 |
| popis zakonov | `node analysis/law-census.mjs`, `node analysis/omnibus-breadth.mjs --census` | 1.395 zakonov, vsa besedila prebrana; pragovi 66 / 22 / 10 |
| ponovljivost | vseh 46 skriptov v `tools/` in `analysis/` (brez `diff-articles.mjs`, ki ne piše) in `omnibus-breadth.mjs --census` znova pognanih, izrisi preiskav znova izdelani | brez razlik v `data/derived/`, `figures/` in `model/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 282 javnih virov, 10 zadetkov, vsi zakonska besedila (»naslov prebivališča«), ni osebni podatek |
| licence | `docker run --rm -v <izvoz>:/data fsfe/reuse lint` na `git archive` kandidata | skladno z REUSE 3.3, 1279 od 1279 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt).

## Kaj pregledati, po prioriteti

1. **Ali popravki po sedmem pregledu držijo.** [`../ziurs-research-v7/response.md`](../ziurs-research-v7/response.md)
   navaja za vsako ugotovitev N1–N9 presojo, commit in spremembo. Preverite, ali je popravek narejen,
   pravilen in brez nove napake; posebej, ali se popravek belgijske razvrstitve (19 od 27, 5. 12. 2026) ujema
   z zapisi v `evidence/cap-study.md`, s presojami trditev obeh strani in s povzetki.
2. **Širina, raznorodnost in popis zakonov (H6, H8).** [`evidence/timeline.md`](../../../case-studies/slovenia-ziurs-2026/evidence/timeline.md),
   zapisi OMB01–OMB22; skripti [`analysis/omnibus-breadth.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/omnibus-breadth.mjs),
   [`analysis/omnibus-laws.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/omnibus-laws.mjs),
   [`analysis/law-census.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/law-census.mjs), tabela
   [`analysis/policy-fields.csv`](../../../case-studies/slovenia-ziurs-2026/analysis/policy-fields.csv) in trije
   pregledi v [`evidence/reviews/`](../../../case-studies/slovenia-ziurs-2026/evidence/reviews/) z 6. 12. 2026:
   - ali je populacija (vsi zakoni, katerih besedilo je DZ poslal DS, brez ratifikacij) pravilno izbrana iz odprtih
     podatkov DZ in ali je izbor 83 zakonov opisan pošteno;
   - ali zaznava spremenjenih aktov (novelirni stavki, sklici na Uradni list, »se:«, izključitev vstavljenega
     besedila v narekovajih) in mera »drugi stalni zakoni« pravilno štejeta; vzorčite zakone in jih preštejte ročno,
     posebej na pragu devetih in pri poslanskih zakonih;
   - ali sta ročna tabela področij in efektivno število področij ter besedilni delež veznih členov smiselna in ali so
     njune meje (zakon z enim novelirnim členom, majhno število členov, vezi zunaj besedila) zapisane;
   - ali sklep »širok trajen omnibus ni nov, poslanski takšne širine je« sledi iz podatkov in ali ne izgubi omejitev
     (mehanska zaznava, delne razveljavitve niso štete, namen ni merjen);
   - ali je odločitev lastnika o hrambi besedil popisa (`sources/local/`, javne vrstice manifesta s sha256;
     [`prompts/2026-12-06-full-census-adopted-laws.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-12-06-full-census-adopted-laws.md))
     izvedena tako, da je izračun ponovljiv (`capture-source.mjs --fetch-missing`).
3. **Primarne preverbe navedb komentatorjev in Razvojnika.** Datoteke `evidence/*-primary*.md`,
   `razvojnik-*.md`, `delo-breznik-panic.md`, `linkedin-*.md`, `migration-pay-households-review.md`,
   `trust-primary-check.md`, `zpiz-pension-recipients.md`, `zzzs-*.md` in pripadajoči skripti v `analysis/`:
   ali so številke prebrane pravilno (ob slikah strani ali zajetih datotekah), ali so opisne primerjave ločene od
   vzročnih sklepov o ZIURS, ali so odprte vrzeli zapisane in ali so neskladja v virih (MVI 2026, Razvojnikov saldo)
   predstavljena kot neskladja, ne kot naši popravki.
4. **Odločbi U-I-79/25 in U-I-158/24.** [`evidence/healthcare-surplus-judgment.md`](../../../case-studies/slovenia-ziurs-2026/evidence/healthcare-surplus-judgment.md),
   [`evidence/tax-alternatives-constitutional.md`](../../../case-studies/slovenia-ziurs-2026/evidence/tax-alternatives-constitutional.md):
   ali sta izrek in obrazložitev prebrana pravilno, ali so ločena mnenja ločena od stališča sodišča in ali je
   lasten sklep, da ustavna skladnost ureditve ne pomeni protiustavnosti njene odprave, utemeljen.
5. **Trditve kampanj in komentatorjev.** [`evidence/supporters-material.md`](../../../case-studies/slovenia-ziurs-2026/evidence/supporters-material.md)
   (ZaZakon, 163 vrstic), [`evidence/delo-calculator.md`](../../../case-studies/slovenia-ziurs-2026/evidence/delo-calculator.md),
   `evidence/commentary-claims.csv` in [`evidence/stakeholder-positions.md`](../../../case-studies/slovenia-ziurs-2026/evidence/stakeholder-positions.md):
   vzorčite vrstice obeh strani, preverite navedke ob zajetih datotekah in presoje ob pravilih iz
   [`evidence/campaign-claims.md`](../../../case-studies/slovenia-ziurs-2026/evidence/campaign-claims.md);
   posebej vrstice »v nasprotju« in ročno spremenjene presoje.
6. **Angleški povzetki, README in sinteza.** Ali povzetek ali README trdi kaj, česar besedilo ne trdi, ali izpusti
   kaj bistvenega. Ali poročilo (A), povzetek (B), pregled hipotez (E) in esej (I) ohranijo oznake dokazov in
   nevtralnost; ali je nova ugotovitev o širini predstavljena za obe strani.
7. **Pravila pravic in zasebnost.** Nova pravila v [`tools/rights-register.mjs`](../../../tools/rights-register.mjs)
   (med drugim `dz-adopted-`, `dz-census-`, `dvk-`, `zazakon-`, `razvojnik-`, `zzzs-`, `furs-`, `usrs-`, `linkedin-`,
   `be-onss-`, `imd-`, `ahk-`): ali so razredi utemeljeni, ali je kaj zasebnega v javnem drevesu in ali so pogoji
   navedbe zapisani.

Zunaj obsega: pripeti semantic-core sam po sebi, oblika in slog, izid referenduma 6. 12. 2026.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout 5e63be551ebaaaf8897350764f4a0252639c3481
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`.
- **Popis zakonov** potrebuje 1.312 besedil iz odprtih podatkov DZ (`dz-census-*`, okoli 600 MB), ki jih
  `--fetch-missing` pridobi z naslovov v manifestu; ohranijo se le ob ujemanju sha256. Za pregled ni treba
  pridobiti vseh: `data/derived/census-*` so javni, posamezne zakone lahko pridobite in preštejete ročno.
- **Viri, ki jih `--fetch-missing` ne obnovi z enakimi bajti:** viri, shranjeni prek brskalnika (IMF, OECD, CESifo,
  posnetki zaslona LinkedIn, TEDB), in dinamične strani (kampanja, ZaZakon, RTV, Delo, 24ur, Razvojnik, strani
  strank, `gov.si`, eUprava, ESS, DS, DVK, zapis seje DZ); danes lahko vrnejo druge bajte.
- Navedek ali številko preverite ob sliki strani: `pdftoppm -r 100 -f N -l N -png <pdf> <predpona>`.
  Besedilna plast in OCR sta izpeljavi, ne vir.
- Preiskave: iz `semantic-core/` `node tools/inquiry.mjs validate|render <pot>`. Testiranja z mutacijami
  izvajajte v ločeni kopiji metode, nikoli v pripetem drevesu.
- Pravila raziskave: [`AGENTS.md`](../../../AGENTS.md),
  [`case-studies/slovenia-ziurs-2026/AGENTS.md`](../../../case-studies/slovenia-ziurs-2026/AGENTS.md); naloga:
  [`prompts/2026-11-30-initial-research-prompt.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md);
  odločitve lastnika v [`prompts/`](../../../prompts/) in v `case-studies/slovenia-ziurs-2026/prompts/`.

## Kar je že znano

Te omejitve so v raziskavi zapisane. Presodite, ali so zapisane dovolj jasno in ali spreminjajo sklepe.

- Zaznava spremenjenih aktov je mehanska. Pred popravki se je na vzorcu 30 zakonov natančno ujemala v 22, po
  popravkih na novem vzorcu 20 v 18 (razvrstitev na pragu dveh v 19). Delne razveljavitve niso štete. Tabela
  področij je ročna; besedilna mera vezi ne vidi skupnih blagajn in uprav; enotnost namena ni merjena.
- Izid ZV-1G na referendumu 2021 ni zajet (DVK napoti na Uradni list RS 143/2021).
- Primarne preverbe so opisne; nobena ne ugotavlja vzročnega učinka ZIURS. Več primarnih vrzeli ostaja odprtih
  (ločena analiza ZPIZ, finančni načrt ZZZS 2027, delodajalska kohorta regresov, prvotna študija neto plačnikov,
  prekarnost); seznam je v statusu študije.
- Šest videoposnetkov kampanje ni vsebinsko pregledanih; kalkulatorji ZaZakon so pregledani statično, ne v brskalniku.
- Ostaja iz prejšnjih različic: zapisnik ESS 17. 4. 2026 ni objavljen; branji kapice in prispevka za DO sta odprti;
  `Q-132`, `Q-119A-MOD`, `Q-REGRES-USTAVA` in prenos U-I-146/12 so pravna vprašanja; trije zapisi odvisnosti
  ostajajo odprti; prečiščena besedila iz PISRS so neuradna.
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregled: [`../ziurs-research-v7/codex/`](../ziurs-research-v7/codex/) in odziv nanj. Pri prioriteti 1
ga berite; pri prioritetah 2 do 7 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Pregledovalec piše le v svojo podmapo (`fable/`; lastnik je 6. 12. 2026 zaradi kvot izbral le Claude Fable). Datoteka `README.md` v podmapi
naj vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po sedmem pregledu**: za vsako ugotovitev iz `../ziurs-research-v7/response.md`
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
https://github.com/mihafreenode/state-in-production, commit 5e63be551ebaaaf8897350764f4a0252639c3481 (branch main).
Read docs/reviews/ziurs-research-v8/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the eighth review. First check whether the corrections made after the seventh review
(docs/reviews/ziurs-research-v7/response.md) hold. Then review the new material in the priority
order the brief gives: the breadth comparison and the census of all 1,395 adopted laws (populations,
detection of amended acts, the policy-field and tie measures, and the conclusion for H6 and H8), the
primary checks of commentators' and Razvojnik's figures, decisions U-I-79/25 and U-I-158/24, the
campaign and commentary claim checks, the English abstracts, READMEs and deliverables, and the new
rights rules. Rerun the scripts that produce the numbers you rely on, count a sample of laws by hand,
check quotations and numbers against page images or the captured files, and judge whether conclusions
follow from the evidence, whether both sides are shown, and whether qualifications were lost.
Successful validation of an inquiry is not evidence that its conclusion is right. For priorities 2
to 7, form your own findings before reading the earlier review.

Do not modify the research or the pinned semantic-core tree. Write your review only to
docs/reviews/ziurs-research-v8/<your-name>/README.md in Slovenian with an English abstract, in the
format the brief specifies (recommendation; a verdict on each finding of the seventh review; new
findings graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds, with
your sample sizes; what you did not check; a statement that the review is AI-assisted, with the
model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

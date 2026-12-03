# Neodvisni pregled raziskave ZIURS, različica 7

**English abstract.** This folder prepares the seventh independent review of the ZIURS case study. The
candidate is commit `86e6ad5171d63b57dd7cee0a338680d3cdc68ed2` on `main`. The brief and the prompt are
the same for any reviewer; which reviewers run it is the owner's choice.

Version 7 differs from version 6 (`b386bb4`) in four ways:
- it answers the findings of the sixth review (Codex only)
  ([`../ziurs-research-v6/response.md`](../ziurs-research-v6/response.md)) and extends the government
  inquiry model with decision U-I-181/16;
- it adds research done on 3 December 2026, listed below;
- the deliverables and READMEs were brought up to date with that research;
- every English abstract and status line of the documents changed since version 6 was checked against its
  text by two fresh-context agents; 25 discrepancies were corrected (stale status lines and abstracts, one
  wrong food VAT rate, the wage measure behind a ratio, "coalition" counts that included Resni.ca, and
  verdict changes not recorded in the campaign material files).

The new research:
- Constitutional Court decision U-I-16/21 (2021), which annulled dismissal without a valid reason of workers
  meeting pension conditions but distinguished termination by law; campaign claims that the Court had
  already ruled "forced retirement" unconstitutional were recoded;
- ZPIZ's pension-fund scenarios and a labour-law scholar, as reported by MMC; two more economists on VAT;
- food VAT rates in Slovenia's four neighbours (Commission TEDB) and Eurostat's 2025 food price levels;
  campaign claims about neighbours' rates and about Croatian and foreign pass-through were re-judged;
- social security contribution ceilings in all 27 EU members: OECD schedules for 22, TEDB and national
  sources for the other five, then the Commission's MISSOC tables for the capped branches and each ceiling
  against Eurostat's average wage; a new shared tool reads the MISSOC workbook (`tools/xlsx.mjs`);
- the factual claims of two commentators (a consultant's LinkedIn analysis, a Delo column) and of the
  National Assembly debate of 2 December 2026 (309 claims from the session transcript), checked by the
  campaign rules.

The brief asks reviewers, above all, to check four things:
- whether the version 6 corrections hold;
- whether the EU ceiling comparison is a fair reading of OECD, TEDB, national and MISSOC sources, and
  whether its classification, ratios and limits support the conclusions drawn from it;
- whether the claim checks (commentators, debate) apply the campaign rules consistently to both sides;
- whether the abstracts, READMEs and deliverables match the evidence.

These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `86e6ad5171d63b57dd7cee0a338680d3cdc68ed2` |
| prejšnji kandidat | `b386bb49e8054c6c7ece03c42dfdc01a70acc6a2` (različica 6; razlika je 49 commitov, od tega 39 po zadnjem popravku po šestem pregledu, `f2ce8fb`) |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `655e82e` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); sama metoda ni predmet pregleda, njena uporaba je |
| stanje ob pripravi | 3. 12. 2026; referendum o ZIURS je 6. 12. 2026, izid v kandidatu ni zajet |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (3. 12. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| zunanji programi | `node tools/check-tools.mjs` (koren) | vseh 7 prisotnih (Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`) |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:809d8b7f…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 30 od 30 (novi `tools/xlsx.test.mjs`) |
| viri | `node ../../tools/capture-source.mjs --verify` | 355 vrstic, 0 težav (en zasebni vir ni na tem računalniku) |
| razredi pravic | `node ../../tools/rights-register.mjs` | razred 1: 92, razred 2: 71, razred 3: 192; javnih 163 |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne (27, 60 in 29 trditev v odgovoru), izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 185, fiskalnih 18, cilj 15) |
| pregled odvisnosti | `node analysis/dependency-review-coverage.mjs` | 117 zapisov, 11 sklopov, 3 odprti zapisi |
| trditve | `node analysis/campaign-claims-summary.mjs` | strani: zagovorniki 184 vrstic (1 v nasprotju), nasprotniki 380 (4); klepeti: 384 (1) in 496 (6); razprava v DZ: 197 (2) in 112 (3); komentatorja (`commentary-claims.csv`, ni v štetju): 34 vrstic (4) |
| zgornje meje prispevkov | `node analysis/eu-ssc-ceilings.mjs`, `node analysis/eu-ssc-branches.mjs` | 18 od 27 (polno 15), brez meje 9; vsi navedki MISSOC in TEDB najdeni v zajetih datotekah |
| ponovljivost | vseh 22 skriptov v `tools/` in `analysis/` znova pognanih (brez `diff-articles.mjs`, ki ne piše), izrisi preiskav znova izdelani | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 163 javnih virov, 1 zadetek (besedilo ZPIZ-2 »naslov prebivališča«, ni osebni podatek) |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 1080 od 1080 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt).

## Kaj pregledati, po prioriteti

1. **Ali popravki po šestem pregledu držijo.** [`../ziurs-research-v6/response.md`](../ziurs-research-v6/response.md)
   navaja za vsako ugotovitev N1–N7 presojo, commit in spremembo. Preverite, ali je popravek narejen,
   pravilen in brez nove napake. Posebej: ali je popoln prenos DDV povsod »referenčna predpostavka« in ali je
   razširitev `model/government-inquiry.json` (U-I-181/16, `P-REGRES-RAZLIKA`, `Q-REGRES-USTAVA`) pravilno
   označena kot sklep analitika in odprto vprašanje.
2. **Zgornje meje prispevkov v EU.** [`evidence/cap-study.md`](../../../case-studies/slovenia-ziurs-2026/evidence/cap-study.md),
   razdelka »Zgornje meje v EU« in »Katere veje so omejene«, skripta
   [`analysis/eu-ssc-ceilings.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/eu-ssc-ceilings.mjs) in
   [`analysis/eu-ssc-branches.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/eu-ssc-branches.mjs):
   - ali je razvrstitev (polna meja, padajoča stopnja, brez meje) iz lestvic OECD in ročna razvrstitev petih
     članic iz TEDB, hrvaške naredbe (NN 150/2025) in ciprskega obvestila pravilna in ali sta oba vira, ki
     ostajata zasebna, ustrezno opisana;
   - ali so navedki iz tabel MISSOC (`ec-missoc-2026-01-all-countries-en`) prebrani pravilno, ali je »ni
     navedeno« ločeno od »neomejeno« in ali sklep »šest od 18 pusti zdravstveno zavarovanje neomejeno« drži;
   - ali so razmerja do povprečne plače (Eurostatova mera, meje 2026 proti plačam 2025, zakonska večkratnika
     za Litvo in Poljsko) in primerjava s kapico ZIURS predstavljena z ustreznimi omejitvami;
   - ali so trditve kampanj o številu držav (»vsaj 17«, »18«, »19 od 27«) presojene enako za obe strani.
3. **Precedens za 119.a in U-I-16/21.** [`evidence/zujf-precedent.md`](../../../case-studies/slovenia-ziurs-2026/evidence/zujf-precedent.md)
   in `Q-119A-MOD` v [`evidence/government-objections.md`](../../../case-studies/slovenia-ziurs-2026/evidence/government-objections.md):
   ali je odločba (`usrs-u-i-16-21-odlocba`) s pritrdilnim mnenjem prebrana pravilno, posebej 21. točka, ki
   ločuje prenehanje po zakonu; ali je lasten sklep, da odločba vprašanja ne razreši, utemeljen; ali so
   popravljene presoje trditev o »prisilnem upokojevanju« pravilne.
4. **DDV pri sosedah in prenos v cene.** [`evidence/distribution.md`](../../../case-studies/slovenia-ziurs-2026/evidence/distribution.md):
   preslikava živil v oznake KN (`analysis/neighbour-food-vat.mjs`), branje TEDB (`ec-tedb-vat-rates-si-it-at-hr-hu-2026-12-03`),
   Eurostatove ravni cen in ponovne presoje trditev obeh strani o Hrvaški, Nemčiji in sosedah
   ([`evidence/campaign-claims.md`](../../../case-studies/slovenia-ziurs-2026/evidence/campaign-claims.md)).
5. **Preverjanje trditev komentatorjev in razprave v DZ.** [`evidence/dz-debate.md`](../../../case-studies/slovenia-ziurs-2026/evidence/dz-debate.md)
   z `dz-debate-claims.csv` (309 vrstic iz dobesednega zapisa `dz-mag-2026-12-02-is32`) in
   `commentary-claims.csv` (Verbič, Glavič; [`evidence/stakeholder-positions.md`](../../../case-studies/slovenia-ziurs-2026/evidence/stakeholder-positions.md)):
   vzorčite vrstice obeh strani, preverite navedke ob zapisu in presoje ob pravilih iz `campaign-claims.md`;
   posebej vseh pet vrstic »v nasprotju« in dve ročno spremenjeni presoji. Ali je uvrstitev strani (ZA:
   koalicija, Resni.ca in Vlada) pravilna.
6. **Angleški povzetki, README in sinteza.** Povzetki so bili 3. 12. 2026 ponovno preverjeni. Ali povzetek
   ali README trdi kaj, česar besedilo ne trdi, ali izpusti kaj bistvenega. Ali poročilo (A), povzetek (B),
   pregled hipotez (E) in esej (I) ohranijo oznake dokazov in nevtralnost pred referendumom; ali so nove
   primerjave (kapica v EU) v poglavju o najmočnejših argumentih predstavljene za obe strani.
7. **Novo orodje in pravila pravic.** [`tools/xlsx.mjs`](../../../tools/xlsx.mjs) s testi in vnos v
   [`docs/tooling-opportunities.md`](../../tooling-opportunities.md); nova pravila v
   [`tools/rights-register.mjs`](../../../tools/rights-register.mjs) (`ec-tedb-`, `ec-missoc-`, `oecd-data-`,
   `hr-nn-`, `cy-sis-`, `li-`, `news-delo-`, zapis in glasovanje DZ): ali so razredi utemeljeni in omejitve zapisane.

Zunaj obsega: pripeti semantic-core sam po sebi, oblika in slog.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout 86e6ad5171d63b57dd7cee0a338680d3cdc68ed2
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`.
- **Viri, ki jih `--fetch-missing` ne obnovi z enakimi bajti:**
  - viri, shranjeni prek brskalnika (IMF, OECD, CESifo, posnetki zaslona LinkedIn, odgovor TEDB o stopnjah
    DDV); orodje jih le našteje;
  - dinamične strani (kampanja, klepeti in novice RTV, Delo, Siol, strani strank, `gov.si`, ESS, strani DS,
    dobesedni zapis in glasovanje na strani DZ, hrvaški Narodne novine, ciprsko obvestilo, PISRS JSON z
    novejšim prečiščenim besedilom): danes lahko vrnejo druge bajte.
- Odgovori TEDB (REST in SOAP), tabele OECD (SDMX), Eurostat (JSON-stat) in delovni zvezek MISSOC (CIRCABC) so
  zajeti z naslovov v manifestu; ponovni prenos lahko da novejšo različico podatkov.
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

- Razvrstitev zgornjih mej je naša; OECD so podatki za leto 2025, druge za 2026; podatke v TEDB vnašajo
  države in niso pravno zavezujoči; branje besedila MISSOC je naše; razmerja do plače so odvisna od mere
  (po Eurostatu 2,31, glede na povprečno plačo SURS okoli 3) in so primerljiva le znotraj tabele.
- Preslikava živil v oznake KN je naša in groba; izjem v besedilnih opombah TEDB skript ne bere.
- Navedbe ZPIZ, ekonomistov in pravnika so povzete po MMC; dokument ZPIZ ni zajet. Dobesedni zapis seje DZ je
  nelektoriran.
- Trditve komentatorjev in razprave v DZ so izluščili in presodili agenti; slepo je ponovno presojenih 45
  vrstic razprave (ujemanje v 41). Analiza na LinkedInu je zajeta kot posnetki zaslona.
- Ostaja iz prejšnjih različic: zapisnik ESS 17. 4. 2026 ni objavljen; finančni načrt ZZZS za 2027 še ni
  sprejet; branji kapice in prispevka za DO sta odprti; `Q-132`, `Q-119A-MOD`, `Q-REGRES-USTAVA` in prenos
  U-I-146/12 so pravna vprašanja; trije zapisi odvisnosti ostajajo odprti; prečiščena besedila iz PISRS so
  neuradna; za Slovenijo ni podatkov o prenosu DDV v cene.
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregled: [`../ziurs-research-v6/codex/`](../ziurs-research-v6/codex/) in odziv nanj. Pri prioriteti 1
ga berite; pri prioritetah 2 do 7 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo (npr. `codex/` ali `gemini/`). Datoteka `README.md` v podmapi
naj vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po šestem pregledu**: za vsako ugotovitev iz `../ziurs-research-v6/response.md`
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
https://github.com/mihafreenode/state-in-production, commit 86e6ad5171d63b57dd7cee0a338680d3cdc68ed2 (branch main).
Read docs/reviews/ziurs-research-v7/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the seventh review. First check whether the corrections made after the sixth review
(docs/reviews/ziurs-research-v6/response.md) hold. Then review the new material in the priority
order the brief gives: the EU contribution-ceiling comparison (OECD, TEDB, national sources, MISSOC
and the ratios to the average wage), decision U-I-16/21 and the precedent for article 119.a, the
neighbours' VAT rates and the re-judged pass-through claims, the claim checks of the commentators and
of the National Assembly debate of 2 December 2026, the English abstracts, READMEs and deliverables,
and the new xlsx tool and rights rules. Rerun the scripts that produce the numbers you rely on, check
quotations and numbers against page images or the captured files, and judge whether conclusions
follow from the evidence, whether both sides are shown, and whether qualifications were lost.
Successful validation of an inquiry is not evidence that its conclusion is right. For priorities 2
to 7, form your own findings before reading the earlier review.

Do not modify the research or the pinned semantic-core tree. Write your review only to
docs/reviews/ziurs-research-v7/<your-name>/README.md in Slovenian with an English abstract, in the
format the brief specifies (recommendation; a verdict on each finding of the sixth review; new
findings graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds, with
your sample sizes; what you did not check; a statement that the review is AI-assisted, with the
model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

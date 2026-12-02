# Neodvisni pregled raziskave ZIURS, različica 5

**English abstract.** This folder prepares the fifth independent review of the ZIURS case study. The
candidate is commit `c2a880f35e2b9cdeef268ba2f6d0e469ed16d3eb` on `main`. The brief and the prompt are
the same for Codex and Gemini; the owner first chose both reviewers, then only Codex (no Gemini quota).

Version 5 differs from version 4 (`59ae89c`) in three ways:
- it answers the findings of the fourth review (Codex only)
  ([`../ziurs-research-v4/response.md`](../ziurs-research-v4/response.md));
- it adds new research done on 2 December 2026, listed below;
- every English abstract of the 32 living documents was checked against its Slovenian text and
  corrected, with stale status lines in the bodies.

The new research:
- the Economic and Social Council's own summary of its 17 April session;
- how the long-term care shortfall is covered for now (a ZZZS surplus carried into 2027, as reported),
  the legal link to the 2028 co-payment (article 150 ZDOsk-1), and ZZZS's reading that the cap reaches
  the long-term care contribution, against that of the Legislative Service and the Government;
- the fact that no IMF assessment after ZIURS exists yet;
- the employer organisations' own material (GZS, Gospodarski krog; 21 claim rows) and one economist;
- the whole coalition agreement read measure by measure, and the coalition parties' own programmes and
  an NSi bill of 2025, which supply most measures and their exact parameters (H5);
- an energy VAT distribution scenario from Eurostat's household budget survey (H9);
- a procedural comparison with 28 intervention laws of terms VI to X from the National Assembly's open
  data (H8);
- a fix to the personal-data scan, which read digits inside record IDs as phone numbers.

The brief asks reviewers, above all, to check four things:
- whether the version 4 corrections hold;
- whether the new findings follow from the captured sources, keep their labels and show both sides;
- whether the comparisons (coalition agreement and programmes, intervention laws) are fair and their
  selection rules and limits stated;
- whether the English abstracts and the deliverables now match the Slovenian evidence.

These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `c2a880f35e2b9cdeef268ba2f6d0e469ed16d3eb` |
| prejšnji kandidat | `59ae89c5ab1f67f029d084e88225c8126c3b9d68` (različica 4; razlika je 23 commitov, od tega 12 po odzivu na četrti pregled, `7028016`) |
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
| viri | `node ../../tools/capture-source.mjs --verify` | 304 vrstice, 0 težav (en zasebni vir ni na tem računalniku) |
| razredi pravic | `node ../../tools/rights-register.mjs` | razred 1: 90, razred 2: 49, razred 3: 165 |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne (30, 52 in 29 trditev), izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 185, fiskalnih 18, cilj 15) |
| pregled odvisnosti | `node analysis/dependency-review-coverage.mjs` | 117 zapisov, 3 odprti |
| trditve v kampanji | `node analysis/campaign-claims-summary.mjs` | strani: zagovorniki 184 vrstic (0 v nasprotju), nasprotniki 380 (4); klepeti: 384 (1) in 496 (6) |
| ponovljivost | vseh 18 skriptov v `tools/` in `analysis/` znova pognanih (brez `diff-articles.mjs`, ki ne piše), izrisi preiskav znova izdelani | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 139 javnih virov, 1 zadetek (besedilo ZPIZ-2 »naslov prebivališča«, ni osebni podatek) |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 1038 od 1038 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt).

## Kaj pregledati, po prioriteti

1. **Ali popravki po četrtem pregledu držijo.** [`../ziurs-research-v4/response.md`](../ziurs-research-v4/response.md)
   navaja za vsako ugotovitev N1–N8 presojo, commit in spremembo. Preverite, ali je popravek narejen,
   pravilen in brez nove napake. Posebej: ali je N7 (»deloma« namesto »v nasprotju«) utemeljen.
2. **Kritje izpada pri dolgotrajni oskrbi in kapica.**
   [`evidence/participants-objections.md`](../../../case-studies/slovenia-ziurs-2026/evidence/participants-objections.md),
   [`evidence/cap-study.md`](../../../case-studies/slovenia-ziurs-2026/evidence/cap-study.md),
   [`evidence/dependencies.md`](../../../case-studies/slovenia-ziurs-2026/evidence/dependencies.md):
   - ali je zneske ZZZS iz novinarskega poročila (`news-rtv-801829-dolgotrajna-oskrba`) pravilno označiti
     kot navedbe, ne ugotovitve;
   - vez med nižjimi prihodki in pogojem za odložitev lastne udeležbe (150. člen ZDOsk-1): ali je
     pravilno zapisana kot pravna vez in ne kot napoved;
   - branje ZZZS, da kapica seže v prispevek za DO (`dz-15x-81b0572696ad-1`, str. 3, in preglednica):
     ali je razmerje do mnenja ZPS in Vlade prikazano pošteno.
3. **Izvor ukrepov (H5).** [`evidence/coalition-agreement.md`](../../../case-studies/slovenia-ziurs-2026/evidence/coalition-agreement.md):
   - branje pogodbe po 13 skupinah ukrepov (oznake izrecno, smer, ni);
   - primerjava s programi strank in predlogom ZDDV-1P (`dz-2412ix-osnovno-besedilo`, OCR in slika
     strani 9; program NSi, str. 9, 13 in 14): ali so ujemanja natančna in ali je pripis NSi pravilno
     oprt na odgovor stranke za MMC RTV SLO;
   - ali je sklep, da ZIURS izvira večinoma iz strankarskih predlogov, upravičeno lasten sklep in ali je
     okrepitev H5 sorazmerna.
4. **Primerjava z interventnimi zakoni (H8).** [`analysis/intervention-laws.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/intervention-laws.mjs)
   in razdelek v [`evidence/timeline.md`](../../../case-studies/slovenia-ziurs-2026/evidence/timeline.md):
   pravilo izbora po naslovu, branje faz in glasovanj iz odprtih podatkov mandatov VI–X, meje (širina ni
   primerjana). Ali sklep »nova oblika, še ne precedens« sledi iz podatkov.
5. **ESS, delodajalci, ekonomist.** Uradni povzetek ESS (`ess-aktualno-2026-12-02`) v
   [`evidence/timeline.md`](../../../case-studies/slovenia-ziurs-2026/evidence/timeline.md); stališča GZS
   in Gospodarskega kroga ter intervju z Igorjem Mastnom v
   [`evidence/stakeholder-positions.md`](../../../case-studies/slovenia-ziurs-2026/evidence/stakeholder-positions.md);
   21 novih vrstic v `supporters-claims.csv`: ali so presojene po istih pravilih kot druge.
6. **Porazdelitev (H9).** [`analysis/energy-vat-distribution.mjs`](../../../case-studies/slovenia-ziurs-2026/analysis/energy-vat-distribution.mjs)
   in [`evidence/distribution.md`](../../../case-studies/slovenia-ziurs-2026/evidence/distribution.md):
   branje tabel Eurostata (JSON-stat), predpostavke in ali so indeksi pravilno primerjani z indeksi za hrano.
7. **Angleški povzetki in sinteza.** Vseh 32 živih dokumentov ima angleški povzetek, popravljen
   2. 12. 2026. Ali povzetek trdi kaj, česar slovensko besedilo ne trdi, ali izpusti kaj bistvenega.
   Ali poročilo (A), povzetek (B), pregled hipotez (E) in esej (I) ohranijo oznake dokazov in nevtralnost
   pred referendumom.
8. **Orodje za osebne podatke.** `inHexId` v [`tools/lib-env.mjs`](../../../tools/lib-env.mjs) in
   [`tools/personal-data-scan.mjs`](../../../tools/personal-data-scan.mjs): ali popravek ne skrije
   resničnih telefonskih številk.

Zunaj obsega: pripeti semantic-core sam po sebi, oblika in slog.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout c2a880f35e2b9cdeef268ba2f6d0e469ed16d3eb
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`.
- **Viri, ki jih `--fetch-missing` ne obnovi z enakimi bajti:**
  - viri, shranjeni prek brskalnika (IMF, OECD, pogoji OECD); orodje jih le našteje;
  - dinamične strani (kampanja, klepeti RTV, novice RTV in Siol, strani strank, `gov.si`, ESS, strani DS,
    dobesedni zapis odbora na strani DZ, PISRS JSON z novejšim prečiščenim besedilom): danes lahko vrnejo
    druge bajte.
- Odprti podatki DZ za mandate VI–IX so javni (`sources/files/dz-opendata-pz*-20261202.xml`, okoli 78 MB).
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

- Zapisnik seje ESS 17. 4. 2026 ni objavljen; zajet je uradni povzetek in poročilo STA.
- Zneski ZZZS o izpadu pri dolgotrajni oskrbi (98 in 211 milijonov) in o prenosu presežka so iz poročila
  MMC RTV SLO, ne iz zajetega dokumenta ZZZS. Finančni načrt ZZZS za 2027 še ni sprejet.
- Branji ZPS in ZZZS o tem, ali kapica seže v prispevek za DO, sta zapisani; katero velja, je odprto.
- Program SDS je zajet le kot povzetek predstavitev na predvolilni konvenciji; akcijski načrt skupne liste
  NSi, SLS in FOKUS ni več objavljen; SLS ločenega programa za 2026 nima.
- Izbor interventnih zakonov je po naslovu; koliko zakonov je vsak spreminjal, ni primerjano (odprti podatki
  tega ne beležijo; izpeljave iz PISRS bi ostale zasebne; Uradni list v tem omrežju ne prestane TLS).
- Scenarij za DDV na energente predpostavlja, da vlada možnost uporabi, in enak delež zajetih energentov
  v vseh kvintilih; podatki Eurostata so iz leta 2020.
- Iz prejšnjih različic: objave ZZDej-N v Uradnem listu nismo videli; ura prejema mnenja Vlade ni znana;
  `Q-132` in prenos presoje U-I-146/12 sta pravni vprašanji; trije zapisi odvisnosti ostajajo odprti;
  prečiščena besedila iz PISRS so neuradna.
- Trditve v kampanji so izluščili in presodili agenti; slepo je ponovno presojenih 60 vrstic klepetov.
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregled: [`../ziurs-research-v4/codex/`](../ziurs-research-v4/codex/) in odziv nanj. Pri prioriteti 1
ga berite; pri prioritetah 2 do 8 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo: `codex/` ali `gemini/`. Datoteka `README.md` v podmapi naj
vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po četrtem pregledu**: za vsako ugotovitev iz `../ziurs-research-v4/response.md`
   ena vrstica (drži / delno / ne drži, z dokazom, kjer ne drži).
3. **Nove ugotovitve**, vsaka z oznako (P1 = sklep ne drži ali je bistveno zavajajoč; P2 = pomembna
   pomanjkljivost, ki jo je treba popraviti; P3 = manjša), datoteko in vrstico ali poglavje, dokazom
   (vir, stran, ukaz) in predlogom popravka.
4. **Kar ste preverili in drži**, z velikostjo in načinom izbire vzorca, kjer ste vzorčili.
5. **Česa niste preverili.**
6. Izjavo, da je pregled s pomočjo AI, in s katerim modelom.

Pregledovalec ne popravlja raziskave. Popravke na podlagi ugotovitev naredi raziskava v ločenih
commitih z odzivom na vsako ugotovitev.

## Navodilo za pregledovalca (enako za Codex in Gemini)

```
You are an independent reviewer of a research candidate in the repository
https://github.com/mihafreenode/state-in-production, commit c2a880f35e2b9cdeef268ba2f6d0e469ed16d3eb (branch main).
Read docs/reviews/ziurs-research-v5/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the fifth review. First check whether the corrections made after the fourth review
(docs/reviews/ziurs-research-v4/response.md) hold. Then review the new material in the priority
order the brief gives: the long-term care cover and the cap's reach into the care contribution, the
origin of the measures in the coalition agreement and the parties' programmes (H5), the comparison
with intervention laws of terms VI to X (H8), the ESS summary and the employer and economist material,
the energy VAT scenario, the English abstracts against their Slovenian text, and the personal-data
scan fix. Rerun the scripts that produce the numbers you rely on, check quotations and numbers against
page images, and judge whether conclusions follow from the evidence, whether both sides are shown, and
whether qualifications were lost. Successful validation of an inquiry is not evidence that its
conclusion is right. For priorities 2 to 8, form your own findings before reading the earlier review.

Do not modify the research or the pinned semantic-core tree. Write your review only to
docs/reviews/ziurs-research-v5/<your-name>/README.md in Slovenian with an English abstract, in the
format the brief specifies (recommendation; a verdict on each finding of the fourth review; new
findings graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds, with
your sample sizes; what you did not check; a statement that the review is AI-assisted, with the
model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

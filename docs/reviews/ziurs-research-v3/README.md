# Neodvisni pregled raziskave ZIURS, različica 3

**English abstract.** This folder prepares the third independent review of the ZIURS case study, by
Codex and Gemini. The candidate is commit `873cc7f0a730f852110a8a51f43fd4fd65c39126` on `main`.

Version 3 differs from version 2 (`6e300b5`) in two ways:
- it answers the findings of the second review in 10 correcting commits
  ([`../ziurs-research-v2/response.md`](../ziurs-research-v2/response.md));
- it adds new research and a new version of the method, listed below.

The new research:
- the law texts behind the act's amendments, captured from PISRS and the Official Gazette
  (ZDDV-1 with annexes, ZZDej, ZDOsk-1, ZDoh-2, ZZVZZ, ZDavP-2, ZGos-1, ZDIUPZ, ZZDej-N, ZPZR, ZDR-1, the
  Constitution before 2013);
- with them, a verified 5 % food rate, a new legal link (11 clusters instead of 12), checked prior
  wording of the change manifest, and a drafting defect (article 6 refers to a missing paragraph);
- the Commission's opinion of 24 November 2026 on Slovenia's 2027 draft budgetary plan, which names
  ZIURS;
- the RTV referendum chats: 33 campaign organisers answering the same questions, 880 claims checked
  by agents under the shared rules, with a blind audit of 60 rows; the ZSSS calculator and the
  zakonzabogate.si game;
- expert opinion on the post-referendum bar (Igor Kaučič) and the 2013 constitutional amendment behind it.

The method's pin moved to semantic-core `655e82e`, which can record an analyst's conclusion
separately from the source facts it rests on. Two propositions were migrated to it and corrected.

The brief asks reviewers, above all, to check three things:
- whether the version 2 corrections hold;
- whether the agent-coded campaign checks hold up on a sample;
- whether the new legal checks and the two analyst conclusions follow from the sources.

These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `873cc7f0a730f852110a8a51f43fd4fd65c39126` |
| prejšnji kandidat | `6e300b54d2c2e798da928eba2c1c35c45cedc71a` (različica 2; razlika je 41 commitov, od tega 27 po odzivu na drugi pregled) |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `655e82e` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); sama metoda ni predmet pregleda, njena uporaba je |
| stanje ob pripravi | 1. 12. 2026; referendum o ZIURS je 6. 12. 2026 |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (1. 12. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:809d8b7f…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 20 od 20 |
| viri | `node ../../tools/capture-source.mjs --verify` | 256 vrstic, 0 težav (en zasebni vir ni dosegljiv: `ds-2026-izredna-25-veto`) |
| razredi pravic | `node ../../tools/rights-register.mjs` | razred 1: 82, razred 2: 39, razred 3: 135 |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne, izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 185, fiskalnih 18, cilj 15) |
| pokritost pregleda odvisnosti | `node analysis/dependency-review-coverage.mjs` | 11 sklopov, zajetih vseh 55 parov; 117 zapisov, 3 odprti |
| trditve v kampanji | `node analysis/campaign-claims-summary.mjs` | strani: zagovorniki 151 (0 v nasprotju), nasprotniki 374 (4); klepeti: 384 (1) in 496 (3) |
| ponovljivost | vsi skripti v `tools/` in `analysis/` znova pognani | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 121 javnih virov, 7 zadetkov, vsi znani in neosebni |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 998 od 998 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt)
(Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`).

## Kaj pregledati, po prioriteti

1. **Ali popravki po drugem pregledu držijo.** [`../ziurs-research-v2/response.md`](../ziurs-research-v2/response.md)
   navaja za vsako ugotovitev presojo, commit in spremembo. Preverite, ali je popravek narejen, pravilen
   in brez nove napake; posebej:
   - 13 prekodiranih trditev v kampanji in tri razjasnitve pravil v `campaign-claims.md`;
   - ločitev ustanov, ki so ZIURS obravnavale, od predhodnih priporočil IMF;
   - oceno Ministrstva za finance v povzetkih in pri H3;
   - zaporedje zakonov 2a in 2b;
   - popravek orodja `capture-source.mjs` (`--fetch-missing`, javnost po `rights.csv`).
2. **Trditve v kampanji, ki so jih presojali agenti.**
   - [`evidence/campaign-chats.md`](../../../case-studies/slovenia-ziurs-2026/evidence/campaign-chats.md) in
     `campaign-chats-claims.csv`: 880 vrstic iz klepetov RTV, slepi pregled vzorca 60 vrstic (51 ujemanj).
     Ročno so pregledane le vrstice »v nasprotju« in ponavljajoče se trditve. Preverite lasten vzorec,
     zlasti stran, ki jo raziskava pripiše vsakemu organizatorju, in štiri trditve v nasprotju.
   - [`evidence/opponents-material.md`](../../../case-studies/slovenia-ziurs-2026/evidence/opponents-material.md),
     razdelek o kalkulatorju ZSSS in zakonzabogate.si: 83 vrstic.
   - Sedem vrstic, prekodiranih po zajetem ZDR-1 (»delodajalec ni imel nobene besede«, »doslej se je
     odločil delavec«).
   - Ali obe strani še vedno presojamo po enakem merilu.
3. **Nove pravne in dejstvene ugotovitve** (preveriti ob virih in slikah strani):
   - [`evidence/dependencies.md`](../../../case-studies/slovenia-ziurs-2026/evidence/dependencies.md),
     dopolnitev 1. 12. 2026: vez 28.–47. člen iz 3.a člena ZZDej in posledica 11 sklopov, tudi za
     [`report/alternative-architecture.md`](../../../case-studies/slovenia-ziurs-2026/report/alternative-architecture.md);
   - [`evidence/change-manifest.csv`](../../../case-studies/slovenia-ziurs-2026/evidence/change-manifest.csv):
     prejšnja ureditev v vrsticah 2, 6, 21–26, 28, 31, 36, 40, 42–47, 49, 50 in 58;
   - [`evidence/structural-integrity.md`](../../../case-studies/slovenia-ziurs-2026/evidence/structural-integrity.md):
     6. člen spreminja neobstoječi četrti odstavek 4. člena ZPZR;
   - stopnja 5 % in »nova znižana stopnja« (`supporters-material.md`, `international-assessments.md`,
     `report.md`); izhodiščna stopnja 22 % za energente iz Priloge I;
   - 58. člen ZDOsk-1 (kritje primanjkljaja do 190 mio EUR) v `participants-objections.md`;
   - mnenje Komisije `eu-com-2026-9515-slovenia-dbp-opinion` v `fiscal-estimates.md` in
     `international-assessments.md`: ali je okoli 1,2 % BDP pravilno umeščen med druge ocene;
   - [`evidence/constitutional-court.md`](../../../case-studies/slovenia-ziurs-2026/evidence/constitutional-court.md):
     mnenje Igorja Kaučiča in preverba spremembe 90. člena Ustave leta 2013; ali je mnenje ločeno od
     dejstva.
4. **Analitični sklepi v preiskavah** (uporaba metode, ne metoda sama):
   - `model/participants-inquiry.json`, `P-PRAG-SPREMENJEN`: ali premise držijo, ali sta praga
     primerljiva in ali utemeljitev pove vse predpostavke; ali je razdelitev `Q-BOLNISKA-PRAG` in
     `Q-PRAG-PRIMERJAVA` upravičena;
   - `model/government-inquiry.json`, `P-145A-KMETJE-ODZIV` in njegovi premisi;
   - ali ostale trditve v treh preiskavah skrivajo analitikov sklep kot dejstvo iz vira;
   - [`docs/semantic-core-findings.md`](../../semantic-core-findings.md): popravljena diagnoza (DEMONSTRATED
     namesto ASSERTED) in tabela meritev pred in po. Uspešna validacija ne dokazuje sklepa; preverite
     sklep ob virih.
5. **Sinteza.** Poročilo (A), povzetek (B), pregled hipotez (E), esej (I): ali so nove številke (11 sklopov,
   ocena Komisije, štetja v kampanji) in pridržki preneseni, ali je ostala stara številka in ali raziskava
   pred referendumom ostaja nevtralna.

Zunaj obsega: pripeti semantic-core sam po sebi, oblika in slog.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout 873cc7f0a730f852110a8a51f43fd4fd65c39126
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`. Pri štirih virih, zajetih zasebno in pozneje
  premaknjenih med javne, stolpca `path` in `in_git` navajata stanje ob zajemu.
- **Viri, ki jih `--fetch-missing` ne obnovi z enakimi bajti:**
  - viri, shranjeni prek brskalnika (IMF, OECD, pogoji OECD): orodje jih le našteje; prenesite jih v
    brskalniku in primerjajte sha256;
  - dinamične strani (kampanja, klepeti RTV, `gov.si`, PISRS JSON z novejšim prečiščenim besedilom): danes
    lahko vrnejo druge bajte; presodite ob zajetih bajtih, če jih imate.
- PISRS JSON: besedilo je v `data.besedilo[].vsebina`. Neuradna prečiščena besedila so izpeljava; ključne
  navedke smo preverili v Uradnem listu ali sprejetem besedilu, kjer je bilo mogoče (zapisano pri navedku).
- Navedek ali številko preverite ob sliki strani: `pdftoppm -r 100 -f N -l N -png <pdf> <predpona>`.
  Besedilna plast in OCR sta izpeljavi, ne vir.
- Preiskave: iz `semantic-core/` `node tools/inquiry.mjs validate|render <pot>`. Morebitna testiranja
  z mutacijami izvajajte v ločeni kopiji metode, nikoli v pripetem drevesu (to je samo za branje).
- Pravila raziskave: [`AGENTS.md`](../../../AGENTS.md),
  [`case-studies/slovenia-ziurs-2026/AGENTS.md`](../../../case-studies/slovenia-ziurs-2026/AGENTS.md); naloga:
  [`prompts/2026-11-30-initial-research-prompt.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md);
  odločitve lastnika v [`prompts/`](../../../prompts/).

## Kar je že znano

Te omejitve so v raziskavi zapisane. Presodite, ali so zapisane dovolj jasno in ali spreminjajo sklepe.

- Trditve v kampanji in klepetih so izluščili in presodili agenti; ročno je pregledan le del vrstic, slepi
  pregled je zajel 60 vrstic. Strani dveh združenj (lastniki nepremičnin, sobodajalci) je razbrana šibko.
- Plače imenovanih posameznikov z zakonzabogate.si niso izluščene (zasebnost).
- 4za.si ni dosegljiv; ime se razreši v naslov, ki je videti kot blokada omrežnega filtra.
- Trije zapisi odvisnosti (učinek 31. člena na izdatke ZZZS) ostajajo odprti; oceno bi lahko dala le ZZZS ali
  ministrstvo za zdravje.
- Prečiščena besedila iz PISRS so neuradna; Ustava pred letom 2013 je preverjena v neuradnem prečiščenem
  besedilu, sprememba sama v Uradnem listu.
- Mnenje Komisije predpostavlja izvajanje ukrepov v letu 2027; izid referenduma ni znan.
- Analitična sklepa v preiskavah sta strukturno preverjena; metoda ne preverja, ali sklep sledi, ali je
  premisa relevantna in kdo ima pristojnost.
- Prstni odtis pina (`809d8b7f…`) je izračunan na bajtih commita; navodilo lastnika je pričakovalo odtis
  delovne kopije s CRLF (`semantic-core.pin.md`).
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregledi: [`../ziurs-research-v2/codex/`](../ziurs-research-v2/codex/),
[`../ziurs-research-v2/gemini/`](../ziurs-research-v2/gemini/) in odziv nanju. Pri prioriteti 1 ju berite;
pri prioritetah 2 do 5 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo: `codex/` ali `gemini/`. Datoteka `README.md` v podmapi naj
vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po drugem pregledu**: za vsako ugotovitev iz `../ziurs-research-v2/response.md`
   ena vrstica (drži / delno / ne drži, z dokazom, kjer ne drži).
3. **Nove ugotovitve**, vsaka z oznako (P1 = sklep ne drži ali je bistveno zavajajoč; P2 = pomembna
   pomanjkljivost, ki jo je treba popraviti; P3 = manjša), datoteko in vrstico ali poglavje, dokazom
   (vir, stran, ukaz) in predlogom popravka.
4. **Kar ste preverili in drži**, pri trditvah v kampanji z velikostjo in načinom izbire vzorca.
5. **Česa niste preverili.**
6. Izjavo, da je pregled s pomočjo AI, in s katerim modelom.

Pregledovalec ne popravlja raziskave. Popravke na podlagi ugotovitev naredi raziskava v ločenih
commitih z odzivom na vsako ugotovitev.

## Navodilo za pregledovalca (enako za Codex in Gemini)

```
You are an independent reviewer of a research candidate in the repository
https://github.com/mihafreenode/state-in-production, commit 873cc7f0a730f852110a8a51f43fd4fd65c39126 (branch main).
Read docs/reviews/ziurs-research-v3/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the third review. First check whether the corrections made after the second review
(docs/reviews/ziurs-research-v2/response.md) hold. Then review the new material in the priority
order the brief gives: the agent-coded campaign checks on a sample you choose and describe, the new
legal and factual findings against the captured sources and page images, and the two analyst
conclusions in the semantic-core inquiries. Rerun the scripts that produce the numbers you rely on,
and judge whether conclusions follow from the evidence and whether qualifications were lost.
Successful validation of an inquiry is not evidence that its conclusion is right. For priorities 2
to 5, form your own findings before reading the earlier reviews.

Do not modify the research or the pinned semantic-core tree. Write your review only to
docs/reviews/ziurs-research-v3/<your-name>/README.md in Slovenian with an English abstract, in the
format the brief specifies (recommendation; a verdict on each finding of the second review; new
findings graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds, with
your sample sizes; what you did not check; a statement that the review is AI-assisted, with the
model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

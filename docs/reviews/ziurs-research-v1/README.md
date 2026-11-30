# Neodvisni pregled raziskave ZIURS, različica 1

**English abstract.** This folder prepares the independent acceptance review of the ZIURS case study,
version 1, by Codex and Gemini.

The candidate is commit `54679d6ae37b5f5c07c16bc4485270506feb30d7` on `main`
(see [Kandidat](#kandidat) for the exact hash). It contains:
- the research report, the executive summary and the hypothesis review;
- the legislative change manifest, the dependency graph and the alternative architecture;
- the evidence register;
- the critical review and the public essay;
- every source, script and derived table they rest on.

Each reviewer works separately and writes only into its own subfolder. The brief below states:
- what to review and in which order;
- how to reproduce every derived number;
- how to check quotations and figures against captured sources and page images;
- which weaknesses are already known;
- what form findings should take.

Earlier agentic reviews exist. A reviewer should read them only after forming an independent view.
These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `54679d6ae37b5f5c07c16bc4485270506feb30d7` |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `7b8b3fe` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); ni predmet tega pregleda |
| stanje ob pripravi | 30. 11. 2026; referendum o ZIURS je 6. 12. 2026 |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (30. 11. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:573f2524…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 16 od 16 |
| viri | `node ../../tools/capture-source.mjs --verify` | 157 vrstic, 0 težav (en zasebni vir ni dosegljiv: `ds-2026-izredna-25-veto`, izdajatelj streže druge bajte) |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne, izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 213 odvisnosti, vse lestvice veljavne |
| ponovljivost | vsi skripti v `tools/` in `analysis/` znova pognani | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 7 zadetkov, vsi znani in neosebni |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 939 od 939 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt)
(Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`).

## Kaj pregledati, po prioriteti

1. **Ali sklepi sledijo iz dokazov.** [`report/report.md`](../../../case-studies/slovenia-ziurs-2026/report/report.md)
   (A), [`report/executive-summary.md`](../../../case-studies/slovenia-ziurs-2026/report/executive-summary.md) (B),
   [`report/hypothesis-review.md`](../../../case-studies/slovenia-ziurs-2026/report/hypothesis-review.md) (E). Za vsako
   pomembno trditev: ali jo podpira dokument v `evidence/`, ali je vrsta trditve pravilno označena
   (dejstvo, pravna interpretacija, rezultat modela, strokovno mnenje, lasten sklep), ali je pri povzemanju
   izgubljen pridržek.
2. **Uravnoteženost.** Ali so argumenti za in proti zakonu presojani po enakem merilu; ali je izbor virov
   pristranski; ali je raziskava zdrsnila v podporo ali nasprotovanje na referendumu.
3. **Ključne ugotovitve, ki nosijo največ teže** (preveriti ob virih in z izračunom):
   - javnofinančne ocene in njihova primerjava ([`evidence/fiscal-estimates.md`](../../../case-studies/slovenia-ziurs-2026/evidence/fiscal-estimates.md));
   - študija kapice, vključno s pokojninsko osnovo ([`evidence/cap-study.md`](../../../case-studies/slovenia-ziurs-2026/evidence/cap-study.md),
     `analysis/cap-occupations.mjs`, `analysis/cap-pension-base.mjs`);
   - odvisnosti in ločljivost ([`evidence/dependencies.md`](../../../case-studies/slovenia-ziurs-2026/evidence/dependencies.md),
     [`report/alternative-architecture.md`](../../../case-studies/slovenia-ziurs-2026/report/alternative-architecture.md));
   - časovnica in Poslovnik DZ ([`evidence/timeline.md`](../../../case-studies/slovenia-ziurs-2026/evidence/timeline.md));
   - odločba Ustavnega sodišča ([`evidence/constitutional-court.md`](../../../case-studies/slovenia-ziurs-2026/evidence/constitutional-court.md));
   - porazdelitev ([`evidence/distribution.md`](../../../case-studies/slovenia-ziurs-2026/evidence/distribution.md)).
4. **Popis sprememb** ([`evidence/change-manifest.md`](../../../case-studies/slovenia-ziurs-2026/evidence/change-manifest.md),
   `.csv`, rezultat C): vzorec vrstic preveriti ob sprejetem besedilu in IV. delu predloga.
5. **Inženirska analogija** ([`evidence/engineering-principles.md`](../../../case-studies/slovenia-ziurs-2026/evidence/engineering-principles.md),
   10. poglavje poročila): ali je uporabljena kot argument ali le kot metafora; ali so meje prikazane pošteno.
6. **Esej** ([`article/essay.md`](../../../case-studies/slovenia-ziurs-2026/article/essay.md), rezultat I): ali je
   nevtralen in ali vsaka dejstvena trditev izhaja iz poročila.
7. **Celovitost in ponovljivost**: ali vsaka številka izvira iz vira ali skripta, ali so navedki preverljivi.

Zunaj obsega: pripeti semantic-core (ima lasten pregled v [`../semantic-core-pr1/`](../semantic-core-pr1/)), oblika
in slog (lastnik bo dal uredniške pripombe ločeno).

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout 54679d6ae37b5f5c07c16bc4485270506feb30d7
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Javni viri so v
  `sources/files/`, zasebni (razred 3 v `sources/rights.csv`) se prenesejo z `--fetch-missing`.
- Navedek ali številko preverite ob sliki strani:
  `pdftoppm -r 100 -f N -l N -png <pdf> <predpona>`. Besedilna plast in OCR sta izpeljavi, ne vir.
- Vsaka izpeljana tabela ima skript, ki je naveden v glavi dokumenta. Ponoven zagon mora dati iste bajte.
- Pravila raziskave: [`AGENTS.md`](../../../AGENTS.md) in
  [`case-studies/slovenia-ziurs-2026/AGENTS.md`](../../../case-studies/slovenia-ziurs-2026/AGENTS.md); naloga:
  [`prompts/2026-11-30-initial-research-prompt.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md).

## Kar je že znano

Te omejitve so v raziskavi zapisane. Pregledovalec naj presodi, ali so zapisane dovolj jasno in ali
spreminjajo sklepe; ni treba, da jih odkriva znova.

- Viri OECD, Evropske komisije (EUR-Lex), IMF, Banke Slovenije in Beneške komisije niso zajeti; več jih
  je zavrnilo avtomatiziran prenos.
- Gradivo zagovornikov za referendum ni zajeto; stališče gospodarskih organizacij je iz novinarskega
  poročila.
- Število upravičencev kapice po poklicih ni znano; izračun pokojninske osnove je poenostavljen (en mesec,
  stopnja 2025, brez valorizacije).
- Presoje odvisnosti, izvedljivosti in povratnosti so analitične, narejene z agenti; neodvisno je bilo
  pregledanih 30 od 91 parov sklopov.
- Primerjava trajanja postopka temelji na 11 sprejetih zakonih tega mandata.
- Poslovnik DZ je bran iz neuradnega prečiščenega besedila.
- Porazdelitvena analiza zajema le DDV na hrano (indeksi, ne evri).
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnja pregleda sta agentna in sta bila izvedena v isti seji kot raziskava:
- [`evidence/reviews/2026-11-30-adversarial-review.md`](../../../case-studies/slovenia-ziurs-2026/evidence/reviews/2026-11-30-adversarial-review.md)
  (dokazi, z odzivom);
- [`report/critical-review.md`](../../../case-studies/slovenia-ziurs-2026/report/critical-review.md) (sinteza, rezultat H,
  z odzivom).

Za neodvisnost: preberite ju šele, ko imate lastne ugotovitve, in nato označite, katere vaše ugotovitve
so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo: `codex/` ali `gemini/`. Datoteka `README.md` v podmapi naj
vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Ugotovitve**, vsaka z oznako (P1 = sklep ne drži ali je bistveno zavajajoč; P2 = pomembna
   pomanjkljivost, ki jo je treba popraviti; P3 = manjša), datoteko in vrstico ali poglavje, dokazom
   (vir, stran, ukaz) in predlogom popravka.
3. **Kar ste preverili in drži.**
4. **Česa niste preverili.**
5. Izjavo, da je pregled s pomočjo AI, in s katerim modelom.

Pregledovalec ne popravlja raziskave. Popravke na podlagi ugotovitev naredi raziskava v ločenih
commitih z odzivom na vsako ugotovitev.

## Navodilo za pregledovalca (enako za Codex in Gemini)

```
You are an independent reviewer of a research candidate in the repository
https://github.com/mihafreenode/state-in-production, commit 54679d6ae37b5f5c07c16bc4485270506feb30d7 (branch main).
Read docs/reviews/ziurs-research-v1/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

Review the deliverables in the priority order the brief gives. Check claims against the captured
sources and page images, rerun the scripts that produce the numbers you rely on, and judge whether
conclusions follow from the evidence, whether arguments for and against the act are treated by the
same standard, and whether qualifications were lost. Do not read the two earlier reviews named in the
brief until you have your own findings.

Do not modify the research. Write your review only to docs/reviews/ziurs-research-v1/<your-name>/README.md
in Slovenian with an English abstract, in the format the brief specifies (recommendation; findings
graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds; what you did not
check; a statement that the review is AI-assisted, with the model). Do not invent findings; if a point
holds, say so. Your knowledge is a lead, not a source.
```

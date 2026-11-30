# Neodvisni pregled raziskave ZIURS, različica 2

**English abstract.** This folder prepares the second independent review of the ZIURS case study,
by Codex and Gemini. The candidate is commit `6e300b54d2c2e798da928eba2c1c35c45cedc71a` on `main`.

Version 2 differs from version 1 (`54679d6`) in two ways:
- it answers the 21 findings of the first review in 15 correcting commits
  ([`../ziurs-research-v1/response.md`](../ziurs-research-v1/response.md));
- it adds new research, listed below.

The new research:
- the material of the OECD, the European Commission and Council, the IMF, the Bank of Slovenia and the
  new government's Ministry of Finance;
- a second dependency review that covers every cluster pair and reduces 14 clusters to 12;
- a legal analysis of whether one split law may wait for another;
- both sides' referendum campaign material, with every factual claim checked against the evidence
  register by the same rules.

The brief asks reviewers to check three things:
- whether the corrections hold;
- whether the new conclusions follow from the evidence;
- above all, whether the two campaign checks apply one standard.

It also states how to reproduce every number, what is already known to be weak, and what form the
findings should take. These reviews are AI-assisted and are not a human legal, economic or professional
certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `6e300b54d2c2e798da928eba2c1c35c45cedc71a` |
| prejšnji kandidat | `54679d6ae37b5f5c07c16bc4485270506feb30d7` (različica 1; razlika je 32 commitov) |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `7b8b3fe` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); ni predmet tega pregleda |
| stanje ob pripravi | 30. 11. 2026; referendum o ZIURS je 6. 12. 2026 |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (30. 11. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:573f2524…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 18 od 18 |
| viri | `node ../../tools/capture-source.mjs --verify` | 199 vrstic, 0 težav (en zasebni vir ni dosegljiv: `ds-2026-izredna-25-veto`) |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne, izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 183, fiskalnih 18, cilj 17) |
| pokritost pregleda odvisnosti | `node analysis/dependency-review-coverage.mjs` | 12 sklopov, zajetih vseh 66 parov sklopov |
| ponovljivost | vsi skripti v `tools/` in `analysis/` znova pognani | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 7 zadetkov, vsi znani in neosebni |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 957 od 957 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt)
(Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`).

## Kaj pregledati, po prioriteti

1. **Ali popravki po prvem pregledu držijo.** [`../ziurs-research-v1/response.md`](../ziurs-research-v1/response.md)
   navaja za vsako od 21 ugotovitev presojo, commit in spremembo. Preverite, ali je popravek res
   narejen, ali je pravilen in ali ni ustvaril nove napake, posebej:
   - koalicijska pogodba in H5;
   - obseg enoletne prepovedi po 25. členu ZRLI;
   - pokojninska osnova pri kapici;
   - H1 in H3 kot neodločeni;
   - razdelitev v alternativni arhitekturi;
   - pogojni scenarij porazdelitve DDV.
2. **Enako merilo za obe strani v kampanji.** [`evidence/campaign-claims.md`](../../../case-studies/slovenia-ziurs-2026/evidence/campaign-claims.md)
   navaja pet pravil za obe strani; [`supporters-material.md`](../../../case-studies/slovenia-ziurs-2026/evidence/supporters-material.md)
   in [`opponents-material.md`](../../../case-studies/slovenia-ziurs-2026/evidence/opponents-material.md)
   s CSV-jema po trditvah. Trditve je izluščil in presodil agent; presoje so bile pri pregledu deloma
   popravljene, ena pri zagovornikih zaradi pravila, sprejetega šele pri nasprotnikih. Preverite:
   - vzorec presoj ob virih in registru;
   - ali so zrcalne trditve presojene zrcalno;
   - ali izbor virov na obeh straneh ni pristranski;
   - ali sklepi v primerjavi presegajo štetja, ki jih navajajo.
3. **Nove ugotovitve z največjo težo** (preveriti ob virih in z izračunom):
   - [`evidence/international-assessments.md`](../../../case-studies/slovenia-ziurs-2026/evidence/international-assessments.md):
     ali je sklep, da je mišljen ZIURS, kjer ga vir ne imenuje (priporočilo Sveta), utemeljen;
     ali primerjalna tabela priporočil pošteno prikaže ZIURS;
   - [`evidence/fiscal-estimates.md`](../../../case-studies/slovenia-ziurs-2026/evidence/fiscal-estimates.md):
     ocena Ministrstva za finance kot četrti stolpec, pravilo za vsoto ukrepov, presoja navedb ministra
     (848 mio EUR, »IMF 0,85 % BDP«);
   - [`evidence/dependencies.md`](../../../case-studies/slovenia-ziurs-2026/evidence/dependencies.md),
     razdelek »Drugi pregled«:
     - dve novi pravni vezi (30–33, 32–33);
     - pravilo, da skupni državni proračun ni fiskalna vez;
     - posledice za sklope in za [`report/alternative-architecture.md`](../../../case-studies/slovenia-ziurs-2026/report/alternative-architecture.md);
   - [`evidence/constitutional-court.md`](../../../case-studies/slovenia-ziurs-2026/evidence/constitutional-court.md),
     razdelka o 64. točki in o pogojevanju zakona 2a z zakonom 2b (pravna interpretacija brez pravnika).
4. **Sinteza.** [`report/report.md`](../../../case-studies/slovenia-ziurs-2026/report/report.md) (A),
   [`report/executive-summary.md`](../../../case-studies/slovenia-ziurs-2026/report/executive-summary.md) (B),
   [`report/hypothesis-review.md`](../../../case-studies/slovenia-ziurs-2026/report/hypothesis-review.md) (E),
   [`article/essay.md`](../../../case-studies/slovenia-ziurs-2026/article/essay.md) (I). Preverite:
   - ali so nove ugotovitve prenesene brez izgube pridržkov;
   - ali je kje ostala stara številka ali stari sklep;
   - ali raziskava pred referendumom ostaja nevtralna.
5. **Orodja in pravice.** `tools/capture-source.mjs --from-file` (viri, shranjeni prek brskalnika),
   nova pravila v `tools/rights-register.mjs` in razvrstitev novih virov v `sources/rights.csv`.

Zunaj obsega: pripeti semantic-core, oblika in slog.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout 6e300b54d2c2e798da928eba2c1c35c45cedc71a
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`, zasebni se prenesejo z `--fetch-missing`.
- **Viri, ki jih `--fetch-missing` ne obnovi:**
  - IMF in OECD avtomatiziran prenos zavrneta (HTTP 403). Viri `imf-cr-26-15-slovenia-article-iv-2025`,
    `oecd-economic-survey-slovenia-2026` in `terms-oecd-terms-conditions` so bili shranjeni prek
    brskalnika (vrstica manifesta to navaja). Prenesite jih v brskalniku z URL-ja v manifestu in
    primerjajte sha256.
  - Strani kampanje (`camp-*`), strani `gov.si` in drugi dinamični viri lahko danes vrnejo druge bajte.
    To ne pomeni napake zajema; vsebino preverite na strani, presodite pa ob zajetih bajtih, če jih
    imate.
- Navedek ali številko preverite ob sliki strani:
  `pdftoppm -r 100 -f N -l N -png <pdf> <predpona>`. Besedilna plast in OCR sta izpeljavi, ne vir.
- Vsaka izpeljana tabela ima skript, naveden v dokumentu. Ponoven zagon mora dati iste bajte.
- Pravila raziskave: [`AGENTS.md`](../../../AGENTS.md) in
  [`case-studies/slovenia-ziurs-2026/AGENTS.md`](../../../case-studies/slovenia-ziurs-2026/AGENTS.md); naloga:
  [`prompts/2026-11-30-initial-research-prompt.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md).

## Kar je že znano

Te omejitve so v raziskavi zapisane. Presodite, ali so zapisane dovolj jasno in ali spreminjajo sklepe.

- Jesenski sveženj Evropske komisije 2026 ni zajet; ali je bil predlagan postopek v zvezi s čezmernim
  primanjkljajem, ni preverjeno.
- Pogoji uporabe IMF so bili prebrani, a ne zajeti (spletno mesto ne dovoli prenosa iz strani).
- Prečiščena besedila ZZDej, ZDDV-1 in ZDOsk-1 niso zajeta: pet zapisov odvisnosti je odprtih, stopnja 5 %
  za živila ni preverjena.
- Kalkulator ZSSS, igra zakonzabogate.si, Pergam, KSJS in Levica niso zajeti; seznam organizatorjev kampanje
  pri DVK ni zajet, ker vsebuje osebne podatke.
- Trditve v kampanji in drugi pregled odvisnosti so naredili agenti; presoje je pregledala raziskava, ne
  človek.
- Pravna analiza pogojevanja zakonov ni pregledana s strani pravnika; sodne prakse zunaj zajetih virov
  nismo iskali.
- Štirje dinamični viri iz prve različice se ne prenesejo z enakimi bajti
  (`ds-2026-izredna-25-veto`, `-v2`, `lit-florida-constitution`, `news-rtv-799103-delodajalci`).
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregledi: [`../ziurs-research-v1/codex/`](../ziurs-research-v1/codex/),
[`../ziurs-research-v1/gemini/`](../ziurs-research-v1/gemini/) in odziv nanju. Pri prioriteti 1 ju berite;
pri prioritetah 2 do 5 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo: `codex/` ali `gemini/`. Datoteka `README.md` v podmapi naj
vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po prvem pregledu**: za vsako od 21 ugotovitev ena vrstica (drži / delno / ne drži,
   z dokazom, kjer ne drži).
3. **Nove ugotovitve**, vsaka z oznako (P1 = sklep ne drži ali je bistveno zavajajoč; P2 = pomembna
   pomanjkljivost, ki jo je treba popraviti; P3 = manjša), datoteko in vrstico ali poglavje, dokazom
   (vir, stran, ukaz) in predlogom popravka.
4. **Kar ste preverili in drži.**
5. **Česa niste preverili.**
6. Izjavo, da je pregled s pomočjo AI, in s katerim modelom.

Pregledovalec ne popravlja raziskave. Popravke na podlagi ugotovitev naredi raziskava v ločenih
commitih z odzivom na vsako ugotovitev.

## Navodilo za pregledovalca (enako za Codex in Gemini)

```
You are an independent reviewer of a research candidate in the repository
https://github.com/mihafreenode/state-in-production, commit 6e300b54d2c2e798da928eba2c1c35c45cedc71a (branch main).
Read docs/reviews/ziurs-research-v2/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the second review. First check whether the corrections made after the first review
(docs/reviews/ziurs-research-v1/response.md) hold. Then review the new material in the priority
order the brief gives, above all whether the two campaign-claim checks apply one standard to both
sides. Check claims against the captured sources and page images, rerun the scripts that produce the
numbers you rely on, and judge whether conclusions follow from the evidence and whether
qualifications were lost. For priorities 2 to 5, form your own findings before reading the first
review.

Do not modify the research. Write your review only to docs/reviews/ziurs-research-v2/<your-name>/README.md
in Slovenian with an English abstract, in the format the brief specifies (recommendation; a verdict on
each of the 21 earlier findings; new findings graded P1/P2/P3 with file, line or section, evidence and
a proposed fix; what holds; what you did not check; a statement that the review is AI-assisted, with
the model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

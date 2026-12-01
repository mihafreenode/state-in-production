# Neodvisni pregled raziskave ZIURS, različica 4

**English abstract.** This folder prepares the fourth independent review of the ZIURS case study, by
Codex and Gemini. The candidate is commit `59ae89c5ab1f67f029d084e88225c8126c3b9d68` on `main`.

Version 4 differs from version 3 (`873cc7f`) in three ways:
- it answers the findings of the third review
  ([`../ziurs-research-v3/response.md`](../ziurs-research-v3/response.md));
- it adds new research done on 1 December 2026, listed below;
- the deliverables were consolidated with that research. Two fresh-context adversarial reviews were
  recorded with response tables, one of the new findings and one of the consolidation.

The new research:
- a systematic check of the act's amending instructions and of references to what it deletes or
  renumbers, with a shared reader for PISRS texts. It found confirmed drafting defects (ZDOsk-1 56(10),
  ZZDej 88(1) point 11, 29.a/29.c ZZDej) besides the article 41 and article 6 ones. ZZDej 88 is checked
  against the text the National Assembly sent to the Official Gazette, since the Gazette itself could
  not be reached;
- a domestic precedent for article 119.a ZDR-1: ZUJF (2012), ZUPPJS17 (2016), decision U-I-146/12 with
  its three dissents, and labour-court judgments;
- traces from objections to the adopted text:
  - all the Government's article-level objections;
  - the interest groups' specific requests;
  - the four articles added in committee;
- new primary sources on the procedure:
  - the National Assembly's verbatim records of the committee (7 May) and plenary (11 May) sessions;
  - the National Council's invitation to and cancellation of a joint session;
  - an STA report on the 17 April ESS session;
  - file metadata on when the Government's opinion was produced;
- the concurring opinions to U-I-106/26 on how far the one-year bar reaches;
- campaign checks extended to 4za.si and Pergam, and recoding of the ESS claims.

The brief asks reviewers, above all, to check four things:
- whether the version 3 corrections hold;
- whether the defects labelled as confirmed are confirmed by the sources, and whether the checker's
  stated limits are honest;
- whether the traces and the procedure findings follow from the sources and keep both sides;
- whether the consolidated deliverables kept the evidence's labels, and whether H6 and H7 should have
  changed.

These reviews are AI-assisted and are not a human legal, economic or professional certification.

## Kandidat

| | |
| --- | --- |
| repozitorij | https://github.com/mihafreenode/state-in-production |
| veja | `main` |
| kandidat | `59ae89c5ab1f67f029d084e88225c8126c3b9d68` |
| prejšnji kandidat | `873cc7f0a730f852110a8a51f43fd4fd65c39126` (različica 3; razlika je 55 commitov, od tega 42 po odzivu na tretji pregled, `a683ede`) |
| študija primera | [`case-studies/slovenia-ziurs-2026/`](../../../case-studies/slovenia-ziurs-2026/) |
| metoda | pripeti semantic-core `655e82e` ([`semantic-core.pin.md`](../../../semantic-core.pin.md)); sama metoda ni predmet pregleda, njena uporaba je |
| stanje ob pripravi | 1. 12. 2026; referendum o ZIURS je 6. 12. 2026, izid v kandidatu ni zajet |

Ta mapa ni del kandidata. Commit, ki jo doda, je naslednik kandidata in ne spreminja vsebine raziskave.

## Preverjanje ob pripravi (1. 12. 2026, na kandidatu)

| preverjanje | ukaz (iz mape študije, razen kjer je drugače) | izid |
| --- | --- | --- |
| zunanji programi | `node tools/check-tools.mjs` (koren) | vseh 7 prisotnih (Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`) |
| pin metode | `node semantic-core/tools/check-pin.mjs` (koren) | sha256:809d8b7f…, enako zapisu |
| testi orodij | `node --test "tools/*.test.mjs"` (koren) | 25 od 25 |
| viri | `node ../../tools/capture-source.mjs --verify` | 285 vrstic, 0 težav (en zasebni vir ni na tem računalniku) |
| razredi pravic | `node ../../tools/rights-register.mjs` | razred 1: 89, razred 2: 43, razred 3: 153 |
| izvor dokazov v preiskavah | `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | vsi zapisi ustrezajo manifestu razen `E-NALOGA` (naloga lastnika, ni zajet vir) |
| preiskave semantic-core | `node tools/inquiry.mjs validate …` (iz `semantic-core/`) | vse tri veljavne (30, 52 in 28 trditev), izrisi aktualni |
| popis sprememb | `node tools/manifest.mjs` | 63 členov, 218 odvisnosti (pravnih 185, fiskalnih 18, cilj 15) |
| pokritost pregleda odvisnosti | `node analysis/dependency-review-coverage.mjs` | 11 sklopov, zajetih vseh 55 parov; 117 zapisov, 3 odprti |
| trditve v kampanji | `node analysis/campaign-claims-summary.mjs` | strani: zagovorniki 165 vrstic (0 v nasprotju), nasprotniki 380 (4); klepeti: 384 (1) in 496 (5) |
| ponovljivost | vseh 17 skriptov v `tools/` in `analysis/` znova pognanih (brez `diff-articles.mjs`, ki ne piše) | brez razlik v `data/derived/` in `figures/` |
| osebni podatki | `node ../../tools/personal-data-scan.mjs` | 132 javnih virov, 7 zadetkov, vsi znani in neosebni |
| licence | `docker run --rm -v <repo>:/data fsfe/reuse lint` | skladno z REUSE 3.3, 1023 od 1023 datotek |

Zunanji programi in različice: [`docs/tools.md`](../../tools.md),
[`data/derived/tool-versions.txt`](../../../case-studies/slovenia-ziurs-2026/data/derived/tool-versions.txt).

## Kaj pregledati, po prioriteti

1. **Ali popravki po tretjem pregledu držijo.** [`../ziurs-research-v3/response.md`](../ziurs-research-v3/response.md)
   navaja za vsako ugotovitev presojo, commit in spremembo. Preverite, ali je popravek narejen, pravilen
   in brez nove napake.
2. **Napake v sklicih.** [`evidence/structural-integrity.md`](../../../case-studies/slovenia-ziurs-2026/evidence/structural-integrity.md)
   in orodji [`tools/check-amending-instructions.mjs`](../../../case-studies/slovenia-ziurs-2026/tools/check-amending-instructions.mjs)
   ter [`tools/pisrs-structure.mjs`](../../../tools/pisrs-structure.mjs) (s testi):
   - ali vsaka »potrjena napaka« drži ob uradnih besedilih (Uradni list, sprejeto besedilo, za ZZDej-N
     besedilo, ki ga je DZ poslal Uradnemu listu, `dz-1917ix-zzdejn-ul`) in ali so »možne napake«
     upravičeno ločene;
   - izpeljani tabeli `data/derived/ziurs-amending-checks.csv` in `ziurs-affected-references.csv`;
   - ali so meje orodja v glavi skripta (C9–C12) poštene in ali kaj zgreši;
   - ali je pravni učinek povsod ločen od ugotovitve o besedilu.
3. **Precedens za 119.a člen ZDR-1.** [`evidence/zujf-precedent.md`](../../../case-studies/slovenia-ziurs-2026/evidence/zujf-precedent.md):
   - primerjava ZUJF, ZUPPJS17 in ZIURS;
   - povzetek U-I-146/12 in treh odklonilnih ločenih mnenj ob zajetih PDF;
   - ali je primerjava poštena do obeh strani;
   - ali ostaja jasno, da sta vprašanji `Q-132` in prenos presoje na zasebni sektor pravni.
4. **Sledi od pripomb do besedila** (uporaba metode, ne metoda sama):
   - `model/government-inquiry.json`: 16 novih trditev (dvojni status, 115.a(9); ugovori k normirancem,
     postranskemu poklicu, ZZDej in ZDIUPZ) in [`evidence/government-objections.md`](../../../case-studies/slovenia-ziurs-2026/evidence/government-objections.md);
   - `model/participants-inquiry.json`: sejni zapis 11. 5. 2026 in iskanje `E-ISKANJE-SEJA` z naštetim obsegom;
     ali je `Q-DOSK-KRITJE` pravilno zožen;
   - [`evidence/stakeholder-positions.md`](../../../case-studies/slovenia-ziurs-2026/evidence/stakeholder-positions.md),
     razdelek o konkretnih zahtevah: lastna analiza;
   - [`evidence/bill-vs-adopted.md`](../../../case-studies/slovenia-ziurs-2026/evidence/bill-vs-adopted.md):
     izvor štirih dodanih členov in tri redakcijske spremembe, ki jih je primerjalno orodje spregledalo;
     ali je še kaj spregledanega.
5. **Postopek.** [`evidence/timeline.md`](../../../case-studies/slovenia-ziurs-2026/evidence/timeline.md) in
   [`evidence/constitutional-court.md`](../../../case-studies/slovenia-ziurs-2026/evidence/constitutional-court.md):
   - seja ESS 17. 4. (poročilo STA, izjava predlagatelja na odboru);
   - časovne omejitve na seji odbora (dobesedni zapis);
   - odpovedana seja komisij DS (sklic in odpoved);
   - čas mnenja Vlade iz metapodatkov;
   - sklep o sestavi vlade, ki je opravljala tekoče posle;
   - koraki po glasovanju po ZRLI;
   - pritrdilna mnenja k U-I-106/26.

   Ali je vsaka navedba označena pravilno (dejstvo, navedba stranke, lasten sklep) in ali sta obe strani
   prikazani enako.
6. **Trditve v kampanji.** Nove vrstice za 4za.si (14) in Pergam (6) ter prekodirane vrstice o ESS v
   `supporters-claims.csv`, `opponents-claims.csv` in `campaign-chats-claims.csv`: ali so presojene po istih
   pravilih kot prej in ali obe strani še vedno presojamo po enakem merilu.
7. **Sinteza.** Poročilo (A), povzetek (B), pregled hipotez (E), alternativna arhitektura (G), esej (I),
   usklajeni 1. 12. 2026:
   - ali so ohranili oznake dokazov;
   - ali je ostalo kaj starega;
   - ali raziskava pred referendumom ostaja nevtralna;
   - ali bi se morali spremeniti oceni H6 (heterogena združitev ustvarja tveganje) in H7, ki ostajata
     nespremenjeni.

   Kritična pregleda istega dne z odzivi:
   [`evidence/reviews/2026-12-01-adversarial-review.md`](../../../case-studies/slovenia-ziurs-2026/evidence/reviews/2026-12-01-adversarial-review.md),
   [`evidence/reviews/2026-12-01-consolidation-review.md`](../../../case-studies/slovenia-ziurs-2026/evidence/reviews/2026-12-01-consolidation-review.md).

Zunaj obsega: pripeti semantic-core sam po sebi, oblika in slog.

## Kako preverjati

```
git clone https://github.com/mihafreenode/state-in-production.git
cd state-in-production
git checkout 59ae89c5ab1f67f029d084e88225c8126c3b9d68
node tools/check-tools.mjs
cd case-studies/slovenia-ziurs-2026
node ../../tools/capture-source.mjs --verify
node ../../tools/capture-source.mjs --fetch-missing   # zasebni viri v sources/local/, ohranjeni le ob ujemanju sha256
```

- Vsak vir ima v `sources/manifest.csv` id, naslov, URL, čas zajema in sha256. Razred pravic je v
  `sources/rights.csv`; javni viri so v `sources/files/`.
- **Viri, ki jih `--fetch-missing` ne obnovi z enakimi bajti:**
  - viri, shranjeni prek brskalnika (IMF, OECD, pogoji OECD); orodje jih le našteje;
  - dinamične strani (kampanja, klepeti RTV, `gov.si`, strani DS, dobesedni zapis odbora na strani DZ,
    PISRS JSON z novejšim prečiščenim besedilom): danes lahko vrnejo druge bajte.
- Sodna praksa s sodnapraksa.si je v zasebnem korpusu; sodbe so navedene po ECLI.
- Navedek ali številko preverite ob sliki strani: `pdftoppm -r 100 -f N -l N -png <pdf> <predpona>`.
  Besedilna plast in OCR sta izpeljavi, ne vir. Dobesedni zapis seje odbora je HTML brez slik strani.
- Preiskave: iz `semantic-core/` `node tools/inquiry.mjs validate|render <pot>`. Testiranja z mutacijami
  izvajajte v ločeni kopiji metode, nikoli v pripetem drevesu.
- Pravila raziskave: [`AGENTS.md`](../../../AGENTS.md),
  [`case-studies/slovenia-ziurs-2026/AGENTS.md`](../../../case-studies/slovenia-ziurs-2026/AGENTS.md); naloga:
  [`prompts/2026-11-30-initial-research-prompt.md`](../../../case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md);
  odločitve lastnika v [`prompts/`](../../../prompts/).

## Kar je že znano

Te omejitve so v raziskavi zapisane. Presodite, ali so zapisane dovolj jasno in ali spreminjajo sklepe.

- Objave ZZDej-N v Uradnem listu (32/2025) nismo videli: stran uradni-list.si v tem omrežju ne prestane
  preverjanja certifikata (ni obideno), povezava PISRS vodi na drugo publikacijo. Napaka v 88. členu
  ZZDej je potrjena ob besedilu, ki ga je DZ poslal Uradnemu listu.
- Pri 202. členu ZPIZ-2 so vmesne novele preverjene le v neuradnem prečiščenem besedilu.
- Orodje za navodila ima zapisane meje (zamenjani členi, točke preštevilčenih odstavkov, alineje, odnosni
  sklici); kritični pregled jih je ročno preveril in skrite napake ni našel.
- Zapisnikov ESS za april in maj 2026 nismo našli; spor je prikazan po poročilu STA in izjavah strani.
- Ura prejema mnenja Vlade ni znana; meja »najzgodneje 8.03« je iz metapodatkov datoteke.
- Sestava vlade, ki je opravljala tekoče posle, je lasten sklep iz dveh dokumentov.
- Izračun ZZZS o 136.964.962 EUR, ki ga je navedel poslanec, ni zajet. Kako je pokrit izpad pri dolgotrajni
  oskrbi, je odprto (`Q-DOSK-KRITJE`).
- Trije zapisi odvisnosti (učinek 31. člena na izdatke ZZZS) ostajajo odprti.
- KSJS ni dosegljiv (ime se ne razreši).
- Pritrdilna in odklonilna ločena mnenja so mnenja posameznih sodnikov, ne stališča sodišč.
- Trditve v kampanji so izluščili in presodili agenti; ročno je pregledan le del vrstic.
- Prečiščena besedila iz PISRS so neuradna.
- Prstni odtis pina (`809d8b7f…`) je izračunan na bajtih commita; navodilo lastnika je pričakovalo odtis
  delovne kopije s CRLF (`semantic-core.pin.md`).
- Raziskavo so izvedli AI agenti; nobena ugotovitev ni pregledana s strani pravnika ali ekonomista.

Prejšnji pregledi: [`../ziurs-research-v3/codex/`](../ziurs-research-v3/codex/),
[`../ziurs-research-v3/gemini/`](../ziurs-research-v3/gemini/) in odziv nanju. Pri prioriteti 1 ju berite;
pri prioritetah 2 do 7 najprej oblikujte lastne ugotovitve in nato označite, katere so nove.

## Oddaja ugotovitev

Vsak pregledovalec piše le v svojo podmapo: `codex/` ali `gemini/`. Datoteka `README.md` v podmapi naj
vsebuje:

1. **Priporočilo**: sprejeti / sprejeti s popravki / zahtevati popravke, z enim odstavkom utemeljitve.
2. **Presojo popravkov po tretjem pregledu**: za vsako ugotovitev iz `../ziurs-research-v3/response.md`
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
https://github.com/mihafreenode/state-in-production, commit 59ae89c5ab1f67f029d084e88225c8126c3b9d68 (branch main).
Read docs/reviews/ziurs-research-v4/README.md first and follow it. Then read AGENTS.md,
case-studies/slovenia-ziurs-2026/AGENTS.md and the assignment in
case-studies/slovenia-ziurs-2026/prompts/2026-11-30-initial-research-prompt.md.

This is the fourth review. First check whether the corrections made after the third review
(docs/reviews/ziurs-research-v3/response.md) hold. Then review the new material in the priority
order the brief gives: the reference defects and the checker against the official texts and page
images, the 119.a precedent, the traces from objections to the adopted text, the procedure findings,
the new campaign rows, and the consolidated deliverables (including whether H6 and H7 should have
changed). Rerun the scripts that produce the numbers you rely on, and judge whether conclusions follow
from the evidence, whether both sides are shown, and whether qualifications were lost. Successful
validation of an inquiry is not evidence that its conclusion is right. For priorities 2 to 7, form
your own findings before reading the earlier reviews.

Do not modify the research or the pinned semantic-core tree. Write your review only to
docs/reviews/ziurs-research-v4/<your-name>/README.md in Slovenian with an English abstract, in the
format the brief specifies (recommendation; a verdict on each finding of the third review; new
findings graded P1/P2/P3 with file, line or section, evidence and a proposed fix; what holds, with
your sample sizes; what you did not check; a statement that the review is AI-assisted, with the
model). Do not invent findings; if a point holds, say so. Your knowledge is a lead, not a source.
```

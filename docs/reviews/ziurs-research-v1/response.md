# Odziv raziskave na neodvisna pregleda, različica 1

**English abstract.** The research's response to the two independent reviews of candidate
`54679d6` ([Codex](codex/README.md): request changes, 11 findings; [Gemini](gemini/README.md):
accept with changes, 10 findings). Each finding was checked against the captured sources and
page images before anything was changed. All 21 findings held, in whole or in the part that
mattered. None was disputed. They were corrected in 15 focused commits, `1605c94` to `815b764`.

The most consequential corrections:
- the coalition agreement does include drawing a pension and a wage at the same time (H5);
- the cap is not shown to lower the pension base of everyone it covers;
- H1 and H3 are now undecided;
- the scope of the one-year post-referendum bar is undecided by the Constitutional Court;
- the alternative architecture now states how its split laws must be coordinated;
- the dependency review covered 11 of 91 cluster pairs, not 30.

What was not done is listed at the end. The response is the researcher's, made with AI agents.
It is not an independent confirmation that the corrections are right.

Stanje: 30. 11. 2026. Popravki so na `main` po commitu `b373543` (združitev obeh pregledov).

## Kako je bilo preverjeno

Vsaka ugotovitev je bila preverjena ob zajetem viru, preden je bil karkoli spremenjen:
- navedki in številke ob sliki strani (`pdftoppm` iz Poppler 26.09.0);
- izračuni s skriptom.

Kjer je pregledovalec trdil, da vir nečesa ne pove, je bil prebran celoten ustrezni del vira. Nobena
ugotovitev ni bila sprejeta samo zato, ker sta jo navedla oba pregledovalca.

## Odziv po ugotovitvah

| ugotovitev | presoja | commit | kaj je spremenjeno |
| --- | --- | --- | --- |
| Gemini P1-1: polna pokojnina ob delu je v koalicijski pogodbi | drži (odst. 215: »možnostjo hkratnega prejemanja pokojnine in plače ob izpolnjevanju pogojev«; zadetek ključne besede »pokojnin« je bil spregledan). Odst. 161 o popravkih zdravstvene zakonodaje drži. | `1605c94` | `coalition-agreement.md`, H5 v `hypothesis-review.md` (tudi angleški povzetek), tabela v `report.md`, `fiscal-estimates.md`. H5 ostaja deloma podprta: oba najdražja ukrepa sta v pogodbi kot usmeritev brez parametrov; DDV, 119.a ZDR-1, 145.a ZPIZ-2, ZGos-1 in regresni zahtevki niso najdeni. |
| Codex R9, Gemini P2-1: obseg enoletne prepovedi po 25. členu ZRLI | drži (64. točka, str. 23: sodišče obsega ne presoja; odklonilno mnenje, str. 1–2, drugi razlog) | `34d508e` | primerjava arhitektur, 10. poglavje poročila; v `constitutional-court.md` drugi razlog odklonilnega mnenja, nov razdelek in odprto vprašanje |
| Codex R1, Gemini P2-3: pokojninska osnova »vseh« | drži (30. člen ZPIZ-2 v besedilu ZPIZ-2O, str. 10203–10204: v letih 2026–2027 24 let, izločanje najmanj ugodnih let, leto uveljavitve se ne upošteva; ZPS, str. 9: prenos v ZPIZ-2 nejasen) | `1d3becb` | sklep zožen na to, da kapica seže pod mejo pravic; ali in komu zniža osnovo, je odprto (`cap-study.md`, poročilo, povzetek, pregled hipotez, `distribution.md`, `government-objections.md`) |
| Codex R4, Gemini P2-2: delitev sklopa 8 in kapice v G | drži (60. člen, str. 22: prvi odstavek za 53.b, drugi za 53.c ZZDej) | `1abbc5e` | načeli 1 in 5 z izjemo, ki jo zahteva načelo 2; 60. člen razdeljen po odstavkih; nov razdelek »Usklajena delitev« z vezmi in posledicami zamude ali zavrnitve |
| Codex R3: »30 od 91 parov sklopov« | drži (30 usmerjenih zapisov parov členov; 19 med sklopi; 11 od 91 parov sklopov) | `84c3787` | nov skript `analysis/dependency-review-coverage.mjs`; poročilo, `dependencies.md`, H2, esej |
| Codex R2: H1 in H3 kot podprti | drži (besedilo samo pove, da merila za preboj in primerjave z alternativami ni) | `fc51692` | H1 in H3 neodločeni; ožji preverjeni ugotovitvi ohranjeni |
| Codex R5: porazdelitev DDV kot dejstvo | drži | `3fc7df3` | scenarij z obema predpostavkama v poročilu, povzetku in `distribution.md` |
| Codex R6: »vse prispevke«, »le zaposlene« | drži (6.a ZPSV, str. 7: »za vse zavezance in za vse prispevke po tem zakonu«) | `4125d9c` | `cap-study.md`, poročilo, povzetek, `distribution.md` |
| Codex R11: 1,34 % je spodnja meja | drži | `230582b` | `cap-occupations.mjs` zapiše še zgornjo mejo (1,37 %); izpeljana tabela v istem commitu; besedila navajajo 1,34–1,37 % |
| Codex R7, R8, Gemini P2-5: esej in povzetek | drži (poročilo odbora, str. 4: predlagatelji postopek branijo; odločba, 59. točka, str. 22: istovrstnost, neločljiva povezanost, odprt seznam) | `98b7783` | esej, `stakeholder-positions.md`, povzetek: stališče omejeno na gospodarske organizacije po novinarskem poročilu; merilo sodišča navedeno v celoti; napake označene kot mogoče |
| Gemini P2-4: mnenje nove vlade | drži (str. 2–4: brez številčne ocene; napoved preverbe rokov; str. 3 opisuje predlog, ne sprejetega besedila) | `bac1c33` | poročilo (tudi povezava), `government-objections.md` |
| Codex R10, Gemini P2-6: zastareli seznami in števila | drži (`tools/manifest.mjs`: 213 odvisnosti, 179/15/19) | `310606b` | poročilo, povzetek, pregled hipotez, `change-manifest.md`, `timeline.md`, `sources/README.md`, `evidence/README.md`, README in stanje študije |
| Gemini P3-1: pogoji 27. člena ZPIZ-2 | drži (tretji in četrti odstavek, str. 10202–10203) | `515bc1f` | `distribution.md` |
| Gemini P3-2: povzetki NBER | drži (izvlečki na 2. strani PDF) | `2c414a3` | `cap-study.md` |
| Gemini P3-3: 55. člen, 141. člen PoDZ-1, »18« | drži (uskladitveni amandma, str. 1; 141. člen, tretji odstavek) | `815b764` | `change-manifest.csv`, `amendment-tracing.md` (izvleček zdaj 19) |

## Česa nismo naredili

- **Nov graf odvisnosti med predlaganimi zakoni** (Codex R4) ni narisan. Vezi med pari so opisane z
  besedilom v »Usklajeni delitvi«.
- **Ustavna dopustnost pogojevanja** izvzetega zakona z neizvzetim (2a in 2b) ni preverjena. Zapisana
  je kot odprta, skupaj z napetostjo, ki jo opisuje odklonilno mnenje.
- **Širši pregled odvisnosti med sklopi** (Codex R3) ni opravljen. Sklep je zožen na zapisane
  odvisnosti in delno pokritost.
- **Zapisi preiskav semantic-core** (`model/*-inquiry.json`) niso spremenjeni. `Q-REDAKCIJA` je v
  `amendment-inquiry.json` še zapisano v prvotni obliki; zožitev je v `amendment-tracing.md`.
- **Sporočilo iz zgodovinskih dokumentov.** Brief pregleda (`README.md` v tej mapi) in prejšnji
  pregled (`report/critical-review.md`) ostajata, kot sta bila, tudi kjer navajata »30 od 91« ali
  predlagano korist 64. točke. Sta zapis stanja ob pregledu, ne trditvi raziskave.
- **Štirje viri, ki se ne prenesejo z enakimi bajti** (`ds-2026-izredna-25-veto`, `-v2`,
  `lit-florida-constitution`, `news-rtv-799103-delodajalci`; oba pregledovalca). Gre za dinamične
  spletne strani v zasebnem korpusu. Manifest hrani sha256 zajetih bajtov. Pregledovalec brez izvirne
  kopije teh virov ne more preveriti; to ostaja omejitev.

## Preverjanje po popravkih (30. 11. 2026, na `815b764`)

| preverjanje | izid |
| --- | --- |
| `node semantic-core/tools/check-pin.mjs` | sha256:573f2524…, enako zapisu |
| `node --test "tools/*.test.mjs"` | 16 od 16 |
| `node ../../tools/capture-source.mjs --verify` | 157 vrstic, 0 težav (en zasebni vir ni na tem računalniku) |
| preiskave (`inquiry-provenance`, `inquiry.mjs validate`) | brez sprememb, veljavne |
| ponovni zagon vseh skriptov v `tools/` in `analysis/` | brez razlik v `data/derived/` in `figures/` |
| `node ../../tools/personal-data-scan.mjs` | 7 zadetkov, vsi znani in neosebni |
| `fsfe/reuse lint` | skladno z REUSE 3.3, 944 od 944 datotek |

Ali popravki zadoščajo, naj presodi nov pregled ali lastnik. Raziskava se o tem ne izreka.

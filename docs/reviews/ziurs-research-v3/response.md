# Odziv raziskave na neodvisna pregleda, različica 3

**English abstract.** The research's response to the two independent reviews of candidate
`873cc7f`:
- [Codex](codex/README.md): request changes, 4 new findings;
- [Gemini](gemini/README.md): accept with corrections, 4 new findings.

Neither found a P1 issue. On the version 2 corrections, Codex judged all 12 to hold, Gemini 11 in full
and 1 partly (residual notes, corrected here under Gemini P3-2).

Each finding was checked before anything was changed, against:
- the captured laws;
- page images;
- the campaign rows and their rules;
- a script, where the finding concerned a number.

All eight findings held, seven of them in full. One part did not hold: Gemini quoted the amendment's
reason for 30 calendar days as left out, but the inquiry and the register already quote it. The page
image also says "ZZVZZ", not "ZZZS" as the review has it.

The corrections are in ten commits, `22591ec` to `a683ede`.

The most consequential corrections:
- two opponents' claims that the act was passed by the urgent procedure are contradicted again,
  because speed does not change the procedure type;
- a supporter's "will certainly return" and an opponent's "no calculation at all" are now partly;
- rows that still said a law was not captured are judged against the captured laws, and ten verdicts
  change. On 24-hour care, ZZDej keeps the concessionaires' duty, but the act deletes its contract
  basis and payment ceiling;
- that check found two more reference defects in ZZDej, recorded in `structural-integrity.md`;
- two more conclusions in the amendment inquiry are now marked as the analyst's:
  - the article 41 renumbering;
  - the origin of the 18 changes;
- the 30-working-day threshold takes at least 40 calendar days, not 42; a script now computes it.

Contradicted claims in the chats are now 1 for the supporters and 5 for the opponents. On the campaign
pages they are 0 and 4, unchanged. The counts still do not measure either side's honesty.

What was not done is listed at the end. The response is the researcher's, made with AI agents. It is
not an independent confirmation that the corrections are right.

Stanje: 1. 12. 2026. Popravki so na `main` po commitih obeh pregledov: `c8b5baf` (Codex) in `ac67604`
(Gemini, prenesen z lokalne veje `ziurs_research_review`).

## Kako je bilo preverjeno

Vsaka ugotovitev je bila preverjena, preden je bilo karkoli spremenjeno:
- **trditve kampanje** ob vrstici CSV, sobesedilu v zajeti strani, pravilih v `campaign-claims.md` in
  zrcalnih vrsticah druge strani;
- **zakoni** ob zajetih prečiščenih besedilih iz PISRS:
  - ZPIZ-2, 37. člen;
  - ZZDej, 5., 29., 29.a, 29.c, 44.f, 51.a, 53.e, 83.a in 88. člen;
  - ZGos-1, 22. člen;
  - ZDoh-2, 75., 76. in 135.a člen;
  - ZZVZZ, 47. in 49. člen;
  - ZDR-1, 132. člen;
- **besedila sej** ob slikah strani: sprejeto besedilo, str. 12 in 16–17; amandmaji, str. 5
  (`pdftoppm`, Poppler 26.09.0);
- **izračun dni** z novim skriptom.

Pri kampanjskih trditvah niso bile popravljene le navedene vrstice. Pregledane so tudi:
- vse trditve o nujnem postopku;
- vse kategorične napovedi (»zagotovo«, »nobenega izračuna«);
- vse vrstice z opombo, da zakon »ni zajet«, v vseh treh tabelah.

## Odziv po ugotovitvah

| ugotovitev | presoja | commit | kaj je spremenjeno |
| --- | --- | --- | --- |
| Codex N1: presoja zamenja dejstvo z ugodnejšo trditvijo (klepeti 754, 872; 84) | drži | `22591ec` | 754 in 872 (SZS Alternativa, ZSSS) iz »deloma« v »v nasprotju«: zakon je bil sprejet po rednem postopku, hitrost vrste postopka ne spremeni (pravilo 1); trajanje je v opombi navedeno posebej in ni presojano. Drugih trditev o nujnem postopku ni. Vrstica 84 ostane »deloma«; razlog je popravljen: varstvo po 114. členu ZDR-1 preneha z izpolnitvijo pogojev, zato »ga ne morejo odpustiti« za opisano skupino ne drži, drži pa, da pogodba ni prenehala po zakonu; primer profesorjev ni presojan. |
| Codex N2: modelni rezultat in odsotnost dokaza ne dokazujeta kategoričnih trditev (177, 847) | drži | `dbce6d2`, `8fb1223` | 177 (GZS, »zagotovo«) in 847 (ZSSS, »prav nobenega izračuna«) iz »podprto« v »deloma«. Presoja 177 je zdaj enaka drugim trditvam »denar se vrne«; 847 loči samofinanciranje od financiranja sistemov in omeni proračunsko kritje po 58. členu ZDOsk-1. Druge kategorične napovedi obeh strani (166, 616) so že »ni obravnavano«. Commit `8fb1223` doda opombo v register, ki je v prvem commitu manjkala. |
| Codex N3: nove pravne podlage niso prenesene v odvisne presoje | drži | `839f083`, `148fdd5` | **ZPIZ-2:** po 37.(12) členu (1,5 % za šest mesecev, do treh let) opombe osmih vrstic ne trdijo več, da pravila niso zajeta; 746 iz »deloma« v »podprto« (z Gemini P2-2). **ZZDej:** 700, 791 in strani 35, 210 iz »ni obravnavano« v »deloma«: obveznost iz 51.a in 44.f člena ostane, 29. člen ZIURS pa črta pogodbeno podlago in zgornjo mejo plačila v 5. členu; predlog, naj se ne spremenijo avtomatično v »v nasprotju«, je sprejet. **ZGos-1, ZDoh-2, ZZVZZ:** 339, 368, 656, 299 in stran 111 v »podprto«, opombe 346, 652, 704 popravljene. Opombe o odškodninskih zahtevkih delavca (Obligacijski zakonik), stopnjah prispevkov (ZPSV) in podatkih ZPIZ ostanejo, ker teh virov ni. |
| Codex N4: 30 delovnih dni ni nujno 42 koledarskih | drži | `b527871` | Nov skript `analysis/sick-leave-threshold-days.mjs`: 30. delovni dan je najprej 40. koledarski dan, »daljše od 30 delovnih dni« najprej 43., »daljše od 30 koledarskih dni« 31. dan. Popravljena utemeljitev v `participants-inquiry.json` in register; izris znova ustvarjen. Sklep, da je novi prag krajši, ostane. |
| Gemini P2-1: `P-41-PRESTEVILCENJE` kot izkazano opažanje; sorodno `P-IZVOR-18` | drži | `c7a93d2` | Obe trditvi sta zdaj `analyses` z `ANALYST_INFERENCE`. Tri različice 41. člena so ločene premise z zapisi ob slikah strani (predlog str. 44–45, dopolnjeni predlog str. 22–23, sprejeto besedilo str. 16, preverjeno 1. 12. 2026). Izvor sprememb sloni na odločitvah odbora in DZ; lastna razvrstitev sprememb je imenovana v utemeljitvi in odstranjena iz `E-PRIMERJAVA`. `semantic-core-findings.md` zapiše, zakaj ju prehod na pin ni zajel. |
| Gemini P2-2: neskladji 526 in 746; opombe 643, strani 229, 300, 77 | drži | `839f083`, `148fdd5` | 526 (KS 90, »samodejno«) iz »podprto« v »deloma«, kot drugi organizatorji; 746 v »podprto«. Seštevka strani se ne spremenita. Opombe 643 in strani 229 navajajo 37.(12) člen; 300 pove, da 2.519 EUR ustreza povprečju SURS za oktober 2025; 77 doda novembrsko oceno Komisije. |
| Gemini P3-1: razlog za 30 koledarskih dni; `39.a` v `settledBy`; tabela odprtih vprašanj | delno drži | `4a79238` | `settledBy` vprašanja `Q-BOLNISKA-PRAG` navaja tretji odstavek 40.a člena; `Q-PRAG-PRIMERJAVA` je v tabeli odprtih vprašanj. Prva točka ne drži: `E-AMANDMA-19`, `P-115A-BOLNISKA` in register razlog že navajajo. Na sliki strani 5 piše »v okviru ZZVZZ«, ne »ZZZS«; trditev `P-AMANDMA-115A-OBRAZL` ne obstaja. |
| Gemini P3-2: ostanki »nezajetih« predpisov, korpusa, štetja in datumov | drži | `5aae7b5`, `a683ede` | Popravljeni so: `structural-integrity.md` (besedila zajeta, sklici niso sistematično preverjeni), vrstice popisa za 9., 28. in 30. člen, `V-ODPRAVNINA`, `V-REDAKCIJA`, `Q-132`, `Q-REDAKCIJA`, `amendment-tracing.md`, »javni vir« za priporočilo Sveta, »Four« v `international-assessments.md` in datumi stanja. Preverjanje vrstice za 30. člen je potrdilo, da 29.a in 29.c člen ZZDej kažeta na stare točke; to in sklici na črtane odstavke 5. člena so dodani v `structural-integrity.md` in seznam pomanjkljivosti v poročilu. |

Presoja popravkov iz različice 2: Codex je vseh 12 ocenil »drži«, Gemini 11 »drži« in 1 »delno«
(ostanki opomb po zajemu 1. 12. 2026, zdaj odpravljeni pod Gemini P3-2).

## Česa nismo naredili

- **Celotno ponovno kodiranje kampanjskih trditev.** Pregledane so navedene vrstice in vse vrstice z
  istimi vzorci. Vseh 1.405 oznak nihče ni ponovno neodvisno presodil, pregledovalca tudi ne.
- **Sistematično preverjanje sklicev v zakonih, ki jih ZIURS spreminja.** Besedila so zajeta. Najdene
  neusklajenosti (ZPZR, ZZDej) so iz branja, ne iz popolnega pregleda.
- **Pravni učinek najdenih neusklajenosti** ostaja odprt, enako kot pri 41. in 6. členu. Odprto je
  zlasti, kako se obveznost iz 51.a člena ZZDej izvaja brez črtane pogodbene podlage.
- **Sodna praksa o odpravnini ob prenehanju po 119.a členu** (`Q-132`) ni iskana.
- **Predlogi, ki niso sprejeti:** prva točka Gemini P3-1 (razlog je že naveden).
- **Pregled Codex ni iz povsem svežega konteksta**, kar Codex sam razkrije. Gemini pregleda Codex ni
  bral.
- **Zgodovinski dokumenti** ostajajo, kot so bili:
  - brief v3;
  - oba pregleda;
  - zapisi o slepem pregledu v `campaign-chats.md`.

## Preverjanje po popravkih (1. 12. 2026, na `a683ede`)

| preverjanje | izid |
| --- | --- |
| `node semantic-core/tools/check-pin.mjs` | sha256:809d8b7f…, enako zapisu |
| `node --test "tools/*.test.mjs"` | 20 od 20 |
| `node ../../tools/capture-source.mjs --verify` | 256 vrstic, 255 datotek se ujema, en zasebni vir ni na tem računalniku, 0 težav |
| `inquiry-provenance` | 19 od 20, 10 od 10, 11 od 11 zapisov se ujema z manifestom (`E-NALOGA` je lastnikova naloga) |
| `inquiry.mjs validate` in izris | vse tri veljavne (sklepi analitika: 2, 1, 1), izrisi brez razlik |
| ponovni zagon 15 skriptov v `tools/` in `analysis/` | brez razlik v `data/derived/` in `figures/` |
| štetje kampanjskih trditev | strani: zagovorniki 64/52/0/35, nasprotniki 181/101/4/88; klepeti: zagovorniki 200/86/1/97, nasprotniki 226/110/5/155 (podprto/deloma/v nasprotju/ni obravnavano) |
| `node ../../tools/rights-register.mjs` | 82 razreda 1, 39 razreda 2, 135 razreda 3; brez razlik |
| `node ../../tools/personal-data-scan.mjs` | 121 javnih virov, 7 zadetkov, vsi znani in neosebni |
| `fsfe/reuse lint` | skladno z REUSE 3.3, 1003 od 1003 datotek |

Ali popravki zadoščajo, naj presodi nov pregled ali lastnik. Raziskava se o tem ne izreka. Uspešno
preverjanje ne dokazuje pravnih ali analitičnih sklepov.

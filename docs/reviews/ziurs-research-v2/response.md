# Odziv raziskave na neodvisna pregleda, različica 2

**English abstract.** The research's response to the two independent reviews of candidate
`6e300b5` ([Codex](codex/README.md): request changes, 7 new findings; [Gemini](gemini/README.md):
accept with changes, 6 new findings). Both reviewers found that 16 of the 21 corrections from
version 1 hold and 5 hold only partly, each with residues left elsewhere in the text. Each finding
was checked against the captured sources, page images or a rerun script before anything was changed.
Every new finding held, in whole or in the part that mattered. One proposal was not adopted: Gemini
asked to mark one more beneficiary-count claim as partly, and the reason is given in the table. The
findings and residues were corrected in 10 focused commits, `e2cbfbe` to `637e929`.

The most consequential corrections:
- the campaign checks now apply the same rules to both sides in 13 more rows, and three
  clarifications of the rules are written down;
- the sentence that no one would pay more than their pension rights reflect is only partly
  supported: the earlier pension-base error had reappeared here;
- the IMF report, which predates the act, is no longer counted among the bodies that judged ZIURS;
  each tax recommendation is attributed to the body that makes it;
- the new Ministry of Finance estimate is in the summary, the report abstract, the H3 'against' list
  and the fiscal table;
- the capture tool no longer stops at the first failed download; four public sources moved into the
  public tree.

The counts of contradicted claims stay at 0 for the supporters and 3 for the opponents. The counts
still do not measure either side's honesty.

What was not done is listed at the end. The response is the researcher's, made with AI agents. It is
not an independent confirmation that the corrections are right.

Stanje: 1. 12. 2026. Popravki so na `main` po commitu `bef432c` (pregled Gemini, prenesen z lokalne
veje `ziurs_research_review`).

## Kako je bilo preverjeno

Vsaka ugotovitev je bila preverjena, preden je bil karkoli spremenjen:
- trditve kampanje ob vrstici CSV, njeni opombi in registru;
- stran letaka in stran licence OECD ob sliki strani in besedilni plasti (`pdftoppm`, `pdftotext` iz
  Poppler 26.09.0);
- napake orodij s ponovljenim zagonom in novimi testi.

Pri kampanjskih trditvah niso bile popravljene le vrstice, ki sta jih pregledovalca navedla. Iskanje po
obeh CSV je zajelo še druge vrstice z istim vzorcem, na primer navedbe števila upravičencev kapice,
»avtomatičnega« prenehanja in pripise nezajetim ocenam.

## Odziv po ugotovitvah

| ugotovitev | presoja | commit | kaj je spremenjeno |
| --- | --- | --- | --- |
| Codex N1, Gemini P2-1: kampanjske oznake po različnih merilih | drži | `e2cbfbe` | Popravljenih je 13 vrstic: zagovorniki 14–16 in 42–43 iz »deloma« v »podprto«; nasprotniki 45, 196, 266 iz »podprto« v »ni obravnavano«; nasprotniki 3, 33, 42, 193, 254 iz »podprto« v »deloma«. V `campaign-claims.md` so zapisane tri razjasnitve pravil 1 in 3; štetje je izračunano znova. Predlog Gemini za vrstico 277 (»samo 13.000«) ni sprejet. Število se ujema s sedanjim številom po Fiskalnem svetu, enako kot v vrsticah 31, 60 in 91, ki ostanejo »podprto«. »Deloma« ostanejo trditve z »manj kot« (93) in z napačno skupino (3: »samo plače«; 288: »menedžerjem«). |
| Codex N2: pokojninske pravice ob kapici (vrstica 33) | drži (ZPIZ-2O, PDF 5–6: večletna osnova; ZPS, PDF 9) | `e2cbfbe`, `8747f58` | vrstica 33 je »deloma«; izpis `cap-pension-base.mjs` je omejen na en mesec; glava skripta navaja 30. člen ZPIZ-2 namesto »najboljših 40 let«; izpeljana tabela se ne spremeni |
| Codex R1 (ostanek), Gemini P2-3 v1 | drži | `8747f58` | kot zgoraj |
| Codex R6 (ostanek): »all social contributions« | drži | `e88d6f2` | izvleček `cap-study.md` in povzetek: prispevki po ZPSV, vsi zavezanci, dolgotrajna oskrba odprta |
| Codex N3: soglasje ustanov preširoko | drži (IMF, januar 2026; Svet, PDF 11 in 22, o znižanih stopnjah DDV ne govori) | `58d88f4` | povzetek loči ustanove, ki so zakon obravnavale, od IMF; register in poročilo pripišeta podrobna davčna priporočila posameznim ustanovam |
| Codex N4: MF nižje od Komisije | drži (0,8 % je znotraj 0,5–1,0 %) | `111ca32` | razvrstitev umaknjena; navedena sta razpon in neprimerljivost |
| Codex N5, Gemini P2-2: ocena MF manjka v povzetkih | drži | `111ca32` | povzetek, angleški izvleček poročila, H3 (Proti), tabela in izvleček `fiscal-estimates.md` (četrti stolpec iz `fiscal-comparison.csv`) |
| Gemini P2-4: »isti dan kot 2a« | drži | `31ae25c` | načelo 5, vrstica 2b in »Usklajena delitev« so usklajeni: 2b se sprejme prej, 2a se sprejme po izidu referendumskega postopka o 2b |
| Codex N6, Gemini P2-4, P3-1; Codex R3, R10 in Gemini R3, R10, P2-6 (ostanki) | drži (`node tools/manifest.mjs`: 218, 183/18/17; `--verify`: 199 vrstic) | `842b087` | 12 sklopov v angleških izvlečkih; 218 odvisnosti; 199 virov, 118 javnih; dokumenti MF kot zajeti; neposredni izjavi OZS in ZDS v seznamih omejitev in v `stakeholder-positions.md`; stanje študije |
| Codex N7: licenca OECD na PDF 4 | drži (PDF 4, besedilna plast in slika) | `2c3e64e` | lokator v `rights-register.mjs`, `rights.csv` znova ustvarjen |
| Gemini P2-3: `--fetch-missing` se ustavi; javni viri v zasebni mapi | drži | `f23699c` | `--fetch-missing` sporoči napako in nadaljuje; vrstice, shranjene prek brskalnika, le našteje. `--verify` in pregled osebnih podatkov presojata javnost po `rights.csv`. `rights-register --apply` premika datoteke v obe smeri. Dva nova testa (20 od 20). Štirje viri razreda 1 in 2 so z nespremenjenimi bajti v `sources/files/`. |
| Gemini P3-2: stran letaka, tipkarska napaka, redakcija | drži (slika PDF 2) | `637e929`, `e2cbfbe` | lokator »Letak, str. 2« v štirih vrsticah; opomba v vrstici 284; štetje popravljenih presoj in oznaka »deloma« |

Presoja popravkov iz različice 1: pregledovalca sta se razlikovala pri Codex R3 in R4 ter Gemini
P2-2. Codex jih je ocenil kot »drži«, Gemini kot »delno«, zaradi istih ostankov, ki so zdaj popravljeni
(14 sklopov v izvlečkih, »isti dan kot 2a«).

## Česa nismo naredili

- **Celotno ponovno kodiranje kampanjskih trditev.** Pregledane so vrstice, ki sta jih pregledovalca
  navedla, in vrstice z istimi vzorci. Vseh 441 oznak nihče ni ponovno neodvisno izluščil ali presodil;
  pregledovalca tudi ne.
- **Manifest ni spremenjen.** Pri štirih premaknjenih virih stolpca `path` in `in_git` še navajata
  stanje ob zajemu (`sources/local/`, `no`). Orodja ju berejo skupaj z `rights.csv`.
- **Jesenski sveženj Komisije, prečiščeni ZDDV-1, ZZDej in ZDOsk-1 ter orodja kampanje, ki delujejo le
  v brskalniku**, niso zajeti; to ostajajo znane omejitve iz briefa.
- **Pregled Codex ni iz povsem svežega konteksta.** Isti pogovor je vseboval pregled v1, kar Codex
  sam razkrije. Gemini pregleda Codex ni bral.
- **Zgodovinski dokumenti** (brief v2, oba pregleda, `report/critical-review.md`) ostajajo, kot so bili.

## Preverjanje po popravkih (1. 12. 2026, na `637e929`)

| preverjanje | izid |
| --- | --- |
| `node semantic-core/tools/check-pin.mjs` | sha256:573f2524…, enako zapisu |
| `node --test "tools/*.test.mjs"` | 20 od 20 |
| `node ../../tools/capture-source.mjs --verify` | 199 vrstic, 198 datotek se ujema, en zasebni vir ni na tem računalniku, 0 težav |
| preiskave (`inquiry-provenance`, `inquiry.mjs validate`, izris) | veljavne, izrisi brez razlik |
| ponovni zagon 14 skriptov v `tools/` in `analysis/` | brez razlik v `data/derived/` in `figures/` |
| `node ../../tools/rights-register.mjs` | 80 razreda 1, 38 razreda 2, 81 razreda 3; brez razlik |
| `node ../../tools/personal-data-scan.mjs` | 118 javnih virov, 7 zadetkov, vsi znani in neosebni |
| `fsfe/reuse lint` | skladno z REUSE 3.3, 964 od 964 datotek |

Ali popravki zadoščajo, naj presodi nov pregled ali lastnik. Raziskava se o tem ne izreka.

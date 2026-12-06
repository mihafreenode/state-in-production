# Odziv raziskave na neodvisni pregled, različica 8

**English abstract.** The research's response to the independent review of candidate `5e63be5`. Only
[Claude Fable](fable/README.md) reviewed this version, by the owner's choice (quotas). It asked for corrections. It judged all
nine corrections made after the seventh review to hold and made twelve new findings: one P1, four P2 and seven P3.

Each finding was checked against the captured sources before anything was changed. All twelve held, two of them only in
part (noted below). The P1 finding was larger than reported: the census missed four adopted laws, not because of the
definition but because the script dropped bills whose open-data file moved to the next term after a veto or referendum.
One of them, ZZNŠPP (2022), a voters' initiative adopted under the regular procedure, amends eleven other standing acts.

What changed in the conclusions:
- the census now has 1,399 laws; eleven amend nine or more other standing acts (nine Government laws, ZZNŠPP and
  ZIURS); ZIURS is 11th by breadth and 7th of 857 by spread across policy fields, a rank that depends on the hand-made
  field table (17th to 48th when neighbouring fields are merged);
- "ZIURS is the only non-Government law among the broadest" no longer holds; "the only members' bill" does. For H8 a
  non-Government omnibus of this breadth has one precedent, a members' bill none;
- the line between partly and contradicted was sharpened and applied to both sides; 15 rows were recoded to partly, nine from contradicted and six from supported, on both sides, so contradicted claims on the campaign pages are now 2 of 347 supporters' rows and 2 of 380 opponents' rows, and 2 against 1 in the Assembly debate;
- no hypothesis verdict changed.

## Presoja popravkov po sedmem pregledu

Pregledovalec je vseh devet (N1–N9 pregleda v7) ocenil kot »drži«. Strinjamo se; stransko posledico belgijskega popravka
pri Glaviču (v8 N10) obravnavamo spodaj.

## Odziv po ugotovitvah

| ugotovitev | presoja | kaj je narejeno | commit |
| --- | --- | --- | --- |
| N1 (P1) — popis ni popoln | drži, v večjem obsegu: skript je izpuščal mape, ki so po vetu ali referendumu prešle v izvoz naslednjega mandata s staro oznako EPA; izpadli so ZIUGDT in ZNPosr-1 (sprejeta v VII), ZCes-2 (VIII) in ZZNŠPP (IX). Družinski zakonik (0817-V, poslan DS junija 2011) je upravičeno zunaj | `law-census.mjs` in `omnibus-laws.mjs` sprejmeta mape ne glede na oznako, zakon pripišeta mandatu, v katerem je bilo besedilo poslano DS (datum pred prvim besedilom lastnih zakonov mandata pomeni prejšnji mandat), in ustavita ob podvojenem EPA; `intervention-laws.mjs` preveri, da noben prenesen predlog ne ustreza izboru. Pet besedil zajetih lokalno (Družinski zakonik pred ugotovitvijo, da je zunaj). Seznam v 1. členu ZZNŠPP (11 zakonov) preverjen ob sliki strani; zaznava se ujema. OMB18–OMB21, angleški povzetki, README, A, B, E, I in pregled popisa popravljeni | `1d17385` |
| N2 (P2) — poročilo A navaja 1 od 184 | drži | 5 od 347 in 4 od 380 v obeh mestih, z opozorilom o občutljivosti števil | `1d17385` |
| N3 (P2) — dve trditvi nasprotnikov »ni obravnavano« | drži | obe »podprto« z omejitvami kot vrstica 220 `commentary-claims.csv` (U-I-79/25, le koncesijske zdravstvene storitve, 37. točka); nasprotniki 188/112/4/76 | `1d17385` |
| N4 (P2) — meja »deloma« / »v nasprotju« | drži | pravilo 4 v `campaign-claims.md` izostreno (jedro proti pogoju; napoved ali pravni učinek iz odsotnosti določbe nikoli »podprto« ali »v nasprotju«; pri 119.a odloča, ali vrstica omeni nadaljevanje razmerja, ne izbrana beseda); znova presojeni vsi navedeni pari in vseh okoli 30 vrstic »v nasprotju«. Spremenjenih 15 vrstic na obeh straneh (npr. Kozlovič, Delo 150.000 in nasprotniki 120.000, ploščici ZaZakon, Verbič, ZSSS o najemninah, napovedi v razpravi `dz:192` in `dz:270`), z razlogom v opombi; ohranjene vrstice z razlogom v poročilu pomočnika. Novi števili: zagovorniki 212/83/2/50, nasprotniki 187/115/2/76, razprava 127/125/3/54; posodobljeni dokumenti registra, README in A | `2601ded` |
| N5 (P2) — `sources/README.md` zastarel | drži | stanje 6. 12. (1.955 / 1.946 / 282 / 9), sklop `dz-census-*` z razlogom hrambe in ponovno pridobitvijo, 82 `dz-adopted-*`, strani DVK, razred 4 | `d7b14d7` |
| N6 (P3) — širina brez »stalnih«, brez mej, ne za obe strani | drži | »stalnih« dodano v B, I in README; stavek pri H6 loči izbor 83 od popisa; B in I navedeta meje (mehansko štetje, delne razveljavitve, namen po lastni presoji); A doda, kaj ugotovitev pomeni za vsako stran; datum eseja | `1d17385` |
| N7 (P3) — ZUUJFO in delne razveljavitve | drži | zakoni »o ukrepih za odpravo posledic« posameznih nesreč izločeni kot krizni (ZUUJFO 10; dosledno tudi ZDU-1O 34); okvirni zakon o odpravi posledic naravnih nesreč ostane. Delnih razveljavitev ne štejemo, ker tabela ne loči delne od razveljavitve celega zakona; `analysis/census-sensitivity.mjs` da zgornjo mejo 188 / 37 / 13 (pregledovalec ocenil okoli 88 in 24 pri spodnjih pragovih; naša zgornja meja je širša, ker šteje tudi nadomeščene cele zakone), med nevladnimi z vsaj devetimi spet le ZZNŠPP in ZIURS | `1d17385` |
| N8 (P3) — rang po razpršenosti in »nekrizni« | drži | `census-sensitivity.mjs`: ZIURS 3,09 (7.), 1,81 (24.) pri združenih davkih in prispevkih, 2,05 (17.) pri združenem zavarovanju in zdravstvu, 1,06 (48.) pri vseh treh; navedeno v OMB20, E in A. »Nekrizni« je opredeljen v OMB13 kot lastna razvrstitev po postopku in naslovu; B in I ga ne navajata več kot dejstvo | `1d17385`, `d7b14d7` |
| N9 (P3) — odločbi Ustavnega sodišča | drži (en parafraziran izraz: odločba govori o »visoko usposobljenih osebah«, ne o kadrih) | US79-J13 le 37. točka, sklep o 27. členu ZIURS v J21; 34. in 35. točka zapisani; novo odprto vprašanje US79-J25 in datumi ločenih mnenj (J26); TAXC04, TAXC07 in TAXC12 z omejitvami iz 29., 38., 40. in 43. točke; lokatorja TAXC05 in TAXC06; »concurring opinion«; A (str. o U-I-158/24) in E (35. in 37. točka) popravljena | `1d17385` |
| N10 (P3) — manjše napake v registrih trditev | drži | Glavič 2 podprti, 4 deloma (tudi Verbič in razlagalni članek 24ur znova prešteta); povzetek `supporters-material.md`; navedki v vrsticah 309 in 313 zagovornikov ter 26 komentarjev zdaj vsebujejo sporno vrednost (pri 144 tega en kratek navedek ne omogoča, zapisano); napoved `dz:192` je »deloma« (N4); zlepljene besede popravljene v 107 vrsticah (le presledki); ena vrstica `commentary-claims.csv` z nenavedeno opombo z vejicami je bila razbita in je popravljena; opis »neodvisnega oraklja« v skriptih kalkulatorjev pove, da preverja aritmetiko prepisa, ne ujemanja z izdajateljevo kodo | `2601ded` |
| N11 (P3) — primarne preverbe | drži, razen vrstnega reda dejavnosti: list je razvrščen, tri prikazane so res največje (zdaj preverjeno v skriptu) | skript ZPIZ bere delovni zvezek neposredno iz zajetega arhiva (`tools/xlsx.mjs` izvozi `unzip`), izhod nespremenjen; ME20 (Malta iz tabele A.1 poročila, preverjeno ob sliki); LI-B08 povezan z deležem iz `cap-study.md`; sklica ZEX06–ZLI08. Enotnega nabora oznak vrst zapisov nismo uvedli | `d7b14d7` |
| N12 (P3) — pravila pravic in politika | drži | `docs/licensing-policy.md` dopolnjen (stanje 6. 12., razred 1 zasebno zaradi obsega, razred 4); pravilo `li-` navaja zajete pogoje LinkedIna; enaka pristajalna stran AHK zapisana; vzdevki bralcev klepetov RTV v lokatorjih nadomeščeni z »bralec« (oziroma »bralec A/B/C«, kjer več bralcev deli številko vprašanja); vzdevki ostanejo v prejšnji zgodovini; lastnik je odločil, da zgodovina ostane, kot je (`case-studies/slovenia-ziurs-2026/prompts/2026-12-06-chat-nicknames-history.md`) | `d7b14d7`, `2601ded` |

## Česa nismo naredili

- Pogojev uporabe za vire razreda 3, ki slonijo na »pogoji niso pregledani« (nekatere novice, strani kampanj in strank),
  nismo pregledali; vsi so zasebni, zato na tej podlagi nič ni objavljeno.
- Kumulativnega obsega kratkih navedkov iz posameznega zasebnega vira nismo omejili s pravilom; vsak navedek je krajši od
  15 besed.
- Enotnega nabora oznak vrst zapisov v vseh datotekah registra nismo uvedli.
- Delnih razveljavitev ne štejemo; zapisana je zgornja meja.
- Ustavne presoje ZZNŠPP (sled U-I-371/22) nismo zajeli.

Preverjanje po popravkih (6. 12. 2026): testi orodij 31 od 31; pin nespremenjen; viri 1.955 vrstic, 1.945 datotek prisotnih in pravilnih, en zasebni vir ni na tem računalniku, 0 težav; razredi pravic 1.502 / 97 / 300 / 56, javnih 282; vseh 47 skriptov v `tools/` in `analysis/` (brez `diff-articles.mjs`) ter `omnibus-breadth.mjs --census` znova pognanih, izrisi preiskav znova izdelani, brez razlik v izpeljanih datotekah; osebni podatki: 282 javnih virov, 10 znanih zakonskih zadetkov; REUSE skladno, 1.284 od 1.284 datotek.

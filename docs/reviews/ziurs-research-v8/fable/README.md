# Neodvisni pregled raziskave ZIURS — različica 8 (Claude Fable)

**English abstract.** I recommend **requiring corrections** before this candidate (`5e63be5`) is accepted.
All nine corrections made after the seventh review hold, and the Belgian correction (19 of 27) is carried
consistently through the register, the claim verdicts on both sides and the summaries. I make one P1 finding,
four P2 findings and seven P3 findings. The P1: the "census of all 1,395 adopted laws" is not complete. The
list script keeps only bill folders whose EPA suffix equals the term of the open-data file, so four laws whose
adopted text the open data show as sent to the National Council in terms VII to IX are left out. One of them
is ZZNŠPP (EPA 2707-VIII, proposed by 5,000 voters, regular procedure, text sent on 14 July 2022). Its text is
not captured; a published copy I read online (not a captured source, so a lead only) lists eleven standing
acts in its article 1. If that count holds under the research's measure, the statements that ZIURS is the
only non-Government law among those amending nine or more other standing acts, and that no other
non-Government law amends as many, are false; "the only members' bill" would stay literally true but would
omit the closest precedent. The half of the conclusion that says a broad permanent omnibus is not new is
unaffected. The P2 findings: report A still gives the supporters' claim count without the ZaZakon site (1 of
184 instead of 5 of 347); two opponents' rows remain "not addressed" although the decision that supports
them is now captured and the same claim is "supported" elsewhere; the line between "partly" and
"contradicted" is applied unevenly and moves the headline counts; `sources/README.md` is stale and does not
describe the census corpus. What holds: the detector of amended acts, cross-checked with an independent
citation-window detector over all 1,395 texts and a hand count of 24 laws, has no error that changes the set
of ten or the ranking of members' bills; all scripts I reran reproduce byte for byte; 52 sampled primary
figures match their sources; every locator in the two Constitutional Court files verifies; all 2,259 claim
quotations are found in the captured files. This is an AI-assisted review by Claude Fable 5.2
(`claude-fable-5-2`), not a human legal, economic or professional certification.

## 1. Priporočilo

**Zahtevati popravke.** Popravki po sedmem pregledu držijo in velika večina novega gradiva je prebrana
pravilno, ponovljivo in z zapisanimi mejami. Vendar popis zakonov, na katerem stoji nova ugotovitev za H8,
ni popoln: iz njega so izpadli štirje sprejeti zakoni, med njimi nevladni (volivski) zakon ZZNŠPP, ki po
objavljenem besedilu v 1. členu našteje enajst zakonov. Dokler ta zakon ni zajet in izmerjen, trditvi »edini
nevladni« in »noben drug nevladni zakon ne spremeni toliko stalnih zakonov« nista dokazani in sta verjetno
napačni; ponovljeni sta v registru, pregledu hipotez in README. Ostale pomembne pomanjkljivosti so
popravljive v enem krogu: zastarelo štetje trditev v poročilu A, dve zastareli presoji v škodo nasprotnikov,
neenotna meja med »deloma« in »v nasprotju« ter zastarel opis virov. Nobena ugotovitev ne spremeni presoje
katere od hipotez razen besedila pri H8. Priporočilo ni priporočilo za glasovanje.

Pregledan je kandidat `5e63be551ebaaaf8897350764f4a0252639c3481`; delovno drevo je bilo ob pregledu pri
`4456563` (razlika do kandidata je le mapa tega pregleda in vrstica statusa). Datum pregleda: 6. 12. 2026.
Poti brez predpone so relativne glede na `case-studies/slovenia-ziurs-2026/`. Vrstice CSV štejejo glavo kot
prvo vrstico. Raziskave, virov in pripetega drevesa nisem spreminjal; po vseh ponovljenih skriptih je
`git status --short` prazen.

Način dela. Prioriteti 1 in 2 sem pregledal sam. Za prioritete 3 do 7 sem uporabil štiri pomožne agente iz
svežega konteksta (isti model), vsakega z navodilom, naj ne bere prejšnjih pregledov, preden oblikuje svoje
ugotovitve. Njihove predloge sem obravnaval kot sledi: tiste, ki jih navajam kot P2, sem sam preveril ob
datotekah; pri P3 je označeno, kaj sem preveril sam in kaj povzemam. Prejšnji pregled (Codex, v7) sem bral
le za prioriteto 1. Vse spodnje ugotovitve so nove glede na v7.

## 2. Presoja popravkov po sedmem pregledu

| Ugotovitev v7 | Presoja | Preveritev |
| --- | --- | --- |
| N1 — prva lestvica OECD in »polne« meje | **drži** | `node analysis/eu-ssc-ceilings.mjs` ponovi izpis brez razlik; razvrsti vse lestvice (CZE: `employee S1:none S2:ceiling`), glava navaja 12 od 22 z lestvico, ki se ustavi; podštevila »polnih« mej v sledljivih datotekah ni več (`git grep`). |
| N2 — nizozemska glavna meja | **drži** | `data/derived/eu-ssc-branches.csv`, vrstici 58–59: 38.883 EUR (0,64) je `main`, 79.412 EUR (1,31) ostane navedena. |
| N3 — mediana z različnima imenovalcema | **drži** | `cap-study.md`, odstavek o glavni meji: 16 držav, mediana 1,84, Litva (5) in Poljska (2,5) posebej; 10 od 16 nižjih od 2,31. |
| N4 — Španija | **drži** | `eu-ssc-branches.csv`, vrstica 55: `ES,tax-funded`; Španije ni med zgledi omejenega zdravstvenega prispevka. |
| N5 — Šegova trditev | **drži** | `evidence/dz-debate-claims.csv`, vrstica 101: `partly`, z razlogom, da porazdelitve zneskov koristi v registru ni; povzetek skripta: razprava 4 v nasprotju (2 in 2). |
| N6 — Glavič, različni meri | **drži** | Opomba loči zakonske stopnje od povprečnih stopenj OECD. Stranska posledica belgijskega popravka: stavek v `stakeholder-positions.md:313` (»1 podprta, 5 deloma«) je zastarel, glej N10. |
| N7 — Verbičev razpon 30–50 mio | **drži** | `evidence/commentary-claims.csv`, vrstica 14: `partly` po pravilu 3. |
| N8 — bralnik xlsx | **drži** | `node --test "tools/*.test.mjs"`: 31 od 31. |
| N9 — pogoj OECD | **drži** | `tools/rights-register.mjs:131` in glava `eu-ssc-ceilings.csv` (vrstica `# reuse`). |

**Belgijski popravek (18 → 19 od 27).** Drži in je izpeljan dosledno. Zajeti vir
`be-onss-high-pay-cap-2026q4` vsebuje pragove 85.000, 86.700 in 88.434 EUR na četrtletje in oprostitev
osnovnega delodajalčevega prispevka; zapisi BE-CAP-01 do 05 ga berejo pravilno in z mejami (navodila ONSS,
ne zakon; le Belgija znova preverjena). Neskladje v primeru ONSS (`(90.000 − 86.700) × 0,3240` ne da
navedenih 1.620 EUR) je zapisano kot odprto vprašanje, ne kot popravek vira. Presoje trditev so usklajene
na obeh straneh: »vsaj 17« podprto, »18 od 27« in »18 držav« deloma (`campaign-chats-claims.csv:131`,
`dz-debate-claims.csv:149`), »vsaj 20« ni obravnavano, »kar nekaj držav kapice nima« deloma
(`campaign-chats-claims.csv:600`). Povzetek B (vrstica 131), poročilo A (390, 555) in README navajajo 19 in
8. Glava `eu-ssc-branches.csv` (vrstica 4) še navaja 18 in 9, a z oznako, da gre le za branje tabel MISSOC;
to je skladno z besedilom registra.

## 3. Nove ugotovitve

### N1 — P1: popis ni popoln; izpadel je nevladni zakon, ki po objavljenem besedilu spremeni enajst zakonov

**Mesto:** `analysis/law-census.mjs:38` (pogoj `!epa.endsWith(`-${term}`)`); `evidence/timeline.md`, razdelek
»Popis vseh sprejetih zakonov«, zapisi OMB18, OMB19, OMB21 in angleški povzetek; `README.md:53–54`;
`report/hypothesis-review.md:17`; `report/executive-summary.md:12`; `report/report.md:79–81, 728`;
`article/essay.md:20, 88`; `evidence/reviews/2026-12-06-census-review.md:31` (»populacija se ujema z odprtimi
podatki«).

**Dokaz iz zajetih virov.** Skript obdrži le mape zakonov, katerih EPA se konča z oznako mandata datoteke.
Predlog, vložen v enem mandatu in sprejet v naslednjem, je v datoteki naslednjega mandata s staro oznako in
zato izpade. Neodvisno štetje iz istih petih datotek odprtih podatkov (moj skript, enaka opredelitev
populacije, brez pogoja o oznaki) najde pet takih map z dokumentom »Besedilo zakona poslano Državnemu svetu«:

| datoteka | EPA | kratica | predlagatelj | postopek | besedilo poslano DS | v popisu |
| --- | --- | --- | --- | --- | --- | --- |
| `dz-opendata-pz9-20261202` | 2707-VIII | ZZNŠPP | 5000 volivk in volivcev | redni | 14. 7. 2022 | ne |
| `dz-opendata-pz9-20261202` | 2446-VIII | ZCes-2 | Vlada | redni | 6. 4. 2022 | ne |
| `dz-opendata-pz8-20261202` | 1878-VII | ZIUGDT | Vlada | nujni | 20. 4. 2017 | ne |
| `dz-opendata-pz8-20261202` | 2462-VII | ZNPosr-1 | Vlada | redni | 20. 3. 2018 | ne |
| `dz-opendata-pz6-20261202` | 0817-V | Družinski zakonik | Vlada | redni | 16. 6. 2011 | ne (sprejet v mandatu V; upravičeno zunaj) |

`grep -nE "2707-VIII|1878-VII|2446-VIII|2462-VII" data/derived/law-census.csv` ne vrne nobene od teh map.
Štirje zakoni so torej po opredelitvi raziskave (»vsi zakoni, katerih besedilo je DZ v mandatih VI–X poslal
DS«) del populacije, a niso izmerjeni. Popis jih ne navaja niti kot neizmerjene: izpis »1395 of 1395
measured, 0 unread« in stavek »prebranih je vseh 1.395 besedil« te vrzeli ne pokažeta.

**Zakaj je to bistveno.** ZZNŠPP (Zakon za zmanjšanje neenakosti in škodljivih posegov politike ter
zagotavljanje spoštovanja pravne države) ni vladni zakon. Njegovo sprejeto besedilo v raziskavi ni zajeto,
zato števila spremenjenih zakonov iz zajetega vira ne morem navesti. Kot sled, ne kot vir: objava v Uradnem
listu RS, št. 105/22, kakor jo prikazuje spletna pravna zbirka, ki sem jo 6. 12. 2026 prebral (stran ni
zajeta; uradni-list.si se mi zaradi poteklega potrdila ni odprl), ima v 1. členu seznam enajstih zakonov, ki
jih zakon spreminja in dopolnjuje: ZOFVI, Kazenski zakonik, ZDDPO-2, Zakon o državnem tožilstvu, Zakon o
ohranjanju narave, Zakon o orožju, Zakon o organiziranosti in delu v policiji, Zakon o tujcih, ZUJIK, Zakon
o prevozih v cestnem prometu in Gradbeni zakon. Nobeden ni interventni zakon ali novela. Če mera raziskave
(»drugi stalni zakoni«) to potrdi, je ZZNŠPP z enajstimi pred ZIURS (9), sprejet po rednem postopku, in po
imenih aktov razpršen čez več področij kot ZIURS.

Posledice za zapisane trditve:
- OMB18 »Med desetimi je devet vladnih in ZIURS« in »ZIURS (9) je deseti«: verjetno enajst zakonov, ZIURS
  enajsti, dva nevladna.
- OMB19 »Noben drug nevladni zakon v mandatih VI–X ne spremeni toliko stalnih zakonov kot ZIURS«: verjetno
  napačno.
- OMB21, `README.md:54`, `hypothesis-review.md:17` »edini nevladni«: verjetno napačno. Različice »edini
  poslanski« / »the only members' bill« (`README.md:199, 204`, `report.md:81`, B, esej) ostanejo dobesedno
  točne, ker je ZZNŠPP volivski predlog, vendar zamolčijo najbližji precedens in sklep »nov je poslanski
  predlog takšne širine« spremenijo iz ugotovitve o širini v ugotovitev o vrsti predlagatelja.
- Uravnoteženost: izpadli precedens je nevladni omnibus druge politične usmeritve. Njegova odsotnost ni
  nevtralna za nobeno stran razprave o tem, ali je oblika ZIURS brez primere.

Del sklepa »širok trajen omnibus ni nov« ta ugotovitev ne prizadene, kvečjemu ga okrepi. Kako bi ZCes-2,
ZIUGDT in ZNPosr-1 vplivali na pragove, ne vem; so vladni in ne morejo spremeniti sklepa o nevladnih zakonih.

**Predlog popravka.** (1) V `law-census.mjs` populacijo določiti po dokumentu »Besedilo zakona poslano
Državnemu svetu« v datoteki mandata ne glede na oznako EPA, z ločenim pravilom za zakone, sprejete pred
mandatom VI (Družinski zakonik), in dodati preverjanje, ki izpiše vsako mapo z dokumentom, ki je populacija
ne zajame. (2) Zajeti štiri besedila, jih izmeriti in ZZNŠPP prešteti tudi ročno ob sliki strani. (3)
Popraviti OMB18–OMB21, angleške povzetke, README, A, B, E in I; sklep za H8 zapisati glede na izid (na primer:
nevladni omnibus te širine ima en precedens, volivski; poslanskega ni). (4) V pregledu popisa popraviti
stavek, da se populacija ujema z odprtimi podatki. (5) Kot sled preveriti še odločbo Ustavnega sodišča o tem
zakonu (zbirka navaja U-I-371/22), ker je lahko pomembna za vprašanje enotnosti predmeta; tega nisem bral.

### N2 — P2: poročilo A navaja štetje trditev zagovornikov brez strani ZaZakon

**Mesto:** `report/report.md:93` (angleški povzetek: »1 of 184 supporters' claim rows and 4 of 380
opponents' rows«) in `:447–449` (»pri zagovornikih 184 vrstic trditev …, ena v nasprotju z registrom, pri
nasprotnikih 380, od tega štiri«).

**Dokaz:** `node analysis/campaign-claims-summary.mjs` in `data/derived/campaign-claims-summary.csv`:
zagovorniki 213/79/5/50 = 347; `evidence/campaign-claims.md:8, 112–114` in `README.md:118` navajajo 347 in
pet v nasprotju. Število 184 je stanje pred 4. 12. (`supporters-material.md:17`). Število nasprotnikov (380)
njihov kalkulator in podatkovne strani vključuje, zato je primerjava v poročilu neenaka in ugodnejša za eno
stran (1 proti 4 namesto 5 proti 4). Preveril sam.

**Popravek:** v obeh mestih zapisati 5 od 347 in 4 od 380 ter ohraniti opozorilo, da števila ne merijo
poštenosti.

### N3 — P2: dve trditvi nasprotnikov sta ostali »ni obravnavano«, čeprav je odločba, ki ju podpira, zdaj zajeta

**Mesto:** `evidence/opponents-claims.csv:38` (camp-protirazkroju-domov, »Enajst razlogov: 5«) in
`evidence/campaign-chats-claims.csv:699` (Pravni center, vprašanje 8). Obe opombi pravita, da odločba o
omejitvi dobička koncesionarjev ni zajeta.

**Dokaz:** `usrs-u-i-79-25-june-2026` je zajeta in v `healthcare-surplus-judgment.md` (US79-J01, J03) je
izrek prebran: ureditev presežkov pri koncesijskih zdravstvenih storitvah ni v neskladju z Ustavo. Ista
trditev iz članka RTV je v `evidence/commentary-claims.csv:220` od 5. 12. »supported«. Ista trditev ima torej
v registrih različni presoji, v škodo nasprotnikov, opombi pa sta postali neresnični. Preveril sam.

**Popravek:** obe vrstici presoditi kot podprti z enakimi omejitvami kot vrstica 220 (le koncesijske
zdravstvene storitve; 37. točka), popraviti opombi in znova izdelati povzetek štetij (nasprotniki, klepeti).

### N4 — P2: meja med »deloma« in »v nasprotju« ni enotna in premika glavna števila

**Mesto:** pravili 4 in 5 v `evidence/campaign-claims.md`; vrstice spodaj.

**Dokaz** (pari, ki sem jih preveril sam):
- `dz-debate-claims.csv:282` (PROTI, Kozlovič: koncesionarji ne bodo več dolžni dežurati) je »contradicted«;
  `campaign-chats-claims.csv:700` (PROTI, ista vsebina) je »partly« z opombo, da je delovanje dolžnosti brez
  črtanih določb pravno vprašanje, ki ga register ne reši.
- `commentary-claims.csv:137` (kalkulator Dela: nad 150.000 EUR »ne bi bili več normiranec«) je
  »contradicted«, ker izstop uporablja dvoletno povprečje; `opponents-claims.csv:133` (»pri 120.000 € …
  morajo status zapustiti«) je z isto enoletno poenostavitvijo »supported«.

Pomožni pregled vseh 30 vrstic »v nasprotju« navaja še (povzemam, nisem vseh preveril sam): napačen pogoj pri
najemninah je »partly« pri zagovornikih (`campaign-chats-claims.csv:171`, `tv-debate-claims.csv:6`,
`dz-debate-claims.csv:211`) in »contradicted« pri `opponents-claims.csv:322`, `commentary-claims.csv:144` in
`campaign-chats-claims.csv:173`; trditev, ki drži za eno podskupino in ne za drugo, je »partly«
(`opponents-claims.csv:139`, `dz-debate-claims.csv:44`) ali »contradicted« (`opponents-claims.csv:290`,
`supporters-claims.csv:155`); naslovni ploščici ZaZakon (`supporters-claims.csv:309, 313`) sta »contradicted«,
enaka ploščica v vrstici 295 »partly«; Verbičeva napačna prejšnja stopnja (`commentary-claims.csv:7`) je
»contradicted«, napačen prejšnji prag (vrstica 2) »partly«. Pri skupini 119.a člena je presoja odvisna od
besede (»po samem zakonu« podprto, »avtomatično/samodejno« deloma), ne od tega, ali trditev omeni
nadaljevanje razmerja.

**Posledica:** štetja »v nasprotju« so majhna (5 proti 4 na straneh kampanj, 2 proti 2 v razpravi), zato jih
ena ali dve vrstici obrneta. Kvalitativni sklep (podoben vzorec na obeh straneh, števila ne merijo
poštenosti) obstane; natančna števila v povzetkih pa so občutljiva na mejo, ki ni zapisana.

**Popravek:** v pravilu 4 zapisati merilo (kdaj je napaka o podskupini ali o pogoju »deloma« in kdaj »v
nasprotju«), naštete pare presoditi skupaj, popraviti štetja v `campaign-claims.md`, `dz-debate.md`,
`delo-calculator.md`, README in statusu ter ob številih zapisati, da so občutljiva na to mejo.

### N5 — P2: `sources/README.md` je zastarel in popisa ne opisuje

**Mesto:** `sources/README.md:11` (»Stanje 5. 12. 2026. 500 zapisov virov: 497 zajemov …«), `:18` (»184 od
497 zajetih«), tabela sklopov (79 `dz-adopted-*`).

**Dokaz:** `node ../../tools/capture-source.mjs --verify`: 1.950 vrstic, 1.940 datotek prisotnih; manifest
ima 82 vrstic `dz-adopted-*` in 1.312 `dz-census-*`; `grep -n -i "dz-census\|popis" sources/README.md` ne
vrne ničesar. Datoteka še pravi, da je v `sources/local/` tisto, za kar pravica ni ugotovljena, medtem ko je
tam zdaj 1.312 besedil razreda 1 zaradi odločitve o hrambi. Preveril sam (vrstice 11, 18, 60).

**Popravek:** posodobiti stanje (1.950 / 1.941 / 282 / 9), dodati sklop `dz-census-*` z razlogom hrambe in
navodilom za ponovno pridobitev, popraviti 79 v 82, omeniti razred 4.

### N6 — P3: ugotovitev o širini je v povzetkih ponekod zapisana brez »stalnih«, brez mej in ne za obe strani

- Brez besede »stalnih«/»standing« je trditev dobesedno napačna (po stolpcu `amended` jih devet ali več
  spremeni 14 zakonov, po `amended_standing` 11): `README.md:112`, `report/executive-summary.md:73`
  (preveril sam), `article/essay.md:20–21, 88–89`.
- `report/hypothesis-review.md:420` (H6): »več imajo le ZUJF, ZFRO in ZUUJFO« velja za izbor 83 zakonov; v
  popisu sta višje še ZDU-1O in ZUPŠ (OMB20). Preveril sam.
- Meje (mehanska zaznava, delne razveljavitve, ročna tabela področij, namen ni merjen) so v registru in v E,
  v B in eseju pa stojita »Po obsegu ni izjema« in »vsak en namen« kot dejstvi; enotnost namena je po OMB17
  lastna kvalitativna presoja.
- Poročilo A ugotovitve ne uvrsti med »najmočnejše argumente obeh strani«; ni zapisano, kaj daje
  zagovornikom (širina ni brez primere) in kaj nasprotnikom (brez dolžnosti presoje učinkov, ki velja za
  vladne zakone).
- Esej ima v glavi datum 1. 12. 2026, vsebuje pa popis s 6. 12.

**Popravek:** dodati »stalnih«, omejiti stavek pri H6, v B in I dodati en stavek o mejah, v A po eno alinejo
za vsako stran, posodobiti datum.

### N7 — P3: dve nedoslednosti mere »drugi stalni zakoni«

- ZUUJFO je štet z 11, ker izločitveni vzorec (`interventn|nujnih ukrepih|začasnih ukrepih|covid`,
  `omnibus-breadth.mjs`, stolpec `amended_standing`) ne prepozna Zakona o ukrepih za odpravo posledic žleda
  med 30. januarjem in 10. februarjem 2014 (`census-breadth-acts.csv:1570`), ki je po opredelitvi raziskave
  krizni zakon. Dosledno bi bilo 10. Praga ne prestopi.
- Pravilo »delne razveljavitve niso štete« izloči tudi določbe, ki besedilo hkrati nadomeščajo. ZIN-B
  (1862-VI) v členih 15–21 poseže v sedem drugih zakonov (»prenehata veljati besedi …, beseda »ju« pa se
  nadomesti z …«), popis mu pripiše 0. Moja ocena iz `census-breadth-acts.csv` (akti z `repealed=true`,
  `amended=false`, navedeni ob členu ali odstavku): prag ≥ 2 bi se povečal s 66 na približno 88, prag ≥ 5 z
  22 na 24 (ZIN-B, ZZSDT), prag ≥ 9 ostane 10, pri nevladnih zakonih se nič ne spremeni.

**Popravek:** v vzorec dodati odpravo posledic naravnih nesreč ali zapisati, zakaj ne; ob OMB18 navesti
občutljivost pragov 2 in 5 na pravilo o delnih razveljavitvah in ZIN-B kot znan primer.

### N8 — P3: rang po razpršenosti je občutljiv na ročno razdelitev področij; »nekrizni« nima vira

- »Šesti od 856« (OMB20) je odvisen od tega, da sta davki in prispevki ločeni področji. Iz števil v OMB14
  (14 davki, 10 socialno zavarovanje, 10 zdravstvo, 1 delo) je efektivno število 3,09; če se davki in
  prispevki štejejo kot eno področje javnih dajatev (24, 10, 1), je 1,81. Register pove, da je tabela lastna
  analitična izbira, povzetki pa rang navajajo brez tega.
- OMB13 in OMB21 (vrsta »empirical finding« oziroma lasten sklep) označita ZdZPVHVVR, ZFRO, ZDeb, ZNOrg in
  ZS-1 kot »nekrizne«. Za to ni stolpca ne zapisa; ZFRO je bil sprejet decembra 2020. B in esej to ponovita
  kot dejstvo.

**Popravek:** ob rangu navesti vsaj eno alternativno razdelitev in razpon ranga; »nekrizni« označiti kot
lastno presojo po naslovu in postopku ali zapisati podlago.

### N9 — P3: odločbi Ustavnega sodišča — vrste zapisov in izgubljene omejitve

Vsi lokatorji držijo (glej razdelek 4). Manjše pomanjkljivosti, ki jih povzemam po pomožnem pregledu in sem
jih preveril le deloma:
- `healthcare-surplus-judgment.md`, US79-J13 (»pravna razlaga«, 37. točka) se konča s stavkom o 27. členu
  ZIURS, ki ga 37. točka ne omenja; to je lasten sklep in sodi v US79-J21.
- 37. točka je pogojna (zakonodajalec mora drugačno ureditev utemeljiti s konkretnimi, ustavno skladnimi
  razlogi), 34. točka pa pravi, da manj omejevalni ukrepi očitno ne bi bili enako učinkoviti. Lasten sklep,
  da iz ustavne skladnosti ureditve ne sledi protiustavnost njene odprave, je utemeljen in pravilno označen,
  manjka pa odprto vprašanje, ali razlogi za 27. člen ZIURS ta pogoj izpolnjujejo, in kdo ga lahko razreši.
- `tax-alternatives-constitutional.md`: v TAXC04, TAXC07 in TAXC12 manjkajo omejitve iz 29. točke (razlogi
  »terjajo ustrezno hiter odziv zakonodajalca«), 38. in 40. točke (novi in obstoječi rezidenti so v bistveno
  enakem položaju; privabljanja kadrov ni dopustno razumeti brez omejitev) in 43. točke.
- Angleški povzetek iste datoteke (vrstica 3) govori o »dissent«, čeprav je Starmanovo mnenje pritrdilno
  (preveril sam). `report/report.md:660` pripiše ločevanje dopustnosti od administrativnih bremen tudi
  večini, ki bremen ne presoja (preveril sam, da stavek tako stoji); `report/hypothesis-review.md:285` iz 35.
  točke povzame le spremljanje, ne pa polja proste presoje.
- Lokatorja TAXC05 in TAXC06 segata na naslednjo stran (str. 10–11, 11–12); datumi ločenih mnenj k
  U-I-79/25 (2. 7. in 6. 7. 2026) niso zapisani.

### N10 — P3: manjše napake v registrih trditev

- `evidence/stakeholder-positions.md:313`: »6 vrstic: 1 podprta, 5 deloma« (Glavič); po belgijskem popravku
  sta podprti dve (`commentary-claims.csv:30–35`).
- `evidence/supporters-material.md:53` (angleški povzetek): »One claim is contradicted«, medtem ko vrstici 22
  in 33 istega povzetka in slovensko besedilo navajajo pet. Preveril sam.
- `supporters-claims.csv:309, 313` in `commentary-claims.csv:144`: stolpec navedka ne vsebuje sporne
  vrednosti (»10 %«, »15 %«, oznaka potrditvenega polja); `commentary-claims.csv:26` je sestavljen iz dveh
  oznak grafa.
- `dz-debate-claims.csv:192` (ZA, »ne bo povzročil nikakršnega nižanja«) je napoved, presojena kot podprta
  iz odsotnosti določbe; primerljive napovedi nasprotnikov so »ni obravnavano« ali »deloma«.
- V vsaj 17 opombah so besede zlepljene (»aboveEUR150000automatically«, `commentary-claims.csv:137`).
- Opis preverbe kalkulatorjev: »neodvisni orakelj« preverja aritmetiko ročnega prepisa formul, ne ujemanja
  prepisa z izdajateljevo kodo; meje (statičen pregled, brez brskalnika) so sicer zapisane.

### N11 — P3: primarne preverbe — ponovljivost in nekaj vrzeli, ki jih korpus že lahko zoži

Povzemam po pomožnem pregledu; številk se ne tičejo.
- `analysis/zpiz-pension-recipients-check.mjs:7` bere delovni zvezek iz `data/local/zpiz-council-20260507-review/`,
  ne iz zajetega arhiva; korak razpakiranja ni zapisan, zato skript na svežem klonu z `--fetch-missing` ne
  teče. »Največje tri dejavnosti« (ZPIZ-MAR-ACTIVITY) so prve tri vrstice lista, brez razvrščanja ali trditve.
- `migrant-education-primary.md` (ME18): vrzel za Malto lahko zoži že zajeto poročilo
  (`rfberlin-education-report-202605`, str. 23, tabela A.1).
- `linkedin-trebusak-bandelj.md` (LI-B08): »približno 12 tisoč« ni povezano z lastnim izračunom v
  `cap-study.md` (1,34–1,37 % zaposlenih).
- `zzzs-budget-followup.md`: ZEX06 (letni načrt s 520 mio) in ZLI08 (znižanje na 420 mio po rebalansu)
  nimata medsebojnega sklica.
- Oznake vrst zapisov niso iz enega nabora (»preverjeno dejstvo o neskladju vira«, »rezultat modela« /
  »modelni rezultat«, angleške in slovenske).

### N12 — P3: pravila pravic in politika

Povzemam po pomožnem pregledu.
- `docs/licensing-policy.md` (razdelki 5, 6 in 9) opisuje stanje 30. 11. (107 virov, razred 4 prazen) in ne
  pozna dveh pravil, ki zdaj veljata: razred 1, hranjen zasebno zaradi obsega (`tools/rights-register.mjs`,
  pravilo `dz-census-`), in uporabe razreda 4.
- Več pravil razreda 3 še sloni na »pogoji niso pregledani« (RTV, kampanjske strani, 24ur, Siol, STA,
  stranke); pravilo `li-` pravi, da pogoji LinkedIna niso pregledani, čeprav so zajeti
  (`terms-linkedin-user-agreement-20261205`). Tveganja objave ni, ker so vsi ti viri zasebni; pomanjkljivost
  je postopkovna glede na pravilo »ob zajemu zajemi tudi pogoje«.
- Vrstici manifesta `ahk-investment-survey-2026` in `ahk-investment-survey-2025-pdf` imata isti sha256
  (pristajalna stran), poročili sta v drugih vrsticah; to ni zapisano.
- Lokatorji v `campaign-chats-claims.csv` vsebujejo vzdevke bralcev klepetov RTV (12 različnih); pravilo za
  LinkedIn komentarje bralcev izrecno izloča, za klepete takega pravila ni.
- Kumulativni obseg kratkih navedkov iz posameznega zasebnega vira (do 163 navedkov iz aplikacije ZaZakon,
  65 iz enega članka 24ur) ni omejen s pravilom; vsak navedek zase je kratek.

## 4. Kar sem preveril in drži

**Popis in širina (prioriteta 2; sam).**
- Ponovitev: `node analysis/omnibus-laws.mjs`, `law-census.mjs`, `omnibus-breadth.mjs --census` in
  `omnibus-breadth.mjs` (Node 24.19.0, Poppler 26.09.0) brez razlik v sledljivih datotekah; skript ob tem
  preveri sha256 vseh 1.395 besedil.
- Populacija znotraj oznak mandatov se ujema z odprtimi podatki: 1.377 »sprejet predlog«, 16 »konec
  postopka« z besedilom, 2 v referendumski fazi; 210 ratifikacij z besedilom izločenih; nobena mapa s fazo
  »sprejet predlog« ni brez besedila. Izjema je N1.
- Zaznava spremenjenih aktov. (a) Neodvisen detektor (moj skript: citat Uradnega lista zunaj narekovajev in
  novelirni glagol v oknu za citatom ali »se v Zakonu …« pred njim) na vseh 1.395 besedilih: po odštetju
  matičnega zakona novel ne najde nobenega zakona, ki bi prestopil prag 5 ali 9, razen ZIN-B (N7); pri
  nevladnih zakonih nobenega z več kot enim aktom razlike. (b) Ročno štetje 24 zakonov ob besedilni plasti:
  10 namenoma izbranih (ZIURS 10 naštetih, 9 brez ZDIUPZ; ZdZPVHVVR 10; ZUUJFO 11 naštetih; ZOUL 8;
  ZDU-1M 8 poleg matičnega; poslanski ZUPŠ 5, ZUPŠ-1 6, ZPPKŽ 4; ZIN-B; ZNUNBZ) in 14 naključnih novih
  zakonov z vsaj 20 členi (psevdonaključni izbor s semenom 20261206). Štetja se ujemajo, razen kjer deluje
  zapisano pravilo o delnih razveljavitvah (ZIN-B, ZNP-1) in pri razvrstitvi žlednega zakona (N7). Slik
  strani za to štetje nisem gledal; uporabil sem besedilno plast istega Popplerja.
- Seštevki iz `census-breadth-summary.json` se ujemajo z OMB18–OMB20: 66 / 22 / 10; devet vladnih in ZIURS;
  šest po rednem postopku; nevladni z vsaj dvema osem, z vsaj petimi trije; efektivno število področij
  ZIURS 3,09, šesto od 856.
- Meje so v registru zapisane: mehanska zaznava z vzorcema 22 od 30 in 18 od 20, delne razveljavitve, ročna
  tabela področij, vezna mera kot besedilni približek z 9 pravimi od 25 vzorčenih, namen ni merjen. Izbor 83
  zakonov je opisan pošteno (izbor po naslovu, trojica po ključnih besedah poročana posebej, znani
  manjkajoči našteti).
- Hramba: 1.312 vrstic `dz-census-*` ima naslov, sha256 in čas zajema; lokalne datoteke se ujemajo
  (`capture-source.mjs --verify`: 0 težav). Ponovne pridobitve z omrežja nisem preizkusil.

**Primarne preverbe (prioriteta 3; pomožni pregled).** 15 skriptov ponovljenih brez razlik. 52 številk iz 19
datotek dokazov je sledenih do vira (slike strani PDF, celice XLSX, JSON Eurostata, HTML); vse se ujemajo.
Izbor je bil namenski: po vsaj ena nosilna številka na vir. Neskladja v virih (MVI 2026: 4.098 proti 4.362;
Razvojnikov saldo 2027: −2.722 izračunano proti −2.772 natisnjeno; 779 proti −770) so predstavljena kot
neskladja vira. Opisne primerjave so ločene od vzročnih sklepov o ZIURS; odprte vrzeli so zapisane.

**Odločbi (prioriteta 4; pomožni pregled).** Vseh 24 zapisov US79-J01 do J24 in 13 zapisov TAXC01 do TAXC13
je preverjenih ob zajetih datotekah (U-I-158/24 in ločeno mnenje ob slikah strani; U-I-79/25 je HTML brez
strani, prebran v celoti). Izrek, glasovanje (6 : 3; 8 : 1 in soglasno), sestava, avtorji in vrsta ločenih
mnenj držijo; ločena mnenja so ločena od stališča sodišča; lasten sklep je označen kot lasten in je utemeljen
s 37. točko U-I-79/25 ter točkami 45–47 U-I-106/26.

**Trditve (prioriteta 5; pomožni pregled, dva para in štetja sam).** Vseh 2.259 navedkov v šestih datotekah
trditev je najdenih v zajetih virih (14 Verbičevih ob slikah strani); noben ne presega 15 besed. Štetja v
`campaign-claims.md`, `dz-debate.md`, `campaign-chats.md`, `delo-calculator.md`, README in statusu se ujemajo
s CSV in s skriptom, razen mest v N2 in N10. Vseh 30 vrstic »v nasprotju« je prebranih; 61 drugih vrstic
vzorčenih s semenom. Pravilo 3 (pripisana in nepripisana ocena) je uporabljeno enako za obe strani.

**Povzetki, pravice (prioriteti 6 in 7; pomožni pregled).** Številke v angleških povzetkih 48 spremenjenih
datotek se ujemajo s slovenskim besedilom, razen navedenega. V javnem drevesu ni datoteke razreda 3 ali 4;
vseh 282 javnih datotek ima vrstico pravic z `public = yes`; `personal-data-scan.mjs`: 10 zadetkov, vsi
zakonska besedila. Novi razredi (`razvojnik-`, `imd-` razred 4; `zzzs-`, `furs-`, `be-onss-`, `ahk-`,
`linkedin-`, `zazakon-` razred 3; `dvk-`, `usrs-`, `dz-adopted-`, `dz-census-` javno) so utemeljeni z
zajetimi pogoji; pogoji navedbe so zapisani. V sledljivih datotekah ni lokalnih poti ali skrivnosti.

## 5. Česa nisem preveril

- Sprejetih besedil ZZNŠPP, ZCes-2, ZIUGDT in ZNPosr-1: niso zajeta. Število enajst pri ZZNŠPP je sled iz
  nezajete spletne objave (ena poizvedba in eno branje strani 6. 12. 2026; ničesar nisem prenesel), ne vir.
- Slik strani pri ročnem štetju zakonov; natančnosti zaznave zunaj vzorca; vzorcev 30 in 20 iz pregleda popisa.
- Razvrstitve posameznih aktov v področja zunaj ZIURS; mere veznih členov, razen branja kode in zapisanih mej.
- Ponovne pridobitve besedil popisa z omrežja; `reuse lint`; `check-pin`.
- Večine od približno 2.100 presoj trditev zunaj vrstic »v nasprotju«, parov in vzorca; šestih
  videoposnetkov; delovanja kalkulatorjev v brskalniku.
- Delnih odločb U-I-79/25 z 11. 12. 2025 in 12. 3. 2026, U-I-194/17 in U-I-59/18 (niso zajete); U-I-371/22.
- Primarnih številk zunaj vzorca 52; `healthcare-accounting-primary.md` ob slikah strani; skripta
  `rent-index-check` do vira.
- Poročil G in H v celoti (nespremenjeni od v7); pomenske primerjave vsakega angleškega povzetka z besedilom
  onkraj številk.
- Ugotovitve pomožnih agentov, ki jih v razdelku 3 navajam kot povzete, sem preveril le, kjer je to izrecno
  zapisano.

## 6. Izjava

Pregled je narejen s pomočjo umetne inteligence: Claude Fable 5.2 (`claude-fable-5-2`, Anthropic), v okolju
Claude Code, s štirimi pomožnimi agenti istega modela za prioritete 3 do 7. Ni človeška pravna, ekonomska ali
strokovna presoja. Uspešna ponovitev skriptov in veljavnost preiskav nista dokaz vsebinske pravilnosti
sklepov. Znanje modela je bilo uporabljeno le kot sled; kjer ugotovitev sloni na njem ali na nezajetem viru,
je to zapisano.

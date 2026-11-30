# Neodvisni pregled kandidata ZIURS v1 — Codex

Datum: 30. 11. 2026. Pregledovani commit: `54679d6ae37b5f5c07c16bc4485270506feb30d7`.

**English abstract.** Recommendation: request revisions. The sampled source passages and the
reproduced calculations support much of the research: fiscal estimates, occupational pay
percentiles, legislative dates, and the distinction between a referendum ruling and a ruling on
the act's constitutionality. Nine derivation scripts reproduced their committed outputs byte for
byte; all sixteen shared-tool tests passed. The main weaknesses are inferential and arise when
qualified evidence becomes a stronger conclusion in the synthesis. A monthly pension calculation
does not establish lower pension bases for every affected person; lack of self-financing does not
test proportionality; thirty reviewed article-pair records are not thirty of ninety-one cluster
pairs. The alternative architecture leaves dependencies across its newly separated health acts
unresolved. Conditional VAT distribution results, the contribution cap's statutory scope, and
the Court's limits also need to survive summarisation. The essay overstates agreement among
supporters about procedural shortcomings. This review records nine P2 and two P3 findings, no P1.
It identifies overlap with the two earlier reviews, which were read only after independent findings
had been formed. This is an AI-assisted review by Codex using GPT-6, not a professional certification.

## 1. Priporočilo: zahtevati popravke

Kandidat je uporabna, sledljiva raziskovalna podlaga, vendar ga še ne priporočam za sprejem kot
zaključeno sintezo in javni esej. V preverjenem vzorcu nisem našel izmišljenih virov ali neuspešnih
numeričnih izpeljav. Pomembne pomanjkljivosti so drugje: sklep preseže domet izračuna, ocena hipoteze
ne ustreza vprašanju, obseg preverjanja je precenjen ali se pri povzemanju izgubi pogoj. To vpliva
na presojo zakona in njegove alternative, zato ne gre zgolj za uredniške pripombe. Popravki lahko
ohranijo večino raziskave; ne zahtevajo vnaprej drugačne referendumske ali ekonomske ocene.

**Obseg in merilo dokončanja pregleda.** Prebral sem A, B in E, nato preverjal uravnoteženost in
ključne evidence po vrstnem redu briefa, odvisnosti in G, vzorec manifesta C, inženirsko analogijo
ter esej I. Ponovil sem izpeljave števil, na katere se opiram. Pregled je končan z ugotovitvami,
dokazi, predlogi popravkov in izrecnim seznamom nepreverjenega; ni popolna revizija vseh trditev.
Raziskave nisem spreminjal. Edini dodani dokument v repozitoriju je ta recenzija.

Poti in vrstice v nadaljevanju so glede na `case-studies/slovenia-ziurs-2026/` v **kandidatu**.
Identifikatorje virov razreši njegov `sources/manifest.csv`; sha256 preverjanje je opisano spodaj.
Pri PDF navajam številko strani dokumenta oziroma posebej številko strani PDF, kadar se razlikujeta.
Recenzentske presoje spodaj so moje analitične ugotovitve o dosegu dokazov, ne novi empirični dokazi.

## 2. Ugotovitve

### R1 — P2: enomesečni preračun ne dokazuje nižje pokojninske osnove vseh upravičencev

**Mesto:** `evidence/cap-study.md:58–67`, `report/report.md:222–226`; tudi povzetek »Koga doseže
kapica« in angleška povzetka študije kapice ter pregleda hipotez.

**Dokaz in presoja:** `analysis/cap-pension-base.mjs` pravilno izračuna 4.737,75 EUR in 8.167,04 EUR.
Preveril sem vhode ob slikah: sprejeto besedilo `dz-15x-2839512cd88e-1`, str. 7; mnenje Vlade
`dz-15x-59cf07104085-2`, str. 18; `ul-2026-85-povprecna-stopnja-2025`, str. 1. Toda iz primerjave
enomesečne osnove z najvišjo osnovo ne sledi, da bi se znižala pokojninska osnova **vseh**, ki jih
kapica zajame, niti da je 8.167 EUR splošna meja, nad katero dodatna mesečna plača ne poveča pravic.
Zajeti ZPIZ-2O, `ul-2025-90-zpiz2o`, 20. člen, novi 30. člen ZPIZ-2, PDF str. 5 oziroma tiskana
str. 10203, določa večletno obračunsko obdobje; za leti 2026 in 2027 prehodno 24 let. Upošteva
najugodnejše obdobje, nadaljnja pravila pa tudi izločanje najmanj ugodnih let. Če leto s kapico ni
v izbranem obdobju, enomesečni izračun znižanja končne osnove ne dokazuje. Tudi mešanje stopnje za
2025, osnove za 2026 in odsotnost valorizacije preprečuje uporabo številke kot osebnega praga.
Raziskava poenostavitve navede, nato pa vseeno uporabi univerzalni sklep.

**Predlagani popravek:** ohraniti izračun kot ilustracijo: ob izbranih parametrih je neto ekvivalent
kapice pod najvišjo osnovo, zato ni mogoče trditi, da kapica nujno odstranjuje samo prispevke brez
dodatnih pokojninskih pravic. Umakniti »vseh« in splošni prag osebnih pravic. Za močnejši sklep bi
bili potrebni zavarovalna zgodovina, veljavna prehodna pravila, valorizacija in razrešitev pravnega
razmerja med prispevno osnovo in odmero pravic. Popraviti tudi opis »najboljših 40 let«, ki izpusti
prehodno ureditev. Ne vračati prejšnjega, prav tako nepodprtega sklepa, da kapica pravic ne zniža.

### R2 — P2: oceni H1 in H3 sta močnejši od dejansko opravljenega preizkusa

**Mesto:** `report/report.md:353`; `report/hypothesis-review.md`, začetna tabela, H1 in H3.

**Dokaz in presoja:** poročilo H1 in H3 označi kot »podprti z rezultati modelov«. Besedilo H1 hkrati
prizna, da »razvojni preboj« nima merljive opredelitve; H3 v vrsticah 94–97 izrecno pojasni, da
samofinanciranje ni merilo sorazmernosti in da primerjava alternativ pri enakem strošku ni narejena.
Slike `fs-2026-09-analiza-ziurs`, str. 10–11, potrjujejo poročane rezultate modelov, ne pa merila,
po katerem bi bili učinki premajhni za »preboj« ali nesorazmerni. Opozorilo o negotovosti modelov
ne odpravi tega drugega problema: predmet preizkusa ni ustrezno določen.

**Predlagani popravek:** H1 označiti kot neodločeno brez opredelitve preboja, H3 kot neodločeno brez
primerjave koristi, stroškov in alternativ. Ločeno ohraniti preverjeni ožji ugotovitvi o modeliranem
BDP in odsotnosti polnega samofinanciranja v analiziranih simulacijah. Uskladiti začetno tabelo,
angleški povzetek in glavno poročilo z razpravo pod hipotezama. Merila morajo dopuščati tudi izid,
ki hipoteze ne podpira.

### R3 — P2: »30 od 91 parov sklopov« preceni obseg preverjanja ločljivosti

**Mesto:** `report/report.md:259–264`; `evidence/dependencies.md`, »Kako je bil izbran pregled«;
`report/hypothesis-review.md`, H2; `article/essay.md:42–46`.

**Dokaz in presoja:** `evidence/dependency-review.csv` vsebuje 30 usmerjenih zapisov **parov členov**.
Preslikava na končne komponente iz `data/derived/dependency-clusters.csv` da sedem zapisov znotraj
istega sklopa, štiri do izločenega 63. člena ter 19 medsklopnih zapisov. Slednji pomenijo le
**11 različnih neurejenih parov sklopov**, ne 30 od 91. Tudi pregled posameznega para členov še ne
pomeni izčrpnega pregleda vseh povezav med njunima sklopoma. Ponovljeni skript potrdi 14 komponent,
vendar je odsotnost pravne povezave med komponentami lastnost njihove definicije. Vsebinska
ugotovitev je omejena na iskane in neodkrite dodatne povezave. Esej omejitev izpusti; H2 govori celo
o pravni in operativni neenotnosti zakona.

**Predlagani popravek:** povsod razlikovati pare členov, usmerjene zapise in pare sklopov. Poročati
o 30 ciljno izbranih zapisih, ne deležu pregledanih sklopnih parov. Sklep omejiti na evidentirane
pravne povezave in pokritost pregleda. Za splošno trditev o ločljivosti je treba širše preveriti
medsklopne in zunanje povezave; do tedaj naj tudi esej govori o predlogu razdelitve, ne o dokazani
samostojnosti vseh sklopov.

### R4 — P2: razdelitev zdravstvenega sklopa v G izgubi lastne pravne odvisnosti

**Mesto:** `report/alternative-architecture.md:29–37`, tabela zakonov 2a/2b in 6a/6b ter »Zaporedje
in hkratnost«.

**Dokaz in presoja:** prvo načelo prepove delitev pravno povezanega sklopa. Tabela nato iz sklopa 8
izloči 33. člen v zakon 6a, 34. in 60. člen pa pusti v 6b. `change-manifest.csv` izrecno beleži
pravne vezi 33–34 in 33–60. Na slikah sprejetega besedila, str. 13–14, novi 53.b in 53.c člen
ZZDej urejata povezane pogoje soglasij in podjemnih pogodb; 60. člen ureja nadaljnjo veljavnost
obojega. Razdelitev zaradi referendumske izjeme je razumljiv cilj, vendar graf in načelo po delitvi
nista več usklajena. Pri 6a/6b ni določeno, kako morata biti usklajena, če eden zamuja ali je zavrnjen.
Pri kapici je hkratnost 2a/2b vsaj navedena, toda peto načelo še vedno zahteva zunanje odvisnosti
»v istem zakonu«, čeprav tabela izbere dva.

**Predlagani popravek:** izrecno dopustiti koordinirano delitev pravno povezanih sprememb in prikazati
nov graf med predlaganimi zakoni. Za 6a/6b in 2a/2b opisati pogoje začetka uporabe ter posledice
zamika ali zavrnitve enega dela. To ni dokaz, da je delitev nemogoča; pomeni, da trenutni predlog
še ne pokaže varnega prehoda, ki ga sam postavlja kot merilo kakovosti.

### R5 — P2: porazdelitev koristi DDV je pogojni scenarij, v povzetkih pa nastopa kot dejstvo

**Mesto:** `report/report.md:248–251`; `report/executive-summary.md:83–85`;
`evidence/distribution.md`, angleški povzetek in odstavek pred »Drugi ukrepi«.

**Dokaz in presoja:** `analysis/food-vat-distribution.mjs` pravilno ponovi indekse iz zajete tabele
SURS `surs-0878715s` za 2022. Meri izdatke za celotno COICOP 01, ne koristi ZIURS. Sprejeto besedilo,
25. in 26. člen, str. 11, našteje ožji izbor živil. Izračun predpostavi enak delež tega izbora v
vseh kvintilih in popoln prenos znižanja v cene; podatki teh predpostavk ne preverijo. Zato
»prinese … dvakrat več« in »podatki SURS to potrjujejo« povesta preveč. Enaka težava velja za sklep
v korist nižjih dohodkov, da ti glede na porabo največ pridobijo. Pogojnost je treba ohraniti za
obe strani argumenta.

**Predlagani popravek:** zapisati, da bi ob navedenih predpostavkah najvišji kvintil pridobil približno
dvakrat toliko v evrih, najnižji pa največ glede na izdatke. V povzetek vključiti vsaj omejitev
glede košarice in prenosa v cene. Indekse poimenovati kot scenarijsko oceno, ne izmerjeno incidenco.

### R6 — P2: opis kapice izgubi zakonski obseg in populacijo zavezancev

**Mesto:** `evidence/cap-study.md:40–41`, primerjava s Češko v vrstici 163;
`report/report.md:87`; `report/executive-summary.md:85`; `evidence/distribution.md:58`.

**Dokaz in presoja:** slika sprejetega 6.a člena ZPSV (`dz-15x-2839512cd88e-1`, str. 7) določa mejo
za vse zavezance in vse prispevke **po tem zakonu**. Študija to večkrat skrajša v »vse prispevke«,
povzetek pa zapiše, da kapica zadeva »le zaposlene«. To nista enaki omejitvi. Sam
`evidence/dependency-review.csv`, par 14–23, opozarja, da prispevek za DO ureja drug zakon in da
je morebitni posredni učinek prek zdravstvene osnove odprto pravno vprašanje. SURS-ov vzorec plač
zaposlenih tudi ni popis vseh zavezancev po ZPSV.

**Predlagani popravek:** dosledno ohraniti »prispevki po ZPSV«; vpliva na DO ne zapreti brez ustrezne
pravne podlage. Ločiti zakonski osebni obseg od statistične analize zaposlenih. Besedilo »le
zaposlene« nadomestiti z opisom preverjenega dela populacije, dodatne kategorije zavezancev pa
preveriti ali pustiti izrecno odprte.

### R7 — P2: esej iz stališča dela zagovornikov izpelje nepodprto soglasje o postopku

**Mesto:** `article/essay.md:72–76`; tudi sklep v zadnjem odstavku
`evidence/stakeholder-positions.md`.

**Dokaz in presoja:** esej trdi, da zagovorniki ne branijo načina sprejetja in da razlika med
stranema ni v tem, ali je imel postopek pomanjkljivosti. Podlaga je poročilo o petih gospodarskih
organizacijah. Že zajeti primarni vir `dz-15x-e49ceb539fc7-1`, str. 4, preverjen ob sliki, kaže
predstavnika predlagateljev, ki na očitek o manjkajoči širši razpravi odgovarja s splošno razpravo
v DZ in očitkom sindikatom glede ESS. Vsebina te obrambe ni neodvisno potrjena, vendar dokazuje,
da obramba postopka obstaja. Iz pripombe nekaterih zagovornikov tudi ne sledi, da se obe strani
strinjata o istih pomanjkljivostih ali razlikujeta samo glede časa popravkov.

**Predlagani popravek:** omejiti stavek na navedene organizacije in ga pripisati novinarskemu poročilu.
Umik univerzalnega sklepa ne zahteva, da sprejmemo obrambo predlagateljev. Obe navedbi naj ostaneta
navedbi, dejansko izvedbo ESS pa naj razrešijo njegovi zapisi. Izvirnih bajtov RTV v tem pregledu
ni bilo mogoče ponovno pridobiti; ne potrjujem točnosti prenesenega navedka o organizacijah.

### R8 — P2: esej zoži merilo Ustavnega sodišča v izključno neločljivost

**Mesto:** `article/essay.md:54–57`.

**Dokaz in presoja:** esej sodišču pripiše merilo »izjema, utemeljena z neločljivo povezanostjo«.
Slika odločbe `usrs-u-i-106-26-odlocba`, 59. točka, str. 22, kot razloge izrecno našteva tudi
istovrstnost rešitev in pušča seznam odprt. `evidence/constitutional-court.md` in glavno poročilo
to pravilno ohranita. Izpust v eseju je vsebinski: posebej slabi možnost zagovora davčnega paketa
z istovrstnostjo, čeprav neločljivost ni dokazana.

**Predlagani popravek:** navesti istovrstnost, neločljivo povezanost in možnost drugih posebej
utemeljenih razlogov; ohraniti zakonodajalčevo polje presoje. Morebitno strožje priporočilo
raziskave jasno ločiti od standarda, ki ga je izreklo sodišče.

### R9 — P2: obseg enoletne prepovedi po referendumu je prikazan kot že razrešen

**Mesto:** `report/alternative-architecture.md:77–78`, primerjava omnibusa in vzporednih zakonov.

**Dokaz in presoja:** tabela za omnibus trdi, da enoletna prepoved velja »za vse vsebine hkrati«,
pri ločenih zakonih pa »le za zavrnjeno vsebino«, s sklicem na 64. točko odločbe. Na sliki
`usrs-u-i-106-26-odlocba`, str. 23, sodišče navede prepoved sprejetja vsebinsko nasprotnega zakona,
nato pa izrecno pove, da obsega vezanosti DZ v primeru zavrnitve ZIURS **ne presoja**. Iz tega vira
zato ni mogoče napraviti kategorične matrike prepovedanih vsebin. Ne ugotavljam, kateri ukrep bi
bil po zavrnitvi dovoljen; ugotavljam, da navedeni vir vprašanje pušča odprto.

**Predlagani popravek:** pravilo o vsebinskem nasprotju ločiti od njegove uporabe na posamezne dele
ZIURS. Prednost modularnosti v tem pogledu označiti kot pravno hipotezo, ki zahteva dodatno sodno
prakso in strokovno presojo, ne kot ugotovljeno korist ali strošek arhitekture.

### R10 — P3: besedilni inventar in seznami manjkajočih dokazov so zastareli

**Mesto:** `evidence/change-manifest.md:62`; `report/report.md:69–76`;
`report/executive-summary.md:115–118`; `report/hypothesis-review.md:225–228`.

**Dokaz in presoja:** ponovitev `tools/manifest.mjs` da 213 odvisnosti: 179 pravnih, 15 fiskalnih
in 19 vezi skupnega cilja. Besedilo navaja 199 (169/10/20). Poročilo še navaja manjkajoči Poslovnik
DZ, čeprav ga uporablja v 4. in 14. poglavju in je zajet. Koalicijska pogodba in poročilo o
delodajalskih organizacijah sta še vedno na seznamih manjkajočega, čeprav sta uporabljena v H5
oziroma poglavju o deležnikih. To otežuje presojo dejanskega stanja dokazov.

**Predlagani popravek:** uskladiti besedilo z veljavnimi izhodi in ločiti »ni zajeto«, »zajeto,
a ne analizirano« ter »analizirano z omejitvami«. Pri delodajalcih ohraniti, da je uporabljeni vir
sekundaren. Pri porazdelitvi ločiti opravljeno omejeno analizo DDV od manjkajoče celovite analize.

### R11 — P3: 1,34 % je spodnja meja iz celih plačnih razredov, ne točen delež nad pragom

**Mesto:** `evidence/cap-study.md:4–5,76`; `report/report.md:208–209`;
`report/executive-summary.md:65`; `report/hypothesis-review.md:101`.

**Dokaz in presoja:** `analysis/cap-occupations.mjs` pravilno pove, da sešteje samo cele razrede
nad pragom; `data/derived/cap-share-above.csv` posebej hrani razred s sredino 7.482 EUR, ki prag
seka, in njegov delež 0,03254 %. Besedilo nato spodnjo mejo 1,34 % predstavi kot točen delež.
Pri isti razlagi razredov kot v skriptu ponoven seštevek iz `surs-0782584s` da spodnjo mejo
1,339049 % in zgornjo 1,371589 %. Razlika je majhna in ne spremeni ugotovitve o tipični plači.

**Predlagani popravek:** zapisati približen razpon 1,34–1,37 % ali »najmanj približno 1,34 %« z
razlago mejnega razreda. Ne uporabljati te številke kot natančnega deleža vseh upravičencev zakona.

## 3. Kar sem preveril in drži

- **Fiskalni podatki:** slike predloga `dz-15x-232cf9f433bc-1`, str. 18, mnenja Vlade
  `dz-15x-59cf07104085-2`, str. 18, in analize `fs-2026-09-analiza-ziurs`, str. 4–6 ter 8–11,
  potrjujejo preverjene zneske in glavne omejitve. Seštevek predlagateljev 571,7 mio EUR,
  znesek FS 1.195 mio EUR, kapica 55,7/146/265 mio EUR in polna pokojnina 257 mio EUR so sledljivi.
  Različna predmeta in leti so v fiskalni evidenci jasno označeni; vsota FS ni predstavljena kot
  trajni letni strošek. Ohranjen je tudi učinek fiskalnega prilagajanja, ne samo povratni učinek rasti.
- **Negotovost dinamičnih učinkov:** FS na str. 10–11 res poroča o nepopolnem pokritju stroška,
  pozitivnem rezultatu metode multiplikatorjev, precej manjšem rezultatu QUEST ter negativnem
  rezultatu SVAR ob prilagajanju. Evidenca pravilno opozori na izločanje negativnih simulacij iz
  prikazanega povprečja. Nisem ponovil samih makroekonomskih modelov.
- **Poklicni percentili:** ponovitev iz obeh zajetih tabel SURS potrdi, da je prag pri navedenih
  inženirjih, sistemskih analitikih in razvijalcih med objavljenima 90. in 99. percentilom.
  Raziskava pravilno ne sklepa, kateri poklici sestavljajo večino upravičencev. H4 na koncu
  pravilno pove, da ta izid ne zavrača cilja privabljanja najbolje plačanih strokovnjakov.
- **Empirični argument v prid kapici:** slike povzetkov treh zajetih delovnih člankov Kleven in
  sod. ter Akcigit in sod. (pri vseh PDF str. 2) potrjujejo navedene elastičnosti in danski
  rezultat. Študija kapice pravilno opozori na razlike v državah, poklicih in dajatvah. Preveril
  sem poročanje rezultatov, ne veljavnosti identifikacijskih strategij ali prenosa na Slovenijo.
- **Časovnica:** izpeljavi potrdita 31 dni od vložitve do sprejetja, 12 dni od splošne razprave
  in mediano 28 dni pri štirih nujnih zakonih v izbranem vzorcu. Sliki poročila odbora
  `dz-15x-e49ceb539fc7-1`, str. 2 in 4, potrdita zavrnitev javne predstavitve, omejitev razprave,
  sodelovanje sindikalnih predstavnikov, skoraj pet ur razprave pred obstrukcijo in obrambo
  predlagateljev. Evidenca pošteno navaja omejitve primerjave trajanja; ne dokazuje kršitve rokov.
- **Poslovnik DZ:** ponovno pridobljeni, sha256 preverjeni `pisrs-podz1-npb-67965328` v 115(3)–(4)
  podpira razlikovanje obveznih sestavin poslanskega in vladnega predloga. Tudi 138. člen podpira
  opis možnosti tretje obravnave na isti seji. Gre za preverjanje zajetega neuradnega prečiščenega
  besedila, ne za neodvisno rekonstrukcijo vseh uradnih novel ali presojo konkretnih glasovanj.
- **Ustavno sodišče:** pregled slik 21.–23. strani potrdi 58.–65. točko, referendum o celotnem
  zakonu, možnost ločitve izvzetih vsebin, obe plati merila za omnibus in glasovanje 7 : 1.
  Glavno poročilo pravilno ne razglasi zakona za protiustavnega in ogrožanje referendumske pravice
  pripiše sklepu DZ. Ugotovitev o lahki ločitvi izvzetega dela ni dokaz delitve na vseh 14 sklopov.
- **Vzorec manifesta:** ob slikah sprejetega besedila sem preveril osnovno vsebino členov 14,
  16, 19, 24, 25, 26, 41 in 52. Za predhodno ureditev 39.a člena ZPIZ-2 in Priloge IV ZDDV-1
  sem preveril IV. del predloga, str. 75 in 82. Brisanje 39.a, nova ureditev dvojnega statusa,
  pogoji nadaljevanja pogodbe, izbor živil, datumska določba in napačni sklic v 41. členu so
  zapisani sledljivo. To ni potrditev vseh polj vseh 63 vrstic; pri novih institutih manifest
  pošteno pove, kdaj prejšnjega besedila ni preveril.
- **Inženirski viri:** zajeti Googlovi smernici *Small CLs* in *Emergencies* podpirata pripisane
  praktične napotke; slika prve strani Herzig–Zeller potrdi poročana 15 % in 16,6 %. Raziskava
  njunih ugotovitev ne bi smela obravnavati kot meritev zakonodaje in to v evidenci pravilno pove.
  Glavno poročilo koristno razlikuje hkratnost ukrepov od združevanja v en zakon ter priznava
  demokratični kompromis, omejitve umika in nevarnost reformne paralize.

### Ponovljivost in orodja

Iz `git archive` kandidata sem pripravil začasno kopijo zunaj delovne kopije. Pred in po zagonih
sem primerjal SHA-256 obstoječih datotek v `data/derived/` in `figures/`: **nič razlik**.
Začasne kopije, preneseni zasebni viri in slike niso del oddaje.

| preverjanje | izid |
| --- | --- |
| `node tools/fiscal-compare.mjs` | izhod enak kandidatu |
| `node analysis/cap-occupations.mjs` | oba CSV enaka kandidatu |
| `node analysis/cap-pension-base.mjs` | CSV enak; aritmetika pravilna, omejitev R1 |
| `node tools/manifest.mjs` | 63 vrstic, 213 odvisnosti; R10 |
| `node analysis/dependency-clusters.mjs` | 14 komponent; enaka izhoda |
| `node analysis/dependency-graph.mjs` | enak SVG |
| `node tools/timeline.mjs` | enak CSV |
| `node analysis/procedure-durations.mjs` | enak CSV; 11 sprejetih zakonov z datumom |
| `node analysis/food-vat-distribution.mjs` | enak CSV |
| `node --test "tools/*.test.mjs"` iz korena | 16 uspešnih, 0 neuspešnih |
| `node semantic-core/tools/check-pin.mjs` iz korena | pin nespremenjen, sha256 `573f25240fc90ea81b81cac5f00f350500da2803a21047742cf5c880b058192d` |
| `inquiry-provenance.mjs` za tri `model/*-inquiry.json` | vsi zajeti dokazi skladni z manifestom; `E-NALOGA` je naloga lastnika |
| `inquiry.mjs validate` za iste tri preiskave | vsi trije zapisi veljavni; to ne potrjuje vsebinske pravilnosti |
| `capture-source.mjs --verify`, po `--fetch-missing` | 157 vrstic, 153 prisotnih datotek z ujemajočim hashom, štiri zasebne manjkajo, 0 težav po merilu validatorja |

Štirje viri, katerih ponovni prenos ni dal zabeleženih bajtov:
`ds-2026-izredna-25-veto`, `ds-2026-izredna-25-veto-v2`, `lit-florida-constitution`,
`news-rtv-799103-delodajalci`. Pridobljenih je bilo 42 manjkajočih virov; neujemajočih se datotek
orodje ni obdržalo. Uspeh preverjanja zato ne pomeni, da sem imel popoln korpus.

Izračuni: Node.js 24.19.0; Git 2.55.0.windows.3. Prve slike so bile upodobljene z razpoložljivim
Popplerjem 26.11.0, nato sem našel že nameščeni projektni Poppler 26.09.0 in ga uporabil za
nadaljnje slike ter iskalno besedilo ZPIZ-2O. PDF-ji ostajajo izvirni zajeti bajti. OCR nisem
ponavljal; navedbe zgoraj so preverjene ob slikah ali neposredno v strojno berljivem viru. Pri
upodobitvi nekaterih člankov je Poppler opozoril na nadomestne pisave; uporabljeni odlomki so bili
berljivi. Za ponovitev slik: `pdftoppm -r 100 -f N -l N -png <zajeti-pdf> <začasna-predpona>`.

Dodaten izračun za R3, iz mape študije v PowerShellu:

```powershell
$clusters = @{}
Import-Csv data/derived/dependency-clusters.csv | ForEach-Object {
  $clusters[$_.article] = $_.cluster
}
$rows = Import-Csv evidence/dependency-review.csv
$cross = $rows | Where-Object {
  $clusters.ContainsKey($_.from) -and $clusters.ContainsKey($_.to) -and
  $clusters[$_.from] -ne $clusters[$_.to]
}
$pairs = $cross | ForEach-Object {
  (@([int]$clusters[$_.from], [int]$clusters[$_.to]) | Sort-Object) -join ':'
} | Sort-Object -Unique
$rows.Count    # 30
$cross.Count   # 19
$pairs.Count   # 11
```

Za R11 je bil ponovljen isti seštevek `readPx` kot v `analysis/cap-occupations.mjs`, brez
zaokrožitve pred seštevanjem: spodnja meja je vsota `p` pri `Number(m) - 25 >= 7500`, zgornja pa
ta vsota in `p` mejnega razreda pri `Number(m) - 25 < 7500 < Number(m) + 25`. To ni interpolacija.

## 4. Uravnoteženost in razmerje do prejšnjih pregledov

Glavno poročilo ne predpisuje glasu in več pomembnih argumentov zagovornikov obravnava resno:
nižjo obremenitev dela, odziv tujih strokovnjakov, spodbude za delo starejših in legitimnost
paketnega kompromisa. Oba nasprotujoča si opisa socialnega dialoga sta v glavnem poročilu označena
kot navedbi. To drži in ni razlog za ugotovitev o namerni politični pristranskosti.

Merilo pa ni povsod enako strogo: negotove ocene H1/H3 dobijo pritrdilni naslov, esej zoži merilo
sodišča in pripiše zagovornikom soglasje o postopku. V obratno smer lahko brezpogojna predstavitev
koristi nižjega DDV preceni argument zagovornikov. Osrednja težava je torej ohranitev dokaznega
statusa, ne dokazano enosmerno prikrivanje. Manjkajoče referendumsko gradivo zagovornikov ostaja
omejitev izbora virov; moja ocena ne meri reprezentativnosti javne razprave.

Najprej sem oblikoval lastne ugotovitve R1–R8, R10 in R11. Šele nato sem odprl
`evidence/reviews/2026-11-30-adversarial-review.md` in `report/critical-review.md`, vključno z
odzivoma raziskave. R9 je nastala pri dodatnem preverjanju 64. točke po branju prejšnjega pregleda;
ne predstavljam je kot prvotno slepo ugotovitev. Prejšnja pregleda nista dokaz za moje vsebinske
sklepe; služita primerjavi zgodovine popravkov.

| ugotovitev | razmerje do prejšnjih pregledov |
| --- | --- |
| R1 | nova prekoračitev po popravku neto/bruto iz kritičnega pregleda §1.1; ta je opozarjal na možnost znižanja, ne dokazal znižanja vsem |
| R2 | ponovljena oziroma le delno odpravljena težava iz kritičnega pregleda §1.2 in §4.1 |
| R3 | omejena pokritost že v adversarialnem A3; nov izračun 11 parov konkretizira napako, ki jo je poznejši predlog »30 od 91« ohranil |
| R4 | nova preostala težava po razdelitvi, predlagani v kritičnem pregledu §3.3; ne zahteva vrnitve mešanih zakonov |
| R5 | nova presoja naknadno dodane analize DDV in njenega povzemanja |
| R6 | nova ugotovitev o izgubljenem obsegu »po tem zakonu« in omejitvi na zaposlene |
| R7 | nova ugotovitev o posplošitvi naknadno dodanega stališča gospodarskih organizacij |
| R8 | isti tip napake kot kritični pregled §2.1 in popravek 15, še prisoten v eseju |
| R9 | dopolnilna ugotovitev; prejšnji pregled §3.3 je sam predlagal korist, ki jo 64. točka ne potrjuje v tako določenem obsegu |
| R10 | novi konkretni primeri zastarelosti; splošni pojav že v adversarialnem A13 |
| R11 | nova natančnostna pripomba; prejšnji pregled je 1,34 % štel med ustrezne številke |

## 5. Česa nisem preveril

- Vseh 63 členov in vseh polj manifesta, vseh amandmajev ter vseh navedb vseh deležnikov.
  Vzorec zgoraj je namenski, ne statistično reprezentativen.
- Celotne veljavne slovenske zakonodaje, ustavnosti posameznih ukrepov, uradnih novel Poslovnika,
  vseh ločenih mnenj in prejšnje sodne prakse. Ne odločam o pravni dopustnosti končne alternative.
- Ponovne izvedbe modelov FS, njihovih podatkov in parametrov; ekonomskih učinkov zakona po
  uveljavitvi, mikrosimulacije gospodinjstev, incidence prispevkov, migracijskih učinkov za Slovenijo
  ali primerjave alternativ pri enakem strošku.
- Vseh številk in priporočil UMAR ob njegovih izvirnih straneh, vsebine celotne koalicijske pogodbe,
  celotnih metod in podatkov empiričnih člankov ter reprezentativnosti izbora literature. Pri teh
  delih je pregled sinteze ožji od samostojne replikacije raziskave.
- Tujih pravnih ureditev kapic in manjkajočih virov OECD, EK, IMF, Banke Slovenije ali Beneške komisije.
  Njihove odsotnosti ne nadomeščam z modelnim znanjem.
- Pravilnosti OCR celotnega korpusa, vseh drugih izpeljav, ponovnega izrisa preiskav, REUSE lint,
  avtorskih pravic za vsak vir ali celovitega pregleda osebnih podatkov. Nove vire in zasebne datoteke
  sem uporabljal samo v začasni kopiji; nobene ne dodajam v javno drevo.
- Vsebinskega pregleda pripetega semantic-core: brief ga izključuje. Preveril sem le nespremenjenost
  pina in uporabil validatorje, brez sklepa, da njihov uspeh potrjuje pravne ali ekonomske trditve.

## 6. Izjava o AI in neodvisnosti

Pregled je opravljen s pomočjo AI: **Codex, model GPT-6**. Natančnejše podrazličice v razpoložljivih
navodilih ni mogoče zanesljivo navesti. V tej seji nisem sodeloval pri pisanju raziskave in nisem
uporabil podagentov. Neodvisnost pomeni ločeno sejo, lastno preverjanje dokazov in odloženo branje
prejšnjih pregledov; ne pomeni človeške pravne, ekonomske ali strokovne certifikacije. Modelno
znanje ni bilo uporabljeno kot dokaz. Odprta strokovna vprašanja ostajajo odprta za ustrezne
primarne dokaze in pristojne strokovnjake.

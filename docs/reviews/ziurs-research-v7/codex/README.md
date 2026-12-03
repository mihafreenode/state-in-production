# Neodvisni pregled raziskave ZIURS — različica 7

**English abstract.** I recommend **requiring corrections** before accepting this candidate. All seven
corrections following review 6 hold. I found five new P2 issues and four P3 issues; no P1 finding is made.
The main problems concern the EU contribution-ceiling comparison: selecting only the first OECD
schedule does not establish the reported count of full ceilings; the Netherlands' selected ceiling is
not the pension ceiling specified by the method; the pooled median mixes Eurostat wage ratios with
national statutory multiples; and Spain's tax-funded healthcare is incorrectly offered as an example
of a capped health contribution. A debate claim about EUR 800 million reaching 2% is not disproved by
showing that other measures have broadly eligible populations. This does not establish that the claim
is true. Smaller issues concern a comparison of contribution-rate measures, inconsistent treatment of
an unattributed fiscal estimate, omitted spreadsheet rows, and incomplete recording of OECD reuse
conditions. The evidence still supports ceilings on some contributions in 18 EU members, uncapped
health contributions in six of those, and a ZIURS ceiling above at least ten comparable foreign
ceilings. The treatment of U-I-16/21 appropriately leaves the constitutionality of article 119.a open.
Nine derivation scripts reproduced ten stored outputs byte for byte; all 30 shared-tool tests passed.
I checked all 309 debate quotations mechanically and examined 32 debate judgements substantively.
Reproducibility and model validation were not treated as proof of substantive correctness. This is an
AI-assisted review by Codex, based on GPT-6, not human professional certification.

## Priporočilo in obseg

**Zahtevati popravke.** Popravki prejšnjega pregleda držijo, nova pravna dopolnitev pa ne prikriva
negotovosti. Vendar primerjava kapic vsebuje pomembne napake pri izbiri sheme in primerljivosti mer,
ena presoja razprave DZ pa preseže dokaze, na katere se sklicuje. Napake so popravljive in ne ovržejo
celotne raziskave: zlasti ugotovitvi o 18 članicah z neko mejo in šestih z neomejenim zdravstvenim
prispevkom obstaneta. Pred sprejemom je treba popraviti izpeljane številke, razlage in njihove ponovitve
v povzetkih ter znova presoditi navedeno trditev DZ. Priporočilo ni priporočilo za glasovanje.

Pregledan kandidat je `86e6ad5171d63b57dd7cee0a338680d3cdc68ed2`, datum pregleda 3. 12. 2026.
Delovno drevo je bilo ob začetku čisto pri `a6791e99d7cd313fffb929f7f922763e612ef46f`; primerjava s
kandidatom je pokazala le poznejša navodila v AGENTS.md študije in brief tega pregleda. Raziskovalne
datoteke, zajeti viri in orodja, ki sem jih presojal, so kandidatovi. `origin` je bil pridobljen.

Najprej sem prebral brief, pravila, nalogo in odziv na šesti pregled ter preveril njegove popravke.
Za prioritete 2–7 sem oblikoval spodnje ugotovitve pred branjem celotnega prejšnjega pregleda. Teh
devet ugotovitev je novih. Uporabil sem pripete veščine inquiry, audit in rag; same metode nisem
recenziral. En agent iz svežega konteksta je dodatno preveril primerjavo kapic in nato dokazno breme
pri Šegovi trditvi. Njegove predloge sem preveril ob virih; niso samostojen dokaz.

Namen te nove datoteke je preverljiv zapis ugotovitev in omejitev neodvisnega pregleda. Dokončanje pomeni
oddajo tega zapisa, ne popravljene raziskave. Raziskave, zajetih virov in pripetega drevesa nisem spreminjal.
Spodnje poti brez predpone so relativne glede na `case-studies/slovenia-ziurs-2026/`; poti `tools/`
so posebej označene, kadar pomenijo skupna orodja v korenu. Vrstice se nanašajo na kandidata, vrstice
CSV vključujejo glavo. Pri MISSOC navajam **številke vrstic v Excelu od 1**; skript uporablja indekse od 0.

## Popravki po šestem pregledu

| Ugotovitev v6 | Presoja | Preveritev |
| --- | --- | --- |
| N1 — popoln prenos DDV ni zgornja meja | **Drži.** | Register, A, B, E in README ga obravnavajo kot referenčno predpostavko. Slika `cesifo-wp-12922-vat-cut-germany`, PDF str. 4, potrdi 126 % pri znižani in 54 % pri splošni stopnji. Slika `hr-porezna-2023-analiza-cijena-pdv`, str. 2, potrdi tudi znižanja 7,00 %, 7,05 % in 9,16 %. Scenarija DDV se ponovita; nista napoved za Slovenijo. |
| N2 — časovna dinamika ni dokazan glavni vzrok razlike FS/MF | **Drži.** | Sliki `fs-2026-09-analiza-ziurs`, str. 10, in `mf-2026-11-ocena-ucinkov-ziurs`, str. 1, potrdita prekrivajoča se razpona prvega leta 0,7–1,4 % in 0,78–0,88 % BDP. Register in sinteza povesta, da razlika ni razstavljena; Kračunova razlaga ostane pripisana njemu. |
| N3 — začasnost ni dokazana nujnost | **Drži.** | `article/essay.md`, odstavek o hitrem postopku, ter tabela alternativnih arhitektur nujnost pogojujeta s škodo ob odlogu oziroma zahtevata njen preizkus. Ne zatrjujeta, da je ta za energente že ugotovljena. |
| N4 — naklep pri regresu | **Drži.** | Slika sprejetega ZIURS `dz-15x-2839512cd88e-1`, str. 15, potrdi ohranjeno celotno povračilo pri namenoma povzročeni škodi. `government-objections.md`, primerjava regresov, razlikuje navadno malomarnost, hudo malomarnost in naklep ter ohrani `Q-NAMENOMA`. |
| N5 — U-I-181/16 in odprto vprašanje v preiskavi | **Drži, tudi poznejša razširitev.** | `model/government-inquiry.json` vsebuje dokaze odločbe, `P-REGRES-RAZLIKA` vrste `ANALYST_INFERENCE` in odprto `Q-REGRES-USTAVA`. Slike U-I-181/16, str. 10, 11 in 13, podpirajo navedene premise o razlikah primerjanih položajev in socialnih zavarovanj; ne dokazujejo ustavnosti novega ZIURS. Validacija in preverjanje izvora sta uspela, a ta uspeh ni nadomestilo za vsebinsko presojo. |
| N6 — datuma ločenih mnenj | **Drži.** | Glavi slik `usrs-u-i-181-16-pritrdilno-jadek-pensa`, str. 1, in `usrs-u-i-181-16-pritrdilno-pavcnik`, str. 1, potrdita 17. 12. 2018 in 30. 11. 2018. Popravek je dodan v `sources/README.md`; manifest ni prepisan. |
| N7 — preverljiv seznam 73 člankov | **Drži.** | Vseh 73 prvotnih identifikatorjev iz `evidence/rtv-archive-review.csv` sem našel v šestih zajetih arhivskih straneh. Načini branja seštejejo 50 naslovov, 2 začetka in 21 celih člankov. Datoteka ima še posebej označen poznejši članek, zato je vseh podatkovnih vrstic 74. To ne spremeni prvotnega vzorca in ne dokazuje vsebinske pravilnosti izločitev po naslovu. |

## Nove ugotovitve

### N1 — P2: prva lestvica OECD ne utemelji števila »polnih« mej

**Mesto:** `analysis/eu-ssc-ceilings.mjs:74`, razvrščanje in sestavljanje `allFull`; `evidence/cap-study.md:208–210,230`
ter angleški povzetek, navedba »15 a full ceiling«.

**Dokaz:** funkcija `classify` obdrži le `SCHED_01`. V zajetem
`oecd-data-ssc-employee-rates-2025.csv`, `REF_AREA=CZE`, je v prvi lestvici stopnja 4,5 brez meje,
v drugi pa stopnja 7,1 z `U_TH` in `MAX_C`. Drugo lestvico skript zavrže. Če »polna meja« pomeni
prenehanje rasti vsaj enega prispevka, je Češka neupravičeno izpuščena iz tega štetja. Če pomeni
prenehanje rasti vseh prispevkov delojemalca oziroma delodajalca, prav tako ni dokazana: pri Litvi
delodajalski zajem vsebuje omejeno `SCHED_01` in drugo stopnjo 1,47 brez meje, register MISSOC pa
izrecno ohrani neomejeno zdravstvo. Definicija v komentarju skripta je razvrstitev **lestvice**, v
povzetku pa postane razvrstitev držav. Opomba, da je razvrstitev lastna, te izgube ne odpravi.

**Posledica in popravek:** iz pregledanega izračuna ne sledi število 15 »polnih« kapic. Obdelati je
treba vse lestvice in določiti, ali se šteje omejena veja, omejena vsota ali padec mejne stopnje;
alternativa je umakniti to podštetje in poročati le primerjavo po vejah MISSOC. Ne predlagam
nadomestnega celotnega števila brez ponovne razvrstitve vseh držav. Število **18 z neko mejo** ima
ločeno oporo v MISSOC in ga ta ugotovitev ne ovrže.

### N2 — P2: nizozemska »glavna pokojninska meja« je meja druge sheme

**Mesto:** `analysis/eu-ssc-branches.mjs:35,114–118`; `evidence/cap-study.md:254–258` in angleški povzetek;
ponovitev primerjave v poročilu A.

**Dokaz:** pravilo izbere pokojninsko mejo, kadar jih je več. Pri Nizozemski pa označi kot `main`
79.412 EUR za zavarovanja zaposlenih, medtem ko 38.883 EUR za nacionalna zavarovanja ni glavna meja.
V zajetem `ec-missoc-2026-01-all-countries-en`, list `Worksheet`, stolpec `The Netherlands`, vrstica 8
razlikuje nacionalna zavarovanja za starost, preživele in dolgotrajno oskrbo od zavarovanj zaposlenih
za brezposelnost, invalidnost in denarna nadomestila za bolezen. Vrstici 10 in 41 povežeta starostno
zavarovanje s prvo osnovo. Eurostatov zajem `eurostat-earn-nt-net-grs-aw100-2025`, `NL`, vsebuje 60.636 EUR.
Preračun iz zajetih podatkov je `38.883 / 60.636 = 0,64125`, ne 1,31.

**Posledica in popravek:** ob deklariranem pravilu je minimum Nizozemska z okoli **0,64**, ne Malta
z 0,88. Zamenjati `main`, ponovno izdelati tabelo in popraviti register, povzetek ter sintezo.
Druga možnost je utemeljeno spremeniti merilo izbire, vendar potem primerjava ne sme biti opisana
kot pokojninska. Ta popravek sam ne spremeni mediane ali števila držav pod slovensko mejo.

### N3 — P2: skupna mediana združuje neprimerljiva imenovalca

**Mesto:** `analysis/eu-ssc-branches.mjs:149–161`; `evidence/cap-study.md:254–266`, predvsem trditev
»za vse države enako«, in angleški povzetek.

**Dokaz:** 16 držav ima razmerje do zajete Eurostatove plače za leto 2025, Litva in Poljska pa dobita
`60/12 = 5` oziroma `30/12 = 2,5`, ne da bi skript uporabil nominalno mejo ali Eurostatovo plačo.
MISSOC za Poljsko izrecno govori o predvideni nacionalni povprečni plači iz proračunskega zakona
(`Worksheet`, vrstica 41), pri Litvi o nacionalnem večkratniku (vrstica 11). Skript nato vseh 18
razmerij uporabi v eni mediani in razvrstitvi. Slovenska opomba razliko sicer prizna, hkrati pa
zatrdi enako mero za vse države; angleški povzetek te izjeme ne poda.

**Posledica in popravek:** 1,96 ni izkazana mediana 18 kapic glede na **isto** mero povprečne plače.
Izključitev dveh zakonskih večkratnikov iz tega izračuna da približno **1,84 za 16 držav**. To sem
neodvisno preračunal iz letnih mej v izpeljani tabeli in zajetega Eurostata; zaokrožitev nominalnih
mej v CSV ne vpliva na navedeni dve decimalki. Slovenskih `90.000/38.964 = 2,31` ostane pravilno;
deset teh 16 mej je nižjih. Zato splošni sklep »višje od večine« še ima oporo, natančna primerjava
vseh 18 pa potrebuje popravek. Zajeti nominalni meji in preračunati z istim imenovalcem ali
zakonska večkratnika prikazati ločeno; dotlej uporabljati »vsaj deset od 18«, ne izkazovati njunega
mesta na skupni lestvici. Ohraniti tudi omejitev meje 2026 proti plačam 2025.

### N4 — P2: Španija ni izkazani zgled omejenega zdravstvenega prispevka

**Mesto:** `evidence/cap-study.md:267–269`; `analysis/eu-ssc-branches.mjs:108`, opis španskega obsega.

**Dokaz:** sklep med države, ki tako kot ZIURS omejijo zdravstveni prispevek, uvrsti Španijo.
MISSOC, stolpec `Spain`, vrstica 17, pa zdravstveno varstvo opisuje kot financirano iz splošnih
davkov, brez namenskih davkov. Iz meje prispevkov za druge rizike ne sledi meja zdravstvenega
prispevka. Poleg tega vrstica 10 izrecno razlikuje osnove za brezposelnost in nezgode pri delu,
skript pa zapiše »a single contribution base«.

**Predlog popravka:** Španijo odstraniti iz navedenih zdravstvenih analogij, opisati davčno
financiranje in popraviti opis osnov v skriptu. Ločiti »ni takega prispevka«, »prispevek nima
meje« in »ni navedeno«. Število šestih držav z izrecno neomejenim zdravstvenim prispevkom in
število 18 z neko prispevno mejo se zaradi tega ne spremenita.

### N5 — P2: široka upravičenost ne ovrže številčne koncentracije koristi

**Mesto:** `evidence/dz-debate-claims.csv:101`, Šega ob 14:05; `evidence/dz-debate.md:74–78`;
številčni povzetki razprave v tej datoteki in `campaign-claims.md`.

**Dokaz:** zajeti `dz-mag-2026-12-02-is32` res vsebuje trditev o približno milijardi izpada,
200 milijonih za običajna gospodinjstva in preostalih 800 milijonih za dva odstotka. Trditev torej
že priznava koristi širšim skupinam. Razlog za oceno `contradicted` našteje fiskalne stroške
ukrepov in njihovo široko upravičenost. To ni izračun porazdelitve **zneskov koristi**. Delež
1,34–1,37 % se nanaša na zaposlene nad plačnim pragom kapice, ne na delež prebivalstva oziroma
gospodinjstev, ki prejme določeno vsoto vseh koristi. `distribution.md`, razdelka »Drugi ukrepi«
in »Česa ne vemo« (zlasti vrstice 211–233), ter `fiscal-estimates.md:302` priznata, da porazdelitev
vseh ukrepov zahteva manjkajoče mikropodatke; tudi slovenski prenos DDV ni izmerjen.

Najmočnejši argument za obstoječo presojo je, da Šega brez izračuna spremeni fiskalni izpad v
transfer ozki skupini, čeprav imajo veliki ukrepi širok krog upravičencev. To njegovo razlago
spodkoplje, ne postavi pa dokazljive zgornje meje njihovim koristim pod 800 milijonov.

**Predlog popravka:** razcepiti fiskalni približek in trditev o incidenci; drugo označiti kot
nepreverjeno oziroma `not addressed`, sestavljeno trditev pa največ `partly`, z jasnim razlogom.
To **ni potrditev Šegove številke**. Številčna natančnost trditve ne spremeni odsotnosti podpore v
dokaz nasprotnega. Ponoviti štetje in popraviti razlago ročne spremembe; uporabiti enako dokazno
breme kot pri neštevilčni trditvi o privilegiranem odstotku.

### N6 — P3: pri Glaviču se primerjata različni meri prispevne stopnje

**Mesto:** `evidence/commentary-claims.csv:33`, razlaga presoje; povezana razlaga v
`evidence/stakeholder-positions.md`.

**Dokaz:** zajeti članek `news-delo-2026-12-02-glavic-davki` navaja 23,2 % za zaposlenega in 17,1 %
za delodajalca. Opomba ju primerja z OECD 2025: 24,1 % in 16,6 % pri povprečni plači, pri čemer
prva mera vključuje zdravstveni pavšal. Zajeti MISSOC za Slovenijo, vrstice 17, 29, 41, 65 in 77,
da pri tekočih odstotnih prispevkih delodajalca
`6,56 + 0,53 + 0,10 + 8,85 + 0,06 + 1 = 17,10 %`; za delojemalca
`6,36 + 0,10 + 15,50 + 0,14 + 1 = 23,10 %`, pred pavšalom. Sam OECD-skript opozori na začetek
prispevka za dolgotrajno oskrbo julija 2025. Razlika med 17,1 in 16,6 zato ne dokazuje napačnega
tekočega odstotka. Primerjava »EU« pa dodatno zahteva enak obseg držav in uteževanje.

**Predlog popravka:** ločiti zakonske odstotne stopnje 2026 od povprečne obremenitve pri določeni
plači 2025. Priznati oporo za 17,1 %, posebej obravnavati 23,2 proti 23,1 %, pavšal ter evropski
imenovalec. Skupna presoja `partly` lahko ostane; treba je popraviti razlog, ne razglasiti celotne
kolumne za pravilno. Izračun neuteženih OECD povprečij 12,0 in 21,9 za 22 članic se sicer ponovi.

### N7 — P3: ena neoznačena fiskalna ocena je izvzeta iz pravila 3

**Mesto:** `evidence/commentary-claims.csv:14`, Verbičevih 30–50 milijonov za najem;
`evidence/campaign-claims.md`, pravilo 3.

**Dokaz:** slika `li-verbic-2026-12-ziurs-ocena`, PDF str. 6 (dokument 5/13), potrdi razpon brez
pripisa ocenjevalcu. Presoja je `supported` samo zato, ker vsebuje FS-jevih 40 milijonov.
Toda pravilo 3 zahteva `partly` za neoznačeno oceno, kadar drugi ocenjujejo drugače; MF na sliki
str. 1 zgoraj navaja 21 milijonov. Sosednje vrstice o kapici in drugih stroških isto pravilo uporabljajo.

**Predlog popravka:** `partly`, z navedbo, da je razpon skladen z eno oceno, ni pa enotno ugotovljen
strošek. Posodobiti štetje komentatorja in povzetek. Gre za eno ugotovljeno nedoslednost, ne za
dokaz sistematične pristranskosti vseh 34 presoj.

### N8 — P3: bralnik xlsx izgubi položaje izpuščenih praznih vrstic

**Mesto:** skupni `tools/xlsx.mjs`, zanka po `<row>` in `rows.push` (vrstice 57–67);
`tools/xlsx.test.mjs:30–36`; omejitve v `docs/tooling-opportunities.md`, razdelek 13.

**Dokaz:** bralnik upošteva stolpec iz naslova celice, ne upošteva pa številke vrstice. V obstoječem
testnem delovnem zvezku sem **v pomnilniku** odstranil samo `<row r="2"/>`, ohranil vrstici
`r="1"` in `r="3"` ter celici `B3`, `C3`, in ga znova zapakiral z obstoječo testno funkcijo `zip`.
Bralnik vrne dve vrstici in vsebino B3 postavi v `rows[1][1]`, namesto da bi ohranil tretjo vrstico.
Test s posebno zapisano prazno vrstico tega ne zazna. Izpuščene vrstice niso med dokumentiranimi
nepodprtimi primeri.

**Predlog popravka:** ohraniti indekse po atributu `r` oziroma skok izrecno zavrniti; dodati opisani
test. Preverjeni zajem MISSOC ima vseh 581 vrstic zapisanih zaporedno, zato **nisem ugotovil
vpliva te napake na kandidatove številke**. To je omejena ugotovitev o novem skupnem orodju.

### N9 — P3: pravilo OECD izpusti pogoj prenosa zahteve po navedbi vira

**Mesto:** skupni `tools/rights-register.mjs:99`, pravilo `oecd-data-`; izpeljani zapisi v
`sources/rights.csv`.

**Dokaz:** zajeti `terms-oecd-terms-conditions`, razdelek 3 »Data«, podrazdelek »Permitted Use«,
poleg navedbe OECD zahteva vključitev enake zahteve po navedbi v podeljene podlicence in zahtevo,
da jo nadaljnji prejemniki prav tako prenašajo. Polje `conditions` zabeleži samo obliko citata
(leto, zbirka, URL, datum dostopa).

**Predlog popravka:** dodati tudi ta pogoj v pravilo in obnoviti register pravic; preveriti, da ga
navodila za nadaljnjo uporabo izpeljav ohranijo. Razred 2 ima podlago v zajetih pogojih. Ta
ugotovitev ne zahteva umika podatkov in ne zatrjuje, da je celotna objava pravno neskladna;
gre za nepopoln zapis pogojev, na katerega se bodo zanašali naslednji uporabniki.

## Kar sem preveril in drži

### Izračuni, zajemi in modeli

- `node --test "tools/*.test.mjs"`: **30/30** uspešnih testov. Dodatni preizkus N8 je bil v pomnilniku,
  brez spremembe testov ali virov.
- `node semantic-core/tools/check-pin.mjs`: pin ustreza
  `sha256:809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca`.
- `node ../../tools/capture-source.mjs --verify`: **355** vrstic, **354** prisotnih datotek z ujemajočimi
  zgoščenimi vrednostmi, en manjkajoč nejavni vir, nič prijavljenih težav. To ni 355 vsebinsko pregledanih virov.
- `node ../../tools/rights-register.mjs` brez `--apply`: razredi **92 / 71 / 192**. Pregledal sem nova
  pravila za TEDB, MISSOC, OECD, hrvaški in ciprski vir, LinkedIn, Delo ter zapis in glasovanje DZ.
  Zadržanje neurejenih virov v lokalnem korpusu je vidno; za TEDB in MISSOC obstaja zajeta podlaga
  za ponovno uporabo podatkov Komisije z njenimi omejitvami. N9 se nanaša na popolnost pogojev OECD.
- Izvor dokazov v `government-inquiry.json`: **14/14** ujemanj z manifestom. Validacija te preiskave
  je uspela pri **60** propozicijah/trditvah odgovora, 14 dokazih in petih vprašanjih, od katerih
  štiri ostanejo odprta. Preveril sem oznake premis, lastnega sklepa in odprtega vprašanja iz N5 v6;
  nisem sklepal o ustavnosti iz uspeha validatorja.
- Ponovno sem izvedel **devet skriptov**, ki proizvedejo **deset datotek**, brez mreže in brez
  pisanja v raziskavo. Vsak poskus `writeFileSync` sem prestregel, rezultat primerjal z obstoječo
  datoteko z `Buffer.equals` in zahteval napako ob razliki. Vseh deset se ujema bajt za bajtom:

| Skript iz mape študije | Preverjeni izhod v `data/derived/` |
| --- | --- |
| `analysis/eu-ssc-ceilings.mjs` | `eu-ssc-ceilings.csv` |
| `analysis/eu-ssc-branches.mjs` | `eu-ssc-branches.csv` |
| `analysis/neighbour-food-vat.mjs` | `neighbour-food-vat.csv` |
| `analysis/food-vat-distribution.mjs` | `food-vat-distribution.csv` |
| `analysis/energy-vat-distribution.mjs` | `energy-vat-distribution.csv` |
| `analysis/campaign-claims-summary.mjs` | `campaign-claims-summary.csv` |
| `analysis/cap-occupations.mjs` | `cap-occupations.csv`, `cap-share-above.csv` |
| `analysis/cap-pension-base.mjs` | `cap-pension-base.csv` |
| `tools/fiscal-compare.mjs` | `fiscal-comparison.csv` |

Prestrezanje je bilo izvedeno z `node:fs`, zamenjavo `fs.writeFileSync` in
`syncBuiltinESMExports()` pred zaporednim `import()` skriptov. Uspešna ponovitev pomeni, da
izhod sledi kodi in vhodom; N1–N4 pokažejo, zakaj to samo po sebi ne potrdi interpretacije.

### Primerjava kapic

Pregledal sem pravila skriptov za vseh 27 držav in strojno preverjanje vseh vgrajenih navedkov.
Primarne zajeme petih članic zunaj OECD sem preveril za vseh pet: Bolgarijo, Hrvaško, Ciper,
Malto in Romunijo. Zneski 2.111,64 mesečno, 11.958 mesečno, 5.742 mesečno in malteški prag 559,31
tedensko sledijo navedenim virom; pri Malti je navedena ustrezna starostna kohorta. Pri Romuniji
je možnost »No cap« v TEDB dejansko izbrana (`isCrossed: false`). Hrvaški in ciprski zajem sta
opisana kot nejavna, kar sem lahko preveril tudi na dostopnih lokalnih datotekah.

Sveži agent je pregledal financiranje v MISSOC za vseh 27 članic in šest primerov neomejenega
zdravstva. Sam sem dodatno bral širši celični kontekst za Nizozemsko, Španijo, Litvo, Italijo,
Dansko, Švedsko in Slovenijo ter preveril konkretne nasprotne primere OECD. Ta vzorec je namenski,
izbran zaradi več shem, različnih osnov in morebitnih razlik med davki ter prispevki; ni naključen.
MISSOC podpira **18** članic z mejo vsaj nekaterih prispevkov ter izrecno neomejeno zdravstvo v
**šestih** izmed njih. Danski pavšal ATP je razločen od meje osnove; pri Italiji negotov obseg ni
samodejno preimenovan v neomejenega. Primerjava »vsaj 17« in »18« proti »19« ima po tej
operativni definiciji oporo, vendar ne odpravlja razlik med omejenimi vejami.

### U-I-16/21, člen 119.a in regres

Prebral sem novi razdelek registra in pripadajoče odprto vprašanje. Pri `usrs-u-i-16-21-odlocba`
sem ob slikah preveril PDF str. **9, 12 in 13**, pri pritrdilnem mnenju Accetta, ki se mu pridruži
Knez, pa **vse štiri strani**. Odločba loči odpoved na pobudo delodajalca brez utemeljenega razloga
od prenehanja po zakonu (21. točka); razveljavitev prvega sama ne odloči drugega. Register ohrani
še drugačno področje uporabe, nadaljevanje zaposlitve, predhodni ZUJF in pravo EU. Sklep, da ta
odločba sama ne razreši ustavnosti 119.a, je utemeljen in pravilno označen kot lasten sklep.
Popravljene kampanjske presoje ne bi smele niti razglasiti 119.a za že razveljavljenega niti
iz odsotnosti take razveljavitve sklepati, da je ustaven; pregledane vrstice tega ne storijo.

Pri U-I-181/16 in ZIURS sem pregledal strani, navedene v tabeli popravkov v6. Ločitev med
ustavnostjo prej presojane ureditve in odprto presojo nove omejitve regresa ostane ohranjena.

### DDV in njegove omejitve

Ponovitev primerjave TEDB zajema **15 skupin živil v petih državah, torej 75 celic**; poleg
preslikave v kodi sem namensko preveril meso, mlečne izdelke, kruh in opombe pri zajetih kodah.
Nisem opravil carinske klasifikacije vsakega konkretnega izdelka. Raziskava ustrezno pove, da so
kode grobe in besedilne izjeme niso avtomatsko obdelane. Iz zajema sledi, da nobena soseda nima
enake nizke stopnje za celoten seznam; iz tega ne sledi slovenski prenos v cene.

Pri Eurostatovi primerjavi sem preveril vseh **pet** vrednosti za ožjo kategorijo hrane iz zajetega
JSON: SI 100,1, IT 103,3, AT 110,2, HR 102,3, HU 94,3. Razlikovanje od širše kategorije hrane in
brezalkoholnih pijač je pomembno in ohranjeno. Ravni cen niso uporabljene kot dokaz vzročnega
učinka posamezne davčne stopnje.

Obe strani hrvaške davčne analize in stran 4 nemškega delovnega zvezka sem pregledal kot slike.
Hrvaški deleži se nanašajo na podjetja, ki zadevne izdelke prodajajo; obstajajo delni, polni in
večji padci, zato splošna trditev »ni bilo znižanja« ne povzema cele tabele. Pripis ugotovitve
upravi je ločen od lastnega univerzalnega sklepa. Nemških približno 70 % iz druge študije ni
ustrezno enačiti z oceno zajetega članka za znižano stopnjo. Napoved slovenskega prenosa ostaja
nepreverjena, kar ohranjajo pregledane ponovne presoje in scenariji.

### Trditve komentatorjev in DZ

Prebral sem vseh **34** vrstic komentatorjev: **28** Verbičevih in **6** Glavičevih. Pri prvem sem
izvirnik slikovno preverjal na PDF str. **5, 6, 10 in 11** (norme, fiskalna tabela, regres in ZPIZ),
pri drugem vseh šest navedb ob zajetem telesu članka v vgrajenem JSON. Nisem preveril vseh
Verbičevih projekcij kot modela; model ni priložen. Razlikovanje med lastno nepodprto projekcijo,
normo in pripisom ZPIZ prek MMC je v pregledanem gradivu večinoma ohranjeno. N6 in N7 omejita
to pozitivno presojo.

Vseh **309** kratkih navedkov DZ sem po odstranitvi oznak HTML, dekodiranju entitet in izenačenju
presledkov našel v zajetem dobesednem zapisu. To dokazuje najdljivost navedka, ne pravilne izbire
konteksta ali presoje.

Za vsebinsko preverjanje sem izbral **24** vrstic: po **12** z vsake strani, sistematično enakomerno
po njunem vrstnem redu (`floor(k*n/12)`, `k=0…11`). Vrstice datoteke:

- ZA: 2, 18, 57, 75, 118, 145, 169, 192, 224, 247, 264, 287.
- PROTI: 29, 38, 47, 86, 95, 109, 137, 165, 190, 204, 235, 280.

Dodal sem vseh **pet** `contradicted` (101, 133, 148, 261, 282), ročno spremenjeno Arčonovo
vrstico 187 ter obe po slepem pregledu spremenjeni vrstici 168 in 232: skupaj **32 različnih
vsebinsko pregledanih presoj**. Primerjal sem trditev in razlog z navedenim registrom; pri spornih
pripisih in petih nasprotjih sem bral tudi širši kontekst zajetega govora. To ni neodvisna
rekonstrukcija vseh pravnih podlag za vsako vzorčeno vrstico.

Pri štirih preostalih `contradicted` nisem našel razloga za spremembo: nujni proti rednemu
postopku, omejevanje kapice na nove zaposlitve, večja plača vseh delavcev ter obveznosti
koncesionarjev ne sledijo ustreznim zapisanim normam oziroma njihovemu obsegu. Arčonov pripis
ostane nepreverjen; formalno vladno stališče samo ne dokazuje, česa posameznik ni rekel. Pri
vrsticah 168 in 232 sta omejitvi o enem komentatorju ter o delu živil pri sosedah navedeni, zato
sprememba v `partly` drži. Razlika med sedanjo pokojnino in morebitno prihodnjo pokojninsko osnovo
je v vzorcu ohranjena. N5 je ugotovljena izjema pri dokaznem bremenu, ne ocena poštenosti ene strani.

Ponovljeno štetje DZ da **197 ZA in 112 PROTI**, skupaj **130 supported, 120 partly, 54 not addressed
in 5 contradicted** pred predlaganim popravkom. Študija ZA pravilno ne enači povsod s koalicijo:
vključuje Resni.co, Vlado in posebej pojasnjeno uvrstitev nepovezanega poslanca. Iz števila
nasprotij upravičeno ne izpelje splošne razsodbe o strani.

### Povzetki in izdelki

Prebral sem korenski README, README študije in relevantne dele README dokazov ter virov; celotna
B in I; angleške povzetke A in E ter njune relevantne razdelke o fiskalnih ocenah, DDV, kapici,
pravnih vprašanjih in najmočnejših argumentih. Primerjava kapic v A pokaže argument za zakon
(meje obstajajo drugod) in argument, ki ga omejuje (raven, veje in zdravstvo). N1–N4 zahtevajo
popravek vsebine te primerjave, ne dodajanja političnega protiuteževanja. Pri drugih pregledanih
novostih nisem našel dodatne izgube odločilnega pridržka v angleškem povzetku. Izdelki ostanejo
označeni kot delo v teku, brez človeškega strokovnega pregleda in brez izida referenduma.

## Česa nisem preveril

- Nisem neodvisno preveril vseh 355 virov, vseh izluščenih trditev kampanj ali vseh 309 vsebinskih
  presoj DZ. Nisem preveril, ali je iz razprave izpuščena pomembna trditev; pregled se nanaša na
  izbrane vrstice, njihove navedke in razloge. Iz vzorca ne ocenjujem stopnje napak celotnega korpusa.
- Nisem znova pridobil današnjih različic dinamičnih spletnih strani ali preverjal poznejših
  sprememb nacionalnih pravil. Presoja se nanaša na zajete bajte in kandidat, ne na današnje stanje
  prava v vseh 27 državah. Manjkajočega nejavnega vira nisem potreboval za navedene ugotovitve.
- Nisem ponovno izvedel vseh 22 izpeljav iz briefa, drugih dveh preiskav ali celotne OCR-obdelave.
  Skupaj sem vizualno pregledal **22 strani/slik**: hrvaško analizo 1–2, CESifo 4, FS 10, MF 1,
  sprejeti ZIURS 15, U-I-181/16 10–11 in 13, glavi obeh ločenih mnenj, U-I-16/21 9 in 12–13,
  štiri strani Accettovega mnenja ter štiri navedene strani Verbiča. Drugih PDF nisem v celoti
  pregledal kot slike in ne razglašam njihovega OCR za potrjenega.
- Okolje pregleda ni enako okolju priprave: Node **24.19.0**, Git **2.55.0**; za začasne slike
  je bil na voljo `pdftoppm` **26.11.0**. `check-tools.mjs` ni potrdil vseh orodij: `pdftotext`
  in Tesseract z `slv`/`eng` v tem okolju nista bila na poti. Različice raziskave in njenih
  datotek nisem spreminjal. Slike so bile začasne in niso del oddaje.
- Nisem opravil novega celovitega pregleda osebnih podatkov, zaganjal REUSE prek Dockerja ali
  presojal vseh izjem avtorskega prava. Pregled novih pravil pravic ni pravna odobritev objave.
- Nisem presojal ustavnosti 119.a ali novega regresa kot pristojni pravnik, rekonstruiral vseh
  starejših precedensov ali dokazoval ekonomskih učinkov ZIURS. Odprta vprašanja za strokovnjake
  in manjkajoči mikropodatki ostanejo odprti. Oblika in slog ter sama metoda semantic-core niso
  predmet tega pregleda.

## Izjava o uporabi AI

Pregled je opravljen s pomočjo AI: **Codex, zasnovan na GPT-6**. Natančnejša različica modela v
tej seji ni navedena. Dodatni agent je uporabljal podedovani model in svež kontekst za opisani
omejeni preizkus. Noben agent ni pravni ali ekonomski certifikator oziroma avtor zajetih virov.
Modelno znanje je bilo uporabljeno samo kot vodilo za vprašanja; zgornji dokazi so zajeti viri,
pregledana koda in ponovljeni izračuni. Človeški strokovnjak tega pregleda ni potrdil.

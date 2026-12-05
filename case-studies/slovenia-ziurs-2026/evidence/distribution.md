# Porazdelitev učinkov

**English abstract.** A first distributional reading of the main measures (assignment, section 8),
limited to what data allow.
The ministry's original 4 December statement now confirms the reported proposal for temporary
old/new price displays and monitoring by origin. It does not establish an enacted obligation,
implementation or a causal evaluation of VAT pass-through.

Lower VAT on food, and the lower VAT on energy that the act allows the Government to apply for up to
nine months (scenario added on 2 December 2026), can be put in a scenario by income. Using SURS household
budget data for 2022, and assuming that the foods listed in ZIURS are the same share of food spending
in every quintile and that the cut passes fully into prices:
- in euros, the richest fifth of households would gain about twice as much as the poorest fifth,
  because it spends more on food;
- as a share of total spending, the poorest fifth would gain most.

Under these assumptions the Government's point (higher spenders gain more in euros) holds, and so does
the opposite reading (lower incomes gain more relative to spending), each by a different measure.
Eurostat's 2020 survey gives the same pattern for energy (electricity, gas and other fuels): in absolute
terms the richest fifth gains most, relative to spending the poorest, and the relative gap is wider than
for food. The energy scenario assumes that the Government uses the option. It also assumes that the
covered fuels are the same share of energy spending in every quintile; this is weaker than for food,
because households heat in different ways. The data do not test the assumptions; the indices are a
scenario, not measured incidence.

Full pass-through is the reference scenario, not an established bound. The foreign evidence is mixed. In
Croatia, after the 2022 cut on food, a third of the traders selling the affected products reported
cutting prices by the full amount; among them, average cuts by product group ranged from small cuts (sausages 2.49 %) to
cuts above the 7 % due (oils 9.16 %), and by 30 April 2022 prices had risen again for most product groups
(Tax Administration survey of traders' own reports, with no control group). An IMF working paper puts the
average pass-through of reduced-rate changes in the euro area at about 30 %; a CESifo paper estimates an
average of 126 % on reduced-rate goods in Germany's temporary 2020 cut, with wide variation across
products. The relative indices do not depend on a uniform pass-through rate; the euro amounts would change
in proportion, down or up. Two economists quoted by MMC (3 December 2026) expect the cut to lower prices,
though not necessarily in full; their foreign examples are not captured.

Neighbours' VAT rates (Commission TEDB, 3 December 2026; the food-to-CN mapping is ours): every neighbour
taxes part of the ZIURS food list below Slovenia's 9.5 %, none the whole list, and some items above it
(meat in Italy and Austria, eggs in Italy, fruit and vegetables in Hungary). Claims that all four
neighbours have about 5 % on comparable products are therefore partly supported; claims that every
neighbour has a reduced rate for some foods are supported. Eurostat's 2025 food price levels (Slovenia
100.1, Italy 103.3, Austria 110.2, Croatia 102.3, Hungary 94.3; EU = 100) reflect more than VAT and in our
reading neither support nor refute claims about cross-border shopping baskets.

For the other measures we can say who is eligible, not how much each household gains:
- the cap reaches the top 1.34–1.37 % of employees by pay, and other contribution payers above it;
  it may also lower their pension base, depending on insurance history;
- the reduced base helps self-employed people and farmers with income up to the minimum wage, but a
  lower base also means lower rights;
- the full pension while working reaches those meeting the full retirement conditions who keep
  working;
- the tax changes reach the lump-sum self-employed and landlords; a housing researcher quoted by MMC
  (4 December 2026) expects the lower rental tax first to raise landlords' net income, with tenants
  gaining only if supply grows, and notes that the act sets no minimum lease for the 5 % rate;
- the long-term care change reaches all pensioners.

How the cost is financed, which decides who ultimately pays, is not known.

Stanje: 30. 11. 2026, dopolnjeno 2. 12. 2026 (DDV na energente, tuji dokazi o prenosu) 3. 12. 2026 (ekonomista za MMC, ravni cen hrane in stopnje DDV pri sosedah) in 4. 12. 2026 (najemnine po mnenju stroke). Izračun: [`../analysis/food-vat-distribution.mjs`](../analysis/food-vat-distribution.mjs)
→ [`../data/derived/food-vat-distribution.csv`](../data/derived/food-vat-distribution.csv). Vir: SURS (SiStat
0878715S, `surs-0878715s`); izpeljava je naša.

## DDV na osnovna živila

| dohodkovni kvintil | izdatki za hrano in brezalkoholne pijače na gospodinjstvo (EUR, 2022) | delež v vseh izdatkih (%) | indeks absolutne koristi | indeks relativne koristi |
| --- | ---: | ---: | ---: | ---: |
| vsa gospodinjstva | 4.077 | 15,4 | 1,00 | 1,00 |
| 1. (najnižji) | 2.787 | 20,98 | 0,68 | 1,36 |
| 2. | 3.125 | 16,79 | 0,77 | 1,09 |
| 3. | 4.035 | 16,17 | 0,99 | 1,05 |
| 4. | 4.856 | 14,76 | 1,19 | 0,96 |
| 5. (najvišji) | 5.582 | 13,11 | 1,37 | 0,85 |

Indeks absolutne koristi je razbremenitev v evrih glede na povprečno gospodinjstvo. Indeks relativne
koristi je razbremenitev kot delež vseh izdatkov glede na povprečje.

Predpostavke:
- razbremenitev je sorazmerna izdatkom za skupino COICOP 01; seznam živil v ZIURS je njen del,
  delež pa je predpostavljeno enak v vseh kvintilih;
- znižanje se v celoti prenese v cene. Enako predpostavi Fiskalni svet; sindikati in SOPS opozarjajo,
  da se lahko prelije v marže;
- velja struktura porabe iz leta 2022.

**Kaj je znano o prenosu v cene (2. 12. 2026).** Zajeta so le stališča, ne podatki o cenah:
- predsednica Trgovinske zbornice je po pogovorih s trgovci zagotovila, da bodo znižanje »dosledno
  prenesli« v maloprodajne cene; minister za finance je povedal, da ima vlada pripravljen osnutek uredbe, s
  katero bi cene lahko uredila po zakonodaji o cenah, če trgovci zaveze ne bi držali
  (`news-rtv-801338-ddv-prenos-trgovci`; osnutek uredbe ni zajet);
- predsednica hrvaške potrošniške organizacije iz Osijeka trdi, da znižanji DDV na hrano na Hrvaškem
  (2019, 2022) nista vodili v nižje cene, ekonomist Bogomir Kovač pa, da trgovci sprva znižajo cene in
  jih pozneje prerazporedijo (`news-rtv-801795-ddv-hrvaska`). Podatkov o hrvaških cenah članek ne navaja;
  register jih nima.

**Empirični viri o prenosu (2. 12. 2026; zasebni korpus).**
- **Hrvaška, 2022.** Porezna uprava je po razširitvi 5-odstotne stopnje na meso, ribe, sadje, zelenjavo,
  jajca, olja in druga živila (1. 4. 2022) zbrala podatke 29.940 od 33.939 pozvanih trgovcev
  (`hr-porezna-2023-analiza-cijena-pdv`, str. 1–2, preverjeno ob slikah). Od tistih, ki taka živila
  prodajajo, jih je 33,21 % navedlo, da so cene znižali za znesek nižjega DDV, 34,04 %, da so cene
  zadržali, in 32,75 %, da je bilo odvisno od izdelka. V prvi skupini so bila znižanja cen po skupinah
  izdelkov različna glede na okoli 7 %, ki bi jih prinesel prehod s 13 na 5 %: manjša npr. pri kobasicah
  (2,49 %) in svinjini (4,11 %), enaka ali večja pri sadju (7,00 %), otroški hrani (7,05 %) in oljih
  (9,16 %); do 30. 4. 2022 so se cene pri večini skupin spet zvišale. Uprava sklene, da so trgovci nižjo stopnjo
  porabili za večjo maržo ali stroške. Omejitve: podatki so prijave trgovcev za izbrane dneve, primerjava
  je pred in po brez kontrolne skupine, v času hitre rasti cen hrane in energije.
- **Evrsko območje, 1999–2013.** Delovni dokument IMF (Benedek, De Mooij, Keen, Wingender, WP/15/214,
  str. 2, preverjeno ob sliki) na mesečnih cenah 17 držav ocenjuje končni prenos spremembe znižane stopnje na
  »around 30 percent«, spremembe splošne stopnje na okoli 100 % in prerazvrstitve izdelka med stopnjami na
  praktično nič; razlike med zvišanji in znižanji ne najde. Delovni dokument, mnenje avtorjev, ne IMF.
- **Nemčija, 2020.** Delovni dokument CESifo (Barczay, Hebous, Zimmermann, avgust 2026, str. 2 dokumenta,
  PDF str. 4, preverjeno ob sliki) za začasno znižanje s 7 na 5 % in z 19 na 16 % ocenjuje povprečni
  prenos 126 % pri izdelkih z znižano stopnjo in 54 % pri splošni, z veliko razpršenostjo: pri znižani
  stopnji se je cena pri okoli četrtini opazovanj ni spremenila, popoln prenos je bil pri 16 %. Gospodinjstva
  z nižjimi dohodki so imela nekoliko večja relativna znižanja cen, v evrih pa so pridobila bogatejša.

**Ekonomista za MMC (3. 12. 2026).** `news-rtv-802043-ddv-ekonomista` (zasebni korpus; strokovni mnenji, kot
ju poroča članek; tuje študije, ki jih navajata, niso zajete):
- Marko Jaklič navaja, da se je v nemških supermarketih na kupce preneslo okoli 70 % olajšave, da je bil v
  Španiji prenos pri večini analiziranih osnovnih živil skoraj popoln in na Hrvaškem leta 2019 opazen, a
  nepopoln; zaradi konkurence med trgovci pričakuje, da bi v Sloveniji velik del znižanja šel v korist
  kupcev. Podpira preverljiv prenos ob uvedbi, časovno omejen poostren nadzor in javno spremljanje cen.
- Igor Masten hrvaško analizo povzame tako, da se okoli tretjina cen ni znižala, tretjina pa za ves znesek
  (zajeta analiza meri prijave trgovcev, ne cen: 33,21 % trgovcev je navedlo znižanje za ves znesek, 34,04 %
  nespremenjene cene); nižji DDV po njegovem cene zniža, a ne nujno v celoti. Namesto zakonskih varovalk
  predlaga javno spremljanje cen s skripto in bojkot trgovcev, ki znižanja ne prenesejo.
- Oba menita, da nižji DDV na hrano relativno bolj koristi revnejšim, kar se ujema s scenarijem zgoraj
  (glede na porabo), in oba opozarjata na proračunski strošek. Jaklič za energente navaja, da bi se znesek
  pri stopnji 22 % ob znižanju na 9,5 % zmanjšal s 100 na 89,75 EUR, za hrano z 9,5 na 5 % s 100 na 95,89
  EUR ob nespremenjeni ceni brez davka (njegova izračuna).

**Raven cen hrane pri sosedah.** Po Eurostatu (`eurostat-prc-ppp-ind-1-pli-food-2025`, indeksi ravni cen,
EU27_2020 = 100, leto 2025) je indeks za hrano (A010101) v Sloveniji 100,1, v Italiji 103,3, v Avstriji
110,2, na Hrvaškem 102,3 in na Madžarskem 94,3; za hrano in brezalkoholne pijače (A0101) v Sloveniji 101,0
in v Italiji 101,1. To potrdi Jakličevo navedbo, da je bila hrana v Italiji v povprečju nekoliko dražja,
skupaj s pijačami pa sta državi skoraj izenačeni. Lasten sklep: raven cen odraža več dejavnikov kot DDV;
Hrvaška ima pri delu živil 5-odstotno stopnjo in višji indeks hrane kot Slovenija, zato povprečni indeksi
ne podpirajo niti ne ovržejo trditev o nakupovanju čez mejo, ki se nanašajo na posamezne košarice in
trgovine ob meji.

**Stopnje DDV pri sosedah (dodano 3. 12. 2026).** Stopnje so zajete iz Evropske komisije, podatkovne zbirke
Taxes in Europe (TEDB), za Slovenijo, Italijo, Avstrijo, Hrvaško in Madžarsko na dan 3. 12. 2026
(`ec-tedb-vat-rates-si-it-at-hr-hu-2026-12-03`). Skript [`../analysis/neighbour-food-vat.mjs`](../analysis/neighbour-food-vat.mjs)
za vsako od 15 živil iz ZIURS (brez brezglutenskih) prebere stopnje po oznakah KN v
[`../data/derived/neighbour-food-vat.csv`](../data/derived/neighbour-food-vat.csv). Povzetek:
- Slovenija: 9,5 % za vsa (veljavno pravo; 5 % po ZIURS pred referendumom ne velja);
- Italija: 4 % za moko, testenine, sir, maslo, sadje in zelenjavo, 10 % za meso, jajca, jogurt in sladkor
  (kruh, mleko, olje deloma 4 %, deloma 10 %);
- Avstrija: 4,9 % od 1. 7. 2026 za del seznama (Priloga 3 avstrijskega zakona o DDV), 10 % za meso, sir,
  olje in sladkor;
- Hrvaška: 5 % za kruh, testenine, meso, mleko, maslo, jajca, sadje, zelenjavo in olje; za moko, jogurt, sir
  in sladkor TEDB specifične stopnje ne navaja (jogurt je iz 5 % izrecno izvzet);
- Madžarska: 5 % za meso, mleko, jogurt, sir, maslo in jajca, 18 % za kruh, 27 % za moko, testenine, sadje,
  zelenjavo, olje in sladkor.

Omejitve: preslikava živil v oznake KN je naša in groba; izjem v besedilnih opombah TEDB skript ne bere;
podatke vnašajo države in niso pravno zavezujoči; TEDB sam opozarja, da AT, HR, IT in SI niso izpolnili
vseh oznak KN, zato »standardna« stopnja pri njih lahko pomeni manjkajočo oznako. Lasten sklep: vse štiri
sosede imajo za del seznama ZIURS nižjo stopnjo kot Slovenija danes, nobena pa ne za ves seznam; pri nekaterih
živilih (meso v Italiji in Avstriji, jajca v Italiji, sadje in zelenjava na Madžarskem) je stopnja višja od
slovenskih 9,5 %. Trditve, da imajo »vse štiri sosede za primerljive izdelke okoli 5 %«, so zato »deloma«,
trditev, da imajo vse sosede znižano stopnjo vsaj za nekatera živila, pa podprta.

Lasten sklep: dokazi so neenotni. Hrvaški primer, najbližji ZIURS (sosednja država, hrana, znižana
stopnja), in povprečje IMF za znižane stopnje kažejo na nepopoln prenos; nemški začasni ukrep kaže
povprečni prenos 126 % pri znižani stopnji, z velikimi razlikami med izdelki. Popoln prenos v scenariju
je zato referenčna predpostavka, ne dokazana zgornja meja in ne pričakovana vrednost; za Slovenijo dejanski
prenos ni znan in je lahko manjši ali večji. Ker so indeksi v tabeli relativni, enak delež prenosa v vseh
kvintilih njihovega razmerja ne spremeni; zneski v evrih (in vladna ocena okoli 3 EUR na potrošnika
mesečno) bi se sorazmerno zmanjšali ali povečali. (Prva zapisa 2. 12. 2026 je popoln prenos imenoval
zgornjo mejo; popravljeno po neodvisnem pregledu v6, Codex N1.) Ali bi se prenos med kvintili razlikoval, za Slovenijo ni
znano. Kdo bi to ugotovil: SURS z indeksi cen po skupinah izdelkov po uveljavitvi.

Vlada ocenjuje razbremenitev na okoli 3 EUR na potrošnika mesečno in navaja, da več pridobijo tisti z
višjo potrošnjo (`dz-15x-59cf07104085-2`, str. 37). Ob zgornjih predpostavkah se to iz podatkov SURS
pokaže v evrih, hkrati pa je razbremenitev glede na porabo največja pri gospodinjstvih z najnižjimi
dohodki. Lastni sklep, pogojen s predpostavkami: ukrep bi bil v evrih regresiven, glede na porabo
progresiven. Indeksi so scenarij, ne izmerjena incidenca (neodvisni pregled Codex, R5). Kateri pogled je pomembnejši, je vrednostno vprašanje.

## DDV na energente (dodano 2. 12. 2026)

Izračun: [`../analysis/energy-vat-distribution.mjs`](../analysis/energy-vat-distribution.mjs) →
[`../data/derived/energy-vat-distribution.csv`](../data/derived/energy-vat-distribution.csv). Vira: Eurostat,
anketa o porabi v gospodinjstvih, zadnji val za Slovenijo 2020 (`eurostat-hbs-str-t223-si-cp045`, delež
skupine COICOP CP045 »električna energija, plin in druga goriva« v izdatkih po dohodkovnih kvintilih, v
promilih; `eurostat-hbs-exp-t133-si-2020`, povprečni izdatki na gospodinjstvo v SKM). Izpeljava je naša.

| dohodkovni kvintil | delež CP045 v izdatkih (‰) | izdatki za CP045 na gospodinjstvo (SKM) | indeks absolutne koristi | indeks relativne koristi |
| --- | ---: | ---: | ---: | ---: |
| 1. (najnižji) | 96 | 1.275 | 0,74 | 1,34 |
| 2. | 81 | 1.544 | 0,90 | 1,13 |
| 3. | 70 | 1.783 | 1,03 | 0,98 |
| 4. | 59 | 1.844 | 1,07 | 0,82 |
| 5. (najvišji) | 52 | 2.169 | 1,26 | 0,73 |

Indeksa sta glede na neuteženo povprečje petih kvintilov (Eurostat skupnega deleža v tej tabeli ne
objavlja), zato nista neposredno primerljiva z indeksi pri hrani, ki so glede na vsa gospodinjstva.

Predpostavke:
- ZIURS (40. člen) vladi dovoli, da za največ devet mesecev zniža DDV na električno energijo, zemeljski
  plin, daljinsko ogrevanje in drva; ali bo to storila, ni znano. Scenarij predpostavlja, da ga;
- CP045 vsebuje tudi kurilno olje in druga trdna goriva, ki jih znižanje ne zajema; delež zajetih
  energentov je predpostavljeno enak v vseh kvintilih. Ta predpostavka je šibkejša kot pri hrani, ker se
  način ogrevanja med gospodinjstvi razlikuje (npr. drva ali kurilno olje na podeželju);
- znižanje se v celoti prenese v cene, pri regulirani ceni tudi prek regulacije;
- velja struktura porabe iz leta 2020; SKM se v isti državi izničijo, zato so izidi indeksi, ne evri.

Lasten sklep, pogojen s predpostavkami: vzorec je enak kot pri hrani. V absolutnem znesku bi največ
pridobila gospodinjstva z najvišjimi dohodki (indeks 1,26 proti 0,74), glede na porabo pa gospodinjstva z
najnižjimi (1,34 proti 0,73). Pri energentih je razlika v relativni koristi med skrajnima kvintiloma
večja kot pri hrani. Indeksi so scenarij, ne izmerjena incidenca.

## Drugi ukrepi: kdo je upravičen

| ukrep | kdo je upravičen | kaj vemo o porazdelitvi |
| --- | --- | --- |
| razvojna kapica | zavezanci za prispevke po ZPSV z osnovo nad 7.500 EUR; med zaposlenimi oktobra 2025 1,34–1,37 % | korist je izključno v vrhu porazdelitve plač; kapica seže pod mejo pravic in lahko zniža tudi pokojninsko osnovo, odvisno od zavarovalne zgodovine ([`cap-study.md`](cap-study.md)) |
| polna pokojnina ob delu | kdor izpolni pogoje po tretjem ali četrtem odstavku 27. člena ZPIZ-2 (62 let in 40 let pokojninske dobe, ali 40 let pokojninske dobe brez dokupa in starost, ki je v letih 2026 in 2027 60 let in nato postopno narašča; `ul-2025-90-zpiz2o`, str. 10202–10203, preverjeno ob sliki strani) in dela naprej | porazdelitve po dohodku nismo našli; Fiskalni svet ocenjuje strošek na 257 mio EUR |
| prenehanje pogodbe po samem zakonu | delavci s pogodbo o zaposlitvi ob izpolnitvi pogojev | prizadene starejše delavce, ki delodajalcu ne predlagajo nadaljevanja ali jim ta ne ugodi |
| normiranci in najem | samostojni podjetniki z normiranimi odhodki, najemodajalci | porazdelitve po dohodku nismo našli; pri najemu je po strokovnjaku Urbanističnega inštituta (MMC, 4. 12. 2026) prvi učinek višji neto prihodek najemodajalca, najemniki bi imeli korist le posredno, če se ponudba poveča (spodaj) |
| znižana osnova (145.a ZPIZ-2) | samozaposleni in kmetje s prihodki do minimalne plače | korist je pri nižjih prihodkih; nižja osnova pomeni tudi nižje pravice |
| ukinitev prispevka za DO od pokojnin | vsi uživalci pokojnin | prispevek je bil 1 % od pokojnine (po obrazložitvi predloga; `change-manifest.csv`, vrstica 22), zato je korist v evrih sorazmerna pokojnini, kot delež pokojnine pa enaka za vse; porazdelitve pokojnin po višini nismo zajeli |

**Najemnine po mnenju stroke (4. 12. 2026).** Boštjan Kerbler, vodja raziskav na področju stanovanj na
Urbanističnem inštitutu RS, za MMC (`news-rtv-802022-najemnine-kratkorocno`, zasebni korpus; strokovno mnenje,
kot ga poroča članek): nižji davek najemnin samodejno ne zniža, prvi učinek je višji neto prihodek najemodajalca;
najemniki bi imeli korist le posredno, če se zaradi davka poveča ponudba dolgoročnega najema; zakon za 5-odstotno
stopnjo najkrajšega trajanja najema ne določa (to potrjuje sprejeto besedilo, `change-manifest.csv`, vrstica 4);
začasna odprava omejitev kratkoročnega oddajanja (vrstici 42 in 45) lahko na turističnih območjih deluje v
nasprotni smeri. Njegovo navedbo o stopnjah potrjujeta zajeti spremembi ZDoh-2: ZDoh-2Z (Uradni list RS, št.
39/2022, str. 2042, 26. in 30. člen) je stopnjo v 135.č členu znižal s 27,5 na 15 % za davčna leta od 1. 1. 2022,
ZDoh-2AA (št. 158/2022, str. 13169 in 13171, 14. in 21. člen) jo je zvišal na 25 % od 1. 1. 2023 (preverjeno ob
slikah strani; `ul-2022-39-zdoh2z`, `ul-2022-158-zdoh2aa`). Zajeta časovna vrsta SURS zdaj potrjuje rast
uradnega indeksa dejanskih najemnin v letu 2022 (spodaj), ne pa vzročnega učinka davka. Enoletno obdobje je
po Kerblerju prekratko za oceno učinkov. Dve nepremičninski posrednici za TV Slovenija prav tako ne pričakujeta
hitrega znižanja najemnin.
Trditve so v [`commentary-claims.csv`](commentary-claims.csv).

## Dejanske najemnine: časovna vrsta SURS

**Empirična ugotovitev; lasten izračun iz podatkov SURS.** Vir `surs-rent-cpi-0400608s-20261204`,
tabela 0400608S, kategorija **041** (dejanske najemnine za stanovanje), meritev **33** (mesec / povprečje
leta 2025). Ne uporabljamo posebnega agregata, ki najemninam dodaja vzdrževanje in popravila stanovanj.
[`rent-index-check.mjs`](../analysis/rent-index-check.mjs) iz zajetega PX brez omrežja izračuna povprečja
in primerjave ter jih preveri ob neposredno objavljenih meritvah 2 in 6. Rezultata sta
[`rent-index-check.json`](../data/derived/rent-index-check.json) in
[`rent-index-periods.csv`](../data/derived/rent-index-periods.csv); izračuni so naše predelave podatkov SURS.

| obdobje | rast povprečja glede na iste mesece prejšnjega leta, objavljeno (%) | rast zadnjega meseca glede na isti mesec prejšnjega leta, objavljeno (%) |
| --- | ---: | ---: |
| 2021, januar–december | 3,6 | 17,9 |
| 2022, januar–december | 18,9 | 12,5 |
| 2023, januar–december | 12,4 | 9,3 |
| 2024, januar–december | 6,4 | 5,6 |
| 2025, januar–december | 1,9 | 0,3 |
| 2026, samo januar–oktober | 6,8 | 11,3 |

Navedba kampanje o 12,5-odstotni rasti leta 2022 je torej podprta kot **december 2022 / december 2021**,
ne kot rast letnega povprečja. Razmerji zaokroženih indeksov z osnovo 2025 izračunata 12,482085 % in
18,871821 %, neposredno objavljeni stopnji pa sta 12,5 % in 18,9 %. Podprte so tudi časovne navedbe,
da so najemnine ob znižanju davka rasle oziroma na teh primerjavah niso padle. To ne pomeni neprekinjene
rasti vsak mesec ali enake spremembe vsake pogodbe. Leto 2026 ni zaključeno; prvo merilo primerja
januar–oktober z istimi meseci 2025, drugo oktober z oktobrom.

**Meje merjenja.** `surs-cpi-methodology-2026`, str. 6–8 (preverjeno ob slikah strani), loči nacionalno
porabo ICŽP od domače porabe HICŽP in opozarja na prerazporeditev preteklih nižjih ravni ob uvedbi
ECOICOP ver. 2. Uporabljamo eno zajeto različico, ne spajamo je s staro klasifikacijo.
Eurostatov pregled `eurostat-hicp-si-review-2016`, str. 3 (preverjeno ob sliki), je za takratni HICŽP
navedel nove in obstoječe socialne najemnine, za tržne pa nove pogodbe oziroma oglaševane cene; vključitev
obstoječih tržnih pogodb je bila priporočilo. To je zgodovinski opis, ne dokaz nespremenjenega vzorca
v letih 2021–2026. Metapodatki `eurostat-hicp-si-metadata-2025`, razdelek 18.5.5 o administriranih cenah,
vključujejo neprofitne najemnine, ne razrešijo pa današnjega zajema obstoječih tržnih pogodb.
Za natančen vzorec in njegovo spreminjanje bi moral podatke pojasniti SURS. Serije zato ne označujemo kot
merilo vseh obstoječih zasebnih pogodb ali kot čisto serijo novih tržnih oglasov; tudi ne podaja ravni v EUR/m².

**Lasten analitični sklep.** Rast opazovanega indeksa ob nižjem davku ne dokazuje, da znižanje davka ni
vplivalo na najemnine: brez njega bi lahko zrasle bolj. Prav tako rast po zvišanju leta 2023 ne dokazuje,
da jo je povzročil davek. Za incidenco so potrebni ustrezna primerjava, dejavniki ponudbe in povpraševanja,
inflacija, spremembe neprofitnih najemnin in druge sočasne politike; ta izračun ni vzročna ocena.
Napovedi o najemninah in davčnih prihodkih zato ostanejo ločene od opaženega gibanja indeksa.

**Odprto vprašanje o drugem obdobju.** Klepet Danes je nov dan navaja 73-odstotno rast najemnin med
2015 in 2023 skupaj z rastjo turističnih postelj in cen stanovanj. Ista serija ICŽP da 60,235485 % med
letnima povprečjema oziroma 62,002060 % med decembroma (`historical_2015_2023` v izhodnem JSON).
Nobena primerjava ne ponovi 73 %. Pred presojo celotne sestavljene trditve potrebujemo njeno serijo,
območje in obdobje; drugačno merilo bi lahko razliko pojasnilo. Postelje in cene stanovanj s to serijo niso preverjene.
### Dopolnitev primarnega vira: najemni vzorec

| ID | Vrsta | Vir in lokator | Ugotovitev in meja |
| --- | --- | --- | --- |
| RENT-FU01 | verified fact | `eurostat-hicp-si-followup-2019-retry`, str. 2, glava in druga točka § 1, preverjeno ob sliki | Nadaljnji pregled iz januarja 2019 uporablja informacije iz oktobra 2018. Priporočilo o vključitvi obstoječih tržnih pogodb tedaj še ni bilo izvedeno. Delo na podatkovni zbirki je potekalo, vendar kakovost in mesečna razpoložljivost še nista bili zagotovljeni. Ne gre za opis vzorca leta 2026. |
| RENT-FU02 | own analytical conclusion | RENT-FU01 in zgornja metapodatkovna primerjava | Vrzel dostopa do poročila 2019 je zaprta; zgodovinski zapis neuspešnega prenosa ostane nespremenjen. Dokument zoži časovni okvir znane omejitve, ne potrdi stalnosti metodologije do danes ali učinka davka na najemnine. |

**English update.** The successfully captured 2019 follow-up reports that the recommendation
to include existing market-rental contracts remained unimplemented in the October 2018
follow-up information. This resolves access to the historical report, not current sample coverage.

## Kdo plača

Fiskalni svet ocenjuje, da se ukrepi ne financirajo sami. Brez kompenzacijskih ukrepov se poveča
primanjkljaj in dolg ([`fiscal-estimates.md`](fiscal-estimates.md)). Kdo bo razliko plačal, z višjimi
davki, nižjimi izdatki ali prihodnjimi generacijami prek dolga, zakon ne določa. Vlada je napovedala
rebalans proračuna, če bo zakon potrjen, in kot vire prihrankov omenila nadzor nad socialnimi transferji,
zamik investicij v zdravstvu in bolniške odsotnosti, brez ovrednotenja po ukrepih
([`fiscal-estimates.md`](fiscal-estimates.md)). Zato končne porazdelitve ni mogoče oceniti. To je jedro hipoteze H9: neposredna korist posameznika ne pove, kaj
bo ostalo, ko bo strošek pokrit.

## Primarni predlog spremljanja cen (4. 12. 2026)

| zapis | vrsta | vir in lokator | kaj izkazuje | omejitev |
| --- | --- | --- | --- | --- |
| FOOD-MON-01 | verified fact | `gov-food-vat-monitoring-20261204`, HTML vrstica 419 | Ministrstvo podpira začasni prikaz prejšnje in nove cene. | Predlog, ne že sprejeta obveznost trgovcev. |
| FOOD-MON-02 | verified fact | isti vir, vrstica 419, drugi del | Napoveduje spremljanje cen in količin po poreklu. | Ni objavljen podatkovni niz, izvedbeni protokol ali dokaz izvajanja. |
| FOOD-MON-03 | own analytical conclusion | isti lokator; primerjava z zgornjimi študijami prenosa DDV | Primerjava cen omogoča opis spremembe. | Sama ne loči davčnega učinka od drugih cenovnih dejavnikov. |
| FOOD-MON-04 | legal interpretation | isti vir, vrstica 418; `change-manifest.csv`, 25.–26. člen | Navedeni nabor hrane ustreza prenosu na posebno nižjo stopnjo. | Veljajo zakonske razmejitve; ni znižanje za vsa živila. |
| FOOD-MON-05 | legal interpretation | isti vir, vrstica 421; `change-manifest.csv`, 25.–26. člen | Razbremenitev kmetijskih vložkov ima zakonsko podlago za semena, sadike in navedena gnojila. | Splošna oznaka vhodnega materiala ne zajame vseh kmetijskih nakupov. |

Izvirno sporočilo zdaj potrdi medijski pripis ministrstvu. Ne potrdi napovedane prehranske
varnosti ali dejanskega prenosa. Druge pomoči, omenjene v sporočilu, niso prištete strošku ZIURS.

## Česa ne vemo

- Porazdelitve po gospodinjstvih za druge ukrepe (kapica, pokojnina ob delu, normiranci, najem, znižana
  osnova). Potrebni bi bili mikropodatki in mikrosimulacijski model. Za DDV na hrano in energente sta
  narejena scenarija; za prispevek za DO od pokojnin velja sorazmernost iz zakona.
- Medgeneracijske porazdelitve dolga.
- Kolikšen delež znižanja DDV se v Sloveniji res prenese v cene; tuji dokazi so neenotni (zgoraj).

# Neodvisni pregled ZIURS, različica 3 — Codex

**English abstract.** I recommend **requesting changes** before accepting candidate
`873cc7f0a730f852110a8a51f43fd4fd65c39126`. The specific corrections listed in the version 2
response hold. The new legal checks, Commission estimate and qualified analyst conclusions are
substantially supported. However, campaign coding still sometimes changes the proposition being
tested, accepts a stronger conclusion than its evidence supports, or relies on obsolete claims
that a law has not been captured. My purposive sample covered 80 of 880 RTV claims, all 33
organisers and all four existing contradicted verdicts; a separate systematic sample covered
18 of 83 calculator/game claims. All four existing contradicted RTV verdicts hold. There are
three new P2 findings and one P3 finding, no P1 findings. Fourteen derivation scripts reproduced
stored outputs byte for byte; 20 tool tests passed; all three inquiry renders matched. These
checks establish reproducibility, not the truth of campaign labels or analyst conclusions.
This AI-assisted review used Codex (GPT-6). It was not a fresh-context blind replication.

Datum: 1. 12. 2026. Predmet je navedeni kandidat, ne poznejši razvoj raziskave.
Navodilo: [brief v3](../README.md); preverjeni odziv: [odziv v2](../../ziurs-research-v2/response.md).
Poti `evidence/`, `report/`, `article/`, `analysis/`, `model/`, `sources/` in `data/` so relativne
na [študijo primera](../../../../case-studies/slovenia-ziurs-2026/). Kadar gre za korensko orodje,
je to navedeno. Številke vrstic veljajo za kandidata; glava CSV je vrstica 1. PDF pomeni fizično
stran datoteke. ID vira se nanaša na `sources/manifest.csv`.

## 1. Priporočilo: zahtevati popravke

Raziskava je od drugega pregleda napredovala: konkretne stare napake so odpravljene, nove pravne
podlage so sledljive, nova ocena Komisije pa ni pomešana z oceno za drugo leto. Tudi omejitvi obeh
analitičnih sklepov sta vidni. Toda preverjanje agentnih kampanjskih presoj je osrednji namen tega
pregleda in v vzorcu ostajajo pomembne napake njihove utemeljitve. Pred sprejemom priporočam
popravek spodnjih primerov, pregled njihovih ponovitev na obeh straneh in ponoven izračun štetij.
To ni zahteva po enakem številu napak obeh kampanj in ne dokazuje namerne pristranskosti.
Nisem našel podlage za zavrnitev osrednjih novih pravnih ugotovitev ali celotne raziskave.

## 2. Presoja popravkov po drugem pregledu

Tabela sledi vsem **12 skupinam odziva v2**, ki skupaj zajamejo vseh 13 novih ugotovitev obeh
pregledovalcev in navedene ostanke v1. »Drži« pomeni, da je odpravljena konkretna navedena napaka;
ne potrjuje vseh novih uporab istega merila. N1–N3 spodaj zato niso razveljavitev dejansko
opravljenih trinajstih prekodiranj.

| Ugotovitev oziroma skupina iz odziva v2 | Presoja | Preverjanje na kandidatu v3 |
| --- | --- | --- |
| Codex N1, Gemini P2-1 — različna merila kampanjskih oznak | **drži** | Vseh 13 navedenih prekodiranj je opravljenih: zagovorniki 14–16, 42–43; nasprotniki 3, 33, 42, 45, 193, 196, 254, 266. Tri razjasnitve v `campaign-claims.md` pravilno ločijo plačnika od kritja, obstoj od kakovosti ocene ter znesek od pripisa. Sprejeto besedilo, PDF 10–11, podpira razlikovanje pri DO in prenehanju pogodbe. Ohranitev nasprotnikove vrstice 277 je razložena: približno 13 tisoč se ujema s podatkovnim izhodiščem FS, opomba pove skoraj 22 tisoč za 2027; to ni potrditev nespremenljivega prihodnjega števila. |
| Codex N2 — pokojninske pravice ob kapici | **drži** | `opponents-claims.csv:33` je »deloma« in iz mesečne primerjave ne sklepa več o vsakem zavarovancu. `cap-pension-base.mjs` v komentarju navede 30. člen ZPIZ-2, izpis pa omeji primerjavo na en mesec. Ponovljena aritmetika ostane enaka; večletno povprečje ostane omejitev. |
| Codex R1, Gemini P2-3 v1 — ostanek iste posplošitve | **drži** | Popravljeni sta obe mesti: izpis skripta in kampanjska vrstica. Gre za isti popravek kot zgoraj, ne za dodaten neodvisni dokaz. |
| Codex R6 — »all social contributions« | **drži** | Izvleček `cap-study.md` in `executive-summary.md` omejita kapico na ZPSV, vse zavezance in odprto vprašanje DO; novi 6.a člen na PDF 7 sprejetega besedila to podpira. |
| Codex N3 — preširoko soglasje ustanov | **drži** | Povzetek izloči januarski IMF iz ustanov, ki so obravnavale ZIURS. `international-assessments.md` in poročilo pripišeta podrobna davčna priporočila posameznim ustanovam. Predhodno priporočilo ni več predstavljeno kot odziv na poznejši zakon. |
| Codex N4 — MF nižji od Komisije | **drži** | Umaknjena je napačna stroga razvrstitev. 0,8 % BDP po MF je znotraj starega razpona Komisije 0,5–1,0 % za 2026. Nova ocena Komisije 1,2 % za 2027 ima ločen časovni in metodološki okvir. |
| Codex N5, Gemini P2-2 — izpuščena ocena MF | **drži** | MF je v povzetku, angleškem izvlečku poročila, H3 med argumenti »Proti« ter četrtem stolpcu fiskalne tabele. PDF 1–2 `mf-2026-11-ocena-ucinkov-ziurs` in ponovljeni `fiscal-compare.mjs` podpirata 766 − (53 + 15 + 7 + 44) = 647 mio EUR; omejitve primerljivosti so ohranjene. |
| Gemini P2-4 — »isti dan kot 2a« | **drži** | Načelo 5, vrstica 2b in »Usklajena delitev« v G zahtevajo najprej 2b, nato 2a po izidu referendumskega postopka. Dopustnost alternativnega pogojevanja ni razglašena za ugotovljeno. |
| Codex N6; Gemini P2-4 in P3-1; ostanki Codex R3/R10 in Gemini R3/R10/P2-6 | **drži** | Izvlečki in sinteza imajo zdaj 11 sklopov, 218 vezi in izrecno omejen pregled parov. Popis virov ima 256 vrstic in 121 javnih virov; MF, OZS in ZDS niso več opisani kot nezajeti. Številke iz odziva na v2 so zgodovinske, zato jih ne zahtevam prepisati na v3. Nova, ločena zastarelost nekaterih kampanjskih opomb je N3 spodaj. |
| Codex N7 — lokator licence OECD | **drži** | Korensko pravilo in `rights.csv` navajata PDF 4; slika te strani dejansko vsebuje CC BY 4.0 in pridržke. Ponovno ustvarjeni register je bajtno enak. To ni pravna odobritev vseh uporab gradiva. |
| Gemini P2-3 — prekinitev prenosa in javni viri v zasebni mapi | **drži** | Koda obravnava napako posameznega prenosa in nadaljuje, brskalniške zajeme preskoči, javnost preverja po `rights.csv`. Štirje navedeni viri so javno prisotni z ustreznimi hashi. Oba dodana testa in vseh 20 testov uspejo. Preverjen je tudi simetrični premik v kodi `rights-register --apply`; novega omrežnega zajema vseh virov nisem izvajal. |
| Gemini P3-2 — lokatorji letaka in redakcija | **drži** | Vrstice 60–63 kažejo na PDF 2 letaka; slika strani potrdi vse štiri vsebine. Opomba 284 nima starega tipkarskega ostanka; opis popravljenih presoj in oznaka »deloma« sta usklajena. |

## 3. Nove ugotovitve

### N1 — P2: presoja zamenja konkretno dejstvo z drugo, ugodnejšo trditvijo

**Mesto:** `evidence/campaign-chats-claims.csv:754,872`; `campaign-chats.md`, »Popravljene presoje«;
sorodna napaka obsega v `campaign-chats-claims.csv:84`. Merilo: `campaign-claims.md`, pravilo 1.

**Dokaz:** SZS Alternativa in ZSSS govorita o sprejemu **po nujnem postopku**. Zajeta izvirnika
`camp-rtv-klepet-slovenska-zveza-sindikatov-alternativa` in `camp-rtv-klepet-zsss`, vprašanje 9,
to potrjujeta tudi v sobesedilu. Raziskava pravilno ugotovi, da je bil postopek redni. Kljub temu
obe oznaki spremeni iz »v nasprotju« v »deloma«, ker je 31 dni bližje mediani nujnih postopkov
(28) kot drugemu rednemu (149). Ponovljena `timeline.mjs` in `procedure-durations.mjs` številke
potrdita, vendar trajanje ne spremeni vrste postopka. Vrstica 754 ima celo parafrazo omejeno samo
na vrsto postopka. Pri 872 je omnibus pravilno opisan, toda to ne potrdi nujnega postopka.
Pravilo 1 zahteva presojo dejstva, ne reševanja tega dejstva z njegovo retorično poanto.

Podoben premik obsega se zgodi pri zagovorniku v vrstici 84. Društvo Nova smer govori o zaposlenem,
ki že prejema plačo in del pokojnine, ter pravi, da ga zdaj ne morejo odpustiti. Opomba podpira
oznako »deloma« tudi z varstvom po 114. členu ZDR-1 **pred** izpolnitvijo pogojev za upokojitev.
Toda to je druga skupina od presojane. Zajeti `pisrs-zdr1-npb-347057165`, 77., 114. in 119. člen,
podpira razliko med odsotnostjo samodejnega prenehanja in možnostjo odpovedi po običajnih razlogih;
ne podpira prenosa predhodnega varstva na človeka, ki pogoje že izpolnjuje. Sobesedilo vsebuje tudi
primer univerzitetnih profesorjev; morebitna posebna pravila zanje v tej opombi niso preverjena.

**Posledica:** problem se pojavi na obeh straneh. Isti oznaki ni mogoče pripisati istega pomena,
če enkrat ocenjuje zapisano dejstvo, drugič hitrost ali drugo skupino upravičencev.

**Predlog:** vrsto postopka presoditi ločeno od hitrosti, omnibus oblike in političnega namena;
dejstveno trditev o nujnem postopku označiti kot napačno. Pri 84 odstraniti nepovezani razlog in
presojo vezati na dejansko skupino ter razliko med odpovedjo in samodejnim prenehanjem; posebne
univerzitetne trditve brez vira ne razglasiti za preverjeno. Enako pregledati ponovitve in nato
ponoviti štetje. Ni treba zanikati upravičenosti kritike hitrosti, da se popravi dejstvo.

### N2 — P2: modelni rezultat in proračunski izpad ne dokazujeta kategoričnih trditev

**Mesto:** `evidence/campaign-chats-claims.csv:177,847`.

**Dokaz:** v vrstici 177 GZS trdi, da se bo del izpada **zagotovo** povrnil z rastjo in potrošnjo
(`camp-rtv-klepet-gospodarska-zbornica-slovenije`, vprašanje 1). Oznaka je »podprto«, razlog pa
povprečje simulacij FS. Register `fiscal-estimates.md`, »Dinamični učinek«, pravilno pove, da so to
rezultati modelov glede na scenarij, z različnimi multiplikatorji in reakcijsko funkcijo fiskalne
politike; vsebuje tudi modelni padec BDP. V kampanjski presoji se ta omejitev izgubi: podprt
mehanizem oziroma scenarij ni dokaz gotovega prihodnjega priliva.

V vrstici 847 ZSSS trdi, da država nima **prav nobenega izračuna**, ki bi pokazal možnost
stabilnega zdravstva, pokojnin in DO ob rezih (`camp-rtv-klepet-zsss`, vprašanje 1). Presoja
»podprto« se opira na to, da nobena ocena ne kaže samofinanciranja in da zakon ne določa nadomestila
izpada. To sta ožji trditvi. Nesamofinanciranje ne dokazuje nezmožnosti financiranja storitev,
niti popis določenih fiskalnih ocen ne dokazuje odsotnosti vseh takih izračunov. Že zajeti 58. člen
ZDOsk-1 vsebuje proračunsko kritje z omejitvijo 190 mio EUR; njegova razpoložljivost za dodatni
izpad je pravilno odprta. Tega ne uporabljam kot dokaz, da je izpad pokrit, temveč kot razlog,
zakaj iz negativnega salda samega ni mogoče izpeljati širšega sklepa.

**Predlog:** obe presoji omejiti na dejansko dokazani del. Ločiti napoved od modelnega izida,
samofinanciranje od financiranja sistema ter »v pregledanem korpusu ni« od »ne obstaja«.
Kategorična ostanka naj bosta označena kot nedokazana oziroma delno podprta, z natančnim obsegom;
ne kot ovržena samo zato, ker zanju ni zadostnega dokaza. Isti preizkus uporabiti pri zagotovilih
zagovornikov in katastrofičnih napovedih nasprotnikov.

### N3 — P2: nove pravne podlage niso prenesene v vse presoje, ki so bile od njih odvisne

**Mesto:** `evidence/campaign-chats-claims.csv:643,700,791,864`, `opponents-claims.csv:35,210`;
primerjava s `campaign-chats-claims.csv:525` in pravilom 2 v `campaign-claims.md`.

**Dokaz:** vrstice 700, 791, 35 in 210 o odpravi koncesionarjevega sodelovanja pri neprekinjenem
varstvu ostanejo »ni obravnavano« z razlogom, da prejšnje besedilo ZZDej ni zajeto. V kandidatu
je `pisrs-zzdej-npb-427581289`. Njegov 51.a člen določa vključevanje koncesionarjev oziroma
zaposlenih v program neprekinjenega zdravstvenega varstva, z omejitvami glede vrste dejavnosti in
posebej varovanih delavcev; 44.f člen, prvi odstavek, 14. točka, vsebuje ustrezno pogodbeno
obveznost. Sprejeti ZIURS, PDF 12, v 44.f poseže v 7. točko, 29. člen pa črta tudi določbe 5. člena,
na katere se navezuje pogodbeno urejanje. Gradivo torej omogoča precej natančnejšo presojo od
»zakon ni zajet«; ne upravičuje avtomatične zamenjave z »v nasprotju« brez obravnave teh povezav.

Pri vrsticah 643 in 864 opombi še trdita, da pravila ugodnejšega vrednotenja ZPIZ-2 niso zajeta.
V istem CSV je vrstica 525 že popravljena prav na podlagi 37(12) člena
`pisrs-zpiz2-npb-400298307`: po 40 letih dobe brez dokupa se dodatnih šest mesecev v obdobju
2026–2034 vrednoti z 1,5 %, največ tri leta. Sprejeti 115.a(9), PDF 8, izključi ugodnejše
vrednotenje po začetku izplačevanja 100 % pokojnine. To ne potrdi vseh številk ali splošne
»ukinitve bonusa« v 643, potrdi pa, da navedeni razlog za nepreverjenost ni več pravilen.

**Posledica:** pravilo 2 sporoča, da so presoje po zajemu zakonov popravljene, dejanska obravnava
istega vira pa ostaja neenotna. Ne gre zgolj za zastarel bibliografski seznam: razlog določa
oznako pomembne kampanjske trditve.

**Predlog:** po ID novih zakonov in opombah »not captured« pregledati vse odvisne vrstice obeh
kampanjskih zbirk. Vpisati natančne člene, ločiti neposredno spremembo zakona od razlage njenega
učinka ter preostale neznanke zožiti na res nepreverjeni del. Ponoviti štetje po vsebinski presoji.

### N4 — P3: trideset delovnih dni ni nujno najmanj 42 koledarskih dni

**Mesto:** `model/participants-inquiry.json:138`, utemeljitev `P-PRAG-SPREMENJEN`;
`evidence/participants-objections.md:95–96` in izpeljani izris preiskave.

**Dokaz:** utemeljitev iz petdnevnega tedna izpelje »najmanj šest koledarskih tednov
(42 koledarskih dni)«. Če brez praznikov štejemo od ponedeljka, je trideseti delovni dan petek
šestega tedna: vključujoče obdobje traja 40 koledarskih dni. Ta protiprimer ne zahteva razlage
praznikov. Preverjeno s tem izračunom v Node:

```js
let days = 0, workdays = 0;
while (workdays < 30) {
  if (days % 7 < 5) workdays++;
  days++;
}
console.log(days); // 40; dan 0 je ponedeljek
```

Sliki `ul-2022-48-zpiz2-upb18`, PDF 65 (tiskana 2801), ter sprejetega besedila, PDF 8,
potrjujeta različni enoti in formulacijo »daljše od 30«. Ne dokazujeta koledarskega minimuma 42.

**Predlog:** opustiti napačni minimum ali zapisati natančen primer z načinom štetja. Pri razlagi
trenutka ustavitve ločiti trideseti dan od pogoja »daljše od 30«. Glavni omejeni sklep — da gre za
krajši časovni prag, vendar za različni izplačili in upravičence — zaradi te manjše napake ne pade.
Popraviti model in register ter izris ustvariti znova.

## 4. Kar sem preveril in drži

### Kampanje: obseg in izbor vzorca

Iz `campaign-chats-claims.csv` sem za vsak `source_id` izbral prvo in srednjo vrstico (indeks
`floor(n/2)` v zaporedju vira, šteto od nič), dodal vse oznake `contradicted`, vse navedke z nizom
`nujn` in prekodiranja po ZDR-1, označena v opombi z `Recoded` ter `1 December`. Po odstranitvi
podvojitev je to **80 od 880 vrstic: 36 ZA in 44 PROTI, vseh 33 organizatorjev**. To je namenski
vzorec za pokritost in tveganja, ne reprezentativna ocena stopnje napak.

Za ponovitev so številke vrstic:

```text
2,14,27,44,61,82,84,104,115,126,134,142,159,173,177,187,197,198,200,211,
223,233,243,264,286,296,307,313,320,328,337,338,340,344,349,367,386,407,
428,436,444,450,459,475,491,492,510,523,525,541,562,583,602,622,641,643,
665,668,672,692,700,713,722,723,733,744,747,754,762,783,788,804,813,821,
823,829,835,847,864,872
```

Preveril sem navedke in sobesedilo teh 80 vrstic v zajetih HTML ter primerjal njihove razloge z
registrom in relevantnimi pravnimi podlagami. Pri vseh 33 sem pregledal tudi podlago za pripis
strani. Nisem našel zamenjave ZA/PROTI; pri združenjih lastnikov nepremičnin in sobodajalcev gre
še vedno predvsem za podporo posameznemu ukrepu, zato je razkrita šibkost pripisa celotnemu
zakonu ustrezna in je ne štejem za novo odkrito napako.

**Vse štiri obstoječe oznake »v nasprotju« v klepetih držijo:**

- 173, Družinska pobuda: 5-odstotna obdavčitev najemnin ni dodatno vezana na triletni najem;
  sprejeti 4. člen, PDF 5, določa pogoje glede najemnika in prebivanja.
- 788, SD: dvojni status ni omejen na zaposlene; 115.a vključuje tudi opravljanje dejavnosti in
  kmetijsko dejavnost (PDF 7–8).
- 821, Nič od tega: zaposlenemu z minimalno plačo se prispevek DO od plače s tem zakonom ne
  odpravi; oprostitev iz 22. člena zadeva pokojnine, 23. člen ima druge določene pogoje (PDF 10).
- 829, Visokošolski sindikat: »le peščica zdravnikov« ni skladno s porazdelitvijo plač v zajetih
  podatkih SURS, kjer je prag med mediano in zgornjim kvartilom. Ponovljeni `cap-occupations.mjs`
  podpira ta interval, ne natančnega števila vseh dejanskih upravičencev.

Posebej sem preveril vseh **sedem prekodiranj po ZDR-1**: zagovorniki 58–59 in klepeti
84, 159, 491, 523, 641. Pri šestih je razlikovanje med prenehanjem po samem zakonu in običajnimi
odpovednimi razlogi utemeljeno in zrcalno; pri 84 je opomba pomanjkljiva iz razloga N1.

Za kalkulator in igro sem v zaporedju 83 vrstic štirih virov `camp-zsss-kalkulator` in
`camp-zakonzabogate-*` vzel vsako peto vrstico od prve ter dodal oznake `contradicted`:
**18 vrstic** `opponents-claims.csv` —
293, 298, 303, 308, 313, 318, 322, 323, 328, 333, 338, 343, 348, 353, 358, 363, 368, 373.
Navedke sem našel v zajetem HTML, pri 308 v skriptu za prikaz scenarija zavrnitve delodajalca.
Nisem izvajal celotnega interaktivnega kalkulatorja.

V tem vzorcu držijo zlasti oznaka »v nasprotju« pri neprofitnem najemu (322), odprtost vpliva
davka na tržno najemnino (323), pogoj prenosa DDV v cene (328) in pridržek pri 1,2 milijarde (373).
Račun v 363 sem preveril iz pravil: pri 50.000 EUR prihodkov je stari priznani odhodek
12.500 × 0,8 + 17.500 × 0,4 = 17.000 EUR, davek 6.600; novi odhodek 40.000, davek 2.000,
razlika 4.600 EUR. Gre za isti predpostavljeni razredni izračun kot v registru, ne za potrditev
vsake individualne davčne situacije. Pri 308 pogoj »delodajalec zavrne« omeji trditev že v
izvirniku; opombo bi bilo koristno vezati predvsem na sodno varstvo, ne na možnost soglasja.
Iz pregledanega vzorca ne izračunavam odstotka »pravilnih« oznak za celoten korpus.

### Nove pravne ugotovitve, preiskave in sinteza

- **21 navedenih vrstic popisa:** preveril sem prejšnjo ureditev pri členih 2, 6, 21–26, 28, 31,
  36, 40, 42–47, 49, 50 in 58 ob zajetih besedilih. Ne najdem vsebinskega neskladja, ki bi
  zahtevalo novo ugotovitev. Pri normirancih je pomembna tudi posebna ureditev ZPZR, ne samo
  nominalno besedilo ZDoh-2; pri 36. členu je stara določba časovno omejena do konca 2026.
  Preverjanje PISRS je preverjanje zajetega neuradnega prečiščenega besedila, ne rekonstrukcija
  celotne verige uradnih novel.
- **Vez 28–47:** spremenjeni pogoj odgovornega nosilca iz 3.a člena ZZDej in rok za dokazovanje
  tega pogoja sta pravno povezana. Zajeti ZZDej ter sprejeto besedilo, PDF 11–12 in 18–19,
  podpirata novi rob. Iz zapisanih robov skripti dobijo 11 sklopov, 218 vezi (185 pravnih,
  18 fiskalnih, 15 ciljnih), 117 preglednih zapisov in vseh 55 parov sklopov; trije ostanejo
  odprti. To ni dokaz, da je pregledan vsak par členov. G to vez upošteva.
- **Sklic 6. člena:** sprejeto besedilo, PDF 5, kaže na četrti odstavek 4. člena ZPZR.
  Zajeta uradna objava ZPZR ima v 4. členu tri odstavke; ZPZR-A tega člena ne dopolni.
  Ugotovitev nomotehnične napake drži. Pravni učinek napake ostaja drugo vprašanje.
- **DDV:** 41. člen zajetega ZDDV-1 in prilogi I/IV podpirajo že obstoječo posebno nižjo stopnjo
  5 %. ZIURS vanjo prestavi našteta živila; ne ustvari nove številčne stopnje. Preverjeni sta
  tudi sliki prilog. Za štiri vrste energentov iz 40. člena v zajeti prilogi I ni podlage za
  trajno nižjo stopnjo; izhodiščnih 22 % ustreza zajeti ureditvi. Pooblastilo za znižanje je
  »lahko«, za največ devet mesecev, ne avtomatična trajna pravica.
- **DO:** 58. člen `pisrs-zdosk1-npb-296817353` določa proračunska sredstva za pravice, druge
  obveznosti in kritje primanjkljaja, do 190 mio EUR letno. `participants-objections.md`
  pravilno ne enači celotnega zakonskega maksimuma s še prostimi sredstvi za nov izpad.
- **Komisija:** slike PDF 5–7 `eu-com-2026-9515-slovenia-dbp-opinion` potrjujejo okoli 1,2 % BDP
  za ZIURS v 2027, napoved primanjkljaja 4,5 % ter osnutek 2,5 %, ki ukrepov ne vključuje.
  Razlike dveh napovedi ni dopustno v celoti pripisati ZIURS; raziskava tega ne stori.
  Ohranjen je pogoj predpostavljene izvedbe, devetmesečni energetski ukrep in manjkajoče
  podrobnosti napovedanih protiukrepov. Ocena ni predstavljena kot izid referenduma.
- **Kaučič in 2013:** izvirni `news-rtv-801821-kaucic` podpira opis razdeljene stroke, njegovo
  lastno stališče o 25. členu ZRLI in možnost odstopa zaradi okoliščin. Predhodni 90. člen v
  PISRS in uradna sprememba, PDF 2, potrjujeta izbris ustavne določbe o vezanosti in prehodno
  zahtevo po uskladitvi ZRLI. Sam izbris ne dokazuje neustavnosti zakona. Register in poročilo
  ohranita razliko med dejstvom, mnenjem strokovnjaka in nerešeno sodno presojo.
- **`P-PRAG-SPREMENJEN`:** preverjene tri premise imajo oporo v uradnem prečiščenem ZPIZ-2 in
  sprejetem ZIURS, PDF 7–8. Primerjava zdaj izrecno pove, da gre za različni izplačili in skupini.
  Razdelitev vprašanj je upravičena: vir reši dejstvo o enoti v 40.a členu, ne dokončne pravne
  primerljivosti. Slednja ostane odprta. Izjema je računski del utemeljitve N4.
- **`P-145A-KMETJE-ODZIV`:** štiri premise sem primerjal z vladnim mnenjem
  `dz-15x-59cf07104085-2`, PDF 28, obrazložitvijo amandmaja `dz-15x-37343fba1187-1`, PDF 6,
  in sprejetim besedilom, PDF 9. Vlada in amandma res obravnavata isto tveganje za kmete z
  ožjim obsegom pravic. Različni navedeni zneski so ohranjeni; sklep ne trdi, da je dokazano
  prepisovanje ali vzročni odziv na Vlado. Pravna nejasnost »največ 45 % minimalne letne plače«
  ostane odprta. Oznaka analitičnega sklepa je ustrezna.
- **Druge trditve preiskav:** prebral sem besedila vseh 88 propozicij (27/36/25) in preveril
  razlikovanje neposredne primerjave besedil, pripisanega mnenja in analitikovega sklepa.
  Nisem našel dodatnega konkretnega primera, ki bi ga lahko utemeljeno prijavil kot skriti
  analitični sklep. To ni vsebinska replikacija vseh 88 dokaznih verig. Na primer odpravnina
  `P-132-VELJA` je v odgovoru še vedno le `REPORTED`, povezano vprašanje pa odprto.
- **Diagnoza metode:** `docs/semantic-core-findings.md` zdaj pravilno razlikuje prejšnji
  DEMONSTRATED od domnevnega ASSERTED ter novo analitično utemeljitev od neposrednega dokaza.
  Trenutna izrisa oba sklepa izrecno pripišeta analitiku. Tabela sama opozori, da nerelevantna
  premisa in prazna utemeljitev lahko prestaneta strukturni preizkus; zato je ne uporabljam
  kot dokaz pravilnosti sklepov. Celotne tabele mutacij pred/po nisem neodvisno ponovil.
- **A, B, E, I:** posodobitev na 11 sklopov je prenesena, MF je v kratkem povzetku in protiargumentu
  H3, Komisija ima pravilno leto, eseju pa ni treba dodati vsake nove številke. Ne najdem nove
  materialne napake v njihovem prenosu. H1/H3 ostajata neodločeni; esej prizna legitimnost
  političnega paketa in ne priporoča glasovanja. Trditev o enakem merilu kampanj potrebuje
  omejitev oziroma popravke N1–N3; pravilno opozorilo, da štetja ne merijo poštenosti, ostane.

### Ponovljivost

Preverjal sem izolirano kopijo točnega commita, ustvarjeno z `git archive`. Zasebne zajeme sem
prevzel iz obstoječega lokalnega korpusa in preveril njihove hashe. Delovni HEAD za oddajo je bil
`dd393c97e4a5165e63a8217287618f3360a9af97`; spremembe od kandidata so priprava briefa v3 in
navodila, ne predmetna raziskava. Raziskovalnih datotek in pina v delovnem repozitoriju nisem
spreminjal. Uporabil sem Node 24.19.0 in Poppler 26.09.0.

| Kontrola | Rezultat |
| --- | --- |
| `node ../../tools/capture-source.mjs --verify` iz študije | 256 vrstic, 255 prisotnih datotek z ustreznim hashom, en manjkajoč zasebni vir, 0 težav |
| `node --test "tools/*.test.mjs"` iz korena | 20/20 uspešnih |
| `node semantic-core/tools/check-pin.mjs` iz korena | SHA-256 `809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca`, enak pinu na bajtih commita |
| `inquiry-provenance.mjs` za vse tri preiskave | 38 zapisov z zajetimi viri ustreza; `E-NALOGA` je lastnikova naloga |
| `inquiry.mjs validate` in `render` za vse tri preiskave | veljavne; vsi trije izrisi bajtno enaki shranjenim |
| Korenski `rights-register.mjs` iz študije | 82/39/135 virov v razredih 1/2/3; `rights.csv` bajtno enak |
| Korenski `personal-data-scan.mjs` iz študije | 121 javnih virov, 7 zadetkov; kontrola ni celovit pregled zasebnosti |
| Spodnjih 14 izpeljav | uspešne, SHA-256 vseh datotek v `data/derived/` in `figures/` pred/po enak |

Ponovljeni ukazi iz mape študije, brez omrežnega zajema med izpeljavami:

```text
node tools/compare-bill.mjs
node tools/check-references.mjs
node tools/amendments-index.mjs
node tools/timeline.mjs
node tools/manifest.mjs
node tools/fiscal-compare.mjs
node analysis/cap-occupations.mjs
node analysis/cap-pension-base.mjs
node analysis/food-vat-distribution.mjs
node analysis/dependency-clusters.mjs
node analysis/dependency-review-coverage.mjs
node analysis/dependency-graph.mjs
node analysis/procedure-durations.mjs
node analysis/campaign-claims-summary.mjs
```

Štetje reproducira 151 trditev zagovornikov in 374 nasprotnikov na straneh (0 oziroma 4
»v nasprotju«), v klepetih pa 384 in 496 (1 oziroma 3). To je potrditev seštevanja obstoječih
oznak, ne odgovor na ugovore zoper njihove razloge. Iz 51 ujemanj v internem vzorcu 60 prav tako
ni mogoče izračunati pravilnosti vseh presoj; lastnega vzorca nisem združil z njim.

## 5. Česa nisem preveril

- Nisem na novo izluščil vseh trditev, preveril popolnosti 880 vrstic ali vseh 525 vrstic strani,
  niti ponovil interne slepe presoje 60 vrstic. Moj vzorec ne omogoča ocene napake ali primerjave
  poštenosti kampanj. Dodatne vrstice, pregledane zaradi ponovitev N3, niso vključene v število 80.
- Nisem potrdil vseh funkcij, robnih primerov in rezultatov interaktivnega kalkulatorja ali igre.
  Preverjeno je shranjeno gradivo in navedeni vzorec, ne delovanje današnje spletne strani.
- Nisem ponovno prebral vseh strani 255 prisotnih virov. Ujemanje hasha potrjuje skladnost z
  manifestom, ne avtentičnosti prvotnega zajema ali pravilnosti vsake trditve. Vir
  `ds-2026-izredna-25-veto` ni bil dosegljiv.
- Nisem iz vseh uradnih objav rekonstruiral veljavnega stanja vsakega zakona. Za več novih
  primerjav je podlaga zajeti neuradni PISRS; pri ključnih navedenih PDF sem pogledal slike.
  Nisem iskal novih sodb, naknadnih virov ali pridobil strokovne pravne presoje.
- Nisem rekonstruiral modelov FS/MF, preveril njihove napovedne moči ali izračunal individualnih
  pokojninskih učinkov. Ponovitev lokalnih skriptov ni ponovitev teh makroekonomskih modelov.
- Nisem ponovno izvajal OCR, celotnih testov in mutacij semantic-core ali Dockerjevega REUSE
  lint. Metoda sama je zunaj obsega; preverjena je njena uporaba v preiskavah in nespremenjenost
  pina. Prav tako nisem opravil izčrpne presoje pravic, varnosti ali zasebnosti.
- Primerjava z v2 se opira tudi na preverjanje istih virov v prejšnjem delu tega pogovora;
  nobena trditev, da vse stare dokazne verige ponavljam iz povsem svežega konteksta, ni dana.

## 6. Izjava o AI in neodvisnosti

Pregled je izveden s pomočjo umetne inteligence, **Codex (GPT-6)**. Ni pravno, ekonomsko ali drugo
strokovno potrdilo človeka. Znanje modela je služilo kot sled za preverjanje, ne kot vir.
Isti pogovor je vseboval prejšnja pregleda, zato ta pregled ni slepa replikacija iz svežega
konteksta. Najprej sem preveril odziv na v2; nove ugotovitve za prioritete 2–5 sem oblikoval in
zabeležil pred ponovnim odprtjem prejšnjih pregledov za primerjavo. N1–N3 so novi primeri oziroma
ponovitve metodoloških težav na novih podatkih, N4 nova računska napaka. Drugega pregleda v3
nisem bral. Spremenjena je samo ta datoteka pregleda.

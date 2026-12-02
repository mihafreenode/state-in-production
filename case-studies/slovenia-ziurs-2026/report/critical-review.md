# Neodvisni kritični pregled raziskave (rezultat H)

**English abstract.** This review reads the four synthesis documents of the ZIURS case study (report
A, executive summary B, hypothesis review E, alternative architecture G) against the evidence files
they cite and, where a point was disputed, against the captured sources. It takes three stances: a
sceptical economist, a constitutional lawyer and an architect of production systems. It then checks
the seven biases the assignment names (§19).

The main findings:
- **Qualifications were lost in the summaries, mostly in the executive summary.** The worst case is the
  cap and pension rights. The synthesis says the cap only removes contributions above the point where
  pension rights stop growing. The evidence file left that open. The captured ZPIZ-2 text (Article 30
  as amended by ZPIZ-2O) shows that the maximum pension base of EUR 5,159.12 is a net-equivalent
  amount. So a gross cap of EUR 7,500 may bind below it, and the claim may be wrong.
- **The documents contradict each other.** The report and the summary say nine smaller acts could have
  passed at the same session. Deliverable G says only three could.
- **The executive summary turns an unproven causal link into a heading.** It says errors hide more
  easily in a fast, large act, while the hypothesis review says bundling has not been shown to cause
  them.
- **G breaks its own main principle.** It mixes referendum-exempt and non-exempt content in two of its
  proposed acts.
- **The arguments for and against are not labelled by the same standard.** Contested claims against
  the act appear as facts. Claims for it are marked as claims.
- **Several hypothesis verdicts test something other than the hypothesis.** H4 is close to true by
  arithmetic. H3 uses self-financing as the test of proportionality. H1 has no measurable definition.

The synthesis does several things well: provenance, the split between the bill and the adopted act,
the separation of bundling from simultaneity, the two-sided reading of the Constitutional Court's
standard, a refusal to run its own simulation, and a chapter on the limits of the engineering analogy.

Twenty corrections are listed, five of high severity. This reviewer is also an AI agent working from
the same repository. Its legal and economic views are opinions, not sources.

The research responded on 30 November 2026. Nineteen items were corrected and item 9 in part: H1 keeps
a warning that "development breakthrough" has no measurable definition. Whether the cap reduces pension
rights was, at the time of the response, marked open in all documents.

Stanje: 30. 11. 2026. Pregledani dokumenti: `report/report.md`, `report/executive-summary.md`,
`report/hypothesis-review.md`, `report/alternative-architecture.md`. Primerjani z datotekami v
`evidence/` in, kjer je bila trditev sporna, z zajetimi viri:
- odločba `usrs-u-i-106-26-odlocba`, besedilna plast, 32.–36. in 59.–64. točka;
- `ul-2022-48-zpiz2-upb18` (30. in 36. člen ZPIZ-2);
- `ul-2025-90-zpiz2o` (20. člen, ki spremeni 30. člen ZPIZ-2);
- strojno prepoznano besedilo predloga `dz-15x-232cf9f433bc-1`.

Točke, ki jih je že obravnaval adversarialni pregled (`evidence/reviews/2026-11-30-adversarial-review.md`),
so tu le, če jih sinteza znova vnese. Sklicevanja so v obliki `datoteka:vrstica`; poti so relativne na
`case-studies/slovenia-ziurs-2026/`.

**Omejitev tega pregleda.** Tudi ta pregled je napisal AI agent z dostopom do istega repozitorija.
Neodvisen je le v tem, da ni pisal sinteze. Pravne in ekonomske presoje so označene kot *mnenje
recenzenta*. Niso vir in jih mora potrditi strokovnjak. Kjer se pregled opira na znanje, ki ni v
zajetem viru, ga označi kot *sled* in pove, kje jo preveriti (pravilo 6 v `AGENTS.md`).

---

## 1. Pogled skeptičnega ekonomista

### 1.1 Kapica in pokojninske pravice: sinteza je izgubila pridržek, ki se zdaj kaže kot napačen

**Kaj trdi sinteza.** Vsi štirje dokumenti predstavijo kot dejstvo, da kapica zniža le prispevke nad
točko, kjer pokojninske pravice ne rastejo več:
- `report/report.md:209-210`: »kapica zmanjša prispevke nad točko, kjer pravice ne rastejo več«;
- `report/hypothesis-review.md:24`: »the cap removes contributions above the point where pension rights
  stop growing«;
- `report/hypothesis-review.md:110-111`;
- `report/executive-summary.md:66`;
- `report/report.md:293`, med argumenti za zakon.

**Kaj pravi dokaz.** `evidence/cap-study.md` je to vprašanje pustil odprto: »ni preverjeno, ali je bruto
plača 7.500 EUR res nad mejo, ki jo določa najvišja osnova 5.159,12 EUR«. Odprto je tudi v tabeli
odprtih vprašanj (»Pri kateri bruto plači se doseže najvišja pokojninska osnova?«).

**Kaj pove zajeti vir.** Po 30. členu ZPIZ-2 v besedilu ZPIZ-2O (`ul-2025-90-zpiz2o`, 20. člen, tretji
odstavek) se za pokojninsko osnovo upoštevajo osnove, od katerih so bili plačani prispevki, »zmanjšane
za davke in prispevke, ki se plačujejo od plače po povprečni stopnji v Republiki Sloveniji«, iz
najugodnejših zaporednih 40 let. Po 36. členu ZPIZ-2 (`ul-2022-48-zpiz2-upb18`) je najnižja osnova
izpeljana iz plače, zmanjšane za davke in prispevke, najvišja pa je njen štirikratnik.

Najvišja pokojninska osnova 5.159,12 EUR je torej neto-ekvivalentna količina, ne bruto plača. Izračun
recenzenta iz števil v registru: 1 − 5.159,12 / 7.500 = 0,312. Če je povprečna stopnja davkov in
prispevkov, ki jo določi minister, višja od približno 31 %, je neto-ekvivalent bruto osnove 7.500 EUR
nižji od najvišje pokojninske osnove. Kapica bi potem zmanjšala pravice zavarovancem z dolgotrajno
plačo med 7.500 EUR in bruto zneskom, ki ustreza najvišji osnovi. Ali je povprečna stopnja nad 31 %, v
zajetih virih ni. Kot *sled* je to verjetno: samo prispevki delojemalca so znatno nad petino plače. To
je treba preveriti v ministrovem objavljenem podatku.

**Presoja.** Argument ekvivalence, ki ga sinteza uvršča med najmočnejše argumente za kapico, je lahko
napačen. Napaka ni v dokazu, temveč v povzemanju: pridržek iz `cap-study.md` se je izgubil. Izvira pa
že iz prvega adversarialnega pregleda (A1: »almost certainly does not reduce anyone's pension rights«),
ki ga je sinteza prevzela brez preverjanja. Poročilo v `report/report.md:375-377` to napako šteje
med »popravljene«.

### 1.2 H3: samofinanciranje ni merilo sorazmernosti

`report/hypothesis-review.md:94-96` sklene, da je H3 podprta, »da so razvojni učinki po vseh ocenah
manjši od javnofinančnega stroška«. Merilo, ki ga sklep uporablja, je samofinanciranje: ali dinamični
učinki povrnejo statični strošek.

*Mnenje recenzenta:* to ni ekonomsko merilo sorazmernosti. Skoraj noben javni izdatek se ne financira
sam, tudi naložbe v izobraževanje ali raziskave ne. Sorazmernost bi zahtevala primerjavo z drugimi
rabami istega denarja (oportunitetni strošek) in presojo koristi, ki niso BDP. Naloga v 6. poglavju
zahteva prav to: »primerjaj razvojne učinke pri enakem javnofinančnem strošku« in »oportunitetni
strošek«. Sinteza tega ni naredila. V omejitvah (`report/report.md:67-76`, `:381-385`) ta manjkajoči
del ni naveden.

Tretja alineja »Za« (`report/hypothesis-review.md:85-86`) navaja primanjkljaj 5,5–6,5 % BDP skupaj z
ukrepi koalicijske pogodbe. To ni strošek ZIURS. Fiskalni svet je simulacijo označil kot
indikativno (`evidence/fiscal-estimates.md:120-127`). Kot dokaz za nesorazmernost ZIURS meša dva
predmeta.

### 1.3 H4 je potrjena skoraj po aritmetiki in ne preizkusi deklariranega cilja

Prag pri 2,6- do 3-kratniku povprečne plače po konstrukciji ne zajame mediane nobenega številčno
velikega poklica. Ugotovitev, da »tipični« inženir ostane pod pragom (`report/hypothesis-review.md:118`),
je zato malo informativna. Predlagatelji kapice niso utemeljevali s tipičnim inženirjem, temveč z
»ohranjanjem in privabljanjem visoko usposobljenih kadrov« (`evidence/cap-study.md`, poročilo odbora,
str. 4).

Sinteza bi morala povedati, da potrditev H4 ne zavrne deklariranega cilja. Ta je v repu porazdelitve,
o katerem podatki ne povedo, koliko ljudi zajame. Isti pridržek zahteva naloga sama: »ne sklepaj o
poklicni strukturi upravičencev zgolj na podlagi povprečnih plač«.

### 1.4 Incidenca in porazdelitev nista obravnavani

Poročilo pri kapici ne omeni, kako se razbremenitev razdeli med delodajalca in delavca
(`report/report.md:196-212`). To vprašanje je v `cap-study.md` odprto in ga zahteva naloga (6.
poglavje). Od tega je odvisno, ali je kapica znižanje stroškov dela, ki vpliva na zaposlovanje, ali
predvsem dvig neto plač zgornjega percentila.

Poročilo tudi ne pove, kolikšna je korist na upravičenca. *Izračun recenzenta:* 265 mio EUR za skoraj
22 tisoč upravičencev je reda 12 tisoč EUR letno na upravičenca. To je preprosto razmerje dveh vpisov v
registru, ki bi ga moral izračunati skript. Za razumevanje porazdelitvenega učinka je to bistveno.

### 1.5 Dinamični učinki: en pridržek je bil odstranjen

`report/report.md:166-168` navaja kot dejstvo: »Pri višjih multiplikatorjih iz literature bi se povrnilo
več, samofinanciranja pa ne bi bilo«. `evidence/fiscal-estimates.md:107-110` ga označuje drugače: »To je
lasten sklep iz številk Fiskalnega sveta, ne njegova ocena; preverjen ni z izračunom.«

Sklep velja za paket kot celoto. Fiskalni svet pa navaja za Slovenijo dolgoročni multiplikator davka na
kapitalski dohodek −3,3 (Kilponen in sod. 2015). Za posamezne ukrepe, npr. nižjo dohodnino od najema,
torej samofinanciranja na podlagi teh številk ni mogoče izključiti. Posplošitev »samofinanciranja ne bi
bilo« ni podprta.

### 1.6 Statični znesek brez pridržka

`report/executive-summary.md:48-50` predstavi 1,2 milijarde EUR kot »neposredni strošek za leto 2027«.
Izpusti, da Fiskalni svet izrecno pravi, da vsota ni trajni letni strošek, ker vključuje 9-mesečno
znižanje DDV na energente (`evidence/fiscal-estimates.md:74-77`).

Primerjava s predlagatelji (»manj kot polovico tega«) prav tako ne pove, da sta ocenjevala različna
predmeta: predlog zakona za leto 2026 in sprejeto besedilo za leto 2027
(`evidence/fiscal-estimates.md:32-34`). Pravilo naloge v 3. poglavju se tu krši v povzetku, ne v dokazu.

### 1.7 Razvojni vidik: odstopanje v obe smeri

`report/hypothesis-review.md:46-47` navaja, da ZIURS gre »v obeh primerih v to smer« UMAR-jevih
priporočil, pri prispevkih in pri delu starejših. `evidence/development-baseline.md:174-176` je bolj
previden:
- pri kapici »smer delno da, način financiranja ne«;
- prenehanje pogodbe po samem zakonu (119.a ZDR-1) pa je »nasprotna smer, če zmanjša delo starejših«.

Tu sinteza poenostavi v prid zakonu. Primer kaže, da pristranskost sinteze ni enosmerna, temveč je
povzemanje nenatančno. To je treba popraviti enako kot napake v drugo smer.

### 1.8 Kar zdrži

Kar zdrži v ekonomskem delu:
- statični zneski in razmerja so pravilno prevzeti;
- razlika med ocenami je razložena po ukrepih;
- sinteza se je odpovedala lastni simulaciji;
- rezultati modelov so označeni kot rezultati modelov.

Razvrstitev 607 poklicnih skupin je pošteno omejena na to, kar podatki povedo.

---

## 2. Pogled ustavnega pravnika

### 2.1 Kaj je Ustavno sodišče res ugotovilo

**Ogrožanje pravice do referenduma.** `report/report.md:306` navaja med argumenti proti zakonu:
»Ustavno sodišče je ugotovilo ogrožanje pravice do referenduma«. `report/hypothesis-review.md:144` pravi,
da je »združitev vsebin ogrozila pravico do referenduma«.

Odločba je natančnejša:
- v 59. točki pravi, da je do položaja, v katerem bi vsaka odločitev o dopustnosti referenduma
  posegla v ustavni položaj ene ali druge vsebine, »prišlo zaradi uporabe t. i. omnibus tehnike«;
- v 61. točki pa: »Državni zbor je s sprejetjem *Sklepa* ogrozil uresničevanje ustavne pravice do
  referenduma.«

Ogrozil jo je torej sklep o nedopustnosti (27. 5. 2026), ne zakon. Združitev je ustvarila dilemo.
Njena dejanska posledica po odločbi je, da bodo volivci odločali tudi o vsebinah, ki bi morale biti
izvzete. Trditev v 12. poglavju poročila pripiše zakonu dejanje, ki ga je sodišče pripisalo poznejšemu
sklepu DZ.

**Dve opozorili ZPS.** `report/report.md:133-134`: »zakonodajalec je bil na neustreznost omnibus tehnike
dvakrat opozorjen«. Odločba (60. točka) res navaja dve mnenji ZPS, z dne 6. 5. in 26. 5. 2026. Drugo je
mnenje o predlogu sklepa o nedopustnosti in je nastalo po sprejetju zakona (11. 5.). Pred sprejetjem je
bil zakonodajalec opozorjen enkrat. Bralec poročila bo razumel, da dvakrat.

**Merilo iz 59. točke.** Merilo se v poročilu povzema ožje, kot ga je zapisalo sodišče:
- `report/report.md:337-338` (okvir, točka 1) zahteva, da obrazložitev pokaže, »zakaj so deli
  neločljivi«;
- sodišče pa omenja »istovrstnost rešitev, neločljiva medsebojna povezanost *itd.*«, in to za zakone,
  »ki urejajo različna pravna področja«.

Analiza odvisnosti preizkuša le neločljivo povezanost. Istovrstnosti ne preizkusi. Sodišče je samo v
35. točki ZDoh-2, ZDDV-1 in ZPSV obravnavalo kot del »širših sistemskih ureditev na področju davkov in
prispevkov«.

*Mnenje recenzenta:* po merilu sodišča bi davčni del ZIURS lahko bil utemeljeno skupaj v enem zakonu.
Odgovor na vprašanje 4 (`report/report.md:361`, »Pravno ne«) je zato prestrog. Sodišče je tudi
zapisalo, da izbira tehnike »sama po sebi ni predmet ustavnega urejanja«. Okvir, ki to merilo
predstavlja kot merilo sodišča, mora povedati, da ga zaostruje.

### 2.2 Resolucija ni zakon

`report/report.md:151` pravilno pravi, da ReNDej sodelovanje javnosti »priporoča«. `report/report.md:327`
pa pravi, da Resolucija »zahteva« opredelitev problema, presojo posledic, sodelovanje javnosti in
preverjanje izvajanja.

*Mnenje recenzenta:* resolucija DZ ni pravno zavezujoča na način zakona ali Poslovnika. Za predloge
poslancev je njena uporabnost po `evidence/timeline.md` odprta. Ker Poslovnik DZ ni zajet, sinteza ne
more presoditi, ali so bili kršeni roki ali pravila. Tega tudi ne trdi, vendar besedilo na 327. vrstici
zavaja.

### 2.3 Socialni dialog kot dejstvo

`report/report.md:305` navaja med argumenti proti zakonu »socialni dialog ni bil izveden«.
`evidence/timeline.md` pa beleži dve nepreverjeni nasprotni navedbi:
- interesna skupina delojemalcev pravi, da je bil izključen;
- predlagatelji pravijo, da so sindikati na ESS obravnavo onemogočili.

Odgovor bi dali zapisniki ESS, ki niso zajeti. Poročilo samo v `report/report.md:120-121` pravi:
»Nobena od obeh navedb ni preverjena.« Osem vrstic in eno poglavje pozneje isto vprašanje nastopi kot
ugotovljeno dejstvo.

Podobno `report/executive-summary.md:43`: »Sindikati in Državni svet so trdili«. Državni svet kot
institucija tega ni trdil. Trdila je interesna skupina delojemalcev, Državni svet pa je veto zavrnil
(14 : 21; `evidence/timeline.md`).

### 2.4 Mnenje Vlade brez konteksta

`report/report.md:147-149` in `:304` navajata Vlado kot glas, ki je opozoril na tveganja, brez
pojasnila. Po `evidence/timeline.md` je bila to vlada, ki je opravljala tekoče posle; ali so jo
sestavljale stranke, ki so zakonu nasprotovale, je odprto. To je točka A5 prejšnjega pregleda.
Sinteza jo vnese znova, ker kontekst v dokazu ostane, v poročilu pa izgine.

### 2.5 Kar manjka v pravnem delu

**Ločena mnenja in prejšnja praksa.** Poročilo gradi splošno pravilo (okvir, točka 1) na 59. točki,
čeprav:
- pritrdilna ločena mnenja niso prebrana (`evidence/constitutional-court.md`, Odprto);
- odločbe, na katere se 59. točka sklicuje (U-I-371/22, U-I-109/24), niso zajete.

To je treba v okviru povedati.

**Pravilo enoletne prepovedi (64. točka).** Po 25. členu ZRLI DZ eno leto po referendumu ne sme sprejeti
zakona, ki bi bil v nasprotju z odločitvijo volivcev; sodišče je obseg tega pustilo odprt. To je pravna
omejitev povratnosti, ki manjka v 10. poglavju poročila (»Umik ni povrnitev«). Je tudi argument za
modularno arhitekturo, ki ga G ne uporabi (glej 3.3).

**Domača primerljiva primera.** *Sled:* ZUJF (2012) je bil obsežen interventni zakon, ki je med drugim
urejal prenehanje delovnega razmerja javnih uslužbencev ob izpolnitvi pokojninskih pogojev; o tem je
odločalo tudi Ustavno sodišče. Interventni zakoni ob epidemiji (2020) so drug domač primer omnibus
tehnike. Brez takih primerjav ni mogoče uporabiti načela politične simetrije, ki ga poročilo samo
postavlja (`report/report.md:286-287`). Tudi presoja ustavnosti 119.a ZDR-1 je brez te prakse
nepopolna. Pred uporabo je treba zajeti zakona in odločbe.

### 2.6 Kar zdrži

Kar zdrži v pravnem delu:
- 36., 38., 58.–61. točka so povzete pravilno;
- odklonilno mnenje je povzeto pošteno;
- predlog in sprejeto besedilo sta dosledno ločena;
- pravni učinki napak so označeni kot vprašanja za pristojni organ, ne kot ugotovitve.

Sinteza ne trdi, da je zakon protiustaven. Ne trdi niti, da je bila omnibus tehnika kot taka ustavno
nedopustna. To je pravilno.

---

## 3. Pogled arhitekta kompleksnih produkcijskih sistemov

### 3.1 Graf odvisnosti meri besedilo, ne obnašanja sistema

Sklopi so povezane komponente grafa *pravnih* odvisnosti med členi (`evidence/dependencies.md`).
Fiskalne vezi so obravnavane kot šibkejše in rešljive s »skupno fiskalno presojo«. Vedenjskih vezi
graf sploh nima.

*Mnenje recenzenta:* skupna blagajna je v jeziku arhitekture deljeno stanje (shared mutable state). To
je pogosto najmočnejša sklopljenost v sistemu, ne najšibkejša. Ukrepi so poleg tega sklopljeni prek
odzivov ljudi:
- kapica, normirani odhodki in znižana osnova za samozaposlene skupaj spreminjajo spodbude pri izbiri
  med zaposlitvijo in samozaposlitvijo;
- polna pokojnina ob delu, prenehanje pogodbe po samem zakonu in ukinitev prispevka za dolgotrajno
  oskrbo od pokojnin skupaj določajo spodbude starejših za delo.

Te interakcije so v razvojnem smislu odvisnosti. Sinteza iz grafa sklepa »Pravno ne« (`report/report.md:361`).
Povzetek iz tega naredi »Isti cilji bi bili dosegljivi z devetimi manjšimi zakoni«
(`report/executive-summary.md:82-83`). Sklep o ločljivosti je treba omejiti na pravno besedilo.

### 3.2 Notranje protislovje: devet zakonov »na isti seji«

**Kaj trdita poročilo in povzetek.**
- `report/report.md:239`: »devet manjših zakonov, ki bi lahko šli skozi isto sejo«;
- `report/executive-summary.md:82-83`: »z devetimi manjšimi zakoni, sprejetimi na isti seji«.

**Kaj pravi alternativna arhitektura.** `report/alternative-architecture.md:60-63` pravi, da bi isto sejo
zmogli le zakoni 1, 5 in 8. Zakon 2 (kapica) »zahteva usklajene spremembe pravil o osnovah za pravice«
in brez njih je »po ZPS in Vladi neizvedljiv«. Pri zakonih 3 in 4 je časovno najzahtevnejši korak
socialni dialog.

**Kaj izgubi povzetek.** Ločljivo ni isto kot samostojno (`evidence/dependencies.md`, »Separable is not
self-contained«). Povzetek to razliko izgubi in prav pri najpomembnejšem ukrepu, kapici, obljubi enako
hitrost. Hkrati drži, da modularnost ne pomeni nujno počasnosti. To potrjujejo zakoni 1, 5 in 8, ne
pa vsi.

### 3.3 Alternativna arhitektura krši lastno glavno načelo

Načelo 2 v `report/alternative-architecture.md` zahteva, da so izvzete vsebine v zakonih brez drugih
vsebin. Dve vrstici tabele ga kršita:
- **Zakon 2** (`:43`) je označen kot »izvzet (prispevki)«, a mora po načelu 5 vključiti usklajene
  spremembe osnov za pravice v ZPIZ-2 in ZZVZZ. Sodišče je v 38. točki presodilo, da ZPIZ-2 ni zakon
  o davkih, čeprav ureja tudi prispevke. Zakon 2 bi bil torej spet mešan, in to prav pri ukrepu, ki
  je bil vzrok spora.
- **Zakon 6** (`:47`) je označen kot »dopusten, razen 33. člena«. 33. člen odpravlja ugotovljeno
  protiustavnost in je po četrti alineji drugega odstavka 90. člena Ustave izvzet (odločba, 53. točka).
  Zakon 6 bi tako ponovil položaj iz ZIURS v manjšem obsegu.

*Mnenje recenzenta:* obe težavi sta rešljivi. 33. člen bi šel v samostojen zakon. Kapica bi bila dva
usklajena zakona z istim dnem uveljavitve: eden za ZPSV, eden za osnove za pravice. To pa je deseti in
enajsti zakon, kar ni le kozmetična razlika.

**Kaj G izpusti.** V tabeli primerjav (`:75`) so »ločeni referendumi« navedeni le kot korist. Pri devetih
zakonih jih je lahko več. Vsak pomeni stroške, zbiranje podpisov in strateško rabo. Hkrati G izpusti
korist, ki jo daje 64. točka odločbe: zavrnitev enega od ločenih zakonov sproži enoletno omejitev le za
tisto vsebino, ne za ves paket. Modularnost torej zmanjša blast radius referendumske zavrnitve. To je
najmočnejši inženirski argument za G in v njem manjka.

### 3.4 Napake: pristranskost odkrivanja in vzročna trditev v povzetku

`report/executive-summary.md:84-86` ima naslov »Pri hitrem in obsežnem zakonu se napake lažje skrijejo«.
To je vzročna trditev, ki je dokaz ne podpira. `report/hypothesis-review.md:151-153` (H6) pravi
nasprotno: »Da jih povzroča prav združitev, ni dokazano, razen pri referendumu«. Dodaja, da bi bili
datumi prehiteni tudi pri ločenem zakonu, ki bi bil predmet referenduma.

Iz inženirske prakse obstaja tudi pristranskost odkrivanja. Iste metode (popis 63 členov, strojno
preverjanje sklicev) niso uporabili na nobenem drugem zakonu. Brez osnovne stopnje napak (analogija
change failure rate) ni mogoče reči, da je ZIURS v tem izjema.

`report/report.md:29` (»Several defects … were found«) in povzetek govorita o »napakah«.
`evidence/change-manifest.md` pa izrecno pravi: »Nobena ni ugotovljena napaka; vsaka je opažanje, ki ga
mora potrditi pristojni organ ali sodišče«. Izjema je sklic v 41. členu, ki je potrjen.

### 3.5 Kanarček in enako obravnavanje

`report/report.md:261-263` in `report/executive-summary.md:88-89` pravita, da zakona ni mogoče
preizkusiti na delu ljudi, ker delni preizkus »trči ob načelo enakega obravnavanja«.

*Mnenje recenzenta:* to je prestrogo. Načelo enakosti (14. člen Ustave) dopušča razlikovanje na
razumnih in stvarnih podlagah. Postopno uvajanje po parametru, ki velja za vse hkrati, enakosti ne
krši, npr. prag, ki se v več letih zniža, ali stopnja, ki se postopno spreminja. Takšna je tudi
indeksacija praga, ki jo ima npr. avstrijska kapica po navedbi predloga (glej 4.6). To je pravni
analog progressive delivery.

Sinteza ima prav, da kanarček na izbrani podskupini prebivalstva večinoma ni dopusten. Postopnost po
času in parametrih pa je in jo je treba omeniti kot nadomestek.

### 3.6 Kar zdrži

Kar zdrži v inženirskem delu:
- razlikovanje med združitvijo (izguba granularnosti končne odločitve) in hkratnostjo (težje
  pripisovanje učinkov) je pravilno in je ohranjeno v `report/report.md:266-267`;
- moč inženirskih virov je ocenjena pošteno (»Googlova izkušnja, ne raziskava«);
- poglavje o mejah analogije je resno;
- priporočilo 7 v okviru, da so datumi začetka uporabe vezani na uveljavitev, je konkretna in
  preverljiva lekcija iz dejanskih napak ZIURS.

Treba pa je dodati kompromis: davčni predpisi pogosto potrebujejo poravnavo z davčnim letom.

---

## 4. Pristranskosti (naloga, 19. poglavje)

### 4.1 Confirmation bias

Hipoteze naloge so večinoma zastavljene kritično do zakona. Pregled hipotez (`report/hypothesis-review.md`)
ima lestvico ocen brez izida »ovržena«. Sedem od desetih hipotez je »podprtih« v neki obliki.

Za tri od teh je potrditev šibkejša, kot kaže ocena:
- **H1.** Hipoteza nima merljive opredelitve »preboja« (`:51-52`), zato ni ovrgljiva. Primernejša ocena
  je »ni preizkusljiva brez vnaprej določenega merila«.
- **H4.** Potrjena je skoraj po aritmetiki (1.3).
- **H7.** Opira se na analogijo, ne na merjenje.

Pri H1 je kot dokaz »Za« navedeno opozorilo ZPS, da zakon ni interventne narave (`:42-43`). To je
non sequitur: ali je zakon interventen, nima zveze s tem, ali je razvojni preboj. Pri H2 je kot dokaz
»Za« navedeno, da ista interesna skupina podpira en ukrep in nasprotuje drugemu (`:66-67`). To kaže
raznolike preference, ne nekoherentnosti strategije. Pravna ločljivost (`:60-62`) prav tako ni merilo
strateške koherentnosti.

Sinteza na več mestih kaže tudi nasprotno, poštena je do zagovornikov:
- seznam »findings favour the proposers« (`:17-22`);
- H3 »Proti«;
- H8 »Proti».

Pristranskost potrditve je torej v izbiri meril, ne v zamolčanju dokazov.

### 4.2 Selection bias

Viri so večinoma iz zakonodajnega spisa in uradnih ustanov. Nasprotniki so v registru stališč močno
zastopani, glavne delodajalske organizacije in gradivo zagovornikov pa ne. Sinteza to v omejitvah
pove, vendar ocene hipotez in seznam argumentov ostanejo, kot da vzorec ne vpliva nanje.

Ena vrzel je v zajetem viru in ni navedena kot manjkajoča. Predlog zakona v obrazložitvi primerja
kapico z ureditvijo v Avstriji, Nemčiji in na Češkem (strojno prepoznano besedilo
`data/derived/ocr/dz-15x-232cf9f433bc-1.txt`, okoli vrstic 1195–1235; stran ob sliki ni preverjena).
Te primerjave v sintezi ni. Bralec tako ne izve, da so kapice na osnovo prispevkov v sosednjih
državah po navedbi predlagateljev običajne. Ne izve niti razlike, ki je za presojo bistvena. Po
navedbi predloga se avstrijska kapica letno usklajuje z rastjo plač, kapica v ZIURS pa je nominalna.
*Sled:* v Avstriji in Nemčiji je kapica praviloma povezana tudi z mejo pravic. To je treba preveriti v
MISSOC ali v nacionalnih virih.

Pristranskost odkrivanja pri napakah je opisana v 3.4.

### 4.3 Politična pristranskost virov

Glasovi proti zakonu so večinoma stranke v sporu ali institucije s političnim položajem:
- sindikalne centrale, ki so hkrati pobudnice referenduma in vlagateljice zahteve pri Ustavnem
  sodišču;
- interesna skupina delojemalcev;
- vlada, ki je opravljala tekoče posle.

To so legitimni viri, ne pa nevtralni. Sinteza jih v 12. poglavju poročila navaja enako kot Fiskalni
svet in ZPS (`report/report.md:304`). Strokovni glasovi so ZPS, Fiskalni svet in UMAR, ki je strokovno
neodvisen, a vladna služba (`evidence/development-baseline.md`).

`report/report.md:304` pravi, da je opozorila »večina ni upoštevana«. To drži za Vlado. Za ZPS pa
`evidence/amendment-tracing.md` kaže drugače:
- obrazložitve amandmajev se pri 15 členih sklicujejo na mnenje ZPS;
- od petih izsledenih pripomb ZPS so bile tri v celoti ali deloma upoštevane.

Dejstvo v prid predlagateljem je tako v dokazu, v sintezi pa ga ni. Ni ga niti podatka, da je odbor
pred obstrukcijo opozicije razpravljal slabih pet ur (`evidence/timeline.md`). To je točka A4
prejšnjega pregleda, ki jo sinteza znova izpusti.

Neenaka merila se vidijo tudi v oznakah. Argumenti za zakon so označeni kot navedbe (»po navedbi
predlagateljev«, `report/report.md:296`). Sporni argumenti proti zakonu so zapisani kot dejstva:
- »socialni dialog ni bil izveden«;
- »Ustavno sodišče je ugotovilo ogrožanje pravice do referenduma« (glej 2.1 in 2.3).

### 4.4 Neupravičeno posploševanje

**Mobilnost visoko plačanih.** `report/executive-summary.md:67` pravi: »tuji visoko plačani strokovnjaki
se po raziskavah močno odzivajo na davke«. Študije pa merijo nogometaše, dansko shemo za tujce in
izumitelje. Merijo davek na dohodek, ne prispevkov s povezavo s pravicami (`evidence/cap-study.md`,
»Prenos na Slovenijo je negotov«). Poročilo je previdnejše, povzetek ne.

**Zaključni sklepi.** Iz ene odločbe in enega zakona sinteza izpelje splošno pravilo za vse vlade
(okvir v 14. poglavju), brez primerjave z drugimi omnibus zakoni. To manjkajočo primerjavo sama navaja
pri H6 in H8.

### 4.5 Zamenjava korelacije z vzročnostjo

Glavni primer je naslov v povzetku o napakah, ki se skrijejo v hitrem in obsežnem zakonu (3.4).

Primerjava trajanja postopka je pravilno opisna (»bližje nujnim postopkom; vzorec je majhen«).
Povzetek (`report/executive-summary.md:40-42`) pa izpusti oba pridržka iz `evidence/timeline.md`:
- vzorec je majhen in so dolgi postopki zaradi cenzure podzastopani;
- ZIURS spreminja deset zakonov.

V povzetku je tudi napaka v vrstnem redu (`:42-43`): »Mnenji Vlade in Zakonodajno-pravne službe sta
prišli dan pred sejo odbora oziroma na dan seje«. Po `evidence/timeline.md` je mnenje ZPS z dne 6. 5.,
torej dan pred sejo, mnenje Vlade pa z dne 7. 5., torej na dan seje. Poročilo (`report/report.md:117`)
pravi, da je bilo mnenje Vlade »staro nekaj ur«. Ura prejema pa po `evidence/timeline.md` ni znana.

### 4.6 Omejitve mednarodnih primerjav

Sinteza mednarodnih primerjav skoraj nima. Viri OECD, EK, Beneške komisije in IMF manjkajo, kar je
navedeno.

Kjer primerjave so, so napete:
- študije mobilnosti (4.4);
- splošno merilo za omnibus brez primerjave s single-subject rules. *Sled:* izkušnje ameriških zveznih
  držav kažejo, da ta pravila prinašajo obsežno sodno presojo, kaj je »en predmet«. Zajeti vir
  `lit-florida-constitution` v sintezi ni uporabljen.

Najpomembnejša manjkajoča primerjava, kapice v drugih državah, je že v zajetem predlogu (4.2).

### 4.7 Pretirana uporaba inženirskih analogij

**Kje je analogija uporabljena dobro.** Poročilo je v 10. poglavju zgledno previdno. Analogijo ločuje
na prenosljivo (granularnost odločitve, disciplina nujnih sprememb, spremljanje) in neprenosljivo
(testiranje, umik).

**Kje je pretirana.**
- **Naslov poročila.** »Država ni development branch« je delovni naslov eseja (rezultat I). Kot naslov
  raziskovalnega poročila postavlja inženirsko metaforo pred vsebino.
- **Ločljivost kot modularnost.** Pravna ločljivost je predstavljena kot modularnost, čeprav je
  sklopljenost prek blagajne in vedenja najmočnejša (3.1).
- **Napake v velikih spremembah.** Inženirska trditev, da velike spremembe skrijejo napake, je v
  povzetku prenesena na zakon brez dokaza (3.4).
- **Ocene povratnosti.** Ocene »lahka/srednja/težka« so presoje agentov brez pravne metode. V
  `report/report.md:265` nastopijo kot številka (»8 členov kot težko povratne«), ki deluje bolj
  izmerjeno, kot je.

---

## 5. Kaj zdrži

- **Sledljivost.** Številke se dajo izslediti do registra in vira. Kjer je bilo preverjeno (zneski
  Fiskalnega sveta, časovnica, 36.–61. točka odločbe), se ujemajo.
- **Predlog in zakon.** Ločevanje predloga in sprejetega besedila je dosledno, kot zahteva naloga.
- **Združitev in hkratnost.** Razlikovanje je pravilno in pomembno. Je najbolj izvirni prispevek
  inženirskega dela.
- **Merilo sodišča.** Merilo iz 59. točke je povzeto dvostransko: omnibus kot izjema in polje proste
  presoje zakonodajalca.
- **Brez lastne simulacije.** Odpoved lastni simulaciji je pravilna. Tako ne nastane navidezna
  natančnost.
- **Kapica.** Analiza kapice pošteno pove, česa podatki ne povedo: števila upravičencev po poklicih.
- **Okvir.** Okvir v 14. poglavju ne predstavlja obstoječih praks kot novih. Novost postavlja v
  zavezujočnost in enako uporabo, kar je skladno z nalogo.
- **Brez priporočila.** Poročilo ne priporoča odločitve na referendumu.
- **Ugovor zoper G.** Alternativna arhitektura navede najmočnejši ugovor zoper samo sebe, paket kot
  pogoj kompromisa. Svoj sklep o izidu ločenih glasovanj označi kot nepreverljiv.

Večina težav iz tega pregleda je napak povzemanja. Pridržki so v dokazu, v sintezi pa se izgubijo.
Največ jih je v povzetku. Težave niso v izmišljenih podatkih.

---

## 6. Priporočeni popravki

| # | datoteka in mesto | odlomek | težava | popravek | resnost |
| --- | --- | --- | --- | --- | --- |
| 1 | `report/report.md:209-210`, `:293`; `report/executive-summary.md:66`; `report/hypothesis-review.md:24`, `:110-111` | »kapica zmanjša prispevke nad točko, kjer pravice ne rastejo več« | izgubljen pridržek iz `cap-study.md`. Po 30. členu ZPIZ-2 (ZPIZ-2O) je najvišja pokojninska osnova neto-ekvivalent. Če je povprečna stopnja davkov in prispevkov nad približno 31 %, kapica pri 7.500 EUR bruto zniža pravice. | Trditev umakniti ali označiti kot odprto. V `cap-study.md` dodati izpeljavo iz 30. in 36. člena ter zajeti ministrov podatek o povprečni stopnji. V `report.md:375-377` A1 ne šteti za popravljeno. | visoka |
| 2 | `report/report.md:239`; `report/executive-summary.md:81-83` | »devet manjših zakonov, ki bi lahko šli skozi isto sejo«; »ki pravno ne potrebujejo drug drugega« | v nasprotju z `alternative-architecture.md:60-63`; izpuščen pridržek »30 pregledanih parov« in »ločljivo ni samostojno« | »Trije bi lahko šli skozi isto sejo; kapica potrebuje usklajene spremembe zakonov o socialnih zavarovanjih, pokojninski del socialni dialog.« Ohraniti obseg pregleda (30 od 91 parov). | visoka |
| 3 | `report/executive-summary.md:84-86` | »Pri hitrem in obsežnem zakonu se napake lažje skrijejo.« | vzročna trditev, ki ji H6 (`hypothesis-review.md:151-153`) izrecno nasprotuje; pristranskost odkrivanja | Preoblikovati v opis: »Raziskava je našla … Ali jih je povzročila združitev, ni dokazano; nekatere je povzročil referendumski zamik. Drugih zakonov nismo pregledali enako.« Tudi »napake« → »opažanja«, razen 41. člena. | visoka |
| 4 | `report/alternative-architecture.md:43`, `:47`, `:75` | zakon 2 »izvzet (prispevki)« z ZPIZ-2/ZZVZZ; zakon 6 »dopusten, razen 33. člena«; »ločeni referendumi« le kot korist | krši lastno načelo 2 (38. in 53. točka odločbe); enostranska primerjava | 33. člen v samostojen zakon; kapico razdeliti na zakon o ZPSV in usklajen zakon o osnovah za pravice z istim dnem uveljavitve. V tabelo dodati stroške več referendumov in korist enoletne omejitve le za zavrnjeno vsebino (64. točka). | visoka |
| 5 | `report/report.md:300-306` | »socialni dialog ni bil izveden«; »večina ni upoštevana«; »US je ugotovilo ogrožanje pravice do referenduma« | sporne trditve proti zakonu zapisane kot dejstva, trditve za zakon kot navedbe; izpuščeno upoštevanje ZPS (15 obrazložitev, 3 od 5 pripomb) in petih ur razprave; ogrožanje je US pripisalo sklepu DZ (61. točka), ne zakonu | Enaka oznaka za obe strani. Socialni dialog kot sporna navedba. Ločiti Vlado od ZPS. »Dilema je nastala zaradi omnibus tehnike (59. točka); pravico je ogrozil sklep DZ (61. točka).« Dodati upoštevane pripombe ZPS. | visoka |
| 6 | `report/hypothesis-review.md:144` | »združitev vsebin ogrozila pravico do referenduma« | sodišče je ogrožanje pripisalo sklepu | Kot v 5. | srednja |
| 7 | `report/hypothesis-review.md:94-96`, `:85-86`; `report/report.md:67-76` | H3 »razvojni učinki manjši od stroška«; primanjkljaj s KP26 | samofinanciranje ni merilo sorazmernosti; KP26 ni strošek ZIURS; primerjava alternativ pri enakem strošku (naloga, 6. poglavje) manjka in ni navedena med omejitvami | Merilo preimenovati v »ni samofinanciranja«. Alineo o KP26 premakniti v kontekst. V omejitve dodati manjkajočo primerjavo alternativ in oportunitetni strošek. | srednja |
| 8 | `report/hypothesis-review.md:118`; `report/report.md:317` | H4 »podprta« | potrditev je skoraj aritmetična in ne preizkusi deklariranega cilja (rep porazdelitve) | Pripisati, da potrditev H4 ne zavrne cilja predlagateljev; ta je neodločen, dokler ni števil upravičencev. | srednja |
| 9 | `report/hypothesis-review.md:42-43`, `:66-67`, `:51-52` | ZPS o »interventnosti« kot dokaz za H1; stališča skupin kot dokaz za H2 | non sequitur; H1 brez merila ni ovrgljiva | Alineo pri H1 odstraniti. Pri H2 preoblikovati. H1 oceniti kot »ni preizkusljiva brez vnaprejšnjega merila« ali merilo določiti. | srednja |
| 10 | `report/report.md:166-168` | »samofinanciranja pa ne bi bilo« | v dokazu označeno kot nepreverjen lastni sklep; ne velja nujno za posamezne ukrepe (multiplikator −3,3 pri kapitalskih davkih) | Dodati »lastni sklep, za paket kot celoto, ni preverjen z izračunom«. | srednja |
| 11 | `report/executive-summary.md:48-50`, `:52-54` | »neposredni strošek za leto 2027 … 1,2 milijarde«; »manj kot polovico« | izpuščeno: vsota ni trajni letni strošek; predlagatelji so ocenjevali drug predmet in leto; SVAR kaže padec BDP | Dodati oba pridržka v en stavek. »Po vseh izračunih povrne le del« → »v povprečju simulacij«. | srednja |
| 12 | `report/executive-summary.md:42-43` | »Mnenji Vlade in ZPS sta prišli dan pred sejo oziroma na dan seje«; »Sindikati in Državni svet so trdili« | zamenjan vrstni red; Državni svet ni trdil, veto je zavrnil | »Mnenje ZPS dan pred sejo, mnenje Vlade na dan seje«; »interesna skupina delojemalcev v Državnem svetu«. | srednja |
| 13 | `report/executive-summary.md:35-36` | »Začasna neuporaba novega zakona o gostinstvu in s tem omejitev kratkoročnega oddajanja« | stavek se lahko bere, kot da zakon kratkoročno oddajanje omeji; v resnici začasno odpravi omejitve ZGos-1 (`development-baseline.md`) | »… in s tem začasna odprava omejitev kratkoročnega oddajanja iz ZGos-1«. | srednja |
| 14 | `report/executive-summary.md:67`; `report/report.md:211` | »tuji visoko plačani strokovnjaki se po raziskavah močno odzivajo na davke« | posplošitev z nogometašev, izumiteljev in danske sheme ter z dohodnine na prispevke | Navesti, katere skupine in katere dajatve študije merijo. | srednja |
| 15 | `report/report.md:337-338`, `:361` | okvir, točka 1 »zakaj so deli neločljivi«; odgovor 4 »Pravno ne« | ožje od merila US (»istovrstnost …, neločljiva povezanost itd.«; 35. točka združi davčne zakone) | Navesti celotno merilo; povedati, kje ga okvir zaostruje. Odgovor 4: »Davčni del morda (istovrstnost); med ostalimi sklopi v pregledanem obsegu ne.« | srednja |
| 16 | `report/report.md:147-149`, `:304` | Vlada kot opozarjajoči glas | brez konteksta vlade, ki je opravljala tekoče posle (A5 se vrne) | Dodati kontekst iz `timeline.md` in povedati, katere trditve Vlade so neodvisno potrjene (kapica: Fiskalni svet). | srednja |
| 17 | `report/report.md:258-270`; `alternative-architecture.md` | »Umik ni povrnitev« | manjka enoletna omejitev po 25. členu ZRLI (odločba, 64. točka) kot pravna omejitev povratnosti | Dodati v 10. poglavje in v primerjavo arhitektur. | srednja |
| 18 | `report/report.md:198-212`; `report/report.md:67-76` | kapica brez mednarodne primerjave | predlog primerja kapico z Avstrijo, Nemčijo in Češko (zajeto, OCR); indeksacija proti nominalnemu pragu ni obravnavana | Preveriti stran ob sliki, vnesti v register in v poročilo z razliko v indeksaciji. Drugače navesti kot manjkajoče. | srednja |
| 19 | `report/report.md:261-263`; `report/executive-summary.md:88-89` | delni preizkus »trči ob načelo enakega obravnavanja« | prestrogo; postopnost po času in parametrih enakosti ne krši | Dodati postopno uvajanje (indeksacija, stopnjevanje) kot pravni analog progressive delivery. | nizka |
| 20 | `report/report.md:64-65`, `:133-134`, `:327`, `:29`; `report/hypothesis-review.md:124-128`, `:164` | »preveril neodvisni pregled«; »dvakrat opozorjen«; ReNDej »zahteva«; »Defects«; imena prvopodpisanih in »ukrep koalicijske pogodbe«; »zakon nima določbe o vrednotenju« | pregled je bil agentni in je zajel dokaz, ne sinteze; drugo opozorilo je bilo po sprejetju; resolucija ne zavezuje; opažanja niso ugotovljene napake; imena za H5 niso relevantna; KP26 predvideva 2,5-kratnik povprečne plače, ZIURS nominalni znesek; izpuščen pridržek »treba preveriti« | Popraviti besedilo: »agentni pregled dokaza«; »enkrat pred sprejetjem, drugič pred sklepom o nedopustnosti«; »priporoča«; »opažanja«; imena izpustiti; »podoben ukrep iz KP26 z drugačnim parametrom«; vrniti »treba preveriti«. | nizka |

---

## Odziv raziskave (30. 11. 2026)

| # | odziv |
| --- | --- |
| 1 | popravljeno: najvišja pokojninska osnova je neto vrednost (30. člen ZPIZ-2 v besedilu ZPIZ-2O, preverjeno v zajetem Uradnem listu); ali kapica zniža pravice, je odprto v vseh dokumentih |
| 2 | popravljeno: trije zakoni bi lahko šli skozi isto sejo, drugi zahtevajo usklajevanje; dodana pridržka o obsegu pregleda in samozadostnosti |
| 3 | popravljeno: v povzetku ni več vzročne trditve |
| 4 | popravljeno: kapica ločena od usklajenih sprememb osnov za pravice (2a, 2b), 33. člen ločen (6a, 6b); enoletna prepoved po 25. členu ZRLI dodana v primerjavo |
| 5, 6 | popravljeno: enako označevanje trditev za in proti; upoštevane pripombe ZPS; ogrožanje pravice do referenduma pripisano sklepu DZ |
| 7 | popravljeno: samofinanciranje ni merilo sorazmernosti; KP26 kot kontekst; manjkajoča primerjava pri enakem strošku navedena |
| 8 | popravljeno: potrditev H4 ne preizkusi cilja predlagateljev |
| 9 | delno: alinea o ZPS pri H1 odstranjena, H2 preoblikovana; H1 ostaja z opozorilom, da »razvojni preboj« ni merljivo opredeljen |
| 10, 11, 12, 13, 14 | popravljeno |
| 15 | popravljeno: celotno merilo US v okviru in odgovoru 4 |
| 16 | popravljeno: kontekst vlade, ki je opravljala tekoče posle |
| 17 | popravljeno: enoletna prepoved v 10. poglavju in v primerjavi arhitektur |
| 18 | popravljeno: primerjava iz predloga (str. 20) preverjena ob sliki in dodana v `cap-study.md` kot navedba predlagateljev, z razlikami v usklajevanju in obsegu |
| 19 | popravljeno: pravni analogi postopnega uvajanja |
| 20 | popravljeno, razen imen v H5, ki so odstranjena |

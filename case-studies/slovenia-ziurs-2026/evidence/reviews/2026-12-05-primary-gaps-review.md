# Ločeni pregled primarnih dopolnitev, 5. december 2026

## Obseg in namen

Proporcionalni agentski pregled preverja pet novih evidenc: `housing-needs-primary.md`,
`migrant-education-primary.md`, `imd-primary-check.md`, `income-tax-primary.md` in
`ahk-investment-primary.md`; pripadajoča aritmetična skripta ter vidne spremembe povezav
v evidencah Dela, LinkedIna in Razvojnika. Tveganja so zamenjava populacije, preširoko
zapiranje vprašanj, zamenjava podobnih primarnih virov in objava lokalnih prepisov tabel.
To ni pregled vseh sočasnih sprememb repozitorija ali potrdilo pravne dopustnosti objave.

Neodvisno so bile pregledane slike stanovanjskega poročila na straneh 2, 6, 7, 35, 41
in 43; CReAM 22–23; IMD 67, 84, 147 in 166; FURS 36; MF PDF 4 (tiskana 3);
AHK 2, 12, 23 in 25. Pregledani sta kodi `housing-needs-check.mjs` in
`income-tax-primary-check.mjs`; oba zagona sta uspešno preverila hash in aritmetične
trditve. To ne pomeni preverbe celotnih publikacij ali ponovitve iz mikropodatkov.

## Ugotovitve in zahtevani odzivi

| Vprašanje | Ugotovitev | Odziv |
| --- | --- | --- |
| Zasebni prepisi v javni kodi | Prva različica stanovanjskega skripta vsebuje celotne regionalne stolpce; dohodninski skript vsebuje razredne stolpce FURS in MF. Vsi trije viri so v registru pravic razreda 3. Prepis tabel ne postane izvirna programska koda zaradi zapisa v polje JavaScript. | Pred objavo odstraniti izvorne matrike iz javnih skriptov. Vhodi in izpeljane tabele naj ostanejo v `data/local/`; javna koda naj jih pridobi iz zajetih PDF brez omrežja oziroma prebere preverjen lokalni vhod. Ohraniti preverbo hasha, lokatorje, kontrolne vsote in izvirno aritmetiko. |
| Predznak stanovanjskega primanjkljaja | Tabela 3.2 na str. 43 prikazuje negativni stopnji primanjkljaja. Začetni HN12 in polji z imenom »printed« sta prikazali pozitivni vrednosti brez oznake absolutne velikosti. Ugotovljeno neskladje velikosti stopnje ostane veljavno. | Ohraniti izvirne predznake ali izrecno označiti preračun v absolutne velikosti, v evidenci in izhodu skripta. Ne spreminjati prikaza vira molče. |
| Stanovanjske potrebe | Poročilo res določa neodziv kot odsotnost potrebe, dopušča različne metode občinskih ocen ter loči obstoječi fond, dodatne potrebe in projekte. Omejena razrešitev DBP22 je utemeljena. | Ohraniti navedene omejitve. Seznam projektov ni že izvedena gradnja, preostala vrzel pa je pogojna. Notranja regionalna neskladja ne dovoljujejo ugibanja popravljene populacije. |
| CReAM | Sliki potrjujeta državo rojstva, starostni obseg, slovenske vrednosti in različen obseg agregata EU27 ter izbora držav. Portugalska je v tabeli, ne v seznamu. | Popravek državljanstva in odstotnih točk je utemeljen. Ne prevzeti razvrstitve vseh članic ali sklepov o novih prihodih in davčni vzročnosti. Osnovni Eurostatov izračun ostaja neponovljen. |
| IMD | Skupni rang in retrospektivna serija se ujemata. Širši trg dela in posamezni anketni kazalnik sta ločena. | Podpreti omejeni številčni del LI-B03; rang 68 posameznega kazalnika ohraniti odprt. Ne uporabiti ranga kot absolutne mere razvoja ali dokaza politike, ki ga je povzročila. |
| FURS proti MF | FURS tabela 13 podpira preverjene zaokrožitve. MF izrecno pojasni drugačno administrativno zajetje. Različni imenovalci dohodka in davčne osnove so pravilno ločeni. | Ne nadomestiti enega vira z drugim. Natančni prag skupine, ki plača polovico dohodnine, in sestava prvega razreda ostaneta odprta; ujemanje številk ne dokazuje, kateri dokument je avtor dejansko uporabil. |
| AHK | Celotno vprašanje zajema razmišljanje o regionalnem sedežu ali delu dejavnosti. Alternativna lokacija je odgovor na drugo, filtrirano vprašanje o ponovni izbiri investicijske lokacije. | Ohraniti AHK-07 tudi pri nadaljnji uporabi Razvojnikovega B01: deleži destinacij niso neposredna razdelitev skupine, ki razmišlja o selitvi. Skupni vzorec ni potrjen imenovalec vsakega vprašanja; reprezentativnost in primerljivost let nista neodvisno dokazani. |

Prvi dve zahtevi sta bili izvedeni in ponovno preverjeni: javna skripta zdaj iz hash-preverjenih
PDF brez omrežja izluščita potrebne tabele s Popplerjem; polnih vhodnih matrik v kodi ni več.
Izvlečki in rezultati ostanejo lokalni. HN12 in diagnostični izhod ohranita negativne predznake.
Ponovni zagoni z dokumentiranim Popplerjem na poti PATH uspejo in ohranijo preverjene rezultate.
Privzeta pregledovalčeva seja Popplerja na poti ni imela; skripta sta v tem primeru pravilno
zavrnila izvajanje, ne uporabila drugega izluščevalnika. Popravki drugih evidenc in objavni
pregledi ostanejo odgovornost integracije; ta zapis ne potrjuje izvedbe še nevidenih sprememb.
Razen navedenih vprašanj v pregledanem obsegu ni bila
ugotovljena materialna napaka, ki bi zahtevala zavrnitev novih omejenih primarnih pripisov.

## English abstract

The bounded review supports the new attribution and population distinctions. It does
not validate complete reports, underlying microdata, causal effects or all concurrent
repository changes. Two fixes were requested before publication: keep restricted source
table transcriptions out of public code, and preserve or explicitly normalise the signs
of housing-deficit rates. Both fixes were inspected and the revised offline PDF parsers
passed with the documented Poppler on PATH. AHK's alternative-destination question must remain separate
from its relocation-consideration question. Both arithmetic scripts passed their checks;
this does not establish publication rights or resolve the remaining source limitations.

## Nadaljnji integracijski pregled

To je pregled istega izvajalca po vključitvi dodatnih zapisov, **ne nov neodvisni
pregled**. Nadaljnji sveži agentski pregled ni bil na voljo zaradi omejitve niti.
Preverjene so bile meje naslednjih sklepov:

- ZIPRS in devetmesečni presežek DO nista dokaz nadomestila izpada ZIURS;
  ločeni blagajni se ne pobotata. Ponovljenih je šest bilančnih identitet.
- Računovodski pravilnik ni dokaz dejanskih marž. Izvirna določba in novela
  imata ločena časovna in institucionalna področja.
- Ministrski predlog potrdi datirane številke ZZZS, a vključuje dodatne ambulante.
  Ob sliki PDF 2 so preverjeni datum, števila, vključitev ambulant in starostni
  obseg ginekologije. Metapodatek datuma DOCX je izrecno popravljen v ZAR13.
- Število slovenskih startupov v bazi ni imenovalec vseh podjetij slovenskih
  ustanoviteljev po svetu; deleža 80 % ni mogoče ne potrditi ne ovreči s to bazo.
- Pogojni mejni neto ni povprečna davčna obremenitev. Nominalna rast izdatkov
  ni dokaz neučinkovitosti; avtorjevo nenavedeno obdobje ni naknadno izmišljeno.
- OECD PDF 23 je ponovno vizualno preverjen: časi so v slovenskem odstavku.
  Popravljena sta starejši zapis in angleški povzetek. Leto in sodna populacija
  nista ugotovljena. Renerjev PDF 10/13 je vizualno preverjen; račun ponovi
  eksplicitne predpostavke, ne izvedljivosti ali neto proračunskega prihranka.
- Eurostatova neposredna ponovitev pokaže napačno kodo v poročilu, hkrati pa
  potrdi slovenske številke. Manjkajoča Malta prepreči popoln rang EU27.
- Standardni rentni račun je označen kot izbrana konvencija; neuspešna ponovitev
  ni dokaz o avtorjevi neznani formuli. Omejitev INR je vplačilna omejitev,
  ne zgornja meja donosa ali vrednosti računa. Vsi trije konkretni scenariji
  presežejo opisano skupno omejitev vplačil.

Skupni testi orodij: 31 uspešnih. Pin nespremenjen. Preverba zajemov je brez
hash-razlik pri prisotnih datotekah; ena prejšnja zasebna datoteka ostaja odsotna.
Zasebne izpeljave niso vključene v javni izvoz za REUSE. Pregled osebnih podatkov
pri javnih virih označi tri generične zakonske izraze o naslovu prebivališča,
ne dejanskih zasebnih naslovov. Beli prostor v nespremenljivih HTML zajemih se
ohrani; pregled razlik za izvirne datoteke raziskave je ločen.

**English update.** The integration review preserves fund, population, temporal
and modelling boundaries and corrects the earlier OECD attribution. Direct
Eurostat replication confirms the Slovenian attainment values while identifying
a dataset-code mismatch. The INR check distinguishes deposit limits from account
values. This is a same-agent integration check, not an additional independent audit.

Zaključna preverba javnega izvoza: REUSE 3.3 uspešno, 1147/1147 datotek z
licenčnimi in avtorskimi oznakami, brez napak. To ni pravna odobritev vsebine.
Končni manifest: 500 vrstic, 496 prisotnih pravilnih datotek, ena predhodna
zasebna odsotna, tri zgodovinsko neuspešna pridobivanja. ZZZS, migracijski,
Renerjev in dopolnilni scenarijski izhodi so ob ponovljenih zagonih bajtno enaki;
prejšnji dve primarni PDF preverbi in LinkedIn račun sta prav tako ponovljena.
Pregled razlik izvirnih raziskovalnih datotek in preverba pina sta uspešna.

## Ponovni pregled sinteze in hipotez

Tveganje tega pregleda je izguba omejitev pri prenosu atomskih zapisov v poročilo.
Sveži kontekst (`hypothesis_adversarial`) je pregledal povezave med decembrskimi
registri in H1–H10 ter nato novi osnutek sinteze; ni neodvisno preverjal slik ali
aritmetike. Kategorij ocen ni predlagal spreminjati. Popravki so vključeni:

- H9 zdaj razlikuje modele s pozitivnim BDP od negativnega SVAR, začasni blažilnik
  od trajnega vira in neznano razpoložljivost presežka od trditve, da ga ni mogoče uporabiti.
- H10 izrecno datira obe anketi AHK, ne IMD; ohrani regionalni sedež ali del dejavnosti,
  ne realiziranega odhoda. Nasprotna evidenca AHK o stabilnem okolju ostane vidna.
- Stanovanjska povezava je lastni sklep, ne izmerjen učinek ZIURS. U-I-79/25 dopušča
  druge utemeljene rešitve; računovodska pravila niso meritve dejanskih presežkov.
- Pridobljeni IMD rang ne zapre vprašanja pokritosti odgovorov. AHK 2025 potrdi
  vprašanje in okvir vzorca, ne panela ali imenovalcev postavk.

Šest dodatnih zasebnih zajemov in šest novih atomskih zapisov; javni korpus virov
se ni povečal. Preverba: 506 manifestnih vrstic, 502 prisotni hash-pravilni datoteki,
ena predhodna zasebna odsotna, tri zgodovinsko neuspešna pridobivanja, nič drugih
problemov. Pin nespremenjen; pregled osebnih podatkov: 184 javnih virov, isti trije
generični zakonski izrazi, ne osebni naslovi. Orodja in računske metode niso spremenjeni.

Zaključna preverba te dopolnitve: relativne povezave v spremenjenih Markdown datotekah razrešene; diff brez napak; javni izolirani izvoz REUSE 3.3 uspešen, 1147/1147 datotek. Zasebni viri niso montirani v preverjevalnik.

## Nadaljnji primarni viri: davčni prehodi, likvidnost in razvojna merila

5. december: pregled v svežem kontekstu (isti ločeni pregledovalec, brez urejanja datotek) je pregledal TAXC/STF ter nato DDP/TRP/OECDPT in računsko skripto. Potrjenih številčnih napak ni našel; naslednje omejitve so vključene:

- STF loči posredno navedene odgovore FURS od ministrskega registra; anketa ne vzpostavi reprezentativne poklicne sestave.
- U-I-158/24 presoja izpodbijani režim, ne vseh poznejših sprememb ZPZR.
- OECD trust pomeni visoko ali zmerno visoko zaupanje; nespremenjena vlada in rast zaupanja sodiščem ostaneta nasprotna evidenca.
- Digitalne veščine imajo omejitev 16–74 let in so približek iz aktivnosti; ta opredelitev je naknadno pridobljena neposredno pri Eurostatu.
- Izračunani rangi so lastni analitični sklepi, vsi selektorji eksplicitni; starejši imajo slabši relativni rang, vendar ostanejo pod povprečno prikrajšanostjo EU.
- OECD opozarja tudi na preširoke posebne režime in spodbude za prehod v standardni sistem. Odsotnost številčne ocene ne ovrže kvalitativnega argumenta o administrativnih bremenih.

Naknadni neposredni preverbi IKT in zgodovine SMSD ter dveh tabel Eurobarometra je opravil glavni raziskovalec, ne ločeni pregledovalec. Kategorije H1–H10 niso spremenjene. Izračun ponovljen z identičnimi bajti; 31 testov orodij uspešnih, pin nespremenjen.

Zaključna preverba: 533 manifestnih vrstic, 525 prisotnih pravilnih datotek, ena stara zasebna odsotna, nič drugih hash-problemov. Pregled 193 javnih virov najde iste tri generične zakonske izraze, ne zasebnih naslovov. REUSE 3.3: 1162/1162; 169 relativnih povezav razrešenih. Avtorski diff je čist; izvirni HTML vsebuje izdajateljev whitespace, ki zaradi nespremenljivosti zajema ni popravljen.

## Zaprtje indeksa zaupanja in ponovni pregled arhiva

Razširjena preverba vseh osemnajstih Eurobarometrovih tabel in IMD lestvice zapre EU del TRP06. Šest zapisov TRP10–15 potrdi aritmetiko indeksa in razkrije napačno izločitev Belgije. Ločeni pregledovalec je preveril skripto in zahteval preverbo hasha vira imen držav ter izrecni varovali za popolnost povezovanja; vključeno. Rekonstrukcija brez Belgije ni dokaz avtorjeve dejanske implementacije. Povprečje deležev ni delež ljudi s splošnim zaupanjem, IMD pa vsebuje anketne komponente. Kategorija H10 ostaja enaka.

| ID | Vrsta | Vir / lokator | Preverba | Meja |
|---|---|---|---|---|
| RAR-LATE01 | verified fact | `news-rtv-arhiv-20261205-later`, href povezave v referendumsko rubriko | Poznejši zajem prve arhivske strani vsebuje dvajset povezav na članke; vsi ID so že v manifestu. | Ni nova vsebinska preverba vseh člankov in ni dokaz odsotnosti sprememb telesa člankov. |
| OZS-RETRY01 | open question | `ozs-demands-2014-original-unavailable` | Prvotni URL knjižice, najden v bibliografiji, vrne 404; vrzel izvirnika 2014 ostane. | Nova sled ni pridobljen dokument. Ciljno iskanje ni našlo izvirnih odgovorov FURS ali ločene analize ZPIZ. |

Izračun ponovljen z identičnimi bajti. Preverba virov: 535 vrstic, 526 prisotnih pravilnih datotek, ena stara zasebna odsotna, nič drugih problemov. Javni viri se v tem koraku niso spremenili.

Ponovitev RAR-LATE01 iz mape študije (Node 24.19.0, brez omrežja):

```javascript
const fs = require("node:fs");
const html = fs.readFileSync("sources/local/news-rtv-arhiv-20261205-later.html", "utf8");
const manifest = fs.readFileSync("sources/manifest.csv", "utf8");
const ids = [...new Set([...html.matchAll(/href="[^"?#]*\/referendum-o-intervencijskem-zakonu\/[^"?#]*\/(\d{6})"/g)].map(m => m[1]))];
console.log({ count: ids.length, missing: ids.filter(id => !manifest.includes("/" + id)) });
```

Končni javni izvoz REUSE 3.3: 1163/1163 datotek; povezave in avtorski diff brez napak.

### Širši pregled arhiva in neodvisna kontrola

MPH01–18 in IR-ARC-01–07 je neodvisni agent pregledal proti zajetim virom.
Popravljene so bile štiri formulacije: deleži **sami** ne določijo neto toka;
minimalna plača ima tudi spremembo obravnave dodatkov; opazovani dolg ni
samodejno modelna osnova; gospodinjski članek ni več označen zgolj kot kandidat.
Ni bila ugotovljena materialna številčna napaka. Ohranili smo pravilno označbo
izobrazbenega leta v Razvojnikovem članku ter razliko med neto spremembo deleža
in vrednostjo storitev. Pregled je agentski in omejen, ne zunanja strokovna recenzija.

Drugi neodvisni agentski pregled je ponovil IMD in OECD izračune ter preveril TRP16–21 in IR-ARC-08–22. Vključene so zahteve po preverjenem Poppler orodju, označitvi lastnih opisnih izračunov, pogodbenih razlogih po 105.–106. členu SZ-1 ter javni mreži in času odobritve ZZZS. Po tem pregledu je bil dodatno pridobljen EUROGRADUATE: IR-ARC-23–26 ločijo kohortno in časovno primerjavo. Ta zadnji dodatek ni bil del drugega agentskega pregleda; primarne strani so vizualno preverjene.

Preverbe širšega pregleda: 551 vrstic, 542 prisotnih pravilnih datotek, ena stara zasebna odsotna, nič drugih problemov. Trije izračuni (IMD, zaupanje, arhiv/scenarija) ponovljeni z identičnimi bajti. 31 testov uspešnih, pin nespremenjen. Pregled 196 javnih virov ima tri že pojasnjene zadetke zakonske besedne zveze o naslovu prebivališča, ne zasebnih naslovov. REUSE 3.3 javnega izvoza: 1169/1169 datotek.

### Zadnja kontrola diplomantov in zgodovinskega protiprimera

Naknadni ločeni agentski pregled je preveril tudi IR-ARC-23–26, OMB01–04 in skript omnibus-scope-check; ni našel materialne napake. Tako je presežena zgornja navedba, da zadnji dodatek ni bil pregledan. Ohraniti je treba razliko med 2018–2022 urno primerjavo in mesečno primerjavo kohort; štiri države brez podatkov so opomba znotraj EG, ne izčrpen seznam odsotnih članic EU27. Skript je ponovljen z enakimi bajti; slikovna preverba prvih dveh strani obeh zakonov potrdi zaporedja. Kategorije hipotez ostanejo nespremenjene.

Wiley poskus je zabeležen kot HTTP 403, ne uspešen zajem. Končna preverba: 552 manifestnih vrstic, 542 pravilnih prisotnih datotek in ena stara zasebna odsotna, nič drugih problemov. REUSE 3.3: 1171/1171 javnih datotek. Lokalne povezave pregledanih spremenjenih Markdown dokumentov so razrešene; avtorski diff je brez napak presledkov. Zgodovinski pregled po vseh besedilih ostaja nedokončan: ozki protiprimer odgovori na številčno neprecedenčnost, ne na celotno porazdelitev širine ali operativno zahtevnost.

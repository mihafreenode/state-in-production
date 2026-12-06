# Razvojnik: pregled relevantnih objav leta 2026

**English abstract.** A bounded review of Razvojnik's homepage, current article index
and linked 2026 analyses covers fiscal alternatives, productivity, contribution caps,
pay-tax comparisons, housing and migration. These are relevant beyond the referendum,
but institutional authorship does not validate every underlying dataset or causal claim.
The cap comparison led to a national-source correction in our own Belgian classification.
The pay study discloses important scenario limitations and December corrections. This is
not a reproduction of every country calculation. A later inventory of the public yearly endpoint lists 91 posts;
selected relevant claims, not all claims, were checked. Eurostat shows Slovenia's gross debt falling from 47,221 to
46,315 million EUR between the first quarters of 2025 and 2026 (69.6 % to 64.8 % of GDP), counter-evidence to a
narrative of continuously rising debt (IR-ARC-05–07). Under SZ-1 non-payment is a statutory fault ground for
terminating a lease, after a warning and notice and, if needed, a court eviction order (IR-ARC-18–20).

## Obseg in razlog izbire

Pregled 5. decembra izhaja iz `razvojnik-home-20261205` in
`razvojnik-aktualno-20261205`. Namen je preprečiti, da bi referendum obravnavali brez
širših razvojnih možnosti ali da bi mnenje in simulacijo pomotoma uporabili kot meritev.
Zajeti so celotni izbrani članki in navedene priloge; ostanejo lokalni po
`terms-razvojnik-legal`. Pregled glavnih besedil ne zajema vseh slikovnih grafov,
zunanjih povezav ali vsake formule v vseh modelih.

| Sklop | Zajeti viri / vsebinski pregled | Kaj še ni potrjeno |
| --- | --- | --- |
| Fiskalna alternativa in produktivnost | `razvojnik-fiscal-alternative-20260922`, `razvojnik-fiscal-manual-202609`, `razvojnik-productivity-20260223`; [podrobni register](razvojnik-fiscal-alternatives.md) | Celotna reprodukcija scenarijev, izvedljivost omejitve izdatkov in primarne primerljive statistične serije. |
| Primerjava plač in kapic | `razvojnik-eu-pay-20261113`, `razvojnik-eu-pay-pdf-20261202`, `razvojnik-cap-eu-20261019`, `razvojnik-cap-designs-20261111`, `razvojnik-cap-eu-pdf-2026`; register spodaj | Vse državne davčne formule in popravljen razpoložljivi dohodek; ni istega obsega kot že preverjeni slovenski model kapice. |
| Stanovanja, migracije in porazdelitev | `razvojnik-rental-risk-2026`, `razvojnik-housing-policy-2026`, `razvojnik-empty-housing-2026`, `razvojnik-skilled-migration-20260707`, `razvojnik-brain-drain-20260707`, `razvojnik-income-share-2026`; [podrobni register](razvojnik-housing-migration.md) | Osnovni mikropodatki, vzroki selitev in učinki posamezne reforme. |
| Že opravljeno | `razvojnik-cap-comparison-20261105`, primerjalni PDF in septembrska preglednica; [prejšnji pregled](razvojnik-cap-model.md) | Brez podvajanja zapisov; ohranjene omejitve povratnega DDV, OZP in prehodov prek praga. |

Datumi vidnih objav: primerjava plač 13. november, z izrecnim popravkom 2. decembra;
oba primerjalna članka o kapicah 19. oktober. Niz `20261111` v nespremenljivem ID
`razvojnik-cap-designs-20261111` **ni datum objave**; manifest ga ne navaja kot datum.
Priloga o plačah je zajeta v različici, katere ime izrecno vsebuje dopolnitev 2. decembra.

Preostale povezave iz odkrivanja (zgodnejši simulator, spremljevalni članki o stroških
dela, predstavitev orodja institucijam, drugi še neizbrani članki) ostanejo kandidati,
ne preverjeni dokazi. Institucionalni dogodki in nagrade niso izbrani kot dokazi učinkov
ZIURS. Pregled trenutnega kazala ni trditev o popolnosti vseh objav leta 2026.

## Podrobni register: plače in različni pomeni kapice

`PAY` pomeni `razvojnik-eu-pay-pdf-20261202`; `PAY-HTML` članek
`razvojnik-eu-pay-20261113`; `CAP` pomeni `razvojnik-cap-eu-pdf-2026`.
Slike strani PAY 2, 37–40 in 42 ter CAP 2 so pregledane. Drugi lokatorji so naslovi
in odstavki celotnega zajetega HTML, ne izvlečki iskalnika.

| ID | Vrsta | Trditev / lociranje | Kaj dokazuje in meja |
| --- | --- | --- | --- |
| IR-PAY-01 | verified fact | PAY str. 37–40; PAY-HTML, Kaj smo primerjali | Avtor modelira samsko osebo brez otrok pri enakih nominalnih bruto ravneh po pravilih 2026. Ne gre za enako delo, enak položaj v porazdelitvi ali vse tipe gospodinjstev. |
| IR-PAY-02 | model result | PAY str. 2; PAY-HTML, Slovenija je pri vseh ravneh plače med zadnjimi tremi v EU | Objavljeni scenarij Slovenijo uvrsti na mesta 25–27 pri 14 ravneh. Zapis potrjuje avtorjev rezultat, ne naše neodvisne reprodukcije. Omejitev regresa je sestavni del razlage rezultata. |
| IR-PAY-03 | verified fact | PAY str. 39 in 42, Regres; PAY-HTML, Omejitve | Oprostitev regresa in zimskega regresa ni vključena. Avtor sam navaja višji neto in boljšo uvrstitev ob vključitvi; naslovne lestvice zato ni dopustno brati kot brezpogojen zakonski neto za vse prejemke. |
| IR-PAY-04 | own analytical conclusion | PAY str. 37–39, definicije bruto I, PPS in omejitve | Nominalni neto, delež skupnega stroška dela, relativna plača in kupna moč so različni kazalniki. Zamenjava imenovalca spremeni vprašanje, ne zgolj prikaza istega rezultata. |
| IR-PAY-05 | verified fact | PAY str. 39, čas in valute ter regionalne stopnje | Avtor navede pravila 2026 oziroma zadnja znana, tečaje 2025 in ravni cen 2024 ter izbrane regionalne stopnje. To ni enoten sodobni opazovalni posnetek vseh držav. |
| IR-PAY-06 | verified fact | PAY str. 39, zasebna obvezna zavarovanja | Nekatera obvezna zasebna plačila niso odšteta od tabelarnega neta. Neto zato ni nujno končni razpoložljivi dohodek po vseh obveznih zavarovanjih. |
| IR-PAY-07 | verified fact | PAY str. 40, dva neodvisna modela in medsebojna kontrola | Avtor poroča o Excelovem in Pythonovem modelu ter njuni uskladitvi. Izvorna implementacija te davčne primerjave tu ni zajeta ali izvedena; navedena kontrola ni naš test pravilnosti zakonodajnih vhodov. |
| IR-PAY-08 | verified fact | PAY str. 42, Pokojninska osnova; PAY-HTML, Popravek | Avtor popravi primerjavo najvišje neto pokojninske osnove z bruto plačo in posledično ocenjeno skupino nad pragom. Dokazuje objavljeni popravek; nova približna meja in število nista tu neodvisno verificirana. |
| IR-PAY-09 | verified fact | PAY str. 42, Priseljeni strokovnjaki; PAY-HTML, Popravek | Avtor umakne prejšnjo navedbo, da Slovenija nima posebne ugodnosti za priseljene strokovnjake. Celotnih pogojev olajšave ne potrjujemo iz tega sekundarnega povzetka. |
| IR-CAPS-01 | verified fact | `razvojnik-cap-eu-20261019`, Kapica je v EU pravilo, ne izjema, odstavek o Švedski; CAP str. 2 | Oktobrska razvrstitev izključi Švedsko zaradi vračila prispevka z davčnim dobropisom in vključi Belgijo. Enako število držav v dveh pregledih zato še ne pomeni enakega nabora ali definicije. |
| IR-CAPS-02 | own analytical conclusion | CAP str. 2; PAY str. 2; [cap-study.md](cap-study.md), belgijska dopolnitev | Oktobrska navedba 18 in poznejša 19 ne dokazujeta uvedbe kapice v dodatni državi med objavama. Najprej je treba uskladiti definicijo in nabor. Naša širša definicija zajema tudi švedski prispevek; belgijski nacionalni vir popravi našo opustitev Belgije. |
| IR-CAPS-03 | verified fact | `razvojnik-cap-designs-20261111`, Kako se prispevki obnašajo nad pragom | Ponazoritveni graf izrecno uporablja izmišljene parametre in ne predstavlja konkretne države. Ne sme postati vir za njene dejanske prispevne stopnje ali izpad. |
| IR-CAPS-04 | own analytical conclusion | isti vir, Drugi modeli; `be-onss-high-pay-cap-2026q4`, Travailleurs concernés in Montant | Belgijska delna delodajalska omejitev je potrjena s primarnim virom; znesek 85.000 EUR v članku je osnovni zgodovinski prag, ne indeksirani prag druge polovice 2026. Ne omejuje vseh zaposlenčevih in posebnih prispevkov. |
| IR-CAPS-05 | open question | isti vir, Kam sodi slovenski predlog; [participants-objections.md](participants-objections.md) | Besedilo o vseh prispevkih ne razreši že zabeleženega spora o dolgotrajni oskrbi in predpostavke OZP. Različnost vej, obdobij in posebnih izplačil zahteva ločeno pravno razlago, ne prenos tujega modela po imenu. |

## Nadaljnji pregled arhiva: stališče, različica modela in dolg

Pregled 5. decembra. **L** = `razvojnik-law-response-2026`, objavljeno 22. aprila;
**U** = `razvojnik-simulator-update-2026`, 11. septembra;
**D** = `razvojnik-debt-decline-2026`, 9. avgusta;
**E** = `eurostat-debt-2026q1-release`, Eurostat, 21. julija 2026.
Manifest pri prvih treh ohrani prvotno vneseno leto; natančni datumi so prebrani iz zajetih strani.

| ID | Vrsta | Lokator | Ugotovitev in meja |
|---|---|---|---|
| IR-ARC-01 | expert opinion | L, uvod in Razbremenitve morajo spremljati odgovorne javne finance | Razvojnik podpira smer predloga, vendar zahteva usklajen rebalans, načrt nadomestitve prihodkov in učinkovitejšo porabo. Pogojna podpora predlogu ni brezpogojna potrditev sprejetega zakona. |
| IR-ARC-02 | expert opinion | L, odstavek o času učinkov | Avtor loči hiter prihodkovni izpad od poznejših morebitnih pozitivnih učinkov. To ni dokaz samofinanciranja razbremenitev. |
| IR-ARC-03 | verified fact | U, Od končnega cilja k celotni poti | Septembrska sprememba modelira letno pot ob izbrani rasti izdatkov, prejšnja pa izdatke ob končnem cilju. Različni vprašanji nista neodvisni potrditvi iste napovedi. |
| IR-ARC-04 | verified fact | U, Prenesi dokument | Povezava vodi do že zajetega `razvojnik-model-september-xlsx`. Zgodovinska različica je že predmet preverbe modela; nova stran ni nov neodvisen model. |
| IR-ARC-05 | empirical finding | E, General government gross debt by Member State, Slovenia, milijoni EUR | Eurostat objavi 47.221 za prvo četrtletje 2025 in 46.315 za prvo četrtletje 2026; za konec 2025 46.324. Nominalni medletni padec je potrjen, ne le padec deleža BDP. Podatki zadnjega četrtletja so predhodni. |
| IR-ARC-06 | empirical finding | E, ista vrstica, % of GDP in Difference | Delež pade z 69,6 % na 64,8 %, objavljena medletna sprememba je −4,8 odstotne točke. To je meritev pred sprejetjem ZIURS, ne njegov učinek. |
| IR-ARC-07 | own analytical conclusion | IR-ARC-05–06; H3 | Medletni upad opazovanega bruto dolga je pomembna nasprotna evidenca neomejeni pripovedi o stalnem nominalnem naraščanju dolga. Ne ovrže ocene dodatnega fiskalnega učinka novega zakona glede na isto osnovo. |

Selitve, plačna metodologija in gospodinjski neto položaji so ločeno zapisani v
[MPH01–18](migration-pay-households-review.md). Ta razširitev zapira vsebinski pregled
teh izbranih člankov, ne neodvisne reprodukcije vseh njihovih modelov. Institucionalni
dogodki in nagrade niso uporabljeni kot dokazi učinkov. Celotni letni arhiv še ni
izkazan kot izčrpno pregledan.

## Letni zajem in dodatne vsebinske preverbe

`razvojnik-posts-2026-index` in `razvojnik-posts-2026-bodies` sta javna odgovora
WordPress API, zajeta 5. decembra. `node analysis/razvojnik-archive-check.mjs`
(Node 24.19.0) preveri hasha, enake ID v obeh odzivih, leto in nepolno zadnjo stran:
vrnjenih je **91 objav** ob zahtevani velikosti strani 100. To zaključi popis objav
tega javnega endpointa za leto 2026, ne dokazuje popolnosti izbrisanih objav,
drugih tipov vsebin ali priponk. Celotni popis in telesa so lokalni. API datum je
datum objave oziroma ponovne objave na Razvojniku, ne nujno datum prvotnega komentarja.

Naslovni pregled celotnega popisa je dal prednost davkom, kapici, migracijam,
stanovanjem, javnim financam, dostopu do zdravstva in preverljivim razlagam
institucionalnih kazalnikov. Dogodki, nagrade, splošni intervjuji, občinsko
financiranje ter energetska infrastruktura niso uporabljeni kot samostojni dokazi
učinkov ZIURS. To je utemeljena izbira za to študijo, ne vsebinska zavrnitev teh tem.
Podrobno preverjene trditve imajo spodnje ali že obstoječe zapise; sam zajem
telesa vseh objav ne pomeni preverbe vseh njihovih trditev.

V spodnjih lokatorjih **A** pomeni `razvojnik-posts-2026-bodies`, objekt z navedenim
`id`, polje `content.rendered`. **Z** = `zzzs-waiting-crossborder-guidance`;
**SZ** = `pisrs-sz1-npb17`, neuradno prečiščeno besedilo z začetkom uporabe
1. decembra 2025. Slike SZ 2, 45–47 in 50 preverjene s Poppler 26.09.0-0.

| ID | Vrsta | Lokator | Ugotovitev in meja |
|---|---|---|---|
| IR-ARC-08 | verified fact | A, id 2301, podpis in Vir | Komentar je pripisan Boštjanu Bandlju in prvotni objavi Siol 4. novembra; API datum 25. novembra je ponovna objava. Ni novo neodvisno empirično opazovanje. |
| IR-ARC-09 | hypothesis | A, id 2301, Kapica za blaginjo vseh | Trditev, da bo večja davčna osnova nadomestila izpad, je pogojna napoved avtorja. Oblika Lafferjeve krivulje ne določi položaja Slovenije, odziva osnove, časa ali stroškov prehoda. |
| IR-ARC-10 | own analytical conclusion | A, id 2301, Nižji davki ne pomenijo nujno manj prihodkov; evidence/fiscal-estimates.md, dinamični scenariji | Posplošena kritika zgolj statičnih izračunov ne nadomesti primerjave s konkretnimi dinamičnimi scenariji Fiskalnega sveta, ki so že v registru. Niti statični niti dinamični račun sam ni opazovana realizacija. |
| IR-ARC-11 | expert opinion | A, id 2299, odstavki o kadrih in Lafferju; id 2297, sklep | Podjetniške izkušnje in prepričanja podprejo obstoj zaznanega problema; ne izmerijo reprezentativne migracijske elastičnosti ali neto koristi ukrepa za vse. Ne gre za zavrnitev izkušenj posameznih podjetij. |
| IR-ARC-12 | expert opinion | A, id 2295, odstavki o položaju mladih in vodenju | Šmuc poudari tudi zahtevnost dela, napredovanje in kakovost vodenja, ne le davkov. Koristna notranja nasprotna evidenca enovzročni davčni razlagi; izvirna raziskava je dodatno preverjena v IR-ARC-23–26. |
| IR-ARC-13 | model result | A, id 683, osnovna matematika in Stroški; analysis/razvojnik-archive-check.mjs | Po objavljenih predpostavkah mesečni prihodki za ciljni neto znašajo 1.726,04 EUR, s stroški 2.038,54 EUR, z letnim dodatkom 2.342,36 EUR. Zaokroženi primeri članka so približno skladni. To ni preverba zakonskih stopenj, porazdelitve stroškov ali univerzalnega življenjskega standarda. |
| IR-ARC-14 | model result | A, id 562, Koliko povprečni zaposleni plača; isti skript | Konstantni scenarij ponovi približno 188.503 EUR. Združuje prispevke obeh strani zaposlitve, pavšal in prebivalstveno povprečje plačil iz žepa. Ni opazovan življenjski račun konkretne osebe ali neto vrednost prejetih storitev. |
| IR-ARC-15 | own analytical conclusion | A, id 562, Dvojno breme | Povprečje plačil iz žepa ne dokazuje, da vsa ta plačila povzroči čakanje. Potrebna je razčlenitev po storitvah, kritju in razlogih; članek take identifikacije ne poda. |
| IR-ARC-16 | verified fact | Z, pogoji in Postopek odobritve | ZZZS opisuje pogojno pravico do obravnave v tujini ob preseženi najdaljši dopustni dobi ali razumnem času, s preverbo drugih izvajalcev v Sloveniji in odločbo pred zdravljenjem ali po njem; tuji izvajalec mora biti v javni mreži države zdravljenja. Ni avtomatična preusmeritev ob vsakem zamujenem terminu. |
| IR-ARC-17 | own analytical conclusion | A, id 546, Sistem je na papirju urejen in Ortodontija; IR-ARC-16 | Splošno odsotnost alternative je treba ločiti od odsotnosti avtomatičnega upravljanja in praktičnih ovir. Članek sam prizna čezmejno zdravljenje pri ortodontiji. Primarni vir ne dokazuje, da je sistem v praksi dovolj dostopen. |
| IR-ARC-18 | verified fact | SZ, 103(1), točka 4, PDF 45; 112.a, PDF 50 | Neplačilo je navedeni krivdni odpovedni razlog; zakon predvidi opomin, vročitev odpovedi in po potrebi sodni nalog za izpraznitev. Ne gre za dovoljenje samovoljne ali avtomatične izselitve. |
| IR-ARC-19 | legal interpretation | A, id 2064, Strah lastnika; SZ, 103–106 in 112.a | Navedba, da neplačilo samo po sebi ni razlog za izselitev, je zavajajoča, če pomeni odsotnost zakonskega razloga. Pravilna ožja poanta je, da obstajajo pogoji in postopek. Posebno varstvo javnih najemnikov po 104. členu preprečuje univerzalno posplošitev. |
| IR-ARC-20 | verified fact | SZ, 105(1), 106(1)–(3), PDF 47 | Tržni najem lahko vsebuje dodatne odpovedne razloge; razlogi, ki niso navedeni v 103. členu ali najemni pogodbi, zahtevajo primerno nadomestno stanovanje. Lastne potrebe lastnika ali ožjega družinskega člana so izrecno omenjene. Ne potrjujemo trditve, da zakon takih položajev sploh ne pozna. |
| IR-ARC-21 | own analytical conclusion | A, id 2022, Tveganje se je preselilo; id 2013, Zakaj je to predpogoj | Denarni vir, pripravljena zemljišča, kadri in dovoljenja so ločeni pogoji izvedbe. To podpira način analize odvisnosti, ne potrdi objavljenih zmogljivosti ali napovedi števila zgrajenih stanovanj. |
| IR-ARC-22 | own analytical conclusion | A, id 1659, Slovenska matematika najema | Vsota najemnin, ki doseže nakupno ceno, ni sama ekonomska točka preloma: primerjava potrebuje financiranje, vzdrževanje, tveganja, časovno vrednost in preostalo vrednost. Objavljeni primer ni celovita sedanja vrednost alternative. |

Stanovanjski članki ponavljajo že preverjane napake imenovalca pri dokončanjih,
pripisa sodnih časov in primerjave zakonske ter efektivne davčne stopnje. Zanje veljajo
omejitve iz `razvojnik-housing-migration.md` in `oecd-housing-primary.md`; ponovitev
iste navedbe ne šteje kot neodvisna potrditev. Naslednja uporabna raven ni še en
komentar, ampak primarni administrativni podatki ali izvorni model.

## Sklep pregleda

Razvojnik ponudi uporabne različne zasnove in konkretne alternativne scenarije. Njegove
objave so tudi sled do primarnih virov, ki lahko popravijo naš pregled. Same po sebi pa
ne izmerijo, koliko selitev bi kapica preprečila, kakšen bi bil končni prenos v plače
ali najemnine, ali koliko javnih storitev bi zagotavljala posamezna izdatkovna omejitev.
Te povezave ostajajo ločene hipoteze oziroma vprašanja za podatke in model.

## Diplomanti: primarni vir popravi pomen primerjave

Vir **EG** = `eu-eurograduate-2022-report`, *EUROGRADUATE 2022*, Evropska komisija, 2025. PDF strani 4, 111 in 112 so preverjene na slikah (Poppler 26.09.0-0). To je raziskava, pripravljena za Komisijo; stališča so avtorska, ne uradno stališče Komisije.

| ID | Vrsta | Lokator | Ugotovitev in meja |
|---|---|---|---|
| IR-ARC-23 | empirical finding | EG, slika 5.5.1, PDF 111 | Slovenski mediani mesečnega bruto dohodka v EUR po pariteti kupne moči sta 2.436 za kohorto 2016/17 in 2.212 za kohorto 2020/21. EG primerjava znaša 2.648 in 2.189. Gre za zaposlene diplomante, ki niso več vpisani, ter različni kohorti ob istem raziskovalnem času. |
| IR-ARC-24 | own analytical conclusion | A, id 658, primerjava prvega in petega leta; EG, 111–112 | Navedba o rasti plače v prvih petih letih iz teh median ni longitudinalna meritev istih diplomantov. Prav tako mediana ni aritmetično povprečje. Razlika lahko vključuje sestavo kohort, poklice, področje študija, ujemanje izobrazbe in dela ter delovne ure. To popravi pomen podatka, ne zanika težav pri napredovanju. |
| IR-ARC-25 | empirical finding | EG, slika 5.5.2 in uvod, PDF 112 | Ločena primerjava kohorte 2016/17 navaja slovensko mediano bruto urnega dohodka PPP 10,5 za jesen 2018 in 13,7 za jesen 2022; EG 10,7 in 14,9. To je ustreznejša sled za časovno primerjavo, vendar je urna in temelji tudi na podatku o prejšnjem zaslužku; ni ista mera kot mesečna razlika kohort. |
| IR-ARC-26 | own analytical conclusion | EG, opombi slik 5.5.1–2; IR-ARC-23–25 | EG ni povprečje celotne EU27: graf vsebuje Norveško, manjkajo GR, IT, MT in RO, novejša norveška kohorta vsebuje le bachelor diplomante. Podatki ne identificirajo davčnega vzroka, migracijskega odziva ali učinka ZIURS. H4 in H10 ostaneta v dosedanji kategoriji. |

**English update.** The primary graduate report confirms the quoted monthly medians but compares different graduation cohorts. It does not measure the same graduates' pay growth. A separate hourly comparison for the older cohort provides a different, more relevant temporal measure; neither identifies a tax-policy effect.

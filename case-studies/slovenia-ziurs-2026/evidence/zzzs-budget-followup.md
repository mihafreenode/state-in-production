# ZZZS: sprejeti proračunski okvir in še odprto kritje izpada

## Dopolnitev: napovedani zamik plačil ob koncu 2026

Primarna vira ZZZS z dne 11. 11. 2026: **L** = `zzzs-liquidity-2026-release` (sha256 `e1512ef072ef820de9dd84c4e731175bdd2f56b6078d4a5fcb6f9045aa1a8cea`), **N** = `zzzs-payment-dynamics-2026-notice` (`d8544f6c7433f257bf225714168be361788be71ea4dab9f64ad089e096213550`). Celotni telesi HTML prebrani; izvirnika ostaneta lokalna. Namen je ločiti obstoječo likvidnostno težavo, obseg obveznosti in prihodnji učinek ZIURS.

| ID | Vrsta | Lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| ZLI01 | verified fact | L, uvodni odstavek pod datumom | ZZZS poroča o soglasju upravnega odbora k začasni prilagoditvi dinamike zapadlih plačil. | Dokaz objavljenega sklepa/napovedi, ne poznejše realizacije plačil. |
| ZLI02 | verified fact | L, uvodni odstavek, zadnja poved | Obvestilo izrecno omeji zadržane obveznosti na OZZ; za OZDO navaja odsotnost likvidnostnih težav. | Stanje po navedbi ZZZS na datum objave, ne trajna vzdržnost OZDO. |
| ZLI03 | empirical finding | L, odstavek o stanju 30. 9. 2026 | ZZZS navaja primanjkljaj OZZ 153.819.314 EUR in dolg EZR 156 mio EUR. | Saldo prihodkov/odhodkov in stanje dolga sta različni količini; prvi se sklada z ZEX, drugi ni tu revidiran. |
| ZLI04 | model result | L, odstavek o aktualni finančni projekciji | Predvideni skupni zamik v 2027 je do 185 mio EUR; približno 85 % se nanaša na izvajalce zdravstvenih storitev. | Projekcija zgornjega obsega, ne dodatni strošek ZIURS ali že realiziran zamik. |
| ZLI05 | verified fact | N, drugi in tretji odstavek telesa | Napovedan začetek prilagoditve je predvidoma 21. decembra; zadržane zapadle obveznosti naj bi se poravnavale po starosti do 30. decembra, preostanek v začetku januarja z novim likvidnostnim posojilom EZR. | Napoved prihodnjih dejanj; ne dokaz, da so bila izvedena. |
| ZLI06 | verified fact | L, Akontacije izvajalcem zdravstvenih storitev | Posebej obravnavane akontacije za 21. in 31. december skupaj znašajo 145 mio EUR; tretji del naj bi bil zamaknjen v celoti, drugi delno ali v celoti. | Znesek akontacij ni dodatnih 145 mio poleg projekcije 185 mio. |
| ZLI07 | verified fact | L, Začasna prilagoditev dinamike plačevanja; N, pred zaključkom | ZZZS poudarja, da ne spreminja obsega pogodbenih obveznosti, temveč datum plačila. | Zamik lahko vpliva na partnerje; tu ni merjen učinek na opravljene storitve. |
| ZLI08 | verified fact | L, Likvidnostne težave so posledica sistemskih finančnih pritiskov | ZZZS poroča o znižanju proračunskega transferja s 520 na 420 mio EUR po oktobrskem rebalansu in drugih sistemskih pritiskih. | Pripis pojasnil ZZZS, ne neodvisna razčlenitev vzrokov ali pregled vseh postavk rebalansa. Prvotnih 520 mio EUR je v stolpcu letnega načrta (ZEX06). |
| ZLI09 | own analytical conclusion | ZLI01–08 in čas uporabe ZIURS | Pri primerjavi scenarijev je treba ločiti obstoječe pritiske OZZ od dodatnega učinka ZIURS. Zamik plačila ne odpravi obveznosti. | Ni dovoljeno vseh težav pripisati ZIURS ali teh obveznosti samodejno pokriti iz OZDO. |

**English update.** ZZZS's November release projects payment deferrals of up to EUR 185 million, explicitly limited to health insurance rather than long-term-care insurance. Its operational notice changes payment timing, not contractual amounts. These are announcements, not observed December/January execution, and identify baseline pressures distinct from ZIURS effects.

**Stanje: 5. 12. 2026.** Nadaljevanje vprašanja `Q-DOSK-KRITJE` v
[`participants-objections.md`](participants-objections.md). Namen je ločiti
sprejeti zakon o izvrševanju proračunov od finančnega načrta ZZZS in od dokaza,
da je pokrit prav izpad prihodkov zaradi ZIURS. Namenski proračunski transfer za
zdravstvene stroške se ne sme samodejno šteti tudi za kritje dolgotrajne oskrbe.

Pregledana sta `ul-2026-2364-ziprs2728` (v nadaljevanju **Z**) in
`zzzs-assembly-funding-20260916` (**S**). Z je objavljeni zakon, S pa sporočilo
ZZZS o sklepih njegove skupščine. Register spodaj ne predstavlja novega pregleda
vseh proračunskih postavk ali vseh dokumentov ZZZS.

## Atomski register

| ID | Vrsta | Trditev oziroma ugotovitev | Vir, natančno mesto in meja |
|---|---|---|---|
| ZBF01 | verified fact | Zajeti ZIPRS2728 je objavljen zakon, ne predlog. | Z, PDF str. 36: zaključek DZ z datumom 20. 11. 2026, navedba ukaza o razglasitvi z dne 28. 11. 2026 in kolofon z datumom izdaje 30. 11. 2026. To ne dokazuje sprejema finančnega načrta ZZZS. |
| ZBF02 | legal interpretation | Zakon je začel veljati 1. 12. 2026; splošni začetek uporabe je 1. 1. 2027, za 58. in 67. člen pa že dan uveljavitve. | Z, 76. člen in kolofon, PDF str. 36. Datum uveljavitve sledi določbi o naslednjem dnevu po objavi. Začetek veljavnosti ni isto kot začetek uporabe. |
| ZBF03 | verified fact | Ob uveljavitvi novega zakona preneha veljati del ZIPRS2627, ki se nanaša na leto 2027. | Z, 75. člen, PDF str. 35. Določba ne razveljavlja celotne ureditve za leto 2026. |
| ZBF04 | verified fact | ZPIZ in ZZZS morata finančna načrta pripraviti ob upoštevanju temeljnih ekonomskih izhodišč in proračunskih predpostavk. | Z, 59(1), PDF str. 31. Gre za zahtevo priprave, ne potrdilo, da je bil načrt pripravljen ali potrjen. |
| ZBF05 | verified fact | Načrta morata predložiti vladi v soglasje najpozneje v 30 dneh po objavi proračuna v Uradnem listu. | Z, 59(2), PDF str. 31. Sprožilni dogodek je objava proračuna, ne objava zakona o njegovem izvrševanju; tu ne izračunavamo konkretnega roka in ne presojamo njegovega razmerja do začetka uporabe po 76. členu. |
| ZBF06 | verified fact | Za leto 2027 zakon zagotavlja ZZZS proračunska sredstva do 380 milijonov evrov za navedene zdravstvene stroške. | Z, 66(1), PDF str. 33. Znesek je zgornja meja namenskega financiranja, ne podatek o že izvedenem nakazilu ali prostih sredstvih. Člen ne določa istega zneska tudi za leto 2028. |
| ZBF07 | verified fact | Upravičeni nameni so bolnišnična zdravila z ustreznega seznama, presejanje in preventiva, transplantacije, dialize, cepiva, določene službe nujne medicinske pomoči ter izobraževanje in raziskovanje na terciarni ravni brez drugega financiranja. | Z, 66(1), vseh sedem alinej, PDF str. 33. Nujna medicinska pomoč obsega zunajbolnišnično, helikoptersko in dispečersko službo; zadnja alineja zajema terciar I. To ni splošna postavka za dolgotrajno oskrbo. |
| ZBF08 | verified fact | ZZZS mora zahtevke zdravstvenemu ministrstvu poslati v treh rokih: za december 2026 in prvo četrtletje 2027 do konca maja 2027; za drugo četrtletje do konca septembra; za tretje četrtletje ter oktober in november do 15. decembra 2027. | Z, 66(2), PDF str. 33. Obdobja zahtevkov niso enaka koledarskemu letu 2027; iz te določbe ne dodajamo zahtevka za december 2027. |
| ZBF09 | verified fact | Zdravstveno ministrstvo mora zahtevek plačati v 30 dneh po prejemu. | Z, 66(3), PDF str. 33. Predpisani rok ne dokazuje dejanskega datuma ali višine izplačila. |
| ZBF10 | verified fact | Ministrstvo za dolgotrajno oskrbo mesečno zahteva od ZZZS povračilo delnega plačila za izgubljeni dohodek po 132(7) ZDOsk-1. Zahtevek izstavi do 20. dne za pretekli mesec; ZZZS ga poravna do konca meseca prejema. | Z, 71. člen, PDF str. 34. Smer povračila je od ZZZS ministrstvu. To ni dodatno proračunsko nakazilo ZZZS za izgubljene prispevke. |
| ZBF11 | verified fact | ZZZS v sporočilu navaja, da je skupščina zahtevala vladne ukrepe za uravnoteženo poslovanje v letu 2027 brez posegov v pravice in prispevne stopnje. | S, objava 16. 9. 2026, sklep 1. To je dokaz objavljenega stališča skupščine, ne dokaz sprejetja zahtevanih vladnih ukrepov. |
| ZBF12 | verified fact | Skupščina je po sporočilu zahtevala črtanje določbe, ki naj bi zdravstveni blagajni v letu 2026 odvzela 100 milijonov evrov. | S, sklep 2; uvodni odstavek napotuje na povezano pojasnilo. Tu ne preverjamo vsebine tiste novele in ne prenašamo zneska v leto 2027 ali v blagajno DO. |
| ZBF13 | verified fact | Skupščina je izrecno pozvala vlado in ministrstva, naj pojasnijo zagotovitev manjkajočih sredstev za obe blagajni ob morebitni uveljavitvi ZIURS in drugih ukrepov, ki bi zmanjšali prihodke. | S, sklep 3. Poziv zajema zdravstveno zavarovanje in zavarovanje za dolgotrajno oskrbo. Dokazuje postavljeno vprašanje, ne njegovega odgovora. |
| ZBF14 | own analytical conclusion | Pregledana člena 66 in 71 ne dokazujeta trajnega nadomestila izpada prispevkov za DO zaradi ZIURS. | ZBF06–ZBF10 in ZBF13. Prvi člen financira naštete zdravstvene stroške; drugi določa povračilo v nasprotni smeri. V teh členih ni izrecne navezave na izpad zaradi ZIURS. Iz tega ne sledi, da v drugih proračunskih dokumentih ali poznejših ukrepih kritje ne more obstajati. |
| ZBF15 | open question | Kolikšen del izpada OZDO bo dejansko pokrit, iz katerih virov in za katero obdobje, ostaja odprto. | `Q-DOSK-KRITJE` v `participants-objections.md`; ZBF14. Tam sta že ločeno zabeležena zakonski okvir 58. člena ZDOsk-1 in novinarsko poročana kratkoročna uporaba prenesenega presežka. Ta pregled njune realizacije ne preverja. Odgovor potrebuje finančni načrt z ločitvijo blagajn, sklep o sprejemu in soglasje vlade ter dokaz konkretnega vira kritja. |
| ZBF16 | own analytical conclusion | Sprejetega ZIPRS2728 ni mogoče uporabiti kot dokaz, da je sprejet tudi finančni načrt ZZZS za leto 2027. | ZBF01, ZBF04–ZBF05; `ZZZS-PLAN-2027-AGENDA` in `ZZZS-PLAN-2027-BOARD` v `participants-objections.md`. Zakon zahteva načrt in soglasje, pregledani dnevni redi pa niso sklep o sprejemu načrta. Trditev je meja zajetega korpusa, ne ugotovitev, da načrt nikjer ne obstaja. |

## Obseg preverjanja in nadaljevanje

Številke, datumi in besedilo uporabljenih določb so preverjeni ob slikah strani
31, 33, 34, 35 in 36; številčenje PDF se ujema s tiskanim. Besedilo za iskanje in
slike so lokalne izpeljave s Poppler 26.09.0. SHA-256 PDF je preverjen proti
manifestu: `792cc7d47e1d2e60fa9421c9345774007b9e5ce9e34bf6b90cd755d3b2ce387c`.
Iskanje po celotnem besedilnem izvlečku za ZZZS, dolgotrajno oskrbo, ZIURS in
polni naslov interventnega zakona je pomagalo izbrati določbe; ni nadomestilo
celovite pravne presoje ali pregleda proračunskih prilog. V S so prebrani uvod
in vsi trije objavljeni sklepi; povezane finančne projekcije niso del tega pregleda.

Naslednji preverljivi predmet ostaja sprejeti finančni načrt ZZZS za leto 2027
s finančnimi prilogami in soglasjem vlade. Treba bo ločiti redni proračunski
transfer, preneseni presežek in morebitno novo nadomestilo izpada. Oznaka
»sprejeti proračunski zakon« se lahko uporabi že zdaj; oznaka »dokazano kritje
izpada zaradi ZIURS« na podlagi teh dveh virov še ne.

## Izvrševanje januar–september 2026: ločeni blagajni

Dopolnilna vira sta `zzzs-ozdo-execution-202609` (list **OZDO**, D) in
`zzzs-ozz-execution-202609` (list **ZZZS - OZZ**, H). Objavljeno kazalo
`zzzs-financial-data-index-20261205`, razdelka LETO 2026 / OZZ in OZDO,
ju označuje kot mesečni poročili realizacije v primerjavi z veljavnim načrtom.
V pregledanem kazalu je najnovejša povezava januar–september; to ne dokazuje,
da poznejše poročilo nikjer ne obstaja. Glave preglednic v vrsticah 5–7 ločijo
letni prerazporejeni načrt (D), načrt januar–september (H) in realizacijo (L).
Enota je EUR (R4). Zajema sta nespremenjena; celotne tabele ostanejo zasebne.

| ID | Vrsta | Ugotovitev | Natančni lokator in meja |
| --- | --- | --- | --- |
| ZEX01 | empirical finding | OZDO objavlja 513,68 milijona prihodkov, 319,05 milijona odhodkov in 194,63 milijona presežka v prvih devetih mesecih. | D, L22/L75/L77; skript ponovi razliko. To je tok obdobja, ne celotno stanje denarja ali neobremenjena rezerva. |
| ZEX02 | empirical finding | Za isto obdobje je bil načrtovan presežek 34,53 milijona; prikazani celoletni načrt pa ima primanjkljaj 59,67 milijona. | D, H77/D77. Devetmesečnega presežka ni dovoljeno razglasiti za dokončni letni rezultat. |
| ZEX03 | own analytical conclusion | Odhodki OZDO dosegajo 69,71 % načrta za isto obdobje. | D, L75/H75; `analysis/zzzs-execution-check.mjs`. Delež ne pove, ali je razlika zamik izvajanja, plačil ali trajni prihranek; brez nadaljnje razčlenitve ni vir stalnega financiranja davčne razbremenitve. |
| ZEX04 | empirical finding | OZZ objavlja 4.542,64 milijona prihodkov in 4.696,46 milijona odhodkov, torej primanjkljaj 153,82 milijona. | H, L22/L58/L60. Gre za drugo blagajno, ne isti presežek kot pri OZDO. |
| ZEX05 | own analytical conclusion | Odhodki OZZ dosegajo 99,85 % načrta za prvo devetmesečje. | H, L58/H58. Izvedba glede na načrt ne dokazuje učinkovitosti ali zadostnosti programa. |
| ZEX06 | empirical finding | OZZ prikazuje 272,25 milijona prejetih državnih sredstev v obdobju; v stolpcu celoletnega načrta je še 520 milijonov. | H, L20/D20. Ta datirana različica načrta ni dokaz kasnejše proračunske spremembe ali nakazila za leto 2027. Znižanje z 520 na 420 mio EUR po rebalansu poroča ZLI08; stolpec načrta ga ne kaže (sklic dodan po osmem pregledu, Fable N11). |
| ZEX07 | empirical finding | OZZ v obdobju izkazuje 25,12 milijona prihodkov od regresnih zahtevkov. | H, L18. Vrstica ni omejena na delodajalce, poškodbe pri delu ali zahtevke, vložene v istem letu; ne zapira ozke kohorte ZZZS-REG-2025-COHORT. |
| ZEX08 | own analytical conclusion | Razlika med prihodki in odhodki v obeh preglednicah se ujema v vseh treh preverjenih stolpcih. | D22−D75=D77, H22−H75=H77, L22−L75=L77 za D; vrstice22/58/60 za H. Šest identitet potrjuje aritmetiko, ne revizije osnovnih knjižb ali prihodnjega kritja ZIURS. |
| ZEX09 | open question | Koliko presežka OZDO bo po prihodnjih obveznostih dejansko na voljo in za koliko časa? | ZEX01–03 in ZBF15. Potrebni so zaključna bilanca, zapadle in prihodnje obveznosti, razpored uvajanja pravic ter sprejeti prihodnji načrt. Presežka OZDO in primanjkljaja OZZ ne pobotamo kot dokaz zakonsko razpoložljivega skupnega vira. |

Ponovitev: `node analysis/zzzs-execution-check.mjs`. Skript preveri oba hasha,
liste, glave in oznake vrstic, nato šest bilančnih identitet. Bere shranjene
vrednosti preglednic, ne izvaja makrov ali omrežnih povezav; izhod je lokalen.
Obstoječi bralnik XLSX je preizkušen v skupnem naboru testov. Ne trdimo,
da smo revidirali vse formule ali pretekla obdobja.

**English update.** The captured January–September statements show a long-term-care
surplus alongside a separate health-insurance deficit. The long-term-care annual plan
still anticipates a deficit. Reconciled period flows do not establish unrestricted
reserves, permanent ZIURS compensation or permission to pool the two funds.

## English abstract (budget law)

The adopted 2027–2028 budget execution law is distinct from an adopted ZZZS
financial plan. Article 66 provides up to EUR 380 million in 2027 for specified
healthcare costs; it does not explicitly identify compensation for contribution
losses caused by ZIURS or for long-term care. Article 71 requires ZZZS to reimburse
the long-term-care ministry for specified lost-income payments, rather than
providing an additional budget transfer to ZZZS. The September assembly statement
explicitly asks how both insurance funds would be compensated if ZIURS took
effect. These sources narrow the funding question but do not settle it. The law
entered into force on 1 December 2026, with general application from 1 January
2027 and immediate application of articles 58 and 67. The adopted ZZZS financial
plan, government consent and identified funding sources remain necessary evidence.

# Razvojnikova ocena kapice: reprodukcija in meje

**English abstract.** Razvojnik's November comparison and September workbook permit
an independent reconstruction of its cap scenario. The reconstructed 2027 model
count is 16,236, with a direct revenue loss of EUR 161.1 million and EUR 147.1 million
after the model's VAT feedback. These are scenario results, not observed recipients
or independently verified forecasts. A VAT-base inconsistency is identified:
tax-exclusive rates are applied to the amount described as domestic spending out
of disposable income, while VAT-receipt shares are used as spending weights. A
diagnostic holding those weights fixed is not a corrected fiscal forecast. The
model explicitly omits new threshold crossers after 2027 and assumes removal of
the fixed health contribution above the cap. No hypothesis verdict changes.

## Kaj je bilo preverjeno

Primarni viri so `razvojnik-cap-comparison-20261105`, devetstranski
`razvojnik-cap-comparison-pdf`, `razvojnik-model-september-landing` in
`razvojnik-model-september-xlsx`. Vse strani PDF so bile pregledane kot slike.
Iz preglednice so prebrani shranjeni podatki in izbrane formule, brez izvajanja
Excelovih formul, makrov ali spletnega simulatorja. Izvirniki in izvedene tabele
ostajajo lokalni.

`analysis/razvojnik-cap-check.mjs` preveri zgoščeno vrednost preglednice in iz
njenih vhodov neodvisno rekonstruira scenarij kapice. Shranjeni izbiri kapice v
`Davčna!E21:E22` sta brez spremembe: predpomnjeni rezultat prenesene datoteke zato
ni objavljeni scenarij. Rekonstrukcija izbere prag, ki ga opisuje članek, ohrani
njegove kalibracijske faktorje in ne potrjuje pravilnosti vseh delov preglednice.

## Število oseb in primerjava s Fiskalnim svetom

Število 16.236 je zaokrožena vsota modelskih skupin v `Dohod-SP!B29:C30`, katerih
reprezentativni plači presegata prag. To ni SURS-ovo opaženo število zaposlenih.
PDF na strani 2 loči opazovanje za oktober 2025, rezultat modela za 2027 in
ločeno ekstrapolacijo SURS. Zajeti članek dovolj jasno potrdi pripis ocene
Razvojniku v poročilu RTV `news-rtv-802196-konkurencnost`; ne potrdi njene
napovedne točnosti.

Model uporablja skupinske predstavnike plač, skupno rast plač in kalibracijo
prihodkov (`Dohod-SP!B5`, `Q31:S34`). Razvojnik sam opozori, da nekateri posamezniki
nad pragom ostanejo v skupini s predstavnikom pod pragom. Njegova ločena
ekstrapolacija približno 17 tisoč oseb predpostavlja nespremenjeno zaposlenost,
enako rast vseh plač in linearno interpolacijo. Trditev, da je to zgornja meja,
ker naj bi individualne pogodbe rasle počasneje, ostaja hipoteza. Oblika pogodbe
ne vzpostavi dokazane zgornje meje rasti plače ali števila upravičencev.

Za primerjavo s statično oceno Fiskalnega sveta je ustrezna Razvojnikova izguba
pred dodatnim DDV: 161,1 milijona EUR, ne rezultat 147,1 milijona po dodatnem DDV.
Različni obseg dohodkov, predstavniki razredov, kalibracija in makroekonomski
vhodi preprečujejo pripis celotne razlike samo številu oseb. Bližina eni
izhodiščni porazdelitvi sama ne dokazuje boljše napovedi.

## Neskladje pri izračunu DDV

`Pomožni!AD11:AD14` iz dodatnega razpoložljivega dohodka po predpostavljenem
varčevanju in porabi v tujini izračuna domačo potrošnjo. Celici `AD15:AD16` nato
ta znesek neposredno množita z davčnima stopnjama. Če znesek pomeni izdatek
gospodinjstva z DDV, je pripadajoči davek treba izločiti z razmerjem
`stopnja / (1 + stopnja)`. Neposredno množenje s stopnjo ustreza osnovi brez DDV,
ne opisanemu izdatku iz razpoložljivega dohodka.

Poleg tega se uteži v `AC15:AC16` sklicujejo na `AD8`, povprečje deležev
obračunanega DDV po stopnjah. Delež davčnih prihodkov ni delež potrošnje, kadar
sta stopnji različni. List `DDV`, vrstica 4, te deleže izrecno označi kot deleže
v prihodkih. Članek jih predstavi kot razdelitev potrošnje.

Skript pokaže posledico samo prvega neskladja ob nespremenjenih utežeh:
modelskih 16,40 EUR DDV na dodatnih 100 EUR dohodka postane približno 13,52 EUR.
Gre za diagnostični račun, ne popravljeno napoved. Za novo fiskalno oceno bi bilo
treba preveriti še uteži, marginalno varčevanje, porabo v tujini, kalibracijo
prihodkov in pravno obravnavo prispevkov. Javna primerjava ne nadomesti teh
odprtih vprašanj z enim novim navidezno natančnim zneskom.

## Druge izrecne omejitve

Rekonstrukcija potrdi objavljene agregate ter ponazoritve individualnih plač
pod navedenimi predpostavkami. Odprava OZP nad pragom je vidna v
`Dohod-SP!F46` in v opombi PDF na strani 9; ni izid pravne presoje 14. člena.
Scenarij z ohranjenim OZP pokaže, da je omenjenih približno sedem milijonov
razlike bliže neposrednemu učinku kot rezultatu po DDV. Ti osnovi morata ostati
ločeni.

Objavljeni učinki za 2028–2030 ohranjajo skupine iz 2027 in povečujejo izpad s
plačami oziroma DDV z BDP. Ne zajamejo novih prehodov prek nominalnega praga.
Niso vključeni dodatna vedenjska rast davčne osnove, posebne osebne olajšave in
prihranki države kot delodajalca. Izračun zato ne ugotavlja, koliko odhodov
strokovnjakov bi kapica preprečila, niti ne dokazuje trditve, da je neukrepanje
dražje. Opozorila na te kanale so raziskovalna vprašanja, ne meritev učinka.

Preverjanje je ponovljivo brez omrežja z
`node analysis/razvojnik-cap-check.mjs`; podrobni rezultati so v lokalnem
`data/local/razvojnik-cap-check.json`. Pravilna reprodukcija objavljenega
scenarija ne odpravi ugotovljenih omejitev njegovih osnov in predpostavk.

## Register ključnih trditev

Ta tabela je javni register ugotovitev te analize. Vsaka vrstica ima eno vrsto
trditve. `XLSX` pomeni vir `razvojnik-model-september-xlsx`, `PDF` vir
`razvojnik-cap-comparison-pdf`, `HTML` vir `razvojnik-cap-comparison-20261105`;
`skript` pomeni zgoraj navedeni ponovljivi izračun. Celotne izpeljane tabele
ostajajo lokalne. Navedeni lokatorji PDF so preverjeni na slikah strani.

| ID | Vrsta | Trditev in natančni lokator | Presoja in meja |
| --- | --- | --- | --- |
| IR-SETTINGS | preverjeno dejstvo | XLSX `Davčna!E21:E22` ne izbere kapice; rekonstrukcija uporabi prag iz `Davčna!U17:Y17`. | Predpomnjeni rezultat ni objavljeni scenarij. Vir ni spremenjen in njegove formule niso izvedene. |
| IR-COUNT | rezultat modela | Skript sešteje `Dohod-SP!C29:C30`, zaokroženo 16.236; predstavnika `B29:B30` presegata prag. PDF str. 2 loči ta izračun od opazovanja SURS in ekstrapolacije. | Reproduciran pripis Razvojniku, ne potrjeno dejansko število ali napovedna točnost. |
| IR-DIRECT | rezultat modela | Skript iz `Dohod-SP!B7:S34` rekonstruira neposredni izpad 161,1 mio EUR; PDF str. 7. | Kalibracija in ukinitev OZP sta ohranjeni predpostavki. Za primerjavo s statično oceno FS se uporabi ta osnova. |
| IR-VAT-TOTAL | rezultat modela | Isti izračun s faktorjem `Pomožni!AD18` reproducira 147,1 mio EUR po dodatnem DDV; PDF str. 7. | Reprodukcija ne potrjuje pravilnosti osnove DDV. Ne primerjati neposredno z izpadom FS pred povratnimi učinki. |
| IR-VAT-BASE | lastna analitična ugotovitev | `Pomožni!AD14` predstavlja porabo preostalega razpoložljivega dohodka; `AD15:AD16` jo množita s stopnjama iz `AB15:AB16`. HTML, Metodologija, odstavek o potrošnji. | Opisani izdatek z DDV zahteva izločitev davka; formula uporabi stopnjo za osnovo brez DDV. Ugotovitev je o skladnosti definicije in formule. |
| IR-VAT-WEIGHTS | lastna analitična ugotovitev | `Pomožni!AC15:AC16` izhajata iz `AD8`, povprečja `AE8:AI8`; npr. `AE8=AE5/AE7` iz obračunanega DDV. `DDV!A4` označi delež v prihodkih. | Deleži davčnih prihodkov niso deleži izdatkov pri različnih stopnjah. Brez nove ocene pravilnih uteži. |
| IR-VAT-DIAGNOSTIC | rezultat modela | Skriptov `out.grossFraction` z nespremenjenimi utežmi ter stopnjama, deljenima z `1 + stopnja`, da približno 13,52 EUR na 100 EUR dohodka namesto 16,40 EUR. Vhodi `Pomožni!AD11:AD18`. | Diagnostika samo razlike osnov; ni popravljena napoved in ne odpravi vprašanja uteži ali vedenjskih predpostavk. |
| IR-CALIBRATION | preverjeno dejstvo | `Dohod-SP!Q31:S34` primerja modelirane in projicirane prihodke ter določi faktorje za prenos učinkov. | Potrjen način kalibracije; veljavnost povprečnih faktorjev za mejne spremembe v vrhu porazdelitve ni preverjena. |
| IR-UPPER | hipoteza | HTML, Koliko ljudi bi kapica zajela?, odstavek o individualnih pogodbah; PDF str. 2. Avtor približno 17 tisoč ekstrapoliranih oseb označi kot zgornjo mejo. | Nepotrjeno. Oblika pogodb ne dokazuje počasnejše rasti vseh visokih plač ali omejitve zaposlenosti. |
| IR-LATER | preverjeno dejstvo | HTML, Omejitve izračuna, alineja o rasti števila upravičencev; `Prihodki!F36:F39` in `B36:B39`, uporabljena v rekonstrukciji PDF str. 8. | Poznejši izpad povečuje z rastjo plač oziroma BDP; novih prehodov prek praga ne računa. |
| IR-TIME | rezultat modela | Skriptovi `annual` in `cumulative` iz istih vhodov reproducirajo zaokrožene letne zneske PDF str. 8 ter skupno približno 630,5 mio EUR. | Pogojni seštevek objavljenega scenarija; ohranjeni so skupine oseb, konvencija DDV in rastni faktorji. |
| IR-OZP | preverjeno dejstvo | `Dohod-SP!F46` pri preseženem pragu odpravi OZP; PDF str. 9, opomba. | Predpostavka modela, ne pravna ugotovitev o obveznosti plačila. |
| IR-OZP-SENS | rezultat modela | Skriptov scenarij `retainOzp` v primerjavi z osnovnim: manjši neposredni izpad za približno 6,6 mio EUR in po DDV za približno 5,5 mio EUR. HTML, Omejitve, alineja OZP. | Približno sedem milijonov iz članka ustreza neposredni osnovi; obeh osnov ne združujemo. |
| IR-PAY | rezultat modela | Skriptov `individualExamples` iz stopenj `Dohod-SP!K5:O6`, splošne olajšave `I6` in OZP `F7` reproducira pet ponazoritev PDF str. 9. | Brez posebnih olajšav, pri nespremenjeni bruto plači in odpravi OZP nad pragom. Ne osebna odmera. |
| IR-RECONCILE | lastna analitična ugotovitev | HTML, Koliko ljudi bi kapica zajela?, odstavek o različnih virih in nezmožnosti natančne razčlenitve; PDF str. 4; `fs-2026-09-analiza-ziurs`, obravnava kapice. | Celotne razlike ni mogoče dokazano pripisati številu oseb ali samo iz nje določiti boljše napovedi. |
| IR-NOBEHAVIOUR | preverjeno dejstvo | HTML, Omejitve izračuna, alineje o ničelni vedenjski rasti, prihrankih državnega delodajalca in olajšavah; PDF str. 5. | Ti kanali niso ocenjeni. Izračun ne meri preprečenih odhodov strokovnjakov. |

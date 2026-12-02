# Porazdelitev učinkov

**English abstract.** A first distributional reading of the main measures (assignment, section 8),
limited to what data allow.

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

For the other measures we can say who is eligible, not how much each household gains:
- the cap reaches the top 1.34–1.37 % of employees by pay, and other contribution payers above it;
  it may also lower their pension base, depending on insurance history;
- the reduced base helps self-employed people and farmers with income up to the minimum wage, but a
  lower base also means lower rights;
- the full pension while working reaches those meeting the full retirement conditions who keep
  working;
- the tax changes reach the lump-sum self-employed and landlords;
- the long-term care change reaches all pensioners.

How the cost is financed, which decides who ultimately pays, is not known.

Stanje: 30. 11. 2026, dopolnjeno 2. 12. 2026 (DDV na energente). Izračun: [`../analysis/food-vat-distribution.mjs`](../analysis/food-vat-distribution.mjs)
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

Lasten sklep: predpostavka popolnega prenosa ostaja predpostavka; zaveza trgovcev in napovedana uredba sta
nameri, hrvaška izkušnja je v zajetem viru trditev brez podatkov. Kdo bi to lahko ugotovil: SURS (indeksi
cen po skupinah izdelkov po uveljavitvi) ali študija hrvaških cen.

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
| normiranci in najem | samostojni podjetniki z normiranimi odhodki, najemodajalci | porazdelitve po dohodku nismo našli |
| znižana osnova (145.a ZPIZ-2) | samozaposleni in kmetje s prihodki do minimalne plače | korist je pri nižjih prihodkih; nižja osnova pomeni tudi nižje pravice |
| ukinitev prispevka za DO od pokojnin | vsi uživalci pokojnin | prispevek je bil 1 % od pokojnine (po obrazložitvi predloga; `change-manifest.csv`, vrstica 22), zato je korist v evrih sorazmerna pokojnini, kot delež pokojnine pa enaka za vse; porazdelitve pokojnin po višini nismo zajeli |

## Kdo plača

Fiskalni svet ocenjuje, da se ukrepi ne financirajo sami. Brez kompenzacijskih ukrepov se poveča
primanjkljaj in dolg ([`fiscal-estimates.md`](fiscal-estimates.md)). Kdo bo razliko plačal, z višjimi
davki, nižjimi izdatki ali prihodnjimi generacijami prek dolga, zakon ne določa. Vlada je napovedala
rebalans proračuna, če bo zakon potrjen, in kot vire prihrankov omenila nadzor nad socialnimi transferji,
zamik investicij v zdravstvu in bolniške odsotnosti, brez ovrednotenja po ukrepih
([`fiscal-estimates.md`](fiscal-estimates.md)). Zato končne porazdelitve ni mogoče oceniti. To je jedro hipoteze H9: neposredna korist posameznika ne pove, kaj
bo ostalo, ko bo strošek pokrit.

## Česa ne vemo

- Porazdelitve po gospodinjstvih za druge ukrepe (kapica, pokojnina ob delu, normiranci, najem, znižana
  osnova). Potrebni bi bili mikropodatki in mikrosimulacijski model. Za DDV na hrano in energente sta
  narejena scenarija; za prispevek za DO od pokojnin velja sorazmernost iz zakona.
- Medgeneracijske porazdelitve dolga.
- Kolikšen delež znižanja DDV se res prenese v cene.

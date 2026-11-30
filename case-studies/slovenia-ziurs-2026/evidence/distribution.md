# Porazdelitev učinkov

**English abstract.** A first distributional reading of the main measures (assignment, section 8),
limited to what data allow.

Lower VAT on food is the one measure we can put in a scenario by income. Using SURS household
budget data for 2022, and assuming that the foods listed in ZIURS are the same share of food spending
in every quintile and that the cut passes fully into prices:
- in euros, the richest fifth of households would gain about twice as much as the poorest fifth,
  because it spends more on food;
- as a share of total spending, the poorest fifth would gain most.

Under these assumptions both the Government's objection (higher spenders gain more) and the
proposers' claim (it relieves lower incomes) hold, each by a different measure. The data do not test
the assumptions; the indices are a scenario, not measured incidence.

For the other measures we can say who is eligible, not how much each household gains:
- the cap reaches the top 1.34–1.37 % of employees by pay, and other contribution payers above it;
- the full pension while working reaches those meeting the full retirement conditions who keep
  working;
- the tax changes reach the lump-sum self-employed and landlords;
- the long-term care change reaches all pensioners.

How the cost is financed, which decides who ultimately pays, is not known.

Stanje: 30. 11. 2026. Izračun: [`../analysis/food-vat-distribution.mjs`](../analysis/food-vat-distribution.mjs)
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

Vlada ocenjuje razbremenitev na okoli 3 EUR na potrošnika mesečno in navaja, da več pridobijo tisti z
višjo potrošnjo (`dz-15x-59cf07104085-2`, str. 37). Ob zgornjih predpostavkah se to iz podatkov SURS
pokaže v evrih, hkrati pa je razbremenitev glede na porabo največja pri gospodinjstvih z najnižjimi
dohodki. Lastni sklep, pogojen s predpostavkami: ukrep bi bil v evrih regresiven, glede na porabo
progresiven. Indeksi so scenarij, ne izmerjena incidenca (neodvisni pregled Codex, R5). Kateri pogled je pomembnejši, je vrednostno vprašanje.

## Drugi ukrepi: kdo je upravičen

| ukrep | kdo je upravičen | kaj vemo o porazdelitvi |
| --- | --- | --- |
| razvojna kapica | zavezanci za prispevke po ZPSV z osnovo nad 7.500 EUR; med zaposlenimi oktobra 2025 1,34–1,37 % | korist je izključno v vrhu porazdelitve plač; kapica seže pod mejo pravic in lahko zniža tudi pokojninsko osnovo, odvisno od zavarovalne zgodovine ([`cap-study.md`](cap-study.md)) |
| polna pokojnina ob delu | kdor izpolni pogoje po tretjem ali četrtem odstavku 27. člena ZPIZ-2 (62 let in 40 let pokojninske dobe, ali 40 let pokojninske dobe brez dokupa in starost, ki je v letih 2026 in 2027 60 let in nato postopno narašča; `ul-2025-90-zpiz2o`, str. 10202–10203, preverjeno ob sliki strani) in dela naprej | porazdelitve po dohodku nismo našli; Fiskalni svet ocenjuje strošek na 257 mio EUR |
| prenehanje pogodbe po samem zakonu | delavci s pogodbo o zaposlitvi ob izpolnitvi pogojev | prizadene starejše delavce, ki delodajalcu ne predlagajo nadaljevanja ali jim ta ne ugodi |
| normiranci in najem | samostojni podjetniki z normiranimi odhodki, najemodajalci | porazdelitve po dohodku nismo našli |
| znižana osnova (145.a ZPIZ-2) | samozaposleni in kmetje s prihodki do minimalne plače | korist je pri nižjih prihodkih; nižja osnova pomeni tudi nižje pravice |
| ukinitev prispevka za DO od pokojnin | vsi uživalci pokojnin | porazdelitve po višini pokojnin nismo izračunali |

## Kdo plača

Fiskalni svet ocenjuje, da se ukrepi ne financirajo sami. Brez kompenzacijskih ukrepov se poveča
primanjkljaj in dolg ([`fiscal-estimates.md`](fiscal-estimates.md)). Kdo bo razliko plačal, z višjimi
davki, nižjimi izdatki ali prihodnjimi generacijami prek dolga, zakon ne določa. Zato končne
porazdelitve ni mogoče oceniti. To je jedro hipoteze H9: neposredna korist posameznika ne pove, kaj
bo ostalo, ko bo strošek pokrit.

## Česa ne vemo

- Porazdelitve po gospodinjstvih za druge ukrepe. Potrebni bi bili mikropodatki in mikrosimulacijski
  model.
- Medgeneracijske porazdelitve dolga.
- Kolikšen delež znižanja DDV se res prenese v cene.

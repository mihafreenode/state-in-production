# Porazdelitev učinkov

**English abstract.** A first distributional reading of the main measures (assignment, section 8),
limited to what data allow.

Lower VAT on food is the one measure we can quantify by income. Using SURS household budget data
for 2022:
- in euros, the richest fifth of households gains about twice as much as the poorest fifth, because
  it spends more on food;
- as a share of total spending, the poorest fifth gains most.

Both the Government's objection (higher spenders gain more) and the proposers' claim (it relieves
lower incomes) are therefore true, each by a different measure.

For the other measures we can say who is eligible, not how much each household gains:
- the cap reaches the top 1.34 % of employees by pay;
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
višjo potrošnjo (`dz-15x-59cf07104085-2`, str. 37). Podatki SURS to potrjujejo v evrih in hkrati kažejo,
da je razbremenitev glede na porabo največja pri gospodinjstvih z najnižjimi dohodki. Lastni sklep: ukrep je
v evrih regresiven, glede na porabo progresiven. Kateri pogled je pomembnejši, je vrednostno vprašanje.

## Drugi ukrepi: kdo je upravičen

| ukrep | kdo je upravičen | kaj vemo o porazdelitvi |
| --- | --- | --- |
| razvojna kapica | zaposleni s plačo nad 7.500 EUR bruto, oktobra 2025 1,34 % zaposlenih | korist je izključno v vrhu porazdelitve plač; po poenostavljenem izračunu se jim zniža tudi pokojninska osnova ([`cap-study.md`](cap-study.md)) |
| polna pokojnina ob delu | kdor izpolni pogoje po 27. členu ZPIZ-2 (40 let dobe brez dokupa in 60 let) in dela naprej | porazdelitve po dohodku nismo našli; Fiskalni svet ocenjuje strošek na 257 mio EUR |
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
  model, npr. EUROMOD (UMAR in Inštitut za ekonomska raziskovanja ga uporabljata).
- Medgeneracijske porazdelitve dolga.
- Kolikšen delež znižanja DDV se res prenese v cene.

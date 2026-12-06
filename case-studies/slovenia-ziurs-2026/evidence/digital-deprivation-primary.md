# Digitalne veščine in prikrajšanost: preverba različnih razvojnih meril

**English abstract.** Eurostat reproduces the reported digital-skills values but places Slovenia 25th, not 26th, for basic skills in 2025. Deprivation values and selected age rankings are reproduced. Slovenia has the lowest severe deprivation in the EU in each year 2022–2025. The article's ICT-specialist shares (3.8% / 4.8%) are not reproduced by the current Eurostat data (4.3% for Slovenia in 2024, 4.5% in 2025; EU 4.9% and 5.0%). Low severe deprivation is a strength worth preserving, not evidence that every household can afford every essential item. Neither series identifies the effect of ZIURS.

Namen: preprečiti, da se razvoj enači z enim kazalnikom ali da se prenese napačen rang. Članka `razvojnik-digital-skills-2026` (6. 8.) in `razvojnik-deprivation-2026` (20. 11.) sta zajeta, njune vrednosti preverjene neposredno pri Eurostatu. Primarna vira: **D** = `eurostat-digital-skills-primary`, zbirka `isoc_sk_dskl_i21`; **S** = `eurostat-deprivation-2025-primary`, zbirka `ilc_mdsd11`; **G** = `eurostat-smsd-definition`. Hashi, URL in čas zajema so v manifestu. Pogoji Eurostata in Razvojnika so že zajeti; članka ostaneta zasebna.

Ponovitev: `node analysis/digital-deprivation-check.mjs` (Node 24.19.0), brez omrežja, vhodna hasha preverjena. Izpis [JSON](../data/derived/digital-deprivation-check.json) shrani selektorje, indekse celic, oznake in vseh 27 primerjanih držav. Rang je število strogo boljših vrednosti plus ena; vezana mesta se ne razvežejo. To je trenutni zajem, ne dokaz identičnosti s prvotnim prenosom članka. Vrednosti so odstotki, ne število oseb.

| ID | Vrsta | Vir in lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| DDP01 | empirical finding | D, IND_TOTAL, I_DSK2_BAB, SI/EU27_2020, 2023/2025 | Osnovne ali višje veščine: SI 46,7 in 46,5; EU 55,56 in 60,4. | Kazalnik splošnih digitalnih veščin, ne poklicna sestava upravičencev kapice. |
| DDP02 | own analytical conclusion | D; skripta, digital[0–1] | Uvrstitev SI od najboljšega: 22. leta 2023, 25. leta 2025. | Povzetek članka navaja 26.; njegovo besedilo o dveh državah za Slovenijo je skladno s 25. mestom. Točkovne ocene, ne test značilnosti razlik. |
| DDP03 | empirical finding | D, I_DSK2_AB, isti državi/leti | Nad osnovno ravnijo: SI 18,88 in 19,8; EU 27,32 in 31,43. | Iz tega ne sledi, da vsi drugi ne zmorejo digitalne preobrazbe podjetij. |
| DDP04 | own analytical conclusion | D; skripta, digital[2–3] | SI je pri višjih veščinah v obeh letih 24. | Ista metodološka meja kot DDP02; ne vzročna ocena davčnih spodbud. |
| DDP05 | empirical finding | S, sex=T, age=TOTAL, 2025, SI/EU27_2020 | Huda materialna in socialna prikrajšanost: SI 1,9; EU 6,3. | Anketni kazalnik SMSD, ne dohodkovna revščina ali celotna blaginja. |
| DDP06 | verified fact | G, uvodna definicija in seznam postavk | SMSD zahteva prisilno pomanjkanje vsaj sedmih od trinajstih postavk. | Odsotnost SMSD ne pomeni, da oseba zmore vse postavke; ohlapni uvod članka je širši od definicije. |
| DDP07 | own analytical conclusion | S; skripta, deprivation[0–5] | SI ima najnižjo skupno točkovno oceno; pri otrocih je tretja, pri 18–64 letih prva, pri 65+ štirinajsta, 65–74 deseta in 75+ petnajsta. | Majhne razlike niso dokazana statistična prednost. Ne preverja trditve o vseh preteklih letih. |
| DDP08 | empirical finding | S, Y_GE65, SI/EU27_2020, 2025 | Pri 65+ je SI 2,9, EU 4,9. | Starostna skupina ni enaka populaciji prejemnikov pokojnine ali DO. |
| DDP09 | own analytical conclusion | DDP01–08, H1/H9 | Razvojni problem veščin sobiva z dobrim skupnim socialnim izidom in šibkejšim izidom starejših. Presoja reform mora preverjati izboljšave in ohranitev doseženih rezultatov. | Podatki ne pripišejo izida sedanji davčni zasnovi in ne napovedujejo učinka ZIURS. |

Obseg: neposredno preverjene navedene serije in starostne primerjave. IKT zaposlenost in obdobje 2022–2025 sta dodatno preverjena spodaj; zgodovina pred 2022 in vse podskupine člankov niso potrjene. Osnovni JSON ohrani oznake kakovosti; intervalov zaupanja in mikropodatkov ne vsebuje. To omejuje razlago rangov.

## Dodatna preverba obsega in časovnih vrst

| ID | Vrsta | Vir in lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| DDP10 | verified fact | `eurostat-digital-skills-definition`, Measuring digital skills in the EU | Kazalnik zadeva starost 16–74 let; veščine približa z opravljenimi aktivnostmi na petih področjih. | Ni neposredni preizkus znanja vseh prebivalcev ali zmožnosti organizacij za digitalno preobrazbo. |
| DDP11 | own analytical conclusion | `eurostat-deprivation-history-primary`, TOTAL/T/PC, SI in EU27, 2022–2025; skripta history | SI ima najnižjo točkovno oceno v vseh štirih letih; vrednosti 1,4, 2,0, 1,8 in 1,9 %. | Potrdi štiriletno trditev, ne statistične značilnosti razlik ali vzročnega mehanizma. |
| DDP12 | empirical finding | `eurostat-ict-specialists-primary`, PC_EMP, SI/EU27_2020, 2024/2025 | Trenutni zajem: SI 4,3 % v 2024 in 4,5 % v 2025; EU 4,9 % in 5,0 %. Oznaka e je pri SI 2024 ter EU v obeh letih. | Prvotno navedeni 3,8 % / 4,8 % za 2024 nista ponovljena. Brez izvirnega prenosa članka ne razlikujemo revizije od napačne letnice ali navedbe. |
| DDP13 | own analytical conclusion | DDP12 | Smer zmanjševanja razlike do EU ostane, velikost izboljšanja iz članka pa ni reproducirana s trenutnimi podatki. | Zaposleni IKT strokovnjaki niso vsi upravičenci kapice in sprememba deleža ni sama dokaz selitev. |

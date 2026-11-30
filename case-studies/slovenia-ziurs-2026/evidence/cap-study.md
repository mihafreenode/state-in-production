# Razvojna kapica: koga zajame prag 7.500 EUR

**English abstract.** The adopted act caps the base for all social contributions at EUR 7,500
gross a month (new article 6.a ZPSV). In October 2025, 1.34 % of employees earned more than
that. The threshold sits high in the distribution of the occupations the assignment names:
- mechanical, electrical and electronics engineers, software developers and systems analysts:
  between the 90th and 99th percentile, so between 1 % and 10 % of each group are above it;
  their medians are EUR 3,100 to 3,700;
- doctors: below the upper quartile, so more than a quarter are above it;
- chief executives and board members: below the median, so more than half are above it;
- other managers: between the upper quartile and the 90th percentile, so 10–25 % are above.

This supports the hypothesis that most development engineers do not benefit directly. It
equally shows a tail of highly paid engineers and developers who do, which is the group the
proposers' strongest argument is about. The data are October monthly pay by occupation. They
give no head counts of beneficiaries by occupation and do not capture annual bonuses.

Stanje: 30. 11. 2026. Vir: SURS (SiStat 0711359S in 0782584S, `surs-0711359s`, `surs-0782584s`).
Izpeljava je naša: [`analysis/cap-occupations.mjs`](../analysis/cap-occupations.mjs) zapiše
[`data/derived/cap-occupations.csv`](../data/derived/cap-occupations.csv) za vseh 608 skupin
poklicev in [`data/derived/cap-share-above.csv`](../data/derived/cap-share-above.csv). Vrsta
trditev: empirične ugotovitve iz uradne statistike in lastni analitični sklepi; slednji so
označeni.

## Pravna ureditev

Novi 6.a člen ZPSV (14. člen ZIURS) določa najvišjo mesečno osnovo za vse prispevke za
socialno varnost in za vse zavezance, 7.500 EUR. Znesek je nominalen. Fiskalni svet ocenjuje,
da je ob napovedani povprečni plači za 2027 prag približno 2,6-kratnik povprečne plače in da
bo upravičencev skoraj 22 tisoč ([`fiscal-estimates.md`](fiscal-estimates.md)).

Kapica zmanjša prispevke delavca in delodajalca. Kako se razbremenitev razdeli med njiju, ni
odvisno samo od zakona, temveč od pogajanj o plači. Učinek na pravice iz zavarovanj
(pokojninska osnova) še ni analiziran.

## Kje leži prag v porazdelitvi plač (oktober 2025, bruto)

| skupina poklicev (SKP-08) | mediana | 90. percentil | 99. percentil | delež nad pragom |
| --- | ---: | ---: | ---: | --- |
| vsi zaposleni | 2.139 | 4.142 | 8.120 | 1,34 % (iz porazdelitve) |
| 2144 inženirji strojništva | 3.211 | 5.328 | 9.342 | 1–10 % |
| 2151 inženirji elektrotehnike | 3.389 | 5.923 | 10.266 | 1–10 % |
| 2152 inženirji elektronike | 3.696 | 6.122 | 10.605 | 1–10 % |
| 2511 sistemski analitiki | 3.734 | 6.004 | 10.391 | 1–10 % |
| 2512 razvijalci programske opreme | 3.400 | 5.573 | 8.646 | 1–10 % |
| 211 strokovnjaki fizikalnih in zemeljskih ved | 3.175 | 5.652 | 9.703 | 1–10 % |
| 2221 strokovnjaki za zdravstveno nego | 3.328 | 5.362 | 7.736 | 1–10 % |
| 3 tehniki in drugi strokovni sodelavci | 2.426 | 4.066 | 7.209 | pod 1 % |
| 13 menedžerji za proizvodnjo in strokovne storitve | 3.342 | 6.741 | 13.370 | 1–10 % |
| 12 menedžerji za poslovne funkcije in komercialo | 3.582 | 7.750 | 15.000 | 10–25 % |
| 1330 menedžerji za IKT | 3.733 | 8.104 | 15.510 | 10–25 % |
| 221 zdravniki | 6.150 | 10.499 | 16.760 | nad 25 % |
| 1120 generalni direktorji in člani uprav | 8.136 | 16.460 | 42.363 | nad 50 % |

Zneski so v EUR, zaokroženi na evro; natančne vrednosti so v CSV. Delež nad pragom je razpon
med percentiloma, ki ju SURS objavlja. »Nad 25 %« pomeni, da je zgornji kvartil nad pragom;
»nad 50 %«, da je nad pragom mediana. SURS za raziskovalce kot poklic nima posebne skupine;
najbližje sta skupini 21 in 211.

Med 608 skupinami poklicev je prag nad 99. percentilom v 245, med 90. in 99. v 74, med zgornjim
kvartilom in 90. percentilom v 12 in pod zgornjim kvartilom v 5. Za 272 skupin SURS 99.
percentila ne objavi.

## Kaj podatki povedo in česa ne

Preverjeno iz podatkov:
- Za tipične razvojne inženirje in razvijalce je prag krepko nad mediano, pri 2,0- do
  2,4-kratniku mediane njihove skupine (stolpec `threshold_to_median` za skupine 211, 2144,
  2151, 2152, 2511, 2512, 2514 in 2519). Nad njim je manj kot desetina skupine.
- Skupine, v katerih je nad pragom četrtina ali več, so zdravniki, direktorji in člani uprav.
  Zdravniki so večinoma zaposleni v javnem sektorju. Tam kapica zniža stroške dela države, česar
  ocena Fiskalnega sveta ne zajame. Fiskalni svet ocenjuje, da je v sektorju država nad
  pragom okoli 2 tisoč zaposlenih.

Česa ne vemo:
- **Števila upravičencev po poklicih.** Tabela daje porazdelitev znotraj poklica, ne pa števila
  zaposlenih nad pragom. Za sestavo upravičencev bi bili potrebni individualni podatki
  (FURS, SURS, ZPIZ). Fiskalni svet navaja, da jih nima.
- **Letnega dohodka.** Oktobrska plača ne zajame bonusov in enkratnih izplačil. Kapica je
  mesečna, zato so lahko mesečna izplačila nad pragom pogostejša, kot kaže oktober.
- **Odziva.** Ne vemo, ali bodo podjetja zaradi kapice dvignila plače, zaposlila drugače ali
  preoblikovala izplačila.

## Argument zagovornikov in podatki

Zagovorniki trdijo, da je kapica ključna za ohranjanje in privabljanje visoko usposobljenih
kadrov (poročilo odbora, str. 4, `dz-15x-e49ceb539fc7-1`). Podatki tega ne ovržejo. Med
inženirji in razvijalci obstaja rep, ki zasluži več od praga: v vsaki od teh skupin vsaj 1 %,
pri 99. percentilu 8.600 do 10.600 EUR. Za te ljudi kapica neposredno zniža strošek dela.
Ali je ta rep tisti, ki je za razvoj odločilen in mobilen, pa podatki o plačah ne povedo. Za to
so potrebni dokazi o mobilnosti visoko usposobljenih in o odzivu na davke, ki še niso zbrani.

Lastni analitični sklep: hipotezo H4, da kapica slabo cilja tipične inženirske in
raziskovalne kadre, podatki podpirajo za tipičnega, ne pa za najvišje plačanega pripadnika
teh poklicev. Večino neposredne koristi po številu oseb dobijo skupine, v katerih je nad pragom
velik delež: vodstvo in zdravniki. To je sklep iz porazdelitve, ne iz števila upravičencev, in
ga je treba preveriti z individualnimi podatki.

## Odprto

| vprašanje | kdo ali kaj odgovori |
| --- | --- |
| Koliko upravičencev je v posameznem poklicu in dejavnosti? | FURS, SURS (individualni podatki), Fiskalni svet |
| Kako se razbremenitev razdeli med delodajalca in delavca? | empirična literatura o incidenci prispevkov; podatki po uveljavitvi |
| Kako kapica vpliva na pokojninsko osnovo in prihodnje pravice upravičencev? | ZPSV, ZPIZ-2; ZPIZ |
| Kaj pravi empirična literatura o mobilnosti in davčni občutljivosti visoko usposobljenih? | zajem literature (OECD, EK, akademske študije) |

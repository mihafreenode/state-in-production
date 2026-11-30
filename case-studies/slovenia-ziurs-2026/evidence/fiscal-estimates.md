# Ocene javnofinančnih učinkov

**English abstract.** Three bodies estimated the static fiscal cost. The proposers (April) and
the Government (May) estimated the bill; the Fiscal Council (September) estimated the adopted
act for 2027. The proposers put the annual cost at about EUR 572 million; the Fiscal Council
at EUR 1,195 million (1.48 % of GDP) for 2027, including temporary measures. Most of the
difference comes from two measures:
- the full pension while working, which the proposers did not count at all and the Fiscal
  Council puts at EUR 257 million;
- the contribution cap: 55.7 (proposers), 146 (Government) and 265 (Fiscal Council, close to
  the estimates of ZPIZ and ZZZS).

The cap's threshold is nominal, so the number of beneficiaries grows with wages, from about 13
to about 22 thousand. The Fiscal Council's dynamic simulations recover about a quarter of the
cost in the short run and about half after ten years. Debt is on average just over 8
percentage points of GDP higher after ten years; full self-financing would need a multiplier
above 2. All figures are model results of their authors, not facts. The table lines them up
but does not reconcile them.

Stanje: 30. 11. 2026. Vsaka številka je v [`fiscal-estimates.csv`](fiscal-estimates.csv) z virom in
stranjo. Vse so preverjene ob slikah strani. Primerjavo izračuna [`tools/fiscal-compare.mjs`](../tools/fiscal-compare.mjs)
v [`data/derived/fiscal-comparison.csv`](../data/derived/fiscal-comparison.csv).

## Kdo je kaj ocenil

| | predmet | leto | vir |
| --- | --- | --- | --- |
| predlagatelji | predlog zakona (59 členov) | »letno«, posebej 2026 | predlog, str. 18 |
| Vlada | predlog zakona | letno, po ukrepih | mnenje Vlade, 7. 5. 2026 |
| Fiskalni svet | sprejeto besedilo (63 členov) | 2027 | analiza, september 2026, Tabela 1.1 |

Predlog in sprejeto besedilo nista isti predmet. Primer: sprejeto besedilo prispevek za
dolgotrajno oskrbo od pokojnin ukine, predlog pa je plačilo le prenesel na ZPIZ
([`participants-objections.md`](participants-objections.md)).

## Statični učinek, mio EUR

| ukrep (členi sprejetega besedila) | predlagatelji | Vlada | Fiskalni svet | FS / predlagatelji |
| --- | ---: | ---: | ---: | ---: |
| normiranci (2., 3.) | 59 | 60–100 | 79 | 1,3 |
| najem (4.) | 30 | 30 | 40 | 1,3 |
| razvojna kapica (14.) | 55,7 | 146 | 265 | 4,8 |
| polna pokojnina ob delu (19.) | ni ocenjeno | ni številke | 257 | |
| mikro s.p. (21.) | 90 | 70 | 132 | 1,5 |
| dolgotrajna oskrba (22., 23.) | 65 | 76,3 | 81 | 1,2 |
| DDV, hrana (25., 26.) | 100 | do 100 | 159 | 1,6 |
| DDV, energenti, 9 mesecev (40.) | 172 | 130 | 183 | 1,1 |
| **skupaj** | **571,7** | | **1.195** | **2,1** |

Seštevki in razmerja so izračunani. Vladin znesek za dolgotrajno oskrbo (76,3) ni primerljiv z
drugima: je vsota dveh postavk, od katerih Vlada le prvo opiše kot izpad. Postavki: 6,3 za postranski poklic in okoli 70, kolikor prispevki upokojencev letno prinesejo
v blagajno. Slednjih Vlada ne opiše kot izpad, temveč kot prenos bremena na ZPIZ in prek
njega na proračun.

## Zakaj se ocene razlikujejo

1. **Polna pokojnina ob delu.** Predlagatelji je v oceni ne navedejo in zapišejo, da predlog
   »nima drugih finančnih posledic«. Fiskalni svet jo oceni na 257 mio EUR, skoraj enako kot
   ZPIZ. Ocena je odvisna od tega, koliko ljudi bo po izpolnitvi pogojev delalo naprej.
   Dodatno jo oteži 24. člen, po katerem pogodba o zaposlitvi takrat preneha.
2. **Razvojna kapica.** Tri ocene z različnimi podatki in leti:
   - Vlada: podatki odmere 2023, okoli 1,2 % zavezancev s plačo, neto 146 mio EUR (ZPIZ −106,
     ZZZS −67, proračun +27 iz višje dohodnine);
   - Fiskalni svet: leto 2027 s skoraj 22 tisoč upravičenci. Ker je prag nominalen (7.500 EUR),
     pade s trikratnika na okoli 2,6-kratnik povprečne plače.
   - predlagatelji: kako so prišli do 55,7 mio EUR, v predlogu ni pojasnjeno.

   Ocena Vlade (2023) in ocena Fiskalnega sveta (2027) se razlikujeta tudi zato, ker se z rastjo
   plač in nominalnim pragom število upravičencev povečuje. Ali sta po uskladitvi leta istega reda,
   nismo izračunali. Neusklajena je predvsem ocena predlagateljev, ki je ne pojasnijo.

   Ocena Fiskalnega sveta ne upošteva, da država kot delodajalec plača manj prispevkov za
   okoli 2 tisoč svojih zaposlenih nad pragom. Zato je v tem delu previsoka.
3. **Leto in obseg.** Predlagatelji ocenjujejo leto 2026 in »letno«, Fiskalni svet leto 2027.
   Ta vključuje 9-mesečno znižanje DDV na energente (183) in znižano osnovo, ki se lahko
   koristi največ 24 mesecev (132). Fiskalni svet izrecno pravi, da vsota ni trajni letni
   strošek.
4. **Predpostavke o vedenju.** Fiskalni svet pri DDV predpostavi popoln prenos v cene, kar
   oceno poveča. Pri najemu dopušča, da nižja stopnja pritegne več prijavljenih najemnin. 5 %
   stopnje za določene skupine ne oceni, ker za to ni podatkov.

## Dinamični učinek (Fiskalni svet)

Številke so rezultati modelov, glede na scenarij brez ukrepov (analiza, str. 8–10):
- primanjkljaj v prvem letu večji za 0,7–1,4 % BDP (multiplikatorji) ali 0,8–1,2 % BDP
  (modela SVAR in QUEST z reakcijsko funkcijo fiskalne politike);
- po desetih letih za 0,3–1,0 % oziroma 0,2–1,1 % BDP;
- dolg po desetih letih v povprečju za dobrih 8 o. t. BDP višji, v najugodnejši simulaciji
  za slabe 2;
- realni BDP po desetih letih višji za okoli 0,9 % (razpon 0,2–1,6 %). To je metoda multiplikatorjev
  brez ocene Neck in sod. (2021); povprečja na slikah izločijo simulacije z negativnim učinkom na
  aktivnost (str. 11, opomba pod slikama 2.3 in 2.4). Model SVAR ob prilagajanju izdatkov pokaže
  padec realnega BDP na kratek in dolg rok, model QUEST po desetih letih okoli 0,2 % (str. 11).

Rast bi neposredni strošek v celoti pokrila šele pri multiplikatorju nad 2. Fiskalni svet
uporabi povprečji 0,4 (kratek rok) in 0,8 (dolg rok); za Slovenijo sta 0,3 in 0,4.

Izbira multiplikatorjev odloči, koliko stroška se povrne. Fiskalni svet sam navaja tudi višje
vrednosti:
- pregled van der Wielen (2020): 1,3 kratkoročno in 1,6 dolgoročno, za države EU 0,6 in 1,3
  (opomba 31, str. 8);
- za Slovenijo v analizi, ki jo navaja (Kilponen in sod. 2015), dolgoročni multiplikator trajnega
  povečanja davka na dohodek iz dela -1,4 in davka na dohodek iz kapitala -3,3; po absolutni
  vrednosti med višjimi v evrskem območju (opomba 26, str. 7). Predznak velja za povečanje davka;
  pri znižanju je učinek na aktivnost pozitiven.

Kapica je trajno znižanje davčnega bremena dela. Pri višjih vrednostih bi rast povrnila precej
več kot polovico stroška, samofinanciranja pa ne bi dosegla, ker je za to potreben multiplikator
nad 2. To je lasten sklep iz številk Fiskalnega sveta, ne njegova ocena; preverjen ni z
izračunom.

Manjše dolgoročno poslabšanje v modelih ni samo posledica rasti. Model sam zniža izdatke
(reakcijska funkcija), kar zmanjša tudi pozitivni učinek na rast. Brez tega prilagajanja
ostane primanjkljaj po SVAR na ravni statičnega učinka in se dolgoročno še poglobi. To je
pomembno za vprašanje, kdo bo razliko plačal: odgovor je vgrajen v predpostavko modela, ne v
zakon.

## Srednjeročno: ZIURS in koalicijska pogodba

Fiskalni svet je junija 2026 ocenil koalicijsko pogodbo za mandat 2026–2030 (KP26,
`fs-2026-06-ocena-koalicijske-pogodbe`). ZIURS obravnava kot dodaten sloj na izhodiščnem stanju:
- uveljavitev ZIURS bi pomenila dodatno odstopanje od zavez iz srednjeročnega fiskalno-strukturnega
  načrta (str. 7);
- če bi bili poleg ZIURS v enem letu uveljavljeni še finančno ovrednoteni ukrepi KP26, bi se brez
  kompenzacijskih ukrepov primanjkljaj lahko povečal na okoli 5,5 do 6,5 % BDP, v ostrem scenariju
  ECB do 8 % BDP (str. 10, preverjeno ob sliki). Simulacija je po navedbi Fiskalnega sveta
  indikativna.

Opomba 11 na isti strani pove, da KP26 izrecno napoveduje uvedbo socialne kapice pri 2,5-kratniku
povprečne plače v roku enega leta. Zato je Fiskalni svet učinek kapice iz ZIURS v tej simulaciji
izločil. Kapica v ZIURS je torej ukrep koalicijske pogodbe, uveden pred oblikovanjem vlade. Za
hipotezo H5 to velja za en ukrep. Celotne vsebine ZIURS s koalicijsko pogodbo še nismo primerjali,
ker pogodba ni zajeta.

## Česar nobena ocena ne zajame

- prihranka države kot delodajalca pri kapici;
- učinka 24. člena na zaposlenost starejših in na ocenjeni strošek polne pokojnine;
- vedenjskih odzivov pri kapici (preoblikovanje plačil, selitev dohodkov). Ti lahko oceno
  spremenijo v obe smeri;
- porazdelitve koristi po dohodku. Vlada pri hrani navaja okoli 3 EUR razbremenitve na
  mesec in večjo korist za tiste z višjo potrošnjo.

## Odprto

| vprašanje | kdo ali kaj odgovori |
| --- | --- |
| Kako so predlagatelji izračunali 55,7 mio EUR za kapico? | predlagatelji; izračun ni v spisu |
| Kakšni sta oceni ZPIZ in ZZZS, na kateri se sklicuje Fiskalni svet? | ZPIZ, ZZZS (odgovor Fiskalnemu svetu po ZFisP-1) |
| Ali je Ministrstvo za finance pripravilo samostojno oceno sprejetega besedila? | Ministrstvo za finance |
| Koliko bi kapica znižala stroške dela v sektorju država? | portal plač; Ministrstvo za javno upravo |

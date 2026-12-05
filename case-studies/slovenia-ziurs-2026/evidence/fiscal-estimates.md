# Ocene javnofinančnih učinkov

**English abstract.** Four bodies estimated the static fiscal cost by measure. The proposers
(April) and the outgoing Government (May) estimated the bill; the Fiscal Council (September) and the
new government's Ministry of Finance (November) estimated the adopted act. The proposers put the annual cost at about EUR 572 million; the Fiscal Council
at EUR 1,195 million (1.48 % of GDP) for 2027, including temporary measures. Most of the
difference comes from two measures:
- the full pension while working, which the proposers did not count at all and the Fiscal
  Council puts at EUR 257 million;
- the contribution cap: 55.7 (proposers), 146 (Government) and 265 (Fiscal Council).

The cap's threshold is nominal, so the number of beneficiaries grows with wages. The Fiscal Council
expects almost 22 thousand in 2027. In its dynamic simulations the deficit is 0.7–1.4 % of GDP higher
in the first year and 0.3–1.0 % after ten years. Debt is on average just over 8
percentage points of GDP higher after ten years; full self-financing would need a multiplier
above 2. In June 2026 the Fiscal Council found that ZIURS together with the costed measures of the
coalition agreement could raise the deficit to about 5.5 to 6.5 % of GDP without offsetting measures.
It calls this simulation indicative. It left the cap out, because the coalition agreement itself
announces a cap. The European Commission, in the Council's recommendation of July 2026, puts the cost of the
measures adopted on 11 May 2026 at 0.5 to 1.0 % of GDP in 2026, mostly not temporary; it does
not name ZIURS. The new government's draft budgetary plan for 2027 does not mention ZIURS and its
projections do not include it. In its opinion of 24 November 2026 the Commission names ZIURS, puts it at
around 1.2 % of GDP and includes it in its forecast: a 2027 deficit of 4.5 % of GDP against the plan's
2.5 %, and a risk of material non-compliance with the fiscal rules. In November 2026 the new government's Ministry of Finance put the
annual effect at EUR 647 million (0.8 % of GDP), below the Fiscal Council on every measure; its own
table nets static costs against some second-round revenue. A ministry news item gives EUR 848 million
as the static figure. That does not match the sum of the measures in its own table (EUR 766 million),
and how it was computed is not explained. The same item cites an IMF figure that is not in the captured
sources. The minister said the budget would be revised if the act stands; no costed offsetting measures
are in any captured document. As reported by RTV, the Fiscal Council's president said its dynamic result is "fairly close" to the
ministry's, but that the deficit would fall to about EUR 600–700 million only gradually, after a year or
two. In our reading the first-year ranges overlap (Fiscal Council 0.7–1.4 % of GDP, ministry 0.78–0.88 %),
and the static costs per measure already differ; how much of the gap is timing, how much the static
estimates and how much other model assumptions has not been decomposed. MMC (3 December 2026) reported
ZPIZ's own scenarios for the pension fund alone: EUR 60–240 million for the full pension while working,
45–180 million for the reduced base and 150 million for the cap. Their maxima add up to the 570 million
the campaigns attribute to ZPIZ; in our reading they are not directly comparable with the estimates above,
which cover all contributions or all public finances. A newly captured primary ZPIZ response prepared for the May council meeting estimates EUR 640 million for the original bill: 240 million for pensions, 150 million for the cap, 180 million for the reduced base and 70 million for transferring long-term-care payments to ZPIZ. The adopted act changed the last mechanism and the reduced-base rules. This draft response does not establish the later reported take-up ranges or a EUR 570 million adopted-act estimate. All figures are model results of their
authors, not facts. The table lines them up
but does not reconcile them. The Council's October current-policy baseline projects a 2027
general-government deficit of 3.4 % of GDP and explicitly excludes ZIURS. Its December bulletin
instead monitors 2026 state-budget execution. Neither document establishes the attribution to the
Council of the Commission's 4.5 % forecast; the campaign attribution remains unconfirmed.

Stanje: 1. 12. 2026, dopolnjeno 2. 12. 2026 (izjava predsednika Fiskalnega sveta, rebalans), 3. 12. 2026 (scenariji ZPIZ) in 4. 12. 2026 (oktobrska projekcija FS, decembrska realizacija in primarni majski odziv ZPIZ). Ocene ukrepov so v [`fiscal-estimates.csv`](fiscal-estimates.csv) z virom in
stranjo. Vse so preverjene ob slikah strani. Primerjavo izračuna [`tools/fiscal-compare.mjs`](../tools/fiscal-compare.mjs)
v [`data/derived/fiscal-comparison.csv`](../data/derived/fiscal-comparison.csv).

## Kdo je kaj ocenil

| | predmet | leto | vir |
| --- | --- | --- | --- |
| predlagatelji | predlog zakona (59 členov) | »letno«, posebej 2026 | predlog, str. 18 |
| Vlada | predlog zakona | letno, po ukrepih | mnenje Vlade, 7. 5. 2026 |
| Fiskalni svet | sprejeto besedilo (63 členov) | 2027 | analiza, september 2026, Tabela 1.1 |
| Evropska komisija | ukrepi, sprejeti 11. 5. 2026 (ZIURS ni imenovan) | 2026 | priporočilo Sveta, 3. 7. 2026, uvodna izjava 11 |
| Evropska komisija | ZIURS (imenovan) | 2027 | mnenje o osnutku proračunskega načrta, 24. 11. 2026, uvodni izjavi 13 in 16 |
| Ministrstvo za finance (nova vlada) | sprejeto besedilo | letno | ocena, november 2026 (`mf-2026-11-ocena-ucinkov-ziurs`) |

Predlog in sprejeto besedilo nista isti predmet. Primer: sprejeto besedilo prispevek za
dolgotrajno oskrbo od pokojnin ukine, predlog pa je plačilo le prenesel na ZPIZ
([`participants-objections.md`](participants-objections.md)).

## Statični učinek, mio EUR

| ukrep (členi sprejetega besedila) | predlagatelji | Vlada | Fiskalni svet | MF (nova vlada) | FS / predlagatelji |
| --- | ---: | ---: | ---: | ---: | ---: |
| normiranci (2., 3.) | 59 | 60–100 | 79 | 53 | 1,3 |
| najem (4.) | 30 | 30 | 40 | 21 | 1,3 |
| razvojna kapica (14.) | 55,7 | 146 | 265 | 158 | 4,8 |
| polna pokojnina ob delu (19.) | ni ocenjeno | ni številke | 257 | 234 | |
| mikro s.p. (21.) | 90 | 70 | 132 | 64 | 1,5 |
| dolgotrajna oskrba (22., 23.) | 65 | 76,3 | 81 | 69 | 1,2 |
| DDV, hrana (25., 26.) | 100 | do 100 | 159 | 92 | 1,6 |
| DDV, energenti, 9 mesecev (40.) | 172 | 130 | 183 | 75 | 1,1 |
| **skupaj** | **571,7** | | **1.195** | **766** (vsota ukrepov) | **2,1** |

Seštevki in razmerja so izračunani ([`../data/derived/fiscal-comparison.csv`](../data/derived/fiscal-comparison.csv)).
Za MF je v vrstici skupaj vsota bruto učinkov ukrepov; ministrstvo samo kot letni učinek navaja 647 mio
EUR, ker odšteje nekatere povratne učinke na prihodke (spodaj). Vsota FS iz zaokroženih postavk je 1.196,
FS sam navaja 1.195. Vladin znesek za dolgotrajno oskrbo (76,3) ni primerljiv z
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
izločil. Kapica v ZIURS je torej ukrep koalicijske pogodbe, uveden pred oblikovanjem vlade. Celotno
primerjavo ZIURS s koalicijsko pogodbo vsebuje [`coalition-agreement.md`](coalition-agreement.md).

## Evropska komisija, Svet EU in Ministrstvo za finance

**Evropska komisija.** Svet je 3. 7. 2026 sprejel priporočilo za Slovenijo (`eu-council-2026-slovenia-csr`,
javni vir; enako besedilo je v predlogu Komisije z dne 4. 6. 2026, `eu-com-2026-224-slovenia-csr-proposal`,
str. 6). V uvodni izjavi 11 (str. 7, preverjeno ob sliki strani) navaja, da je DZ 11. 5. 2026, po presečnem
datumu pomladanske napovedi, sprejel dodatne ukrepe, ki povečujejo primanjkljaj, s področij dohodnine,
socialnih prispevkov, davkov na proizvode in socialnih transferjev. Komisija ocenjuje njihov proračunski
strošek na 0,5 do 1,0 % BDP v letu 2026. Večina ukrepov po njeni oceni ni začasnih in bi primanjkljaj
povečala v letu 2026 in pozneje. Ker sta obseg in sprejetje negotova, jih v izračunih ne upošteva.

ZIURS v priporočilu ni imenovan. Da gre zanj, je lasten sklep; podpira ga jesensko mnenje Komisije, ki
ukrepe, ki jih je sprejel DZ, imenuje ZIURS (spodaj). Zakon je edini tega mandata, sprejet 11. 5.
2026 ([`../data/derived/procedure-durations.csv`](../data/derived/procedure-durations.csv)), področja pa
se ujemajo z njegovimi ukrepi. Ocena Komisije velja za leto 2026, ocena Fiskalnega sveta (1,48 % BDP) za
leto 2027 in vključuje začasne ukrepe. Ker se razlikujeta po letu in metodi, ju ne primerjamo neposredno.

**Evropska komisija, jesenski sveženj (24. 11. 2026).** V mnenju o osnutku proračunskega načrta Slovenije
za 2027 (`eu-com-2026-9515-slovenia-dbp-opinion`, javni korpus; preverjeno ob slikah strani 5–7 PDF)
Komisija ZIURS imenuje in ga vključi v svojo jesensko napoved. Navaja:
- ukrepe ZIURS na področju DDV, dohodnine, socialnih prispevkov in pokojnin ocenjuje na okoli 1,2 % BDP;
  zaradi njih in zaradi rasti plač v javnem sektorju in obrambnih izdatkov napoveduje primanjkljaj
  4,5 % BDP v letu 2027, osnutek načrta pa 2,5 % (uvodna izjava 13, str. 5 PDF);
- osnutek načrta ukrepov ZIURS ne vsebuje, ne na prihodkovni strani ne polne pokojnine ob delu; vlada je
  napovedala, da bo izpad, če zakon začne veljati, deloma nadomestila z ukrepi, a podrobnosti ni dala
  (uvodna izjava 16, str. 6 PDF);
- znižanje DDV na energente za devet mesecev v 2027 šteje med neusmerjene ukrepe zaradi cen energije
  (uvodna izjava 18);
- osnutek je v tveganju bistvenega neskladja s priporočeno rastjo neto izdatkov; potrditev na podlagi
  podatkov spomladi 2027 bi sprožila poročilo po členu 126(3) PDEU glede merila dolga (uvodna izjava 20,
  str. 7 PDF).

Lastni sklepi. Komisija predpostavlja, da se ukrepi, ki jih je sprejel DZ, izvajajo v 2027 (uvodna izjava
11); na referendumu 6. 12. 2026 se to lahko spremeni. Znižanje DDV na energente je po 40. členu ZIURS
pooblastilo vladi, Komisija pa ga obravnava kot ukrep. Ocena okoli 1,2 % BDP za 2027 je višja od ocene
Ministrstva za finance (0,8 % BDP) in nižja od statične ocene Fiskalnega sveta (1,48 % BDP); vse tri
veljajo za 2027, metode pa niso enake in niso pojasnjene enako podrobno.

Svet hkrati ugotavlja, da neto izdatki Slovenije v letu 2026 po projekciji presegajo priporočeno rast in da
merilo primanjkljaja ni izpolnjeno. Postopka v zvezi s čezmernim primanjkljajem Komisija zaradi
nacionalne odstopne klavzule za obrambne izdatke takrat ni predlagala. Opozarja pa, da ga brez
pravočasnih korektivnih ukrepov jeseni lahko predlaga (str. 9–10, uvodni izjavi 17 in 18). Izjava 18 se pri negotovosti sklicuje na »recital 12«, ki je v besedilu Sveta izjava o naravnanosti politike; v predlogu Komisije ima številko 12 izjava o ukrepih z dne 11. 5. Da je sklic ostal iz predloga, je lasten sklep. Priporočilo 1
(str. 22) zahteva nadzor nad neto izdatki, preusmeritev davčnih prihodkov k virom, ki bolj spodbujajo
rast, in da so ukrepi zaradi cen energije začasni in usmerjeni k ranljivim gospodinjstvom ali
energetsko intenzivnim podjetjem.

Primerjava z ZIURS je lasten sklep. Znižanje DDV na energente je začasno, ni pa usmerjeno: velja za vse
porabnike. Znižanje prispevkov s kapico deloma sledi ugotovitvi, da Slovenija močno obremenjuje delo
(uvodna izjava 19, str. 11). Hkrati pa zmanjša prihodke, Komisija pa predlaga drugačne vire, predvsem
davke na nepremičnine. Postopka v zvezi s čezmernim primanjkljajem Komisija v jesenskem svežnju ni
predlagala; opozorila je na tveganje bistvenega neskladja (zgoraj).

**Ministrstvo za finance.** Nova vlada je oktobra 2026 predložila osnutek proračunskega načrta za 2027
(`mf-draft-budgetary-plan-2027`, zasebni korpus). Dokument ZIURS ne omenja. V tabeli diskrecijskih
ukrepov na prihodkovni strani njegovih ukrepov ni (Tabela 2, tiskana str. 13, str. 15 PDF, preverjeno
ob sliki strani). Dokument pove, da pričakuje, da bodo vsi ukrepi in zakonodajni predlogi, ki vplivajo
na projekcije za 2027, ostali v veljavi ali bodo sprejeti v začetku leta 2027 (str. 13). Lasten sklep:
projekcije nove vlade, ki je ZIURS podprla, njegovih učinkov ne vsebujejo. Pojasnila, zakaj, v dokumentu
ni. Verjetna razlaga je, da zakon do referenduma ni uveljavljen: po ZRLI se zakon pred koncem
referendumskega postopka ne pošlje v razglasitev (9. in 24.a člen, `pisrs-zrli-npb-53134528`;
[`constitutional-court.md`](constitutional-court.md)). Da je to razlog, dokument ne pove.

**Ministrstvo za finance, november 2026.** Nova vlada je 2. 11. 2026 objavila oceno javnofinančnih
učinkov sprejetega besedila (`mf-2026-11-ocena-ucinkov-ziurs`, zasebni korpus, str. 1, preverjeno ob
sliki strani). Bruto učinki po ukrepih so v primerjalni tabeli (stolpec »Ministrstvo za finance (nova
vlada)«, [`../data/derived/fiscal-comparison.csv`](../data/derived/fiscal-comparison.csv)); pri vsakem
ukrepu so nižji od ocene Fiskalnega sveta. Vsota bruto učinkov ukrepov, ki jo izračuna skript, je 766
mio EUR. Ministrstvo kot »letni učinek na javne finance« navaja 647 mio EUR (0,8 % BDP); tabela temu
znesku prišteje vrstice o višjih prihodkih zaradi višje potrošnje in o dohodnini pri kapici. Oceno z
dinamičnimi učinki za prvo leto navaja kot 0,78 do 0,88 % BDP, srednja 0,83 %.

V novici istega dne (`mf-2026-11-02-novica-sircelj`) minister 647 mio EUR imenuje oceno »po
dinamični metodi«, statično pa 848 mio EUR. Navaja tudi, da je IMF učinek ocenil na 0,85 % BDP, Fiskalni
svet pa na 1,1 % BDP, in da bo proračun pokril izpad pokojninske blagajne, ocenjen na 369 mio EUR.
Ministrstvo je 6. 11. pojasnilo, da se primanjkljaj državnega proračuna med junijem in oktobrom 2026
nominalno ni povečal (`mf-2026-11-06-pojasnilo`); ZIURS takrat še ni veljal.

Poročilo RTV z iste novinarske konference (`news-rtv-798789-mf-ocena`, zasebni korpus; navedbe, kot jih
poroča MMC) doda: brez dodatnih ukrepov bi bil primanjkljaj v letu 2027 3,34 % BDP, za znižanje na okoli
2,9 % bi bilo treba 300 do 350 mio EUR dodatnih ukrepov; proračunska dokumenta za 2027 in 2028 učinkov
ZIURS ne vsebujeta; če bo zakon potrjen, bo po besedah državne sekretarke »verjetno potreben rebalans«.
Minister je 13. 11. 2026 na vprašanje, ali bo ob sprejetju zakona rebalans, odgovoril: »Če bo razvojni
zakon sprejet, bo seveda narejen rebalans proračuna« (`news-rtv-799990-sircelj-rebalans`). Med viri za
prihranke sta omenjena boljše povezovanje evidenc za socialne transferje, zamik nekaterih investicij v
zdravstvu in okoli 100 mio EUR pri bolniških odsotnostih (delovna skupina ministrstva za zdravje); za
dolgotrajno oskrbo naj bi se pripravljali »dodatni ukrepi«, brez podrobnosti. Poročilo RTV ocene IMF ne
omenja. Lasten sklep: kako bo zakon financiran, vlada napoveduje za rebalans po referendumu; ovrednotenih
ukrepov ni v nobenem zajetem dokumentu.

### Oktobrska projekcija FS in decembrska realizacija (preverjeno 4. 12. 2026)

Spodnji register loči projekcijo sektorja država od realizacije državnega proračuna in dodatnega
učinka ZIURS. Vira sta `fs-2026-10-budget-assessment` in `fs-2026-12-monthly`; navedene strani so
preverjene ob slikah. Številke so prepisane iz virov, ne seštete v novo napoved.

| zapis | vrsta | vir in mesto | kaj vir izkazuje | omejitev |
| --- | --- | --- | --- | --- |
| FS-OCT-BASE-2027 | model result | `fs-2026-10-budget-assessment`, str. 16, tabela 3.1, vrstica saldo; str. 14 in 17 | Saldo sektorja država po FS: −3,2 % BDP v 2026, −3,4 % v 2027 in −3,8 % v 2028. | Osnovna projekcija veljavnih politik; brez ZIURS in brez nezadostno opredeljenih konsolidacijskih ukrepov. Ni denarna realizacija državnega proračuna. |
| FS-OCT-ZIURS-SHORT | model result | isti vir, str. 17, odstavek o potencialni uveljavitvi ZIURS | Kratkoročno povečanje primanjkljaja okoli 1,2 mrd EUR oziroma 1,5 % BDP. | Svet se sklicuje na septembrsko analizo; zaradi negotovega referendumskega izida tega učinka ne vključi v osnovno projekcijo. Seštevek z osnovno projekcijo ne bi bil neposredno navedena napoved FS. |
| FS-OCT-ZIURS-LONG | model result | isti vir, str. 17, zadnji stavek istega odstavka | Trajno poslabšanje javnih financ okoli 0,7 odstotne točke BDP; spodbujena aktivnost izhodiščnega poslabšanja ne nadomesti v celoti. | Dolgoročni učinek ni dodatni učinek prav za leto 2027. |
| FS-OCT-CONSOLIDATION | model result | isti vir, str. 14, drugi odstavek | Razlika projekcije sredstev za zaposlene in socialnih nadomestil FS od ciljnega scenarija MF v 2027 je okoli 1,3 mrd EUR oziroma 1,7 % BDP; FS ocenjuje povratno znižanje prihodkov okoli 400 mio EUR oziroma 0,5 % BDP glede na cilj MF. | Ocena povratnega učinka konsolidacije, ne strošek ZIURS ali samostojna napoved celotnega primanjkljaja. |
| FS-DEC-CASH-2026 | verified fact | `fs-2026-12-monthly`, str. 3, prva alineja in opomba 1; str. 4, prva alineja | FS poroča o primanjkljaju državnega proračuna 1,5 mrd EUR januar–november 2026 (leto prej 1,0 mrd). | Zaokrožene navedbe vira, podatki znani 1. decembra. Realizacija državnega proračuna za 2026 ni projekcija sektorja država za 2027. |
| FS-DEC-REBALANCE-2026 | model result | `fs-2026-12-monthly`, str. 3, prva alineja; str. 4, prva alineja | Po FS bi za uresničitev celoletne projekcije rebalansa z 2,2 mrd EUR primanjkljaja decembrski primanjkljaj znašal 0,7 mrd EUR. | Pogojna ocena vira za državni proračun 2026, ne že dosežena decembrska realizacija ali projekcija sektorja država 2027. |

**Lasten analitični sklep o pripisu.** Pregled celotnih besedil obeh dokumentov ter slik navedenih
strani ne potrdi pripisa primanjkljaja 4,5 % BDP Fiskalnemu svetu v poročilu 24ur o izjavi Drmote
(`commentary-claims.csv`, `news-24ur-2026-12-03-jansa-golob-sindikati`). Zato ostaja »ni obravnavano«:
ujemanje z napovedjo Komisije ne potrdi avtorstva FS. To je omejen rezultat iskanja v zajetem korpusu,
ne dokaz, da FS tega ni povedal drugje. Pripis bi lahko razrešil neposredni dokument ali posnetek
navedene ocene FS. Ocene ni mogoče ustvariti s prištevanjem dolgoročnega učinka k letni osnovi.

**Fiskalni svet o razliki do ocene ministrstva (2. 11. 2026).** Predsednik Fiskalnega sveta Davorin Kračun je
v Odmevih (`news-rtv-798831-kracun-mrak`, zasebni korpus; kot ga povzema MMC) povedal, da je 1,2 milijarde
EUR statični izračun za leto 2027, da je dinamični izračun Fiskalnega sveta »dokaj blizu« ministrstvu in da
bi se primanjkljaj z dinamičnimi učinki »postopoma« znižal do približno polovice, na 600 do 700 mio EUR,
šele po spremembi vedenja, ki »lahko traja tudi leto ali dve«; na začetku pričakuje šok. Skupaj s proračuni
je po njegovem treba pokriti okoli dve milijardi EUR, v letu 2027 pa računa na okoli pet milijard EUR nove
zadolžitve (z zapadlimi obveznicami). Lasten sklep: javni predstavitvi poudarjata različen čas.
Ministrstvo 647 mio EUR navaja kot letni učinek z dinamiko že v prvem letu (0,78 do 0,88 % BDP); po
Kračunovih besedah se izpad pri Fiskalnem svetu tej vrednosti približa postopoma. Razpona za prvo leto pa
se prekrivata (Fiskalni svet 0,7 do 1,4 % BDP, z modeloma SVAR in QUEST 0,8 do 1,2 %; zgoraj), statični
stroški po ukrepih pa se razlikujejo že na začetku (tabela zgoraj). Koliko razlike izvira iz časa, koliko iz
statičnih ocen in koliko iz drugih predpostavk modelov, ni razstavljeno; ocen ne usklajujemo. (Prvi zapis
je razliko pripisal predvsem času; popravljeno po neodvisnem pregledu v6, Codex N2.)

Lastni sklepi:
- Statična ocena 848 mio EUR se ne ujema z vsoto ukrepov v objavljeni tabeli (766 mio EUR); kako je
  izračunana, ni pojasnjeno.
- Ocena IMF z 0,85 % BDP v zajetih virih ni. Zajeto poročilo IMF (januar 2026) je pred ZIURS.
- Fiskalni svet ocenjuje statični učinek na 1,48 % BDP v letu 2027 in dinamični učinek v prvem letu na
  0,7 do 1,4 % BDP (z modeli SVAR in QUEST 0,8 do 1,2 %). Navedba »1,1 % BDP« je znotraj teh razponov,
  a ni številka iz analize Fiskalnega sveta.
- Pojasnilo o izvrševanju proračuna v letu 2026 ne pove ničesar o učinku zakona, ki še ne velja.
- Ocena nove vlade, ki zakon podpira, je nižja od ocene Fiskalnega sveta in višja od ocene
  predlagateljev. Z 0,8 % BDP je znotraj razpona Komisije za leto 2026 (0,5–1,0 % BDP) in nižja od
  jesenske ocene Komisije za leto 2027 (okoli 1,2 % BDP); metode se razlikujejo. Razlike po ukrepih so v tabeli; največji sta pri kapici in DDV na energente. Viri razlik niso pojasnjeni.

## ZPIZ o učinku na pokojninsko blagajno (navedbe v MMC, 3. 12. 2026)

MMC RTV SLO je objavil izračune ZPIZ (`news-rtv-801963-upokojevanje`, zasebni korpus; navedbe ZPIZ, kot jih
poroča članek; primarni izračun teh poznejših scenarijev še ni zajet, zgodnejši odziv na predlog pa je opisan spodaj):
- polna pokojnina ob delu: 60, 120, 180 ali 240 mio EUR več odhodkov letno, če ostane zaposlenih in prejema
  polno pokojnino 25, 50, 75 ali 100 % upravičencev; del bi pokrili prispevki tistih, ki ostanejo (članek:
  50 do 100 mio EUR);
- znižana osnova za samozaposlene in kmete: 45, 90, 135 ali 180 mio EUR manj prispevkov pri 25 do 100 %
  upravičencev;
- kapica: 150 mio EUR letno izpada za pokojninsko blagajno;
- oktobra 2026 je bilo 22.895 prejemnikov dela starostne pokojnine in 6.662 prejemnikov delne pokojnine.

Lasten sklep: ZPIZ ocenjuje le pokojninsko blagajno, ocene v tabeli zgoraj pa veljajo za vse prispevke
oziroma vse javne finance, zato niso neposredno primerljive. Največji scenarij ZPIZ za polno pokojnino ob
delu (240 mio EUR) je blizu ocene Fiskalnega sveta (257 mio EUR, ki jo svet sam opiše kot skoraj enako
oceni ZPIZ); za znižano osnovo je največji scenarij ZPIZ (180 mio EUR za pokojninsko blagajno) višji od ocene
Fiskalnega sveta za vse prispevke (132 mio EUR za okoli 26 tisoč oseb), kar je odvisno od deleža
upravičencev, ki ga scenarij predpostavi. Največji scenariji (240 + 180 + 150) dajo skupaj 570 mio EUR, kar je
znesek, ki ga kampanji pripisujeta ZPIZ. Zdaj zajeti primarni odziv na prvotni predlog potrjuje tri posamezne zneske, ne pa tega seštevka kot ocene sprejetega zakona ali poznejših scenarijskih razponov. Razlik ne usklajujemo.

## Primarni odziv ZPIZ na prvotni predlog (zajet 4. 12. 2026)

**Provenienca.** Vir `zpiz-council-20260507-bundle`, uradni sveženj gradiv za četrto sejo Sveta ZPIZ,
član arhiva `2_7_0 Predlog Zakona o interventnih ukrepih za razvoj Slovenije - odziv ZPIZ-a SZ.docx.pdf`
(v nadaljevanju **član 2_7_0**), SHA256
`5c88a4f7ed27647e68289e731911c0b87c4efb4491052aa70b2f824f604d7690`.
Vseh deset strani je pregledanih ob slikah. Gradivo ostaja v zasebnem korpusu; spodaj so naši kratki
analitični povzetki, ne prepis. Avtor so strokovne službe ZPIZ, naslovnik Svet zavoda. To ni zapisnik
potrditve izračunov na svetu in ni analiza sprejetega besedila z dne 11. maja.

| zapis | vrsta | mesto v članu 2_7_0 | kaj vir pokaže in meja sklepa |
| --- | --- | --- | --- |
| `ZPIZ-B01` | preverjeno dejstvo | str. 1 in 10 | Glava navaja 5. 5. 2025, številko dokumenta 9000-8/2026; vidni podpisni čas je 6. 5. 2026 ob 07:43:52 +02:00. Leto v glavi je verjetno napaka, vendar ga ne popravljamo. Preverjen je videz podpisa, ne veljavnost certifikata. |
| `ZPIZ-B02` | modelni rezultat | str. 2, finančna ocena: dvojni status | Približno 240 mio EUR dodatnih odhodkov letno za prehod obstoječih prejemnikov 40/20 % in delne oziroma povečane delne pokojnine na 100 %. Podlaga so načrtovana sredstva finančnega načrta 2026; ni samostojne projekcije vseh prihodnjih upravičencev. |
| `ZPIZ-B03` | modelni rezultat | str. 2, socialna kapica | Približno 150 mio EUR manj prispevkov letno za pokojninsko blagajno. Primarna potrditev navedene ocene za predlog, ne izmerjen rezultat ali strošek vseh blagajn. |
| `ZPIZ-B04` | modelni rezultat | str. 2, prispevki s.p. in kmetov | Približno 180 mio EUR manj prispevkov letno pri osnovi 45 % minimalne plače. Poznejša dodatka »največ« in enkrat za 24 mesecev spreminjata obseg; številke ni dovoljeno samodejno prenesti na sprejeti zakon. |
| `ZPIZ-B05` | modelni rezultat | str. 2, prenos prispevkov za DO | Približno 70 mio EUR dodatnih odhodkov ZPIZ zaradi prenosa plačila prispevka upokojencev na zavod. Sprejeti 22. člen plačilo ukine, ne prenese na ZPIZ; ta postavka ne opisuje sprejetega mehanizma. |
| `ZPIZ-B06` | modelni rezultat | str. 2, skupaj | Vir sam navaja približno 640 mio EUR letnega poslabšanja pokojninske blagajne. Odšteti DO in preostanek imenovati potrjena ocena sprejetega zakona bi prezrlo tudi spremembo znižane osnove in nepreverjene predpostavke. |

Vabilo v istem arhivu (`0_1_Vabilo za 4. sejo, 7.5.2026.pdf`, str. 1, preverjeno ob sliki) je datirano
4. maja 2026 in napoveduje sejo 7. maja; skupaj s podpisnim časom podpira umestitev odziva pred sprejetje
zakona. Priloženi predlog (`2_2 predlog Zakona o interventnih ukrepih za razvoj Slovenije.pdf`) je po
SHA256 identičen že zajetemu `dz-15x-232cf9f433bc-1`; odziv ni identičen nobenemu dosedanjemu viru.

**Meja finančnega dokaza.** Dokument ne vsebuje pozneje poročanih razponov glede deleža upravičencev,
celotnega modela ali poznejše ocene po sprejetih amandmajih. Ocene so približne in zadevajo pokojninsko
blagajno. Politične navedbe 570 mio EUR zato zahtevajo navedbo različice, postavk in obdobja; nova
najdba sama ni razlog za njihovo splošno spremembo v »podprto«. Tehnična opozorila iz istega odziva
so posebej v [`participants-objections.md`](participants-objections.md#strokovne-službe-zpiz-odziv-pred-sejo-7-maja).
## Česar nobena ocena ne zajame

- prihranka države kot delodajalca pri kapici;
- učinka 24. člena na zaposlenost starejših in na ocenjeni strošek polne pokojnine;
- vedenjskih odzivov pri kapici (preoblikovanje plačil, selitev dohodkov). Ti lahko oceno
  spremenijo v obe smeri;
- porazdelitve koristi po dohodku. Vlada pri hrani navaja okoli 3 EUR razbremenitve na
  mesec in večjo korist za tiste z višjo potrošnjo.

## Odprto

Marčevska preglednica prejemnikov v istem arhivu je zdaj pregledana posebej:
[`zpiz-pension-recipients.md`](zpiz-pension-recipients.md). Uskladitev števila oseb
ne reproducira letne ocene iz finančnega načrta in ne razširi njenega dosega na
sprejeti zakon. **English update:** the March recipient workbook is checked separately;
its snapshot cannot validate the annual estimate or the adopted-law scenarios.

| vprašanje | kdo ali kaj odgovori |
| --- | --- |
| Kako so predlagatelji izračunali 55,7 mio EUR za kapico? | predlagatelji; izračun ni v spisu |
| Kakšna sta poznejša izračuna ZPIZ in ZZZS, na katera se sklicuje Fiskalni svet, ter kako se razlikujeta od odziva ZPIZ na prvotni predlog? | ZPIZ, ZZZS (odgovor Fiskalnemu svetu po ZFisP-1); primarni majski odziv je zdaj zajet, poznejši scenariji niso |
| Kako je Ministrstvo za finance prišlo do statične ocene 848 mio EUR, ki jo navaja novica z dne 2. 11. 2026, in na kateri dokument IMF se opira navedba o 0,85 % BDP? | Ministrstvo za finance |
| Zakaj osnutek proračunskega načrta za 2027 ne vsebuje učinkov ZIURS, in kako bi se projekcije spremenile, če bi bil zakon na referendumu potrjen? | Ministrstvo za finance |
| Katere ukrepe bo vlada sprejela, da bi deloma nadomestila izpad ZIURS, kot je napovedala Komisiji? | Ministrstvo za finance |
| Koliko bi kapica znižala stroške dela v sektorju država? | portal plač; Ministrstvo za javno upravo |

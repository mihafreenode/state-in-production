# Razvojna kapica: koga zajame prag 7.500 EUR

**English abstract.** The adopted act caps the base for the social security contributions under
ZPSV at EUR 7,500 gross a month (new article 6.a ZPSV), for all contribution payers. The
Legislative Service (ZPS) holds that the long-term care contribution is not covered. ZZZS, which
collects it, reads the cap as covering it and puts the shortfall at about EUR 13 million a year.
Which reading applies is open. In October 2025, between 1.34 % and 1.37 % of employees earned more
than that (the threshold cuts one 50 EUR pay class). Where the threshold falls in each occupation's pay distribution:
- mechanical, electrical and electronics engineers, software developers and systems analysts:
  between the 90th and 99th percentile, so 1–10 % of each group earn above it; their medians are
  EUR 3,200 to 3,700;
- doctors, ship captains and pilots, and mining production managers: between the median and the
  upper quartile, so 25–50 % are above it;
- chief executives and board members, and air traffic controllers: below the median, so more
  than half are above it.

This supports, for the typical engineer, the hypothesis that development engineers mostly do not
benefit directly. It does not tell us who most beneficiaries are, because SURS publishes
distributions within occupations, not head counts above the threshold.

Two points cut the other way. Pension rights are already capped: the maximum pension base was
EUR 5,159.12 from March 2026, a net-equivalent amount. At the average tax and contribution rate
for 2025 (36.83 %), EUR 7,500 gross converts to about EUR 4,738, below the maximum base. A simplified
monthly comparison therefore shows that the cap lies below the point (about EUR 8,167 gross) above
which contributions buy no further pension, so it cannot be said to remove only contributions that
buy nothing. Whether a given person's pension base would fall depends on their insurance history,
because the base averages many years, and on how the cap would carry into the pension act, which the
Legislative Service called unclear. The Government calls this solidarity; the cap's supporters can call it a
mismatch between contributions and benefits. And the empirical literature finds that top
earners' location responds strongly to taxes for foreigners, with elasticities around 1 or
higher, but weakly for domestic workers. The cap is not targeted at newcomers.

Contribution ceilings are common in the EU. By our classification of OECD 2025 schedules (22 members)
and of TEDB and national sources for 2026 (Bulgaria, Croatia, Cyprus, Malta, Romania), the source-table
baseline counted 18 of 27. A Belgian ONSS source checked on 5 December corrects that baseline to **19 with
some form of ceiling and 8 without one identified**, including Slovenia. Belgium exempts basic employer
contributions on specified high quarterly wages from Q3 2025; employee and special contributions remain due.
Thus "19 of 27" and "at least 17" are supported under this broad definition; an exact "18 of 27" needs correction.
This is a Belgian correction to mixed-date sources, not a fresh December census of every EU system. The
January 2026 MISSOC cell did not capture this exception despite its earlier start. Raw source observations
are retained, with the conflict explicit. The unchanged MISSOC branch comparison shows that six of its 18
leave health insurance uncapped (Croatia, Czechia, France, Lithuania, Poland, Slovakia), Sweden
caps only the employee pension contribution, and Spain funds health care from taxes. On Eurostat's 2025 average
wage the main ceiling of 16 members ranges from 0.64 times (the Netherlands' national insurance base) to 8.3
times (Slovakia), with a median of 1.84; MISSOC states Lithuania's and Poland's ceilings only as statutory multiples of a
national average wage (5 and 2.5), shown apart. National sources captured on 4 December additionally establish
2026 annual ceilings of EUR 138,729 for Lithuanian social insurance and PLN 282,600 for Polish pension and
disability insurance. These nominal amounts do not change the harmonised wage comparison. On the same measure the ZIURS cap would be 2.31 times
Slovenia's average wage, above 10 of those 16 ceilings, and unlike the six members above it would cap health
contributions too. Against the SURS mean gross wage the cap is about three times the average, so the
ratios compare countries only on one common measure; they also run high by about a year's wage growth,
because the ceilings are for 2026 and the wages for 2025. Slovenia's
average employee contribution rate at the average wage (24.1 %) is the highest among the 22 OECD members of
the EU; its employer rate (16.6 %) is below their mean.

This study was revised after an adversarial review (`reviews/2026-11-30-adversarial-review.md`),
which found a classification bug and two overstated conclusions.
The 4 December follow-up reconstructs Razvojnik's cap scenario and records a VAT-base
inconsistency and unverified assumptions in `razvojnik-cap-model.md`; it does not validate
forecasts of skilled-worker migration. ZPIZ's newly captured original-bill response also
excludes long-term-care contributions from its reading of the cap, leaving the conflict with ZZZS open.

Stanje: 30. 11. 2026, popravljeno po adversarialnem pregledu; dopolnjeno 2. in 3. 12. 2026. Vir porazdelitev: SURS (SiStat 0711359S
in 0782584S, `surs-0711359s`, `surs-0782584s`). Izpeljava je naša:
[`analysis/cap-occupations.mjs`](../analysis/cap-occupations.mjs) zapiše
[`data/derived/cap-occupations.csv`](../data/derived/cap-occupations.csv) za 607 skupin poklicev in
skupaj ter [`data/derived/cap-share-above.csv`](../data/derived/cap-share-above.csv). Vrsta
trditev: empirične ugotovitve iz uradne statistike, rezultati raziskav in lastni analitični
sklepi; slednji so označeni.

## Pravna ureditev in razmerje do pokojninskih pravic

Novi 6.a člen ZPSV (14. člen ZIURS) določa najvišjo mesečno osnovo za prispevke za socialno varnost
»za vse zavezance in za vse prispevke po tem zakonu«, 7.500 EUR (sprejeto besedilo, str. 7). Zajeti so
torej prispevki po ZPSV; prispevek za dolgotrajno oskrbo ureja ZDOsk-1, ki ga po ZPS kapica ne zajame. Ali
ga doseže posredno prek osnov po ZZVZZ, je odprto pravno vprašanje (`dependency-review.csv`, par 14–23):
četrti odstavek 56. člena ZDOsk-1 določa, da se prispevek za DO plačuje od osnove, od katere se plačuje
zdravstveni prispevek (`pisrs-zdosk1-npb-296817353`, preverjeno 1. 12. 2026). Ali je to osnova pred
kapico ali po njej, besedilo ne pove; ZPS meni, da kapica prispevka za DO ne zajame. ZZZS, ki prispevek
pobira, meni nasprotno: kapica se po njegovem mnenju z dne 6. 5. 2026 »nanaša na plačevanje prispevkov za
socialno varnost za vse zavezance in vse prispevke, kamor sodijo tudi prispevki za OZZ in prispevki za
OZDO«, izpad v OZDO ocenjuje na okoli 13 milijonov evrov letno (`dz-15x-81b0572696ad-1`, str. 3;
preglednica `-2`: 13.213.847 EUR; oboje preverjeno ob sliki 2. 12. 2026). Isti znesek (13,2 milijona)
ZZZS navaja tudi decembra 2026 (`news-rtv-801829-dolgotrajna-oskrba`). Obe branji sta zapisani; katero
velja, bo pokazal obračun prispevkov po uveljavitvi ali presoja ministrstva oziroma sodišča.
Zavezanci niso le zaposleni; podatki SURS spodaj pa zajemajo le plače zaposlenih. Znesek je nominalen. Fiskalni svet ocenjuje, da je ob
napovedani povprečni plači za leto 2027 prag približno 2,6-kratnik povprečne plače in da bo
upravičencev skoraj 22 tisoč ([`fiscal-estimates.md`](fiscal-estimates.md)). Z rastjo plač se
krog upravičencev širi. Ta študija meri položaj praga oktobra 2025; leta 2027 bo prag nižje v
porazdelitvi.

Pokojninske pravice so že zdaj omejene. Vlada v mnenju navaja (`dz-15x-59cf07104085-2`, str. 18):
- najnižja pokojninska osnova od 1. 3. 2026 znaša 1.289,78 EUR, najvišja 5.159,12 EUR;
- zaradi najvišje osnove posameznik z visoko plačo vplača več, kot dobi v obliki pravic, kar
  Vlada opiše kot izraz solidarnosti.

Iz tega izhajata dve branji istega dejstva, ki ju ta študija ne razreši:
- **Solidarnost** (Vlada, sindikati): prispevki nad mejo pravic financirajo sistem za vse.
- **Ekvivalenca** (lahko argument zagovornikov): prispevki nad mejo pravic so dejansko davek na
  delo visoko usposobljenih. Kapica pri 7.500 EUR bi ta del zmanjšala, pravic pa ne bi
  zmanjšala, če je bruto plača 7.500 EUR že nad mejo, ki določa najvišjo pokojninsko osnovo.

Po 30. členu ZPIZ-2 v besedilu ZPIZ-2O (`ul-2025-90-zpiz2o`) se osnove za izračun pokojninske osnove
zmanjšajo za davke in prispevke po povprečni stopnji, ki jo določi minister. Najvišja pokojninska
osnova je torej neto vrednost. Poenostavljen mesečni izračun ([`../analysis/cap-pension-base.mjs`](../analysis/cap-pension-base.mjs), vhodi v [`cap-pension-inputs.csv`](cap-pension-inputs.csv)):
ob povprečni stopnji davka in prispevkov za leto 2025 (36,83 %, Uradni list RS, 85/2026) je kapica
7.500 EUR preračunano okoli 4.738 EUR, najvišja pokojninska osnova pa 5.159,12 EUR. Ta se doseže šele pri
bruto plači okoli 8.167 EUR. Kapica torej seže pod mejo, nad katero prispevki ne povečujejo več pravic:
ni mogoče trditi, da odvzame le prispevke brez dodatnih pravic.

Ali in za koliko bi se znižala pokojninska osnova posameznika, iz tega ne sledi. Pokojninska osnova je
povprečje več let: v letih 2026 in 2027 najugodnejših zaporednih 24 let, nato postopno več do 40; pri
28 in več letih se izloči eno do pet najmanj ugodnih let; osnove iz leta, v katerem zavarovanec
uveljavlja pokojnino, se ne upoštevajo (30. člen ZPIZ-2 v besedilu ZPIZ-2O, tretji, šesti, sedmi in
osmi odstavek, `ul-2025-90-zpiz2o`, str. 10203–10204, preverjeno ob sliki strani). Leto s kapico, ki ni
v izbranem obdobju ali je izločeno, osnove ne zniža. Poleg tega ZIURS spreminja le ZPSV, ne ZPIZ-2;
ZPS opozarja, da »ni jasno, kako bi se najvišja osnova upoštevala pri oblikovanju pokojninske osnove ter posledično pri odmeri pravic« (`dz-15x-20aa4c2676bd-1`, str. 9). Poenostavitve izračuna: en mesec namesto večletnega povprečja, stopnja za leto 2025 ob osnovi iz
leta 2026, brez valorizacije; 8.167 EUR zato ni osebni prag pravic. Izračun pove, da kapica seže pod
mejo pravic, ne pa, komu in za koliko bi se znižala pokojnina. (Popravek po neodvisnih pregledih, Codex
R1 in Gemini P2-3: prejšnja različica je trdila, da bi kapica znižala pokojninsko osnovo vseh, ki jih
zajame.)
(Popravek po kritičnem pregledu: prejšnja različica je ekvivalenco predstavila kot verjetno.) Odvisno je tudi
od tega, kako sta urejena nadomestila iz zdravstvenega zavarovanja in zavarovanja za brezposelnost.
ZPS je opozorila, da pravila o osnovah v teh zakonih niso usklajena s kapico
([`change-manifest.md`](change-manifest.md), vrstica 14).

## Kje leži prag v porazdelitvi plač (oktober 2025, bruto)

| skupina poklicev (SKP-08) | mediana | 90. percentil | 99. percentil | delež nad pragom |
| --- | ---: | ---: | ---: | --- |
| vsi zaposleni | 2.139 | 4.142 | 8.120 | 1,34–1,37 % (iz porazdelitve; spodnja meja so celi razredi po 50 EUR nad pragom, zgornja doda razred, ki ga prag seka; `cap-share-above.csv`) |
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
| 221 zdravniki | 6.150 | 10.499 | 16.760 | 25–50 % |
| 315 kapitani ladij, piloti, kontrolorji zračnega prometa | 4.908 | 11.916 | ni objavljen | 25–50 % |
| 1120 generalni direktorji in člani uprav | 8.136 | 16.460 | 42.363 | nad 50 % |
| 3154 kontrolorji zračnega prometa | 7.770 | 13.321 | ni objavljen | nad 50 % |

Zneski so v EUR, zaokroženi na evro; natančne vrednosti so v CSV. Delež nad pragom je razpon
med percentiloma, ki ju SURS objavlja. »25–50 %« pomeni, da je prag med mediano in zgornjim
kvartilom; »nad 50 %«, da je pod mediano. Kjer percentil ni objavljen, se ne predpostavi. SURS
za raziskovalce kot poklic nima posebne skupine; najbližje sta skupini 21 in 211.

Razvrstitev vseh 607 skupin: prag je pod mediano v 3, med mediano in zgornjim kvartilom v 5,
med zgornjim kvartilom in 90. percentilom v 16, med 90. in 99. percentilom v 73, nad 99.
percentilom v 245, nad 90. percentilom (99. ni objavljen) v 201; za 64 skupin ni podatka.

**Popravek.** Prva različica je skupine brez objavljenega 99. percentila označila »ni podatka«,
tudi če sta bila zgornji kvartil ali 90. percentil nad pragom. Zato so manjkali kontrolorji
zračnega prometa in kapitani ter piloti. Napako je našel adversarialni pregled; logiko razvrščanja
smo popravili.

## Kaj podatki povedo in česa ne

Iz podatkov:
- Za tipične razvojne inženirje in razvijalce je prag pri 2,0- do 2,4-kratniku mediane njihove
  skupine (stolpec `threshold_to_median` za skupine 211, 2144, 2151, 2152, 2511, 2512, 2514 in
  2519). Nad njim je manj kot desetina skupine.
- Delež nad pragom je največji pri direktorjih in članih uprav, kontrolorjih zračnega prometa,
  zdravnikih, kapitanih in pilotih ter menedžerjih v rudarstvu. V sektorju država je po oceni Fiskalnega sveta nad
  pragom okoli 2 tisoč zaposlenih; tam kapica zniža stroške dela države, česar njegova ocena ne
  zajame. Koliko od teh je zdravnikov, ni ugotovljeno.

Česa ne vemo:
- **Kdo so upravičenci po številu.** Majhen delež velike skupine je lahko več ljudi kot velik
  delež majhne. Prvi različici sklep, da »večino koristi dobijo vodstvo in zdravniki«, zato ni
  podprt in je umaknjen. Za sestavo upravičencev bi bili potrebni individualni podatki (FURS,
  SURS, ZPIZ), ki jih tudi Fiskalni svet nima.
- **Letnega dohodka.** Oktobrska plača ne zajame bonusov in enkratnih izplačil. Kapica je
  mesečna, zato so mesečna izplačila nad pragom lahko pogostejša, kot kaže oktober.
- **Odziva.** Ne vemo, ali bodo podjetja zaradi kapice dvignila plače, zaposlila drugače ali
  preoblikovala izplačila.

## Mobilnost visoko usposobljenih: empirični dokazi

Zagovorniki trdijo, da je kapica ključna za ohranjanje in privabljanje visoko usposobljenih
kadrov (poročilo odbora, str. 4, `dz-15x-e49ceb539fc7-1`). Tri empirične študije o odzivu
lokacije najbolje plačanih na davke (delovni članki NBER, zasebni korpus; povzetki na 2. strani
PDF, za naslovnico zbirke):

| študija | podatki | ugotovitev (elastičnost števila glede na neto stopnjo) |
| --- | --- | --- |
| Kleven, Landais, Saez (2010), `lit-kleven-landais-saez-2010-superstars` | nogometaši v 14 evropskih ligah | tuji igralci okoli 1, domači okoli 0,15 |
| Kleven, Landais, Saez, Schultz (2013), `lit-kleven-landais-saez-schultz-2013-denmark` | danska shema za visoko plačane tujce | za tujce 1,5–2; shema je podvojila število visoko plačanih tujcev |
| Akcigit, Baslandze, Stantcheva (2015), `lit-akcigit-baslandze-stantcheva-2015-inventors` | izumitelji (patenti ZDA in EU) | domači »superstar« izumitelji okoli 0,03, tuji okoli 1 |

Kaj to pomeni (lastni analitični sklep):
- Dokazi podpirajo, da nižji davki privabljajo visoko plačane tujce. Za zadrževanje domačih
  kadrov so ocenjeni odzivi majhni.
- ZIURS kapice ne omeji na prišleke; velja za vse. Slovenija je ukrepe za privabljanje tujih
  talentov sprejela že z davčnim paketom 2024 (UMAR, str. 111; [`development-baseline.md`](development-baseline.md)).
- Študije so iz drugih držav in poklicev in merijo davke na dohodek, ne prispevkov. Prenos na
  Slovenijo je negotov.

## Mednarodna primerjava (navedba predlagateljev)

Predlog zakona (`dz-15x-232cf9f433bc-1`, str. 20, preverjeno ob sliki) primerja kapico s tremi državami:

| država | kaj navaja predlog |
| --- | --- |
| Avstrija | najvišja osnova za prispevke (Höchstbeitragsgrundlage) od 1. 1. 2026 6.930 EUR bruto; določa se vsako leto posebej in se običajno usklajuje z rastjo plač |
| Nemčija | letna meja za zdravstveno in negovalno zavarovanje približno 69.750 EUR, za pokojninsko približno 101.400 EUR |
| Češka | letna osnova približno 2.350.416 CZK (96.440 EUR) za pokojninsko in socialno zavarovanje; zdravstveno zavarovanje ni omejeno |

To so navedbe predlagateljev. Zneske potrjujejo tabele MISSOC za leto 2026 (spodaj): Avstrija 6.930 EUR na mesec, Nemčija 101.400 in 69.750 EUR na leto, Češka 2.350.416 CZK na leto, kar MISSOC preračuna v 96.904 EUR (predlog 96.440 EUR, drugačen tečaj).

**Zgornje meje v EU (dodano 3. 12. 2026).** Podatkovna zbirka OECD o davkih
(`oecd-data-ssc-employee-rates-2025`, `oecd-data-ssc-employer-rates-2025`, `oecd-data-pit-ssc-average-rates-2025`,
leto 2025) zajema 22 od 27 članic EU. Skript [`../analysis/eu-ssc-ceilings.mjs`](../analysis/eu-ssc-ceilings.mjs)
iz lestvic prispevkov razvrsti vsako državo ([`../data/derived/eu-ssc-ceilings.csv`](../data/derived/eu-ssc-ceilings.csv)):
- zgornjo mejo ali stopnjo, ki pri višjih zaslužkih pade, ima 14 od 22 (lestvico, ki se ustavi, vsaj za en
  prispevek ima 12: Avstrija, Češka (le druga lestvica delojemalca), Nemčija, Španija, Grčija, Italija, Litva,
  Luksemburg, Latvija, Nizozemska, Slovaška, Švedska; le padajočo stopnjo Francija in Poljska); skript
  razvrsti vse lestvice OECD, ker ima država lahko več prispevkov (Luksemburg, Poljska in Litva imajo ob
  omejeni še neomejeno drugo lestvico), zato »meja« pomeni mejo vsaj enega prispevka, ne vseh (popravljeno po
  neodvisnem pregledu v7, Codex N1: prej le prva lestvica in podštevilo »polnih« mej, ki ga podatki ne
  utemeljijo);
- zajete lestvice ne pokažejo meje za 8: Belgijo, Dansko, Estonijo, Finsko, Madžarsko, Irsko, Portugalsko in
  Slovenijo. To je rezultat teh tabel, ne potrjena popolna pravna ureditev; belgijski nacionalni popravek je spodaj.

Pet članic, ki jih OECD ne zajema, je razvrščenih ročno iz virov za leto 2026; skript pred štetjem preveri, da
navedeno besedilo v zajetem viru res stoji:
- Bolgarija: zgornja meja zavarovalne osnove 2.111,64 EUR na mesec za prispevke delojemalca in delodajalca
  (Evropska komisija, TEDB, `ec-tedb-ssc-bg-63-pension-2026`, `ec-tedb-ssc-bg-64-pension-2026`, opomba k
  pokojninskemu prispevku);
- Ciper: najvišji zavarovani zaslužek 5.742 EUR na mesec za prispevke v sklad socialnega zavarovanja in tri
  druge sklade (obvestilo cipr. službe za socialno zavarovanje, december 2025, `cy-sis-2025-12-anotato-orio-2026`);
- Hrvaška: najvišja mesečna osnova 11.958 EUR, šestkratnik povprečne plače (Naredba o iznosima osnovica za
  2026, NN 150/2025, člen 4, `hr-nn-2025-150-2237-osnovice-doprinosa-2026`); za katere prispevke velja, naredba
  ne pove, zato je za delodajalca vpisano »ni navedeno«; TEDB za Hrvaško meje ne navaja;
- Malta: nad tedensko plačo 559,31 EUR (rojeni 1962 ali pozneje) je prispevek stalen, 55,93 EUR na teden za
  delojemalca in za delodajalca, kar je zgornja meja (TEDB, `ec-tedb-ssc-mt-428-comments-2026`,
  `ec-tedb-ssc-mt-429-comments-2026`, kategorija D);
- Romunija: pri pokojninskem (25 %) in zdravstvenem (10 %) prispevku delojemalca je v TEDB označeno »no cap«
  (`ec-tedb-ssc-ro-880-pension-2026`, `ec-tedb-ssc-ro-880-healthcare-2026`); za prispevek delodajalca TEDB
  meje ne navaja.

Iz teh virov nastane izhodiščno štetje 18 od 27 članic z mejo vsaj enega prispevka ali padajočo stopnjo in
9 brez prikazane meje. Nacionalni belgijski vir, preverjen 5. 12. 2026, popravi to štetje na **19 z mejo in
8 brez ugotovljene meje**: Danska, Estonija, Finska, Madžarska, Irska, Portugalska, Romunija in Slovenija.
Skript ohrani prvotne lestvice in doda ločene stolpce belgijskega dopolnila; ne spreminja podatkov OECD.

**Belgijska delna oprostitev in popravek štetja (5. 12. 2026).** Primarni vir je ONSS, navodila DmfA 2026/4,
`be-onss-high-pay-cap-2026q4`, zajeti HTML; natančni razdelki so v registru spodaj. Gre za nacionalno
administrativno razlago, ne za zajeto besedilo zakona. Začetek v tretjem četrtletju 2025 pomeni, da razlike
z MISSOC januarja 2026 ni mogoče pojasniti zgolj s poznejšo spremembo. Obstoječa razvrstitev šteje tudi mejo
enega prispevka ali padajočo stopnjo, zato belgijska oprostitev po istem pravilu šteje. Noben sklep ne
pomeni, da ima Belgija enako splošno kapico kot ZIURS.

| Zapis | Vrsta | Lokator v `be-onss-high-pay-cap-2026q4` | Kaj dokazuje | Omejitev |
|---|---|---|---|---|
| BE-CAP-01 | verified fact | uvod, zakon-program z dne 18. 7. 2025 | Oprostitev nad četrtletnim pragom velja od tretjega četrtletja 2025. | Zajeta so navodila ONSS; sam zakon ni zajet. |
| BE-CAP-02 | verified fact | Travailleurs concernés, prag in prejšnja praga | Prag: 85.000 EUR do konca 2025; 86.700 EUR januar–junij 2026; 88.434 EUR od julija 2026. | Četrtletni prag, ne mesečni; absolutni znesek tudi pri nepolnem četrtletju. |
| BE-CAP-03 | legal interpretation | uvod; Travailleurs concernés; Montant | Osnova zajema kodi plačila CR1 in CR61 pri istem delodajalcu; oprostitev osnovnega delodajalčevega prispevka in komponente modération salariale. | Ne zajema vseh vrst plačil; posebni in osebni prispevki ostanejo dolgovani tudi nad pragom. |
| BE-CAP-04 | legal interpretation | Travailleurs concernés, odstavek o športnikih | Od julija 2026 so izločeni plačani športniki, ki izpolnjujejo pogoje navedene ciljne olajšave. | Ne gre za izjemo za vse delavce ali vse športnike. |
| BE-CAP-05 | own analytical conclusion | BE-CAP-01–04; izračun `analysis/eu-ssc-ceilings.mjs` | Dopolnjeno izhodiščno štetje: 19 članic z vsaj eno obliko meje, 8 brez ugotovljene meje. | Ponovno je preverjena Belgija, ne celotna EU na dan 5. 12. 2026; zgodovinske tabele ostanejo ločene. |
| Q-BE-ONSS-FORMULA | open question | Calcul; Exemples (simplifiés), Exemple 4 | Stran v formulah še uporablja 86.700 EUR, medtem ko razdelek o veljavnem pragu določa 88.434 EUR; prikazani rezultat prve formule primera se ne ujema z zapisanimi operandi. | ONSS mora pojasniti oziroma popraviti primer. Ne uporabimo ga za izračun prihranka; neskladje ne izpodbije izrecnega obstoja oprostitve. |

Belgijski prag se ne dodaja mediani spodnje primerjave 16 držav: omejuje izbrane četrtletne prejemke pri
istem delodajalcu in le delodajalčev del. Ohranitev prejšnje primerjave je izrecna omejitev, ne dokaz, da
Belgija nima meje. Izvorno belgijsko celico MISSOC o odsotnosti najvišje osnove ohranimo kot vsebino vira;
njena posplošitev na odsotnost katerekoli oprostitve je bila preširoka in je s tem popravljena.

**Katere veje so omejene in kje je meja glede na plače (dodano 3. 12. 2026).** Primerjalne tabele MISSOC
Evropske komisije (stanje 1. 1. 2026, `ec-missoc-2026-01-all-countries-en`, tabela I »Financiranje«) opisujejo za
vsako članico najnižje in najvišje osnove ter financiranje po vejah. Skript
[`../analysis/eu-ssc-branches.mjs`](../analysis/eu-ssc-branches.mjs) za vsako državo navede omejene in izrecno
neomejene veje z dobesednim navedkom celice, ki ga pred uporabo preveri, in vsako mejo deli s povprečno bruto plačo
leta 2025 (Eurostat, `eurostat-earn-nt-net-grs-aw100-2025`, samska oseba brez otrok); izid je
[`../data/derived/eu-ssc-branches.csv`](../data/derived/eu-ssc-branches.csv).
- Branje zajetih celic MISSOC da isti izhodiščni nabor 18 in 9 (med slednjimi Belgija, Danska, Estonija,
  Finska, Madžarska, Irska, Portugalska, Romunija, Slovenija); za Romunijo izrecno tudi prispevek delodajalca
  (2,25 %, »no ceiling«). Belgijski nacionalni vir zgoraj pokaže izjemo, ki je ta celica ne zajame; to zato ni
  neodvisna potrditev popolnega aktualnega štetja. Spodnje veje in razmerja ostanejo primerjava teh celic.
- Vse ali skoraj vse prispevke omejijo Avstrija (razen delodajalčevega prispevka v družinski sklad), Bolgarija,
  Grčija, Španija, Latvija (nad mejo se plača solidarnostni davek), Malta (stalen najvišji prispevek),
  Luksemburg (razen prispevka za dolgotrajno oskrbo) in Ciper (prispevki službi za socialno zavarovanje; za druge
  MISSOC v tej vrstici ne pove); Nemčija ima dve meji, za pokojninsko in brezposelno zavarovanje ter nižjo za
  zdravstveno in oskrbo; na Nizozemskem sta omejena prispevka za nacionalna zavarovanja (starost, preživeli,
  dolgotrajna oskrba) in za zavarovanja zaposlenih (brezposelnost, invalidnost, bolezen). V Španiji se zdravstveno
  varstvo financira iz splošnih davkov, zato zdravstvenega prispevka ni; splošna najvišja osnova velja za vse
  kontingence, z ločenima osnovama za brezposelnost in nezgode pri delu.
- Le del prispevkov omejijo: Hrvaška (pokojninsko, zdravstveno ne), Češka (pokojninsko, bolniško in brezposelno,
  zdravstveno ne), Litva (socialno zavarovanje, zdravstveno ne), Slovaška (razen zdravstvenega in nesreč pri
  delu), Poljska (pokojninsko in invalidsko; zdravstveno, bolniško, nesreče in brezposelnost ne), Francija (del
  pokojninske stopnje in brezposelno; zdravstveno ne), Italija (splošna meja; v vrsticah za bolniško in
  brezposelno »no ceiling«) in Švedska (le 7-odstotni pokojninski prispevek delojemalca; prispevki delodajalca ne).
  Šest od 18 izrecno pusti zdravstveno zavarovanje neomejeno (Hrvaška, Češka, Francija, Litva, Poljska,
  Slovaška).
- Glavna meja (pokojninska, kjer jih je več) znaša pri 16 državah, kjer jo je mogoče deliti z isto Eurostatovo
  plačo, od 0,64-kratnika (Nizozemska, osnova nacionalnih zavarovanj) do 8,3-kratnika (Slovaška) letne povprečne
  plače, mediana 16 držav je 1,84. Za Litvo (5) in Poljsko (2,5) MISSOC navaja mejo le kot zakonski večkratnik nacionalne
  povprečne plače, zato sta prikazani posebej in nista v mediani. Kapica ZIURS (7.500 EUR na mesec) je po isti
  meri 2,31-kratnik slovenske povprečne plače; 10 od 16 glavnih mej je nižjih. Nizke so meje na Nizozemskem
  (0,64), na Malti (0,88), v Franciji (1,08, le del stopnje), na Švedskem (1,24, le prispevek delojemalca), v
  Bolgariji (1,36), Avstriji (1,55), Nemčiji in
  Španiji (1,75); visoke na Hrvaškem (5,83) in na Slovaškem (8,3). (Popravljeno po neodvisnem pregledu v7, Codex N2
  in N3: prej je bila kot glavna nizozemska meja izbrana meja zavarovanj zaposlenih, 1,31, mediana pa je zajela
  tudi zakonska večkratnika in znašala 1,96 za 18 držav.)

Omejitve te primerjave: razmerja uporabljajo Eurostatovo povprečno bruto plačo samske osebe (za Slovenijo 38.964
EUR na leto, 3.247 EUR na mesec) za vse države enako; glede na povprečno mesečno bruto plačo SURS (2.519 EUR,
oktober 2025, `cap-occupations.csv`) je kapica okoli 3-kratnik, kot navajata nova vlada (»nekaj manj kot
trikratnik«) in Fiskalni svet (okoli 2,6-kratnik leta 2027), zato je razmerje odvisno od izbrane mere in je
primerljivo le znotraj te tabele; meje so za leto 2026, plače za leto 2025, zato so razmerja za približno enoletno
rast plač previsoka (tudi slovensko); posebna izplačila (13. in 14. plača) so upoštevana le, kjer jih MISSOC navaja
(Avstrija); za Litvo in Poljsko MISSOC navaja le zakonski večkratnik nacionalne povprečne plače, ki ni Eurostatova;
veja, ki je MISSOC ne omeni, je »ni navedeno«, ne »neomejeno«; branje besedila je naše. Lasten sklep: ZIURS bi
uvedel mejo, ki je glede na plače višja od večine evropskih, a za razliko od šestih članic z mejo omeji tudi
zdravstveni prispevek, kot to storijo Avstrija, Nemčija (z nižjo mejo), Luksemburg in Grčija (Španija
zdravstvenega prispevka nima; popravljeno po pregledu v7, Codex N4).

Povprečni stopnji prispevkov pri povprečni plači (samska oseba brez otrok, % bruto plače, le članice OECD): v
Sloveniji 24,1 % za delojemalca (z zdravstvenim pavšalom) in 16,6 % za delodajalca; neutežena povprečja 22
članic sta 12,0 in 21,9 %. Slovenska stopnja za delojemalca je med 22 članicami najvišja.

Omejitve štetja: razvrstitev je naša; meja za eno vejo se lahko pokaže kot padajoča stopnja (veje in raven meje
so v odstavku o MISSOC zgoraj); podatki OECD so za leto 2025, za pet drugih
članic za leto 2026; podatke v TEDB vnašajo države in niso pravno zavezujoči; morebitnih poznejših sprememb
hrvaške naredbe nismo preverili; hrvaški in ciprski vir sta zasebna (pravice niso urejene). Lasten sklep:
po belgijskem popravku se »vsaj 17« in »19 od 27« ujemata z dopolnjenim štetjem, natančno »18 od 27« pa
je za eno prenizko. Slovenija je med osmimi članicami brez ugotovljene meje; »redke« ostane nedoločena
vrednostna oznaka. Prvotno nasprotovanje številu 19 je s tem umaknjeno. Kapice za prispevke torej v
sosednjih državah obstajajo, kar je najmočnejši primerjalni argument zagovornikov. Dve razliki pa
predlog sam pove ali pokaže:
- avstrijska meja se vsako leto usklajuje z rastjo plač, kapica v ZIURS pa je nominalna;
- na Češkem zdravstveno zavarovanje ni omejeno, ZIURS pa omeji vse prispevke po ZPSV, tudi
  zdravstvenega.

Ali so v teh državah omejene tudi pravice iz zavarovanj in kako je meja povezana z njimi, predlog ne
pove.

## Nacionalni nominalni meji: dopolnitev 4. 12. 2026

| zapis | vrsta | vir in natančni lokator | kaj dokazuje | omejitev |
| --- | --- | --- | --- | --- |
| LT-VSD-2026 | verified fact | `lt-sodra-contributions-2026-pdf`, str. 1, razdelek o letni meji VSD; preverjeno ob sliki strani | Sodra navaja letno mejo 138.729 EUR, 60 povprečnih plač po 2.312,15 EUR; velja za prispevke VSD zavarovanca in zavarovalca. | Ne gre samodejno za vse dajatve. Neomejenost zdravstvenega prispevka izhaja iz zgornje primerjave MISSOC, ne iz izrecne trditve tega PDF. |
| PL-PENSION-2026 | verified fact | `pl-zus-contributions-2026`, opombi [1] in [4], HTML vrstici 14567 in 14575 | ZUS navaja največjo letno osnovo za pokojninsko in invalidsko zavarovanje 282.600 PLN v letu 2026; opomba [1] navaja predvideno povprečno mesečno plačo 9.420 PLN. | Stran predvsem pojasnjuje prispevke oseb, ki opravljajo dejavnost. Vseh tam navedenih stopenj ne prenašamo na zaposlene; meja ni meja vseh prispevkov. |

Lasten analitični sklep: nacionalna vira zapirata vrzel pri nominalnih zneskih, ne pa sama po sebi
pri razmerju do iste Eurostatove plače. Primerjava zgoraj ostaja izračun iz MISSOC in Eurostata;
zneska v PLN ne obravnavamo kot EUR in zakonskih večkratnikov ne dodajamo mediani primerljivih držav.
Celotna zajema ostajata zasebna zaradi neurejenih pravic ponovne objave.

## Sklep o H4

Dopolnitev 4. 12.: zajeta in neodvisno rekonstruirana Razvojnikova ocena je v
[`razvojnik-cap-model.md`](razvojnik-cap-model.md). Razlikuje modelske upravičence za prihodnje
leto od opaženih zaposlenih, neposredni izpad od povratnega DDV ter identificira neskladje
davčne osnove v DDV-modulu. To ne nadomesti harmonizirane primerjave zgoraj ali potrdi
napovedi selitev kadrov. Primarni odziv ZPIZ (`participants-objections.md`, ZPIZ-B07) prav
tako izključuje DO iz dosega kapice po ZPSV; konflikt z razlago ZZZS ostaja odprt.

Lastni analitični sklep: podatki podpirajo H4 za tipičnega inženirja in razvijalca, ki je krepko
pod pragom. Ne podpirajo pa trditve o tem, kdo je večina upravičencev, ker števil po poklicih ni.
Najmočnejši argument zagovornikov ima empirično oporo predvsem za privabljanje tujcev, ne za
zadrževanje domačih. Drugi njihov argument, razmerje med prispevki in pravicami nad najvišjo
pokojninsko osnovo, je vrednostno vprašanje solidarnosti in ga podatki ne razrešijo.

## Odprto

| vprašanje | kdo ali kaj odgovori |
| --- | --- |
| Koliko upravičencev je v posameznem poklicu in dejavnosti? | FURS, SURS (individualni podatki), Fiskalni svet |
| Kako se razbremenitev razdeli med delodajalca in delavca? | empirična literatura o incidenci prispevkov; podatki po uveljavitvi |
| Ali in za koliko bi kapica znižala pokojninsko osnovo posameznika (zavarovalna zgodovina, prehodna pravila, valorizacija, razmerje med ZPSV in ZPIZ-2)? | ZPIZ (individualni podatki), ZPS, zakonodajalec |
| Ali bi kapica znižala nadomestila iz zdravstvenega zavarovanja in zavarovanja za brezposelnost? | ZZVZZ, ZUTD; ZZZS, Zavod za zaposlovanje |

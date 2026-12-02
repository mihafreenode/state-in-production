# Popis sprememb (legislative change manifest)

**English abstract.** The manifest records each of the 63 adopted ZIURS articles like a reviewed
pull request:
- the act and provision it changes, the rule before and the rule after;
- the declared purpose and the actual legal effect;
- affected groups and institutions, the direct fiscal effect, dependencies on other articles;
- permanence, date of application, implementation burden, reversibility and the evidence
  offered about effects.

It counts 29 substantive articles, 9 technical, 9 temporary measures, 15 transitional and one
final article. Seven articles demand high implementation effort: the cap, the full pension
while working, the reduced base for the self-employed, the long-term care change, the end of
employment by law, and the catering suspension (articles 14, 19, 21, 23, 24, 42, 56). Eight
are hard to reverse, mostly because they end contracts or fix past periods.

Building the manifest found new problems:
- several dated deadlines that the referendum delay has overtaken;
- gaps in the pension rules for old-age and widow's pensioners who work;
- a provision of the long-term care act that may conflict with the amended one;
- two misclassified articles in the earlier change register, now corrected.

None of these is an established defect; each needs confirmation by the competent body or a court.

Prior rules come from the bill's own quotation of the amended articles. That is the law as the
proposer quoted it in April 2026, not a consolidated text. ZPIZ-2 was also checked against the
official consolidated text. Where the bill does not quote the prior rule, consolidated texts were
checked on 1 December 2026. Each row says where it comes from.

Stanje: 1. 12. 2026. Popis je [`change-manifest.csv`](change-manifest.csv), ena vrstica na člen
sprejetega besedila. [`tools/manifest.mjs`](../tools/manifest.mjs) preveri popolnost in lestvice
ter iz stolpca odvisnosti izpelje
[`data/derived/manifest-dependencies.csv`](../data/derived/manifest-dependencies.csv).

## Kako je popis nastal in koliko mu zaupati

Vrstice so osnutki treh agentov, vsak za svoj sklop zakonov, po skupnih navodilih. Vsako številko
in navedek so preverili ob sliki strani (`checked_on_image` = `da` v vseh 63 vrsticah). Ključne
vrstice (14, 19, 24) in popravke popisa sprememb je pregledal glavni agent. Vsebine stolpcev so
treh vrst:
- **Dejstva iz virov:** `prior_rule`, `new_rule`, `declared_purpose`, lokatorji.
- **Lastna analitična presoja:** `legal_effect` (kjer presega besedilo), `affected_groups`,
  `indirect_effects`, `dependencies`, `implementation`, `reversibility`.
- **Odprto:** `notes` (kaj je negotovo in kdo bi to razrešil).

Prejšnja ureditev je vzeta iz IV. dela predloga (»Besedilo členov, ki se spreminjajo«). Predlagatelj
jo navaja po stanju aprila 2026. Kjer je predlog ne navaja, vrstica to pove. Za ZPIZ-2 je veljavno
besedilo preverjeno še v uradnem prečiščenem besedilu ([`participants-objections.md`](participants-objections.md)).

## Lestvice

| stolpec | vrednosti | pomen |
| --- | --- | --- |
| `change_type` | vsebinska, tehnična, prehodna, končna, začasni ukrep | narava člena |
| `implementation` | nizka, srednja, visoka | parameter v obstoječem postopku; prilagoditev sistemov ali odločb; nov status, institut, postopek ali usklajevanje več ustanov |
| `reversibility` | lahka, srednja, težka | parameter za naprej; pričakovanja, pridobljeni položaji, vedenjski odzivi; prenehanje razmerij, nepovratne odločitve, zaključena obdobja |
| `dependencies` | `<člen>:pravna`, `:fiskalna`, `:cilj` | pravna ali operativna odvisnost; skupna javnofinančna posledica; le skupni politični cilj |

## Številke (izračuna `tools/manifest.mjs`)

| | |
| --- | --- |
| vrste členov | vsebinska 29, tehnična 9, začasni ukrep 9, prehodna 15, končna 1 |
| zahtevnost izvedbe | nizka 32, srednja 24, visoka 7 |
| povratnost | lahka 21, srednja 34, težka 8 |
| odvisnosti | 218: pravnih 185, fiskalnih 18, skupnega cilja 15 (izpis `node tools/manifest.mjs`) |

Večina pravnih odvisnosti je med členi istega zakona ali med vsebinskim členom in njegovo prehodno
določbo. Kako je zakon razdeljen na sklope, ki so med seboj povezani le fiskalno ali s ciljem, pokaže
analiza odvisnosti ([`dependencies.md`](dependencies.md)).

## Ugotovitve, ki jih je odkril popis

Vse so lastna analitična presoja na podlagi besedila, razen kjer je navedeno drugače. Nobena ni
ugotovljena napaka; vsaka je opažanje, ki ga mora potrditi pristojni organ ali sodišče.

1. **Datumi, ki jih je prehitel referendum (vrstice 42, 43, 46, 47, 49, 52).** Zakon do 30. 11. 2026
   ni objavljen; referendum je 6. 12. 2026. Več določb veže učinek na fiksne datume:
   - kapica velja od 1. 7. 2026 (52. člen), zato ni jasno, ali bi veljala tudi za mesece pred
     uveljavitvijo;
   - roka za priglasitev normiranih odhodkov, 30. 6. 2026 in 15. 6. 2026 (49. člen), sta potekla,
     uporaben ostane le rok 30 dni po uveljavitvi;
   - začasna neuporaba ZGos-1 in starih pravilnikov (42. in 46. člen) bi trajala le do 31. 12. 2026;
   - nekateri podaljšani roki (43. in 47. člen) so potekli pred uveljavitvijo.

   55. člen se, nasprotno, veže na uveljavitev in ni prizadet.
2. **Vrzeli v pokojninski ureditvi (vrstice 19, 20, 53).**
   - Novi prvi odstavek 116. člena ne zajema več uživalcev starostne pokojnine, 115.a pa zajema le
     tiste s pogoji po tretjem in četrtem odstavku 27. člena ZPIZ-2. Kaj velja za uživalca starostne
     pokojnine zunaj teh pogojev, ki se vrne na delo, besedilo ne pove. Na podobno je pri predlogu
     opozorila ZPS (str. 13).
   - Obrazložitev amandmaja daje dvojni status tudi uživalcem vdovske pokojnine. Sprejeti 115.a jih
     ne omenja, 116. člen pa vdovsko pokojnino ob delu ustavi.
   - Pri dosedanjih prejemnikih, ki jim zavod po 53. členu začne izplačevati 100 %, ni določeno,
     ali zanje veljajo pogoji in izključitve iz 115.a in ustavitev ob bolniški.
3. **Dolgotrajna oskrba (vrstica 22).** Sprejeti 22. člen prispevek od pokojnin ukine (predlog ga je
   le prenesel na ZPIZ). Deseti odstavek 56. člena ZDOsk-1 o osnovi za isto skupino ostane in je
   lahko v nasprotju z novim tretjim odstavkom 55. člena.
4. **Drobnejša opažanja:**
   - priloga I ZDDV-1 v točki (20) še vedno zajema sadike, ki se selijo tudi v prilogo IV (vrstica 26);
   - naslov ZPZR še omenja normirane odhodke, čeprav je ZPS predlagala drugače (vrstice 5–13);
   - 115.a(10) ne pove, od koga ZPIZ pridobi podatke o poravnanih prispevkih (vrstica 19);
   - besedilo 4. člena se razlikuje od izglasovanega amandmaja. To je že zabeleženo med spremembami
     po zadnjem glasovanju ([`amendment-tracing.md`](amendment-tracing.md)).
5. **Popis sprememb med postopkom je bil napačen pri dveh členih.** 23. in 29. člen sta bila
   označena brez razlike. Oba sta popravljena, z navedbo slik strani (`bill-vs-adopted.md`).

## Še neusklajeno

Agenti so opozorili na štiri neskladja s prejšnjimi popisi:
- **41. člen:** kazalo je poenostavilo tri razpone glob za odgovorne osebe v enega. Popravljeno v
  `ziurs-adopted-articles.csv` (sprejeto besedilo, str. 17).
- **61. člen:** preslikava strani (`data/derived/ziurs-adopted-article-pages.csv`) navaja stran z
  naslovom člena, besedilo je na naslednji strani. To je lastnost orodja, ne napaka vsebine.
- **27. člen:** v popisu sprememb je `technical`, amandma pa je črtal drugi odstavek predloga.
  Ali je to vsebinska sprememba, je vprašanje razlage; ostaja odprto.
- **34. člen:** opis spremembe ne omenja razširitve na zdravstvene sodelavce. Urejeno: vrstica 34
  (`change-manifest.csv`) navaja delavce in sodelavce, namen pa razširitev z amandmajem (preverjeno
  1. 12. 2026).

## Odprto

| vprašanje | kdo ali kaj odgovori |
| --- | --- |
| Ali bi kapica veljala za mesece pred uveljavitvijo (52. člen, 1. 7. 2026)? | FURS, ministrstvo za finance; dokončno sodišče |
| Kaj velja za uživalce starostne in vdovske pokojnine, ki se vrnejo na delo, zunaj 115.a? | ZPIZ, ministrstvo za delo |
| Ali je deseti odstavek 56. člena ZDOsk-1 v nasprotju s spremenjenim 55. členom? | ZZZS, ministrstvo za zdravje |
| Kakšna je bila prejšnja ureditev tam, kjer je predlog ne navaja? Preverjeno 1. 12. 2026 za ZDDV-1, ZZDej, ZDOsk-1, ZDoh-2, ZZVZZ, ZDavP-2, ZGos-1, ZDIUPZ, ZZDej-N in ZPZR (4. člen ZPZR nima četrtega odstavka, [`structural-integrity.md`](structural-integrity.md)); ZDR-1 dodan isti dan in Prilogo I ZDDV-1 (energenti po splošni stopnji 22 %). | prečiščena besedila; Uradni list |

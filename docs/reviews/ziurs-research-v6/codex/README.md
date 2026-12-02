# Šesti neodvisni pregled raziskave ZIURS — Codex

**Kandidat:** `b386bb49e8054c6c7ece03c42dfdc01a70acc6a2`, veja `main`.

**Datum pregleda:** 2. 12. 2026.

**Priporočilo: zahtevati popravke.**

**English abstract.** I recommend revisions. All nine corrections following the fifth review, and
the remaining correction to version 4 finding N7, hold in the checks described below. I found three
P2 and four P3 issues, with no P1 finding. The main problems are inference and qualification: evidence
including average VAT pass-through above 100% does not establish full pass-through as an empirical
upper bound; the fiscal comparison does not establish that timing is the principal difference between
the estimates; and parts of the synthesis treat temporary measures as having demonstrated urgency,
although the main report says that urgency was not assessed. Smaller issues concern an omitted
intentional-harm exception in a recovery-claim summary, the stated coverage of an inquiry, dates of
two concurring opinions, and the missing audit trail for the reported screening of 73 news articles.
The constitutional judgment is otherwise read with appropriate restraint, and the sampled media
opinions remain attributed. Eleven derivation scripts reproduced the stored outputs without changes.
I checked 22 targeted PDF pages against page images, all 11 newly selected RTV articles in their
stored HTML, and seven browser/Internet Archive manifest entries. These are targeted checks, not a
complete replication of the research or a representative audit of campaign claims. This review is
AI-assisted, by Codex based on GPT-6, and is not human legal or economic certification.

## 1. Priporočilo in obseg

**Zahtevati popravke.** Zajeti viri večinoma podpirajo zapisane navedbe; popravki prejšnjega pregleda
so opravljeni. Toda trije pomembni sklepi presegajo dokazno podlago oziroma izgubijo njene omejitve.
Zlasti trditev o zgornji meji prenosa DDV je razširjena iz registra v poročilo, kratek povzetek, pregled
hipotez in README. Popravek ne zahteva zavrženja scenarijev ali spremembe politične smeri zaključka:
zahteva pravilno ločitev predpostavke, tujega empiričnega rezultata in sklepa za Slovenijo. Spodnje
ugotovitve P2 zadevajo omejene, popravljive dele argumentacije; ne ugotavljam, da zaradi njih odpove
celoten raziskovalni kandidat.

Obseg je določen v [navodilu za šesti pregled](../README.md). Odziv na peti pregled sem prebral
pred preverjanjem popravkov. Lastne ugotovitve za prioritete 2–7 sem oblikoval pred branjem celotnega
petega pregleda; nato sem preveril, ali so že bile navedene. N1–N7 spodaj so nove ugotovitve tega
pregleda. N3 zadeva starejše besedilo, ki je ostalo v kandidatu, ne nove regresije po v5.

Delovno drevo je bilo ob začetku čisto, lokalni in pridobljeni oddaljeni HEAD sta bila
`293956992f5ce866f2d5f73db4896d134182851a`. Razlika do kandidata obsega samo pripravo v6, navodilo v
AGENTS in status v README študije. Status kandidata sem zato preverjal z `git show b386bb4:…`,
ponovne izračune pa v začasni kopiji natančnega kandidata iz `git archive`, dopolnjeni z obstoječim
lokalnim korpusom. Raziskave in pripete metode nisem spreminjal. Edini rezultat tega dela v
repozitoriju je ta pregled. Namen datoteke je dati preverljive razloge za sprejem ali popravek kandidata.

Če ni drugače navedeno, so poti v ugotovitvah relativne glede na
`case-studies/slovenia-ziurs-2026/`, vrstice pa se nanašajo na kandidata. Identifikatorji virov
označujejo nespremenjene zajeme v `sources/manifest.csv`; zasebnih datotek ne prilagam.

## 2. Presoja popravkov po petem pregledu

»Drži« pomeni, da drži konkretni popravek, ne da je s tem neodvisno potrjeno vse pripadajoče poglavje.

| Ugotovitev iz odziva v5 | Presoja | Preverjanje in meja presoje |
| --- | --- | --- |
| Preostanek v4 N7: trditev 4za.si o zdravstvenih delavcih | **Drži.** | Izvirna zajeta trditev ne omeji »javne mreže« na javne zavode in »zasebnikov« na izvajalce zunaj mreže. Besedilo ZZDej-N, `dz-1917ix-zzdejn-ul`, str. 34, preverjeno ob sliki, ohrani možnost dela v javni mreži s soglasjem. `evidence/supporters-claims.csv:155` je zdaj »v nasprotju«. Ponovni izračun da eno tako vrstico pri zagovornikih in štiri pri nasprotnikih; odvisni povzetki so usklajeni. To ni preverjanje dejanske poznejše prakse izdajanja soglasij. |
| N1: izpad pri dolgotrajni oskrbi in kratkoročno kritje | **Drži.** | Preverjene so vse štiri zadevne vrstice: `evidence/opponents-claims.csv:46,197` ter `evidence/campaign-chats-claims.csv:425,712`. Prve tri ne zanikajo več obstoja ocene okoli 100 mio EUR; zadnja loči skupnih 98 mio od 74 mio za upokojence. Zajeti HTML `news-rtv-801829-dolgotrajna-oskrba` poroča o petih ukrepih in kratkoročnem presežku. A in B ohranita pripis ZZZS ter neznanko o zadostnosti presežka in kritju po njegovi porabi. |
| N2: obseg ujemanja s programi pri H5 | **Drži.** | Tabeli v `evidence/coalition-agreement.md` sta usklajeni: normiranci izrecno, znižana osnova kot smer. Sinteza govori o dveh od petih manjkajočih skupin. Program NSi, tiskana str. 9 oziroma PDF str. 5, ob sliki potrdi spodnjo mejo 7.500 EUR. Izvor ostaja sklep iz ujemanja, ne izpričana zgodovina priprave. Nisem ponovno pregledal vseh programov. |
| N3: domnevno nenavedeni viri financiranja GZS in Mastna | **Drži.** | Zajeti izvirni besedili GZS in intervjuja Siol podpirata popravek: GZS omenja dodatne davke iz rasti in strukturo izdatkov ter zahteva načrt; Masten višji DDV pri drugih dobrinah. Sklep je zdaj omejen na odsotnost ovrednotenega načrta za celoten zakon. |
| N4: neobstoj ocene IMF | **Drži.** | Popravljeno besedilo omeji negativni rezultat na javno iskanje do navedenega datuma, dopušča nejavno oceno in vprašanje naslovi na MF. Ne trdi več, da ocena ne obstaja. Iskanja na spletu nisem ponovil; potrjujem pravilno omejitev trditve, ne popolnosti iskanja. |
| N5: filter osebnih podatkov | **Drži.** | `tools/lib-env.mjs` preveri tudi sam zadetek, ne le okolice. Regresijski test za oblikovano telefonsko številko ob »Fax« uspe; vseh 27 testov uspe. Ponovni pregled 142 javnih virov najde en znani zadetek v zakonskem besedilu. To ni jamstvo odsotnosti vseh osebnih podatkov. |
| N6: popolnost referendumskih zapisov | **Drži.** | `evidence/timeline.md`, zaključek primerjalnega popisa, ne trdi več, da odsotnost manjkajočih podatkov dokazuje popolnost. `analysis/intervention-laws.mjs` ponovi 28 izbranih predlogov in 23 sprejetih; posebnost ZIURS je omejena na zabeleženo fazo v tem izboru. Neodvisnega popisa vseh referendumov nisem izdelal. |
| N7: možnost znižanja DDV na energente v povzetku A | **Drži.** | `report/report.md:14` sedaj izrecno govori o možnosti, ki jo lahko uporabi vlada. Nova porazdelitvena analiza tudi navede predpostavko, da vlada možnost uporabi. |
| N8: napačno imenovani amandma | **Drži.** | `evidence/government-objections.md`, angleški povzetek, imenuje amandma o 145.a členu ZPIZ-2, ne zadnjega amandmaja. To ustreza opisu spremembe v telesu in zapisu preiskave. |
| N9: angleški status študije | **Drži.** | README kandidata ima pet krogov pregledov, četrtega in petega samo Codex, ter 321 virov, skladno s slovenskim statusom in manifestom. Število je po popravku v5 upravičeno naraslo z novimi zajemi. |

## 3. Nove ugotovitve

### N1 — P2: tuji dokazi ne določajo popolnega prenosa DDV kot zgornje meje

**Mesto:** `evidence/distribution.md:23–30,82–105`; `report/report.md:40–41,425–428`;
`report/executive-summary.md:12–13,122–124`; `report/hypothesis-review.md:15–16,325`;
README študije, vrstica »Porazdelitev učinkov«.

**Dokaz in presoja:** register pravilno prepiše CESifo oceno 126-odstotnega povprečnega prenosa pri
znižani stopnji (`cesifo-wp-12922-vat-cut-germany`, PDF str. 4, tiskana str. 2, preverjeno ob sliki).
Nato iz neenotnih dokazov izpelje, da je popoln prenos zgornja meja. To iz njih ne sledi. Nasprotni
rezultat ni le razpršenost okoli največ 100 %, ampak ocenjen povprečni prenos nad 100 %. A ga oslabi
v »povprečno poln prenos«, B pa celo pravi, da tuji dokazi zgornjo mejo pokažejo.

Tudi hrvaški opis potrebuje ožjo formulacijo. Izjava, da niti v prvi skupini cene niso padle za okoli
7 %, uporablja klobase in svinjino, izpusti pa padce 9,16 % pri oljih, 7,05 % pri otroški hrani in
7,00 % pri sadju v isti tabeli (`hr-porezna-2023-analiza-cijena-pdv`, str. 2, slika). To ne dokazuje
vzročnega prenosa nad 100 %: anketa nima kontrolne skupine. Pokaže pa, zakaj ni upravičeno opisati
celotne skupine samo z izbranima manjšima padcema. Telo pravilno omeji deleže odgovorov na prodajalce
zadevnih izdelkov; angleški »a third of traders« in podobna sinteza naj ohranita ta imenovalec.

**Predlagani popravek:** popoln prenos poimenovati referenčni scenarij, ne empirično dokazano zgornjo
mejo. Če želi raziskava omejiti lasten scenarij na prenos med 0 in 100 %, naj to izrecno navede kot
modelno omejitev, ki izključi tudi opažene večje prenose. Ohraniti 126 % in heterogenost hrvaške
tabele tudi v sintezi. Evrski zneski se lahko glede na referenčni scenarij zmanjšajo ali povečajo;
relativni indeksi ostanejo enaki pri enakem pozitivnem deležu prenosa med kvintili. Ta ugotovitev ne
ovrže izračunanih indeksov in ne določa pričakovanega prenosa v Sloveniji.

### N2 — P2: časovna dinamika ni dokazana kot glavni razlog razlike fiskalnih ocen

**Mesto:** `evidence/fiscal-estimates.md:30–34,245–254`, zlasti lasten sklep na koncu odstavka.

**Dokaz in presoja:** `news-rtv-798831-kracun-mrak`, shranjeni HTML, res pripiše Kračunu bližino
dinamičnih ocen, začetni šok ter postopno približevanje 600–700 mio EUR po spremembah vedenja, ki
lahko trajajo leto ali dve. Navedba je poštena. Težava je prehod v lasten splošni sklep, da FS podoben
znesek doseže šele postopoma in da je razlika torej predvsem hitrost zmanjševanja izpada.

Primarna analiza FS za prvo leto navaja 0,7–1,4 % BDP oziroma 0,8–1,2 % pri SVAR in QUEST
(`fs-2026-09-analiza-ziurs`, str. 10, slika). Razpon MF za prvo leto je 0,78–0,88 %
(`mf-2026-11-ocena-ucinkov-ziurs`, str. 1, slika). Razponi se že v prvem letu prekrivajo.
Poleg tega se razlikujejo že izhodiščni stroški ukrepov; ponovljeni `tools/fiscal-compare.mjs` to
ohrani v primerjalni tabeli. Iz intervjuja ni mogoče ugotoviti, kolikšen del razlike povzročajo
časovni odzivi, kolikšen različne statične ocene in kolikšen druge modelne predpostavke. Raziskava
drugje pravilno pove, da ocen ni uskladila.

**Predlagani popravek:** ohraniti Kračunovo opozorilo z njegovim pripisom. Lasten sklep omejiti na
razliko v časovnem poudarku javnih predstavitev; navesti prekrivanje razponov v prvem letu in da
glavni vzrok razlik ni razstavljen. Brez dodatne primerjave modelov ne trditi, da gre predvsem za
čas ali da vsi scenariji FS podobno vrednost dosežejo šele pozneje. Enako omejiti angleški povzetek.

### N3 — P2: začasnost ukrepa v sintezi postane dokazana časovna nujnost

**Mesto:** `article/essay.md:77–78`; `report/alternative-architecture.md:136`.

**Dokaz in presoja:** esej začasno znižanje DDV na energente uvrsti med interventne ukrepe in mu
pripiše razumljivost hitrega postopka. Tabela alternativnih arhitektur še močneje pove, da pri
ZIURS po popisu obstaja dokazana časovna nujnost le za začasne ukrepe. Toda
`report/report.md:596–597` izrecno pove, da nujnost DDV na energente ni presojena. Popis trajanja
ukrepa ne odgovori na vprašanje, kakšna škoda bi nastala ob običajni obravnavi. Prav to razlikovanje
zahteva 10. poglavje naloge. Ponovni izračun trajanja postopkov potrdi trajanja, ne nujnosti.

**Predlagani popravek:** ozek interventni zakon predstaviti kot pogojno možnost, če se nujnost
dokaže; začasni DDV je kandidat za tak preizkus, ne že njegov pozitiven rezultat. Ohraniti izrecno
neznanko iz A tudi v I in tabeli arhitektur. Alternativa je vsebinsko dokazati nujnost z zajetimi
viri in posledicami odloga. To je novo opažena starejša pomanjkljivost.

### N4 — P3: primerjava regresov izpusti naklep in preveč razširi omejitev zneska

**Mesto:** `evidence/government-objections.md:169–174`, stavek o istem škodnem dogodku.

**Dokaz in presoja:** navedba, da bi ZZZS zahteval povračilo »le ob hudi malomarnosti in do
20-kratnika«, izpusti namerno povzročeno škodo. Sprejeti 38. člen ZIURS, ki spremeni 87. člen ZZVZZ,
ohrani namernost in za namerno nastalo škodo celotno povračilo; omejitev zneska naveže na opustitev
iz hude malomarnosti (`dz-15x-2839512cd88e-1`, str. 15, slika). Razlikovati je treba tudi spremembo
86. člena od omejitve v 87. členu. A v razdelku o regresih to razliko že opiše pravilneje.

**Predlagani popravek:** primerjavo razdeliti po stopnjah krivde in pravni podlagi; kapico pripisati
ustreznemu primeru po 87. členu, ohraniti celotno povračilo pri namerno nastali škodi ter odprto
vprašanje `Q-NAMENOMA` o besedilu te določbe. Jedro ugotovitve, da ZIURS 191. člena ZPIZ-2 ne
spreminja in da lahko nastane razlika pri navadni malomarnosti, ostane.

### N5 — P3: obljubljeni obseg preiskave ne zajema nove ustavnopravne dopolnitve

**Mesto:** `evidence/government-objections.md:48–50,151–175,191`;
`model/government-inquiry.json` in njegov izris `data/derived/government-inquiry.md`.

**Dokaz in presoja:** uvod trdi, da je vse spodaj zapisano v preiskavi. Odločbe U-I-181/16 in novega
vprašanja `Q-REGRES-USTAVA` v modelu in izrisu ni. Preverjeno z iskanjem identifikatorja vprašanja,
odločbe in virov ter s ponovnim izrisom. Validacija uspe in izris je aktualen, ker tega dodatka sploh
ne preverja. Besedilni register sicer navede vire, lociranje in odprtost vprašanja; ne gre za
ugotovitev brez vsakršne dokazne sledi.

**Predlagani popravek:** najkrajši popravek je omejiti uvodno izjavo na dejanski obseg modela in
navesti, da je dopolnitev iz 2. 12. za zdaj samo v besedilnem registru. Če naj jo model pokriva,
dodati dokaze, sklepe in odprto vprašanje ter ponoviti izris. Ne sklepati iz uspešne validacije o
vsebini, ki vanjo ni vključena.

### N6 — P3: datum odločbe je uporabljen tudi za pozneje datirani ločeni mnenji

**Mesto:** `sources/manifest.csv:321–322`, polje `document_date` pri
`usrs-u-i-181-16-pritrdilno-jadek-pensa` in `usrs-u-i-181-16-pritrdilno-pavcnik`.

**Dokaz in presoja:** obe vrstici navajata 2018-11-15. Glava prve strani mnenja Jadek Pensa nosi
17. 12. 2018, glava mnenja Pavčnika pa 30. 11. 2018; obe preverjeni ob slikah. 15. 11. 2018 je
datum odločbe, na katero se nanašata, ne datum na teh dokumentih.

**Predlagani popravek:** popraviti metapodatka dokumentov; če se želi ohraniti tudi datum odločbe,
ga ločeno razložiti v opombi. Identifikatorjev, zajetih datotek in kontrolnih vsot ne spreminjati.
Vsebinsko branje mnenj zaradi tega ni ovrženo.

### N7 — P3: navedeni pregled 73 člankov nima preverljivega seznama izhodiščnega nabora

**Mesto:** `evidence/stakeholder-positions.md:203–211`, skupaj s `sources/manifest.csv`.

**Dokaz in presoja:** besedilo pošteno pove, da je izbor namenski in ne zajema medijev kot celote.
Devet izbranih člankov ter poznejša dva sta zajeta. Za število 73 pregledanih člankov in pojasnilo,
da je večina drugih podvajala že zajeta stališča ali volilna opravila, pa v manifestu nisem našel
zajetega indeksa arhiva niti v podatkih, analizah in orodjih seznama pregledanih povezav oziroma
izračuna. Iskanje je zajelo tudi poimenovanja »arhiv«, »archive« in natančni navedbi števila.
Zato tega imenovalca in izločitev iz predloženega korpusa ni mogoče ponoviti. To ni dokaz pristranskega
izbora ali dokaz, da pregled ni bil opravljen.

**Predlagani popravek:** povezati obstoječi zapis, če obstaja, sicer dodati minimalen zajem indeksa
oziroma seznam pregledanih povezav z datumom in kratkim razlogom izbire/izločitve; upoštevati pravice
zajema. Če sledi ni mogoče obnoviti, število označiti kot neodvisno nepreverljiv zapis izvedenega
dela in ne kot dokaz obsega pokritosti. Nov splošni register medijev ni potreben.

## 4. Kar je preverjeno in drži

### Vsebinsko preverjanje in vzorec

- **U-I-181/16:** namenski pregled šestih strani odločbe, 1, 8, 9, 10, 13 in 15, ter štirih strani
  ločenih mnenj (Jadek Pensa 1 in 4, Pavčnik 1 in 3). Izrek, soglasnost, svobodna gospodarska pobuda,
  položaj ZZZS kot upnika in previdno branje 27. točke so povzeti ustrezno. Iz ustavnosti stare
  ureditve raziskava ne naredi zapovedi njenega ohranjanja. Ločeni mnenji ne odločita o ZIURS;
  `Q-REGRES-USTAVA` je upravičeno odprto pravno vprašanje. Pavčnikov poudarek skrbnosti ni razsodba
  o ustavnosti poznejše zožitve odgovornosti.
- **Vzporedna ureditev ZPIZ:** preverjena str. 88 uradne objave `ul-2022-48-zpiz2-upb18` ob sliki,
  člen v zajetem PISRS JSON ter iskanje 191. člena v ZIURS in ZPIZ-2O. V tem obsegu drži, da ga
  ZIURS ne spremeni. Iz odsotnosti številke v besedilnem sloju ne sklepam o odsotnosti vseh mogočih
  posrednih učinkov ali o celotni zgodovini sprememb.
- **DDV:** vsi trije na novo uporabljeni empirični dokumenti, namensko pet strani: Hrvaška 1–2,
  IMF 2 in 12, CESifo PDF 4. Hrvaški deleži so deleži odgovorov prodajalcev zajetih izdelkov;
  ne deleži celotne prodaje ali vseh povabljenih trgovcev. Omejitvi samoizjave in odsotnosti
  kontrolne skupine sta ohranjeni. IMF-ovih okoli 30 % je pravilno pripisanih spremembam znižane
  stopnje: opomba 17 na str. 12 vanje izrecno šteje premik med dvema znižanima stopnjama, ne med
  prerazvrstitve. Zato tu ne ugotavljam napačne izbire IMF kategorije. CESifo številki 126 % in
  54 % sta pravilno prepisani v register; napaka nastane pri sklepu in krajšanju (N1).
- **Finance:** namensko tri strani primarnih ocen (MF 1, FS 9–10), poleg shranjenih medijskih
  navedb. Napoved rebalansa je označena kot napoved in pripisana govorcem. MMC res poroča o
  300–350 mio EUR dodatnih ukrepov, možnostih prihrankov in pogojnem rebalansu. To ni že sprejet
  in popoln načrt financiranja. Kračunove navedbe so pravilno povzete; N2 zadeva njihov analitični
  podaljšek, ne napačnega citiranja.
- **Mediji:** preverjenih vseh **11** člankov iz novega namenskega izbora in poznejše dopolnitve,
  z branjem vsebine shranjenega izvornega HTML, ne samo registra: `news-rtv-798789-mf-ocena`,
  `news-rtv-799990-sircelj-rebalans`, `news-rtv-801338-ddv-prenos-trgovci`,
  `news-rtv-801795-ddv-hrvaska`, `news-rtv-801125-referendum-davki`,
  `news-rtv-794160-zdravniki`, `news-rtv-801019-normiranci`,
  `news-rtv-800303-regres-delodajalci`, `news-rtv-801227-regres-lukic`,
  `news-rtv-798831-kracun-mrak`, `news-rtv-801025-damijan-mrak`.
  Avbelj in Kukavica ostaneta razlagalca odprtega vprašanja, ne nadomestilo za odločitev sodišča.
  Damijanova podpora smeri in njegove spremembe ter Mrakova podpora neki obliki kapice in fiskalni
  zadržki niso predstavljeni kot brezpogojna podpora sprejetemu zakonu. Podpora zdravniških
  organizacij je omejena na zdravstvene korekcije. Kranjčeva ocena ugodnejše ureditve je pripisana
  strokovnemu mnenju. Pri regresih sta predstavljena argument predvidljivosti za delodajalce in
  argument odvračanja od nevarnih ravnanj; trditev OZS o dejanski praksi ZZZS ni potrjena kot dejstvo.
  Obljuba trgovcev in navedba o osnutku cenovne uredbe nista predstavljeni kot izmerjen prenos ali
  pregledan normativni akt. To potrjuje pripisovanje izjav v vzorcu, ne reprezentativnosti izbora.
- **Sinteza:** v celoti preverjena B in I, ciljano A in E ter štirje README (koren, študija,
  evidence, sources), predvsem nove navedbe in popravljene kvalifikacije. Razlikovanje stroškov,
  modelnih rezultatov in neznanega financiranja večinoma ostane; splošno priporočilo za glasovanje
  ni dodano. Poleg N1–N3 ne ugotavljam novega vsebinskega odstopanja v tem vzorcu.

Skupaj je bilo ob slikah vsebinsko preverjenih **22 namensko izbranih PDF strani**. Poleg zgoraj
naštetih so to še ZIURS str. 15, ZZDej-N str. 34 in program NSi PDF str. 5. Besedilne plasti so
služile iskanju in navigaciji. Pri izvornih HTML dokumentih sem bral shranjeno vsebino; nisem
preverjal TV-posnetkov ali izjav neposredno pri govorcih. Vzorec je izbran po prioritetah pregleda
in tveganju izgubljenih kvalifikacij, ne naključno.

### Ponovljivost in tehnično preverjanje

| Preverjanje | Lastni rezultat in omejitev |
| --- | --- |
| `node tools/check-tools.mjs` iz korena | Po vključitvi že nameščenih, dokumentiranih orodij v PATH vseh 7 preverjanj uspe. Node 24.19.0, Poppler 26.09.0, Tesseract 5.5.3 s `slv` in `eng`; novih orodij nisem nameščal. |
| `node semantic-core/tools/check-pin.mjs` | Pin se ujema s `sha256:809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca`. |
| `node --test "tools/*.test.mjs"` iz korena | 27/27 uspešnih testov. |
| `node ../../tools/capture-source.mjs --verify` iz študije | 321 zapisov, 320 prisotnih datotek z ustreznimi kontrolnimi vsotami, en manjkajoči nejavni vir, nič ugotovljenih težav. Manjkajočega vira nisem uporabljal kot dokaz. |
| `node ../../tools/rights-register.mjs` brez `--apply` | 90 virov razreda 1, 52 razreda 2, 179 razreda 3. To ponovi pravila repozitorija, ni samostojna pravna presoja vseh licenc. |
| `node ../../tools/personal-data-scan.mjs` v začasni kopiji | 142 javnih virov, en zadetek: zakonsko besedilo o naslovu prebivališča. |
| `node ../../tools/inquiry-provenance.mjs model/*-inquiry.json` | V 45 zapisih dokazov treh preiskav je 44 ujemanj z manifestom; izjema `E-NALOGA` je lastnikova naloga, ne zajet zunanji vir. |
| `node tools/inquiry.mjs validate …` iz metode, za vse tri preiskave | Vse uspejo: 27, 52 in 29 trditev v odgovoru. Ponovni `render` se ujema s shranjenimi Markdown izrisi po normalizaciji prelomov vrstic. To preverja strukturo in aktualnost izrisa, ne resničnosti odgovorov ali popolnosti korpusa. |

V začasni kopiji kandidata sem brez omrežnih zajemov ponovno izvedel naslednjih **11 skriptov**;
primerjava kontrolnih vsot datotek v `data/derived/` in `figures/` pred izvedbo in po njej ni pokazala
sprememb:

```text
node analysis/campaign-claims-summary.mjs
node analysis/intervention-laws.mjs
node analysis/food-vat-distribution.mjs
node analysis/energy-vat-distribution.mjs
node tools/fiscal-compare.mjs
node analysis/cap-occupations.mjs
node analysis/cap-pension-base.mjs
node analysis/dependency-clusters.mjs
node analysis/dependency-review-coverage.mjs
node analysis/procedure-durations.mjs
node tools/manifest.mjs
```

Med kontrolnimi rezultati: kampanjske strani ZA 81/60/1/42 (184), PROTI 188/103/4/85 (380);
klepeti ZA 200/86/1/97 (384), PROTI 227/110/6/153 (496), po vrstnem redu podprto/deloma/v nasprotju/
ni obravnavano. To so ponovljena štetja obstoječih presoj, ne nova presoja vseh vrstic. Fiskalna
tabela ohrani razliko med objavljeno vsoto FS 1.195 mio in vsoto njegovih zaokroženih postavk
1.196 mio ter med vsoto postavk MF 766 mio in objavljenim neto učinkom 647 mio. Popis vrne 63 členov
in 218 odvisnosti, pregled pokritosti 117 zapisov in tri odprte zapise. Uspešno izvajanje ne
potrjuje, da je vsak člen ali vsaka odvisnost vsebinsko pravilno kodirana.

### Browser, Internet Archive in pravice

Preverjenih je bilo vseh **sedem** vrstic, katerih način zajema v manifestu izrecno omenja
brskalnik ali Internet Archive: `terms-consilium-copyright`,
`imf-cr-26-15-slovenia-article-iv-2025`, `oecd-economic-survey-slovenia-2026`,
`terms-oecd-terms-conditions`, `hr-porezna-2023-analiza-cijena-pdv`,
`imf-wp-15-214-vat-pass-through`, `cesifo-wp-12922-vat-cut-germany`.

Brskalniški zajemi ne izmišljajo opazovanega HTTP-odgovora: izrecno povedo, da čas pomeni čas
evidentiranja in da orodje odgovora ni opazovalo. Hrvaška vrstica pove datum posnetka Internet
Archive, nedosegljivost izvirnika in izvor datuma dokumenta iz imena datoteke. Vrstica CESifo
opozori na raziskavi nedostopne zaupne mikropodatke. Novi pravili `cesifo-` in `hr-porezna-` v
`tools/rights-register.mjs:107–108` ne enačita javnega dostopa z dovoljenjem za ponovno objavo:
oba vira ostaneta v razredu 3, z izrecnim zapisom, da pogoji ponovne uporabe niso bili pregledani.
Ujemanje datotek je potrjeno z verifikacijo; nove pravne podlage za javno objavo ne potrjujem.
Zaradi teh pravil nisem našel razloga za ugotovitev o napačni javni objavi teh dveh zajemov.

## 5. Česa nisem preveril

- Nisem ponovil celotne raziskave, vseh 18 izpeljav, OCR korpusa, vseh 63 členov, vseh odvisnosti,
  vseh ocen hipotez ali vseh kampanjskih presoj. Pri kampanji je vsebinsko ponovno preverjenih pet
  ciljnih vrstic, pri drugih pa le ponovljivost štetja.
- Nisem neodvisno obnovil populacije 73 člankov, dokazal popolnosti medijskega izbora, pregledal
  celotnega slovenskega javnega diskurza ali ponovil iskanja zasebne/javne ocene IMF. N7 ne dokazuje
  politične pristranskosti.
- Nisem preveril resničnosti navedb o vsakdanji praksi ZZZS, veljavnosti vseh sklepov o zmanjšanju
  spodbud za varnost, dejanskega prihodnjega prenosa DDV ali zadostnosti presežka pri DO. Nisem
  pridobil osnutka cenovne uredbe ali neposrednih zapisov vseh intervjujev.
- Nisem repliciral ekonometrskih modelov IMF/CESifo ali modelov MF/FS, dostopal do zaupnih
  mikropodatkov, preveril Kranjčeve primerjalne tabele vrstico za vrstico ali izdelal mikrosimulacije
  slovenskih gospodinjstev. Preverjeni so zajeti rezultati, uporabljene strani in izpeljave raziskave.
- Nisem opravil celovite presoje ustavnosti ZIURS, celotne zgodovine veljavnosti 191. člena ZPIZ-2,
  neodvisnega licenčnega pregleda vseh virov, pregleda zasebnih podatkov zunaj navedenega skena ali
  ponovil REUSE preverjanja v Dockerju. Metoda semantic-core sama ni bila predmet vsebinske presoje.
- Nisem popravljal ugotovljenih pomanjkljivosti v raziskavi, spreminjal izvirnih zajemov ali pripete
  metode. Predlagani popravki so naloga ločenega odziva raziskave.

## 6. AI in neodvisnost pregleda

Pregled je opravljen s pomočjo AI: **Codex, zasnovan na modelu GPT-6**. Natančnejša različica modela
v tej seji ni navedena. Ločen agent iste seje je opravil omejen nasprotovalni pregled angleških
povzetkov, README in sinteze; njegove predloge sem preveril proti navedenim datotekam. To ni drugi
neodvisni model ali človeški pregledovalec. Celotnega prejšnjega pregleda pri oblikovanju ugotovitev
za prioritete 2–7 nisem uporabljal; odziv v5 je bil potreben za zahtevano preverjanje popravkov.
Modelni spomin ni uporabljen kot dokaz. Pregled ne pomeni človeške pravne ali ekonomske potrditve,
pravne odobritve repozitorija ali priporočila za glasovanje.

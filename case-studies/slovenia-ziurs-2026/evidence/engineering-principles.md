# Načela upravljanja sprememb iz programskega inženirstva in ZIURS

**English abstract.** A first pass at the assignment's engineering chapter. For each principle it
records:
- what the principle means in the source;
- how strong the evidence behind it is;
- what the legislative analogy would be and where it breaks;
- what it says about ZIURS, using only findings already established in this case study.

The sources:
- Google's code review guide and SRE books: practitioner guidance and organisational
  experience, not controlled studies;
- DORA: survey-based and correlational;
- Herzig and Zeller (2013): a peer-reviewed empirical study of tangled changes.

The strongest transferable point is not "small is good". It is these claims, kept apart:
- bundling unrelated changes in one act ties the decision on one measure to the others at
  adoption;
- simultaneous entry into force makes later attribution of effects harder, whether the changes sit
  in one act or in several acts that take effect on the same day;
- emergency procedures are meant for small, genuinely urgent changes, followed by a full review
  afterwards.

For ZIURS: the 63 articles form 11 clusters, with legal dependencies only within them. Nine of the
63 articles are temporary measures. Eight are hard to reverse. The act has no provision for
evaluating its effects; this is our own observation and needs checking.

Where the analogy breaks is equally important. Trying a statute on a subset of
citizens is often impermissible or politically unacceptable, because equal treatment is a constitutional
principle. Rollback does not undo ended contracts or behaviour. Democratic
bargaining can legitimately need a package. This is a draft: the literature on legislative quality
(OECD, European Commission, Venice Commission) and empirical work on review size beyond Google
are not yet captured.

Stanje: 30. 11. 2026, osnutek. Viri: `lit-google-eng-small-cls`, `lit-google-eng-emergencies`,
`lit-sre-book-introduction`, `lit-sre-book-embracing-risk`, `lit-sre-book-release-engineering`,
`lit-sre-workbook-canarying`, `lit-dora-small-batches`, `lit-dora-metrics`,
`lit-herzig-zeller-2013-tangled`. Navedki so iz zajetih besedil (HTML, markdown, besedilna plast
PDF); nobeden ni iz OCR.

## Kako močni so dokazi

| vir | vrsta | kaj lahko dokaže |
| --- | --- | --- |
| Google, *Small CLs*, *Emergencies* | praktična smernica velike organizacije | kako ena organizacija utemeljuje pravila; ne meri učinka |
| Google SRE (knjiga in delovni zvezek) | izkušnje organizacije, strokovno mnenje | npr. »roughly 70% of outages are due to changes in a live system« je Googlovo opažanje o lastnih sistemih, ne raziskava |
| DORA | anketna raziskava, korelacijska | da majhne serije »predict« boljšo dostavo; vzročnosti ne dokaže |
| Herzig in Zeller 2013 | recenziran empirični članek (5 odprtokodnih projektov) | da prepletene spremembe v zgodovini popačijo pripisovanje napak |

Nobeden od virov ne meri zakonodaje. Vsaka uporaba na zakonodaji je analogija, ki jo je treba
utemeljiti posebej. To je lastna analitična presoja, ne ugotovitev virov.

## Načela

### 1. Majhne spremembe (small batches, small CLs)

- **Pomen.** Google utemeljuje majhne spremembe tako: hitrejši in temeljitejši pregled, manj
  napak, manj zavrženega dela, lažje združevanje, lažji umik (`lit-google-eng-small-cls`,
  razdelek »Why Write Small CLs?«). Meje ni: 100 vrstic je »usually reasonable«, 1000 »usually
  too large«. DORA: majhne serije omogočajo hitro preverjanje hipotez in popravke
  (`lit-dora-small-batches`).
- **Dokazi.** Pri Googlu praksa, pri DORA korelacija.
- **Analogija.** Zakon kot sprememba, zakonodajni postopek kot pregled.
- **Meje analogije.** Velikost zakona ni samo število členov. Pregled v parlamentu ni tehnični
  pregled, temveč tudi politično pogajanje.
- **ZIURS.** 63 členov spreminja deset zakonov in uvaja tri začasne ukrepe. Pregled je trajal 12
  dni od splošne razprave do sprejetja. Mnenji ZPS in Vlade sta prišli dan pred sejo odbora
  oziroma na dan seje ([`timeline.md`](timeline.md)). To so dejstva o obsegu in času, ne dokaz, da
  je bil pregled slabši, kot bi bil pri manjših zakonih.

### 2. Prepletene spremembe (tangled changes) in ločevanje vsebin

- **Pomen.** Google svetuje, naj bodo preoblikovanja ločena od sprememb vedenja, ker je potem
  jasno, kaj je kdo spremenil (`lit-google-eng-small-cls`, »Separate Out Refactorings«).
  Herzig in Zeller najdeta do 15 % popravkov napak sestavljenih iz več prepletenih sprememb.
  V povprečju najmanj 16,6 % datotek je zato napačno povezanih s prijavami napak.
- **Dokazi.** Recenzirana empirična študija, omejena na pet projektov v Javi.
- **Analogija.** Če začne več nepovezanih ukrepov veljati hkrati, je pozneje težje ugotoviti,
  kateri je povzročil kateri učinek: na javne finance, trg dela ali zdravstvo. To velja enako za
  en zakon kot za več zakonov z istim dnem uveljavitve; pomaga le zamik ali ločeno spremljanje.
  Združitev v en zakon pa ob sprejemanju veže odločitev o enem ukrepu na drugega.
- **Meje analogije.** Pri programski opremi je mogoče zgodovino pozneje razplesti. Pri družbenih
  učinkih je ločevanje vzrokov težko tudi pri ločenih zakonih, ker ukrepi delujejo hkrati v
  istem gospodarstvu.
- **ZIURS.**
  - Po popisu sprememb in neodvisnem pregledu odvisnosti tvori 63 členov 11 sklopov. Pravne
    odvisnosti so le znotraj sklopov, med njimi pa le skupni javnofinančni viri in cilji
    ([`dependencies.md`](dependencies.md)).
  - Ustavno sodišče je presodilo, da je zakon združil vsebine, o katerih referendum ni dopusten,
    z drugimi, ki po obsegu in pomenu niso podrejene. Ločitev bi bila »nomotehnično relativno
    enostavno opravilo« ([`constitutional-court.md`](constitutional-court.md), 60. točka).
  - Fiskalni svet ocenjuje celoto in pri dinamičnih učinkih ne more ločiti prispevkov
    posameznih ukrepov ([`fiscal-estimates.md`](fiscal-estimates.md)).

### 3. Kdaj je velika sprememba sprejemljiva

- **Pomen.** Google navaja dva primera: brisanje cele datoteke in spremembe, ki jih ustvari
  zaupanja vredno orodje za preoblikovanje (`lit-google-eng-small-cls`, »When are Large CLs
  Okay?«). Splošneje velja, da morajo med seboj odvisni deli priti v isti spremembi, sicer se
  sistem vmes pokvari (»Don't Break the Build«).
- **Analogija.** Zakonske spremembe, ki brez druge ne delujejo, morajo veljati hkrati. To je
  lahko en zakon ali več zakonov z istim dnem uveljavitve.
- **ZIURS.** Takšne odvisnosti po popisu obstajajo znotraj sklopov:
  - polna pokojnina ob delu (115.a ZPIZ-2) in s tem povezane spremembe 39.a, 40., 40.a in 116.
    člena ter prehodna določba;
  - normiranci v ZDoh-2 in ZPZR;
  - zdravstvo med ZZDej in ZDIUPZ.

  Prenehanje pogodbe po samem zakonu (119.a ZDR-1) je bilo v osnutku popisa s polno pokojnino
  povezano le po cilju in fiskalno. Neodvisni pregled je ugotovil, da je tudi ta vez pravna; oba sta v istem sklopu
  ([`dependencies.md`](dependencies.md)).

### 4. Nujne spremembe (emergency change management)

- **Pomen.** Googlova smernica: nujna sprememba je **majhna** sprememba, ki npr. popravi
  napako, ki resno prizadene uporabnike v produkciji, ali odpravi pereče pravno vprašanje. Ni
  nujna, če jo želimo uvesti ta teden namesto naslednji teden, razen ob trdem roku. Po
  razrešitvi nujnega stanja jo je treba ponovno temeljito pregledati
  (`lit-google-eng-emergencies`).
- **Dokazi.** Praktična smernica.
- **Analogija.** Interventni zakon kot nujni popravek (emergency hotfix), naloga, 12. poglavje.
- **Meje analogije.** Nujnost v politiki je lahko tudi legitimna politična nujnost, na primer
  mandat ali okno za reformo. Inženirska smernica jo izrecno izključi le pri programski opremi.
- **ZIURS.**
  - Zakon se imenuje interventni. Predlagatelji ga utemeljujejo z nujnim odzivom na
    poslabšanje gospodarskega položaja (poročilo odbora, str. 4).
  - Predstavnica ZPS je na seji odbora opozorila, da »kljub oznaki »interventni« Predlog zakona
    po vsebini tega ne odraža«, ker v večjem delu uvaja trajne in sistemske spremembe (poročilo
    odbora, `dz-15x-e49ceb539fc7-1`, str. 3, preverjeno ob sliki).
  - Večina ukrepov je trajnih, popis našteje 9 začasnih ukrepov med 63 členi.
  - Naknadni pregled ni predviden: zakon nima določbe o vrednotenju učinkov. To je lastno
    opažanje iz popisa in ga je treba preveriti.

### 5. Postopno uvajanje (canary, progressive delivery) in zmanjševanje dosega napake (blast radius)

- **Pomen.** Kanarček je »a partial and time-limited deployment of a change« na manjšem delu
  storitve (`lit-sre-workbook-canarying`). SRE: dobre prakse so postopno uvajanje, hitro
  zaznavanje težav in varen umik (`lit-sre-book-introduction`, razdelek Change Management).
- **Analogija.** Postopna uveljavitev, pilotni projekti, regionalni preizkusi, omejitev na
  podskupino.
- **Meje analogije.** Zakon velja enako za vse. Enako obravnavanje je ustavno načelo, zato je
  delni preizkus na delu prebivalstva pogosto nedopusten ali politično nesprejemljiv. Podobno
  vlogo imajo časovno omejeni ukrepi in prehodna obdobja, ne pa nadzorovana skupina.
- **ZIURS.** Začasni ukrepi (DDV na energente, gostinstvo) so časovno omejeni. Fiksni datumi so
  zaradi referenduma deloma potekli, preden bi zakon začel veljati
  ([`change-manifest.md`](change-manifest.md)). Ukrepi z največjim fiskalnim učinkom, kapica in
  polna pokojnina ob delu, so trajni in nimajo pilotne faze.

### 6. Umik (rollback) in povratnost

- **Pomen.** Manjše, samostojne spremembe je »cheaper and easier to roll back«
  (`lit-sre-workbook-canarying`). DORA meri, kolikšen delež uvedb zahteva takojšnje
  posredovanje, umik ali hiter popravek (`lit-dora-metrics`, change fail rate).
- **Analogija.** Razveljavitev ali sprememba zakona.
- **Meje analogije.** Pravna razveljavitev ne razveljavi dejstev. Delovna razmerja, ki so
  prenehala, se ne obnovijo. Izplačane pokojnine in pričakovanja ostanejo.
- **ZIURS.** Popis oceni povratnost 63 členov: lahka 21, srednja 34, težka 8. Najtežje povratni
  so prenehanje pogodb po samem zakonu (24. in 56. člen) in prehodne določbe, ki uredijo
  zaključena obdobja. To je lastna presoja v popisu.

### 7. Opazljivost in proračun napak (observability, error budgets)

- **Pomen.** SRE določi sprejemljivo raven nezanesljivosti (cilj storitve) in iz nje proračun
  napak, ki uravnava hitrost sprememb (`lit-sre-book-embracing-risk`).
- **Analogija.** Vnaprej določeni kazalniki uspeha, spremljanje učinkov in naknadno vrednotenje
  (post-legislative scrutiny).
- **ZIURS.** Cilji so opisani v obrazložitvah. Merljivih kazalnikov uspeha in obveznosti
  spremljanja v zakonu po popisu ni. Ali tak mehanizem obstaja v drugih predpisih (ReNDej), je
  treba še preveriti.

## Česa ta osnutek še ne naredi

- Ne preveri empiričnih študij o velikosti sprememb in kakovosti pregleda zunaj Googla in DORA
  (npr. Sadowski in sod. 2018 ni zajet).
- Ne primerja z zakonodajno literaturo: single-subject rules, OECD, Better Regulation,
  Beneška komisija.
- Ne obravnava primerov, ko je inkrementalni pristop slabši: reformna paraliza, izguba
  momenta, nezmožnost svežnjev kompromisov. Naloga to zahteva v 13. poglavju.
- Analogija ni preizkušena na drugih zakonih. Brez primerjave ne vemo, ali je ZIURS izjema.

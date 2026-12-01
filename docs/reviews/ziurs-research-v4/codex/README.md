# Neodvisni pregled raziskave ZIURS, različica 4 — Codex

**English abstract.** I recommend requesting changes. The specific version 3 corrections hold in the
sample checked. The confirmed reference defects and the main precedent analysis survive independent
checking, but the consolidation overstates the transitional protection and what PDF metadata establish.
A captured ZZZS table needs reconciliation with the parliamentary quotation. Two campaign rows concern
a different referendum, and another silently narrows a blanket claim. I report five P2 and three P3
findings, no P1. Reproducible outputs and valid inquiries do not establish the truth of conclusions.
The new evidence does not justify strengthening H6 or H7. This is an AI-assisted review, not professional
legal or economic certification.

Kandidat: **`59ae89c5ab1f67f029d084e88225c8126c3b9d68`**, veja `main`. Pregled: **1. 12. 2026**.
Delovna kopija je bila na nasledniku `d0213aa`, ki pripravlja pregled; ponovni izračuni so tekli v
ločeni kopiji točno navedenega kandidata. Edina sprememba za oddajo je ta datoteka. Raziskava in pin
nista popravljena. Namen pregleda je preveriti dokaze, sklepe in popravke, ne izdelati nove pravne
presoje ali napovedati izida referenduma.

Potek je sledil [briefu](../README.md): najprej odziv na v3, nato prioritete 2–7. Lastne ugotovitve
o novem gradivu so bile oblikovane pred branjem dveh notranjih pregledov z dne 1. 12. 2026. Trije
ločeni agenti so pregledali preverjevalnik, precedens in sledi pripomb; precedenčni in sledilni agent
prejšnjih pregledov nista brala. Spodnje ugotovitve so nove glede na v3. N2, N4 in N8 kažejo tudi
preostanke problema konsolidacije, ki sta ga notranja pregleda že načela, vendar teh konkretnih
omejitev nista odpravila.

Poti v nadaljevanju so relativne glede na
[`case-studies/slovenia-ziurs-2026/`](../../../../case-studies/slovenia-ziurs-2026/), razen kjer je navedeno
drugače. Številke vrstic veljajo za kandidat; pri CSV štejem tudi glavo. Identitete, prstni odtisi in
poti vseh navedenih virov so v
[`sources/manifest.csv`](../../../../case-studies/slovenia-ziurs-2026/sources/manifest.csv).
Zasebnih zajetih dokumentov in izpeljanih slik temu pregledu ne prilagam.

## 1. Priporočilo

**Zahtevati popravke.** Osrednjih ugotovitev o besedilnih napakah, omejenem dosegu precedensa in
referendumski povezanosti nisem ovrgel. Popravki v3 so vsebinsko koristni in preverljivi. Vendar
prehodni rok v povzetku zajame širšo skupino od zakonskega besedila, domneva iz metapodatkov postane
dejstvo o prejemu mnenja, kampanjska presoja dvakrat zamenja predmet primerjave, bližnji zajeti
izračun ZZZS pa ostane neobravnavan. To so pomembni popravki dokazne poti in enake uporabe meril,
ne razlog za zavrnitev celotne raziskave. Ugotovitev P1 nisem našel; pet ugotovitev je P2 in tri P3.

## 2. Presoja popravkov po tretjem pregledu

Presojam dejanske popravke, navedene v [odzivu v3](../../ziurs-research-v3/response.md), ne trditve,
da so z njimi odpravljene vse sorodne težave v celotnem korpusu. Ciljni vzorec obsega 23 različnih
vrstic CSV: 17 v klepetih in šest na straneh nasprotnikov. To niso naključno izbrane vrstice.

| Ugotovitev v3 | Presoja popravka | Preverjanje in omejitev |
| --- | --- | --- |
| Codex N1 — nujni postopek in varstvo pred odpovedjo | **drži** | `campaign-chats-claims.csv:754,872` sta »contradicted«; hitrost ni zamenjana z vrsto postopka. Vrstica 84 ostaja »partly« z razlikovanjem med varstvom po 114. členu ZDR-1 in prenehanjem po zakonu. Redni postopek potrjujeta časovnica in dokumentacija postopka. |
| Codex N2 — »zagotovo« in »prav nobenega izračuna« | **drži** | Vrstici 177 in 847 sta »partly«. Modelni rezultat ne dokazuje gotovosti; obstoj ocen je ločen od njihove zadostnosti. Opomba pri 847 ohrani proračunsko podlago po 58. členu ZDOsk-1. |
| Codex N3 — zajete pravne podlage in odvisne presoje | **drži v preverjenem vzorcu** | Prebrane vrstice klepetov 299, 339, 346, 368, 652, 656, 700, 704, 791 ter strani nasprotnikov 35, 111, 210 ne ponavljajo nekdanje odsotnosti teh zakonov. Pri 24-urnem varstvu je pravilno ločena preostala obveznost po 51.a in 44.f ZZDej od črtane pogodbene podlage in omejitve plačila v 5. členu; sprejeto besedilo, str. 12, tudi slikovno. Preverjeni niso vsi možni odvisni stavki v korpusu. |
| Codex N4 — 30 delovnih dni | **drži** | Ponovni zagon `analysis/sick-leave-threshold-days.mjs` za vseh sedem začetnih dni: najzgodnejši 30. delovni dan je 40. koledarski; »daljše od 30 delovnih dni« najprej 43., »daljše od 30 koledarskih dni« 31. dan. To velja za model petdnevnega tedna brez praznikov, ne za vsako dejansko razporeditev dela. |
| Gemini P2-1 — lastna sklepa o preštevilčenju in izvoru sprememb | **drži** | `P-41-PRESTEVILCENJE` in `P-IZVOR-18` sta v `analyses` z `ANALYST_INFERENCE`; premise, razlog in sklep so ločeni. Tri različice besedila podpirajo razlago preštevilčenja, ne dokazujejo administrativnega dejanja s samostojnim zapisnikom. |
| Gemini P2-2 — neskladne oznake in opombe | **drži** | Vrstici 526 in 746 sta »partly« oziroma »supported«; pri 643 in strani 229 je naveden 37.(12) člen ZPIZ-2. Stran 300 loči oktobrsko osnovo od pripisa juniju; stran 77 vključuje novembrsko oceno Komisije. Nisem ponovno revidiral izvorne statistike vseh teh fiskalnih ocen. |
| Gemini P3-1 — prag, `settledBy` in odprto vprašanje | **drži presoja v odzivu** | `settledBy` navaja 40.a(3), `Q-PRAG-PRIMERJAVA` je v odprtih vprašanjih. Zavrnitev dela stare pripombe je upravičena: `E-AMANDMA-19` in `P-115A-BOLNISKA` razlog že vsebujeta. Slika `dz-15x-37343fba1187-1`, str. 5, govori o ZZVZZ. Ne potrjujem nekdanje trditve, da je bil razlog izpuščen. |
| Gemini P3-2 — zastarele opombe | **drži za imenovane popravke** | Imenovani zapisi o zajetosti zakonov, `Q-132`, `V-ODPRAVNINA`, redakciji in popisu so posodobljeni; sistematični pregled je pozneje razširil tedanje stanje. To ni potrditev vseh statusnih povedi: nove preostanke navajam v N8. Zgodovinskih opisov preteklega stanja ne štejem samodejno za napako. |

## 3. Nove ugotovitve

### N1 — P3: preverjevalnik spregleda člen v seznamu sklicev

**Mesto:** `tools/check-amending-instructions.mjs:187,224` (`INREF`, `XREF`),
`data/derived/ziurs-affected-references.csv:2`, `evidence/structural-integrity.md`, razdelek
»Strojno preverjanje navodil in sklicev na druge zakone« in angleški povzetek.

**Dokaz:** prvi odstavek 8. člena ZPZR v `pisrs-zpzr-npb-486187352` vsebuje seznam
»4., 5., 6. in 7. člena«. ZIURS črta tako 6. kot 7. člen. Izhod vsebuje sklic na 7. člen,
ne pa na 6. člen: vzorca prepoznata posamezno številko tik pred besedo »člen«, ne celotnega seznama.
Ponovni zagon res da 23 vrstic, toda to ni popoln popis vseh prizadetih ciljnih enot. Že ta primer
pomeni najmanj eno dodatno enoto. **To ni nova napaka ZIURS:** njegov 10. člen seznam popravi.
Tudi število nespremenjenih določb zaradi tega primera ne naraste.

**Predlog:** razširiti prepoznavo seznamov členov in dodati regresijski primer ali jasno dopisati
omejitev ter rezultate poimenovati »prepoznani sklici«. Sedanjih omejitev C9–C12 ni mogoče brati
kot opozorilo na ta primer. Ne predstavljati 23 ponovljivih zadetkov kot dokaz popolnosti pregleda.

### N2 — P2: enoletni prehod je v precedensu in sintezi razširjen na preširoko skupino

**Mesto:** `evidence/zujf-precedent.md:169–170` in zaključna primerjava;
`report/report.md:224–225`; `report/executive-summary.md:33–34`.

**Dokaz:** slika sprejetega besedila `dz-15x-2839512cd88e-1`, str. 21, 56.(1) člen,
prehod veže na pogoje iz **četrtega** odstavka 27. člena ZPIZ-2, vključno s tistimi, ki jih
bodo izpolnili do 31. 12. 2026. Novi 119.a(1), str. 10, uporablja **tretji ali četrti** odstavek.
Poved »tistim, ki pogoje že izpolnjujejo, daje leto dni prehodnega obdobja« to razliko izpusti.
Že lastni `change-manifest.csv`, zapis za 56. člen, pravilno opozarja na neizrecno zajeto skupino,
ki izpolnjuje samo tretji odstavek, in na neznani namen razlike. Zapis torej izgubi pridržek,
ki ga raziskava že ima. Ne trdim, da je s tem dokončno razrešen pravni položaj te skupine.

V istem odstavku precedensa je »brez odpravnine« preveč kategorično. Dokazano je, da 119.a
nima izrecne določbe; splošna odpravnina po 132. členu je v istem dokumentu pravilno odprto `Q-132`.

**Predlog:** prednost enoletnega prehoda pripisati izrecno določeni skupini, ohraniti rok in razliko
med odstavkoma ter odprto vprašanje za druge delavce. »Brez odpravnine« nadomestiti z »brez izrecne
določbe o odpravnini«. S tem se popravi primerjava v obeh smereh; ne dokazuje se ustavnost ali
neustavnost 119.a. Notranji pregled je prehod pravilno zahteval dodati, ni pa preveril tega dosega.

### N3 — P2: bližnja zajeta tabela ZZZS manjka v obravnavi domnevno nezajetega izračuna

**Mesto:** `evidence/participants-objections.md:51–53`; `model/participants-inquiry.json`,
`P-DOSK-SEJA-OPOZORILA`; `report/report.md:372–373`; `report/hypothesis-review.md:275`.

**Dokaz:** na sliki `dz-sz-2026-05-11-is6`, PDF str. 29, tiskana str. 19, poslanec res navede
136.964.962 EUR in tabelo, ki jo je ZZZS poslal v postopek. Toda zajeta priloga
`dz-15x-81b0572696ad-2`, str. 1, prikazuje **136.946.962 EUR**, sestavljenih iz
112.956.056 EUR za OZZ in 23.990.906 EUR za DO. Preverjeni sta obe sliki. Seštevek in razlika
sta preverljiva z `node -e "console.log(112956056+23990906,136964962-136946962)"`:
136946962 in 18000.

**Ne trdim, da gre dokazano za isti izračun ali za napako govorca.** Trdim, da raziskava ne more
vztrajati pri odsotnosti izračuna brez primerjave z že zajeto, zelo bližnjo tabelo. Celotni znesek
te tabele poleg tega ni izpad samo dolgotrajne oskrbe ali samo prispevka od pokojnin. Umestitev
skupnega zneska v odstavek o izpadu DO mora obseg pojasniti.

**Predlog:** registrirati vsebino tabele, primerjati datum, predmet in obseg s sejno navedbo ter
ohraniti nerešeno razliko 18.000 EUR. Preoblikovati dokazno vrzel v vprašanje identitete in razlike,
ne odsotnosti vsakršnega zajetega izračuna. `Q-DOSK-KRITJE` ostane odprt: tabela sama ne dokazuje
zadostnega ali nezadostnega prihodnjega kritja.

### N4 — P2: čas nastanka datoteke postane čas dostave oziroma razpoložljivosti mnenja

**Mesto:** `evidence/timeline.md:52–55`; `report/report.md`, angleški povzetek in postopek;
`report/hypothesis-review.md:193–194,229–230` (H6 in H7).

**Dokaz:** `pdfinfo` na zajetih `dz-15x-59cf07104085-1` in `-2` potrdi metapodatka
spremnega dopisa 7. 5. ob 08:03 in priloge 6. 5. ob 22:37. To sta metapodatka nastanka datotek.
Nista evidenca pošiljanja, prejema, predhodnega kroženja vsebine ali začetka dostopa članov odbora.
Poved v H6 »odbor dobil največ približno uro pred sejo« in v H7 »prišlo največ približno uro«
presežeta opažanje, tudi če jima sledi oklepaj »po metapodatkih«. Angleški povzetek poročila
podobno zatrjuje pošiljanje. Datum na žigu in sejni zapis tega natančnega časovnega razpona ne dokažeta.

**Predlog:** zapisati oba metapodatka in neznano uro prejema. Morebitno spodnjo mejo za pošiljanje
točno te različice spremnega PDF označiti kot pogojni sklep, ki ne določa časa predhodnega dostopa
do vsebine mnenja. Brez dodatne evidence DZ ali Vlade ne uporabljati »največ približno uro« kot
dokazanega časa za vsebinsko pripravo. Ugotovitve o dejanskem skrajšanju razprave ostanejo samostojne.

### N5 — P3: štetje vabljenih združi vabilo in prejemnika v vednost

**Mesto:** `evidence/timeline.md:10–11,90–91`; `report/report.md:159–160`;
`article/essay.md`, odstavek o odpovedani seji DS.

**Dokaz:** `ds-2026-05-07-komisiji-sklic`, str. 3, ima pod »Vabljeni« **25** alinej.
Ena vsebuje sedem sindikalnih central: ob uporabljeni enoti štetja to pomeni **31** organizacij
ali oseb. Skupni odbor DZ je posebej pod »V vednost«, ne med vabljenimi. Štetje besedilne plasti
do naslova »V vednost« z izrazom `(?m)^\s*− ` da 25; seznam je preverjen tudi na sliki strani.
Navedbi 26 in 32 zato ne opisujeta označenega seznama vabila. Seznam prejemnikov odpovedi je
drugačen dokument in ga ni dopustno neopazno uporabiti za štetje vabljenih iz sklica.

**Predlog:** popraviti števili in poimenovati enoto štetja oziroma izrecno navesti drug seznam,
če se uporablja ta. Obstoj, termin in razlog odpovedi držijo; manjša razlika v številu jih ne ovrže.

### N6 — P2: dve vrstici 4za.si sta iz drugega referenduma

**Mesto:** `evidence/supporters-claims.csv:165–166`; `evidence/supporters-material.md`,
razdelek »4za.si opisuje predlog, ne sprejetega besedila«; `report/report.md:356`.

**Dokaz:** tako izvorni HTML `camp-4za-domov` kot lokatorja v obeh vrsticah jasno pravita
**»Posvetovalni referendum ZA nižji DDV«**. Spletna stran loči ta razdelek od razdelka
»Zakonodajni referendum ZA interventni zakon«. Raziskava seznam živil označi za delno podprt,
ker se ne ujema s sprejetim ZIURS, energente pa za podprte po ZIURS. Nato iz prvega neskladja
sklepa, da 4za.si opisuje predlog namesto sprejetega besedila. To ni dokazano, saj predmet izvorne
trditve ni sprejeti ZIURS. Register sam ohranja naslov, ki pokaže zamenjavo predmeta.

**Predlog:** obe vrstici izločiti iz primerjave trditev o ZIURS ali utemeljiti njuno vključitev in
ju primerjati z dejanskim predmetom posvetovalnega referenduma. Do takrat umakniti širši sklep
o zastarelem opisu ZIURS in preračunati odvisne seštevke. Ne trdim, da je seznam za posvetovalni
referendum pravilen: njegovega uradnega vprašanja v tem pregledu nisem preveril. Napaka prizadene
eno »partly« in eno »supported« vrstico, zato popravek ni enosmerno izboljšanje ocene zagovornikov.

### N7 — P2: oznaka »supported« prikrito zoži trditev o zasebnikih v zdravstvu

**Mesto:** `evidence/supporters-claims.csv:155`, 4za.si, razdelek »Prej«.

**Dokaz:** zajeti stavek pravi, da zdravstveni delavci iz javne mreže ne smejo delati pri zasebnikih.
Opomba raziskave sama prizna, da so zasebniki s koncesijo del javne mreže, vendar ohrani polno
oznako »supported«. `dz-1917ix-zzdejn-ul`, str. 34, 37. člen novele oziroma prvi odstavek 53.b
ZZDej, ob sliki dovoljuje delo zaposlenih pri javnih zavodih pri izvajalcih znotraj javne mreže
ob soglasju. Zajema tudi zasebne izvajalce v tej mreži. Javni zavod in javna mreža nista isti
obseg, zasebnik pa ni samodejno izvajalec zunaj nje. Za ta protiargument zadostuje besedilo,
ki ga uporablja že raziskava; ne opiram ga na domnevno kasnejšo sodno spremembo ureditve.

**Predlog:** ponovno presoditi dejanski stavek po pravilih 1 in 4 iz `campaign-claims.md`,
izrecno ločiti obe skupini ter odločitev utemeljiti. Če raziskava zagovarja ožji pogovorni pomen
»zasebniki«, mora zanj pokazati sobesedilo; ne sme ga tiho nadomestiti v opombi. Polna podprtost
ni utemeljena že s tem, da opomba pojasni izpuščeno pomembno skupino. Objavo ZZDej-N v Uradnem
listu tudi ta pregled pušča nepreverjeno; uporabljena je navedena uradna odprava DZ.

### N8 — P3: tri sedanje statusne povedi ne sledijo že opravljenemu delu

**Mesto in dokaz:**

- `evidence/participants-objections.md:65–68` pušča odprto, ali je bil izpad pred glasovanjem
  obravnavan, čeprav razdelek neposredno zgoraj to že izkaže. Stavek »breme prek ZPIZ na proračun«
  mora biti vezan na takratni predlog: sprejeti 22. člen in lastna sled tik zgoraj ZPIZ kot plačnika
  odstranita. Obstoj splošne proračunske podlage ni dokaz te stare poti prek ZPIZ.
- `evidence/constitutional-court.md`, tabela »Odprto«, še sprašuje, kaj pravijo pritrdilna ločena
  mnenja, čeprav so v istem dokumentu že povzeta. Odprt je njihov pravni doseg, ne več njihova vsebina.
- `evidence/bill-vs-adopted.md`, »Česa ta korak ne pove«, pravi, da vmesno besedilo še ni vključeno
  v primerjavo. `tools/compare-bill.mjs` in izhod `ziurs-changes-in-procedure.csv` ga že primerjata;
  tudi nova sled 41. člena ga uporablja.

**Predlog:** odstraniti zastarele odprte naloge ali jih jasno datirati kot preteklo stanje.
Ohraniti dejanska odprta vprašanja: zadostnost kritja, pravni doseg ločenih mnenj in popolnost
ročnega preverjanja drobnih sprememb. S tem se ne prepisuje zgodovinskih pregledov ali zajetih virov.

## 4. Kar je preverjeno in drži

### Besedila, precedens in sledi

- **Napake v sklicih:** preverjenih je vseh pet skupin, ki jih konsolidirana H6 navaja kot potrjene:
  ZIURS 6/ZPZR 4; ZIURS 41; ZDOsk-1 56(10); ZZDej 88(1), 11. točka; ZZDej 29.a/29.c.
  Primere sem primerjal z imenovanimi uradnimi besedili in slikami ključnih strani: sprejeto besedilo
  str. 5, 10, 12, 16; `ul-2025-91-zpzr` str. 1–2 PDF; `ul-2025-44-zdosk1b` str. 8 PDF;
  `dz-1917ix-zzdejn-ul` str. 17, 19, 27, 42. Preverjeni so bili tudi štirje sklici na črtane
  odstavke 5. člena ZZDej in ZPIZ-2 202(8) v zajetih besedilih. Razlika med besedilnim neskladjem,
  negotovostjo pravnega učinka in šibkejšo verifikacijo vmesnih novel ZPIZ-2 je smiselna.
  Opozorilo Vlade na 88. člen je dejansko na str. 41 njenega mnenja; tudi ta stran je slikovno
  preverjena. Popravka 29.a/29.c ni pošteno opisati le kot prezrto opozorilo: preštevilčenje je
  odziv na opozorilo spremenilo v drugo težavo. Raziskava to razliko ohrani.
- **Precedens:** oba zgodovinska zakona, relevantne določbe ZIURS in navedene določbe ZPIZ-2/ZDR-1;
  ključni odseki večinske odločbe U-I-146/12, vsa tri odklonilna mnenja in štiri delovnopravne sodbe
  (VIII Ips 221/2015, Pdp 741/2014, VIII Ips 65/2015, Pdp 1049/2018). Agent je vizualno preveril
  devet izbranih strani zakonov, odločbe in mnenj; izbira je sledila nosilnim citatom in razlikam,
  ne naključju. Glasovanje 6 : 3, razlikovanje po spolu, dva nemonetarna cilja, dvomesečni zamik
  in posebna odpravnina imajo podlago. Primerjava javnega in zasebnega sektorja ni zamenjana z
  utemeljitvijo starostne diskriminacije. Ugovori manjšine so predstavljeni. Precedens ne reši
  `Q-132` ali prenosa presoje na celotno gospodarstvo; ob N2 ostane to dobra omejena primerjava.
- **Vladne pripombe:** prebranih vseh 16 novih propozicij; njihove izvorne navedbe primerjane na
  desetih straneh mnenja (10, 11, 21, 29, 30, 39, 40, 41, 42, 44), v sedmih tematskih sklopih.
  Strani 41–42 in obrazložitev 115.a(9) na str. 5 amandmajev so bile preverjene tudi slikovno.
  To ni pregled vseh 16 celotnih verig skozi vsak amandma. Delna odprava ugovora glede ugodnejšega
  vrednotenja ne izbriše širšega nasprotovanja dvojnemu statusu; vsebinsko ujemanje ne postane
  dokaz, da je prav določena pripomba povzročila spremembo.
- **Štirje dodani členi:** 4/4 sledi, 27.a→28, 29.a→31, 33.a→36, 43.a→47. Slike originalnih
  amandmajev in obrazložitev `dz-15x-37343fba1187-1`, str. 9, 10, 12, 16; sprejem na odboru
  `dz-15x-e49ceb539fc7-1`, str. 5; sprememba 43.a v `dz-15x-006b1ead298d-1`, str. 2;
  končna besedila v besedilni plasti, str. 12, 15, 18–19. Preverjene tudi 3/3 nove tehnične razlike pri členih 33, 41 in 50.
  Pri 41 in 50 neposredno slike predloga str. 45/47 in sprejetega str. 16/20. Meja orodja,
  ki izpušča kratke razlike, je realna; iz tega vzorca ne sklepam, da drugih izpuščenih razlik ni.
- **Deležniki:** tri namensko izbrane konkretne zahteve, KZO, SOS in SOPS, ob slikah njihovih
  pripomb (`dz-15x-510f3810d36b-1`, str. 2; `dz-15x-5b9e787df85a-1`, str. 2;
  `dz-15x-5e8f6b775f16-1`, str. 2–3). KZO zahteva začasno rešitev, sprejeti ukrep je trajnejši; SOS nasprotuje suspenzu ZGos-1;
  SOPS predlaga pogojno postopnost oziroma pilot. Te omejitve so ohranjene. Nisem pregledal vsake
  vrstice deležniške tabele.
- **Razprava o DO:** ponovno iskanje `/dolgotrajn/gi` v sejnem besedilu da 36 zadetkov; prebrani
  izbrani odlomki na straneh 14, 29, 35, 51, 59, 70, 73, 74, slikovno 29 in 70. Glasovanje
  29 za in 47 proti ter zagovor odprave nepravičnega bremena držita. Iskanje je označeno kot
  omejeno na navedeni korpus, negativni sklep kot `INFERRED_FROM_SEARCH`, kritje pa ostaja odprto.
  S tem se ne dokazuje, da odgovora ni bilo nikjer drugje. N3 zahteva dopolnitev izračuna.

### Postopek, kampanja in sinteza

Prebral sem zajeto poročilo STA o ESS in relevantne dele HTML zapisa odbora. Opis vsebuje tako
razloge predsedujočega in sindikalne strani kot predlagateljev ugovor glede onemogočene obravnave.
STA je poročilo o izjavah, ne nadomestni zapisnik ESS; sklep o odgovornosti ostaja analitičen.
Sejni zapis podpira omejitev nadaljnjih govorov na pet minut, ne izključitve vseh vabljencev od
začetka. Sklic in odpoved DS sta preverjena neposredno; ob N5 sta termin in razlog odpovedi
potrjena. Sestava odhajajoče vlade ostaja označena kot sklep iz dokumentov. Splošno zaporedje
referendumskega postopka je primerjano z zajetim ZRLI; nisem izvajal samostojne procesnopravne
presoje vseh rokov in pravnih sredstev.

Vsa tri nova pritrdilna mnenja k U-I-106/26 so bila prebrana v relevantnem delu; slikovno
preverjene strani Svetlič 4, Šugman Stubbs 3 in Gorkič 6. Nasprotujoča stališča o vezanosti DZ
so pravilno predstavljena kot stališča posameznih sodnikov. Pogoj »po njenem pristopu« pri
Šugman Stubbs je bistven in ostaja v H6. Večinska odločba tega vprašanja ni razrešila.

Pri kampanji je vzorec **vseh 20 novih vrstic** (14 za 4za.si, šest za Pergam) proti zajetima
HTML stranema ter **11 spremenjenih vrstic o ESS** (dve pri zagovornikih, štiri pri nasprotnikih,
pet v klepetih). Pri šestih Pergamovih vrsticah nisem našel dodatne dokazljive napake: oznaka pri
zdravstvu ohrani preostale omejitve, pri »spodkopavanju« pa opomba izrecno omeji podprtost na
izpad prihodkov in vrednostno presojo pripiše organizatorju. To ni dokaz neizogibnega razpada sistema.
Prekodiranje ESS ima podlago v novem viru in pokaže izjave obeh strani. Izven N6 in N7 v tem vzorcu
nisem ugotovil nove napake, vendar nisem vsake podrejene številčne navedbe ponovno izpeljal od
izvornega statističnega podatka. Števila oznak niso merilo poštenosti ene ali druge kampanje.

Prebral sem vseh pet konsolidiranih izdelkov A, B, E, G in I. **H6 in H7 ne potrebujeta močnejše
ocene zaradi novih dokazov.** Pri H6 je referendum dokazljiva institucionalna povezava med
združenimi vsebinami; napake pri noveliranju dokazujejo težave besedila, ne njihovega posebnega
vzroka v omnibusu. Primerjalne skupine podobno pregledanih ločenih zakonov ni. Pri H7 se okrepi
argument za pregled, odziv na opozorila in spremljanje, ne empirični dokaz, da bi manjši zakoni
preprečili te napake. Alternativna arhitektura ustrezno prizna, da bi večina obstala tudi ob delitvi.
Po odstranitvi časovne gotovosti iz N4 sedanji omejeni oceni ostaneta zagovarjani. Raziskava prikazuje
razloge za in proti ter ne daje navodila za glasovanje; navedene napake je treba popraviti prav zato,
da ta nevtralnost ostane tudi v posameznih dokaznih poteh.

### Ponovljivost

Vsi spodnji zagoni so bili opravljeni; niso prepis rezultatov iz briefa. Uporabljeni Node
24.19.0, Poppler 26.09.0 in Tesseract 5.5.3.20260724. Kopija kandidata je uporabljala že zajeti
lokalni korpus; med izpeljavami ni bilo pridobivanja novih virov.

| Preverjanje | Rezultat |
| --- | --- |
| `node semantic-core/tools/check-pin.mjs` | Ujema se `sha256:809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca`. |
| `node --test "tools/*.test.mjs"` iz korena | 25/25 uspešnih. |
| `node ../../tools/capture-source.mjs --verify` iz študije | 285 vrstic; 284 ujemajočih se datotek; en nejavni vir ni prisoten; 0 težav. To ni trditev, da je na voljo vseh 285 vsebin. |
| `inquiry-provenance.mjs` za tri preiskave | Amandmaji 19/20, Vlada 11/11, udeleženci 13/13; izjema `E-NALOGA` je lastnikova naloga, ne manifestni vir. |
| `inquiry.mjs validate` za vse tri | Veljavne: 30, 52 in 28 propozicij. To preverja strukturo, ne pravilnosti sklepov. |
| Vseh 16 zapisovalnih skriptov v `tools/` in `analysis/` študije | SHA-256 vsebin v `data/derived/` in `figures/` pred in po zagonu brez sprememb. Sedemnajsta datoteka je nezapisovalni `diff-articles.mjs`. |
| `check-amending-instructions.mjs` | 185 preverjanj: 175 `ok`, ena `missing`, ena `wording-not-found`, tri `not-checked`, pet `inserted`; obe opozorili se nanašata na isti neobstoječi odstavek ZPZR. 23 izpisanih prizadetih sklicev, 16 v nespremenjenih določbah; omejitev N1. |
| `check-references.mjs` | Deset notranjih sklicev, devet v istem oddelku, en označen v drugem. |
| `manifest.mjs`; `dependency-review-coverage.mjs` | 63 členov; 218 odvisnosti (185 pravnih, 18 fiskalnih, 15 ciljnih); 117 zapisov pokritosti, vseh 55 parov 11 sklopov, trije odprti. Popolnost matrike ni dokaz popolnosti vsebinske analize. |
| `compare-bill.mjs`; `amendments-index.mjs` | Ponovljiva primerjava in indeks 92 zapisov; tudi vmesna različica je primerjana. |
| `timeline.mjs`; `procedure-durations.mjs` | 31 dni od vložitve do sprejetja, 12 od splošne razprave; primerjalna tabela 11 predlogov. Majhen in izbran korpus ni dokaz izjemnosti v celotni zakonodajni praksi. |
| `campaign-claims-summary.mjs` | Strani: zagovorniki 74/57/0/34, nasprotniki 187/102/4/87; klepeti 200/86/1/97 in 226/110/5/155 (podprto/deloma/v nasprotju/neobravnavano). To so pravilni seštevki sedanjih oznak, ki jih N6 in N7 deloma problematizirata. |

Pognani so bili tudi `fiscal-compare.mjs`, `cap-occupations.mjs`, `cap-pension-base.mjs`,
`dependency-clusters.mjs`, `dependency-graph.mjs`, `food-vat-distribution.mjs` in
`sick-leave-threshold-days.mjs`. S tem je preverjena ponovljivost iz shranjenih vhodov, ne
neodvisna pravilnost vseh vhodnih statistik, modelnih predpostavk ali fiskalnih napovedi.

## 5. Česa nisem preveril

- Nisem ponovno pregledal vseh kampanjskih vrstic, vseh parov odvisnosti ali vsakega navodila
  noveliranja ročno. Uspešen strojni pregled tega ne nadomesti; N1 je konkreten protiprimer popolnosti.
- Nisem primerjal vsake vrstice OCR z izvirno sliko. Zgoraj so slikovni in besedilni vzorci izrecno
  ločeni. Nisem dokazal, da kratkih neopaženih redakcijskih razlik ni več.
- Nisem pridobil nove uradne objave ZZDej-N, preveril vseh vmesnih novel ZPIZ-2 v Uradnem listu,
  našel dejanske ure prejema mnenja Vlade ali pridobil zapisnikov ESS. Te omejitve ostanejo.
- Nisem izvedel izčrpnega iskanja vse sodne prakse za 119.a/132, samostojne presoje prava EU ali
  avtoritativne pravne razlage posledic napačnih sklicev. Preverjene sodbe ne razrešijo teh vprašanj.
- Nisem preverjal kasnejših sprememb spletnih strani ali dogodkov po kandidatu, niti izida referenduma.
  Uradnega predmeta posvetovalnega referenduma o DDV nisem posebej zajel; N6 je ugotovitev o napačnem
  predmetu primerjave v obstoječem korpusu.
- Nisem ponovno revidiral mednarodnih priporočil, vseh ekonomskih modelov ali dejanske zadostnosti
  proračunskega kritja. Prav tako nisem opravil nove celovite presoje pravic, zasebnosti, REUSE ali
  varnosti vseh virov. Preverjanje hashov ni potrditev pravic za objavo.
- Pina semantic-core nisem vsebinsko ocenjeval ali spreminjal. Strukturne veljavnosti preiskav ne
  štejem za dokaz vsebinske veljavnosti.

## 6. AI, neodvisnost in odgovornost

Pregled je opravljen **s pomočjo AI: Codex, na osnovi GPT-6**, kot je model identificiran v tej seji;
natančnejša podrazličica ni bila neodvisno razkrita. Za tri omejene podnaloge so bili uporabljeni
agenti v ločenem kontekstu iste seje; glavni pregledovalec je njihove ugotovitve vključil in omejil
glede na dejansko opravljene preglede. To ni pregled človeškega pravnika ali ekonomista.
Modelno znanje ni bilo uporabljeno kot dokaz: sklepi zgoraj imajo pot do zajetih virov, kode ali
izrecno navedenega lastnega sklepanja. Nobena raziskovalna datoteka ni popravljena in noben zajeti
vir ni prepisan.

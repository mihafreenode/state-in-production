# Strukturna celovitost sprejetega besedila

**English abstract.** Mechanical checks of the adopted text's internal structure, kept
apart from legal interpretation. A script lists every reference the act makes to its own
articles (10) and flags one: the penalty provision in article 41 cites "article 37".
Tracing it through three versions of the text shows the reference was correct in the bill
and in the committee's amended bill, where four inserted articles were numbered 27.a,
29.a, 33.a and 43.a. We infer from the three texts that it became wrong when the adopted text was
renumbered 1 to 63 without updating the reference; no document describing the renumbering was found. The
wrong reference itself is a confirmed drafting defect. What it means legally
is a separate, open question.

A second defect, found on 1 December 2026, concerns a reference to another act: article 6 amends the
"fourth paragraph" of article 4 of ZPZR, which has only three paragraphs in the Official Gazette text
and was not amended since. The wording was already in the bill and was never corrected. The meaning
is clear (the first paragraph), so it is a drafting defect, not a substantive one.

A third observation, made on 1 December 2026 after independent review v3: article 29 deletes paragraphs 7
to 11 of article 5 of ZZDej, but four ZZDej articles that the act leaves unchanged still refer to them
(51.a, 53.e, 83.a and 88). One of them, 51.a, says how health workers of concessionaires are brought into
24-hour continuous care. Whether the remaining duty works without the deleted contract basis is a legal
question, left open.
Article 30 renumbers the points of article 29(2) ZZDej but leaves the references to them in 29.a and
29.c unchanged. The Legislative Service and the Government had warned that both articles still required
the condition in point 7, which the bill deleted. The committee then added the renumbering, which turned
those references into references to other points. This is a confirmed defect. In 29.a the list now
covers the intended points except for a reference to a point that no longer exists. In 29.c it changes
which conditions apply.

A systematic check, also on 1 December 2026, compared every amending instruction with the captured
texts and listed the provisions it could recognise that cite what ZIURS deletes or renumbers. Apart from
the ZPZR paragraph, every unit the instructions name exists and every wording to be replaced occurs; the
heading of chapter III of ZPZR is not checked. Independent review v4 found that the tool missed lists of
articles. After the fix one more reference appeared, in a provision ZIURS itself amends, so there is no
new defect. The list is what the tool recognises, not proof that there are no others. It found the
references above and three more:
- ZPIZ-2 202(8), on occupational insurance, still refers to article 39.a, which ZIURS deletes; the new
  115.a(3) carries the same restriction forward, so the defect has little practical effect;
- in ZDOsk-1 56, ZIURS inserts a new fourth paragraph, but paragraph (10) still begins
  "notwithstanding the fourth paragraph", which then means the new one. Both texts are checked in the
  Official Gazette, so this is a confirmed defect;
- the ZZDej penalty in 88(1), point 11, still cites point 10 of 44.f(1), which becomes point 9. The
  ZZDej-N text the National Assembly sent to the Official Gazette confirms both provisions, so this is a
  confirmed defect; the Gazette page itself is still not seen.
In the ZDOsk-1 case the purpose is clear; the legal effect of all of them is not ours to judge.

Stanje: 1. 12. 2026.

## Kako beremo spodnje oznake

| oznaka | pomen |
| --- | --- |
| **opažanje** | kar piše v virih; preverljivo z navedenim mestom |
| **možna napaka** | opažanje, ki kaže na neskladje, a ga še nismo izsledili ali izključili drugih razlag |
| **potrjena napaka** | neskladje je ugotovljeno v besedilih in njegov nastanek je izsleden; o pravnih posledicah ne pove ničesar |
| **pravna razlaga** | sklep o tem, kaj določba pomeni ali kakšen učinek ima; ni naš, razen če je izrecno označen |
| **odprto vprašanje** | česar ne vemo, in kdo bi lahko odgovoril |

## Strojno preverjanje sklicev

`node tools/check-references.mjs` v sprejetem besedilu poišče vse sklice na člene ZIURS
samega (»N. člen tega zakona« in »(N. člen)« zunaj navedenega besedila sprememb drugih
zakonov) in za vsakega preveri, ali ciljni člen obstaja in ali sodi v isti oddelek kot
člen, ki se sklicuje. Rezultat: [`data/derived/ziurs-internal-references.csv`](../data/derived/ziurs-internal-references.csv).

- 10 sklicev; noben ne kaže na neobstoječ člen.
- 9 jih je v 51. členu (»5., 6., 7., 8., 9., 10., 11., 12. in 13. člen tega zakona«) in
  kažejo na člene istega oddelka (ZPZR). Ti členi so pred prvim vstavljenim členom, zato
  jih preštevilčenje ni prizadelo.
- 1 je označen: 41. člen (začasni ukrep DDV) → 37. člen (ZZVZZ).

Skript ne presoja, ali je sklic napačen. Označi le, da člena obravnavata različno snov.
Sklicev znotraj navedenega besedila (na člene spremenjenih zakonov) ne preverja; to dela naslednji
skript.

## Strojno preverjanje navodil in sklicev na druge zakone (1. 12. 2026)

`node tools/check-amending-instructions.mjs` bere neuradna prečiščena besedila spremenjenih zakonov
iz PISRS (zasebni korpus; za ZPSV je bilo zajeto NPB 14, `pisrs-zpsv-npb-10621331`) z orodjem
[`../../../tools/pisrs-structure.mjs`](../../../tools/pisrs-structure.mjs) in preveri:
- ali členi, odstavki, točke in alineje, ki jih navodila ZIURS imenujejo, obstajajo;
- ali preštevilčenje (»Dosedanji … postanejo …«) seže do zadnje enote;
- ali besedilo, ki naj se nadomesti ali črta, v imenovanem odstavku obstaja;
- ali obstajajo enote drugih zakonov, na katere se sklicujejo začasni in prehodni členi.

Nato izpiše vse sklice v spremenjenih in drugih zajetih zakonih na enote, ki jih ZIURS črta ali
preštevilči. Rezultata: [`../data/derived/ziurs-amending-checks.csv`](../data/derived/ziurs-amending-checks.csv)
in [`../data/derived/ziurs-affected-references.csv`](../data/derived/ziurs-affected-references.csv).

- **Navodila (185 preverjanj).** Kot neobstoječa je označena le enota iz 6. člena (četrti odstavek
  4. člena ZPZR; spodaj). Pet sklicev kaže na člene, ki jih ZIURS sam doda (6.a ZPSV, 145.a ZPIZ-2,
  119.a ZDR-1). Nepreverjeni so naslov III. poglavja ZPZR ter prilogi I in IV ZDDV-1, ki ju struktura
  ne vsebuje (prilogi sta preverjeni ob slikah, `change-manifest.csv`). Vsa druga imenovana mesta
  obstajajo, vsako besedilo, ki naj se zamenja, se v njih pojavi, in vsako preštevilčenje seže do
  zadnje enote.
- **Sklici na črtano ali preštevilčeno (24).** Osem jih je v določbah, ki jih ZIURS sam spremeni
  (8. člen ZPZR, sedmi odstavek 116. člena ZPIZ-2 in četrti odstavek 29. člena ZZDej). Šestnajst jih je v določbah, ki jih ne
  spremeni: v 29.a, 29.c, 51.a, 53.e, 83.a in 88. členu ZZDej (spodaj), v 202. členu ZPIZ-2 in v 56.
  členu ZDOsk-1 (oba spodaj).

Pregled v4 (Codex N1) je pokazal, da orodje ni bralo seznamov členov: v prvem odstavku 8. člena ZPZR
(»4., 5., 6. in 7. člena«) je zaznalo le 7. člen. Orodje zdaj bere sezname in razpone; dodani sklic
na 6. člen je v določbi, ki jo ZIURS sam spremeni (10. člen), zato nove napake ni. Izpis so prepoznani
sklici, ne dokaz, da drugih ni.

Označeno mesto je sled, ne ugotovitev: besedila so neuradna, prepoznava je mehanska. Vsako mesto spodaj
je prebrano in, kjer je bilo mogoče, preverjeno ob uradni objavi. Meje orodja (odnosni sklici, sklici
z opisom zakona brez naslova, nezajeti zakoni) so v glavi skripta.

## Sklic v 41. členu

### Opažanja

| besedilo | znižana stopnja DDV za energente | kazenska določba | sklic v kazenski določbi | mesto |
| --- | --- | --- | --- | --- |
| predlog zakona, 10. 4. 2026 (`dz-15x-232cf9f433bc-1`) | 37. člen | 38. člen | »(37. člen)« | strani 44 in 45, preverjeno ob sliki strani |
| dopolnjen predlog, poročilo Skupnega odbora, 11. 5. 2026 (`dz-15x-e49ceb539fc7-1`) | 37. člen | 38. člen | »(37. člen)« | strani 22 in 23, preverjeno ob sliki strani |
| sprejeto besedilo, 11. 5. 2026 (`dz-15x-2839512cd88e-1`) | 40. člen | 41. člen | »(37. člen)« | strani 16 in 17 |

V dopolnjenem predlogu so štirje členi, ki jih predlog ni imel, oštevilčeni s črko: 27.a,
29.a, 33.a in 43.a (naslovi členov v prepoznanem besedilu, strani 17, 18, 21 in 24).
Ostali členi imajo številke predloga, 1 do 59. Sprejeto besedilo ima člene oštevilčene
zaporedno od 1 do 63.

V sprejetem besedilu 37. člen spreminja 86. člen ZZVZZ (regresni zahtevki zavoda) in ne
določa nobene stopnje DDV.

### Potrjena napaka

Sklic »(37. člen)« v prvem odstavku 41. člena sprejetega besedila kaže na člen, ki ne
ureja stopnje DDV. Sklic je bil pravilen, dokler je bila znižana stopnja v 37. členu.
Napačen je postal, ko so bili členi s črko preštevilčeni v zaporedne številke: trije od
njih (27.a, 29.a, 33.a) so pred 37. členom in so ga premaknili na 40. mesto, besedilo
sklica pa je ostalo nespremenjeno.

Sklepamo torej, da napaka ni posledica nobenega amandmaja, temveč redakcijskega
preštevilčenja ob pripravi sprejetega besedila. To je *lasten sklep* iz treh besedil;
dokumenta, ki bi preštevilčenje opisal, nismo našli.

### Kar ostaja odprto

- **Pravni učinek.** Ali se kazenska določba lahko uporabi, kadar njen sklic kaže na
  napačen člen, je vprašanje razlage prekrškovnega prava. Nanj ne odgovarjamo; odgovoriti
  bi moral pravnik.
- **Objava.** Zakon še ni bil objavljen v Uradnem listu: po ZRLI se pred koncem referendumskega postopka
  ne pošlje v razglasitev (9. in 24.a člen, `pisrs-zrli-npb-53134528`). Ali bo
  objavljeno besedilo sklic ohranilo ali popravilo, ni znano.
- **Je kdo napako opazil?** V mnenju Zakonodajno-pravne službe in mnenju Vlade izraza
  »nepravilni stopnji« ni; obe mnenji sta nastali pred preštevilčenjem.

## Sklic na neobstoječi odstavek: 6. člen (ZPZR)

6. člen sprejetega besedila določa: »V 4. členu se v četrtem odstavku v prvem stavku beseda »ZDoh-2«
nadomesti z besedilom« s polnim navedkom Zakona o dohodnini (sprejeto besedilo, str. 5, preverjeno ob
sliki strani). Namen je jasen: 5. člen črta polni navedek ZDoh-2 z uvedbo kratice iz prvega odstavka
1. člena ZPZR, 6. člen pa naj bi ga prenesel na mesto, kjer se kratica nato prvič pojavi.

- 4. člen ZPZR ima v objavi v Uradnem listu tri odstavke; kratica ZDoh-2 se prvič pojavi v prvem stavku
  prvega odstavka (`ul-2025-91-zpzr`, str. 10273–10274, preverjeno ob sliki strani).
- ZPZR-A (`ul-2026-32-zpzr-a`) spreminja 5., 6. in 20. člen ZPZR, 4. člena ne. Tudi neuradno prečiščeno
  besedilo (`pisrs-zpzr-npb-486187352`) ima v 4. členu tri odstavke.
- Enako besedilo je imel že predlog (`dz-15x-232cf9f433bc-1`, str. 36, preverjeno ob sliki strani).
  ZPS je k temu poglavju pripomnila glede 5. in 8. člena (str. 8), napake v 6. členu pa ne omenja.

Lasten sklep: 6. člen se nanaša na odstavek, ki ga ni. Če se ne izvede, ostane kratica ZDoh-2 v ZPZR po
črtanju v 1. členu brez uvedbe. Pomen je kljub temu jasen, zato gre za nomotehnično napako, ne za
vsebinsko. Ali jo bo popravila objava ali prečiščeno besedilo, ni znano.

## Sklici na črtane odstavke: 29. člen (ZZDej)

29. člen sprejetega besedila: »V 5. členu se sedmi, osmi, deveti, deseti in enajsti odstavek črtajo«
(sprejeto besedilo, str. 12, preverjeno ob sliki strani). V neuradnem prečiščenem besedilu ZZDej
(`pisrs-zzdej-npb-427581289`, NPB 36) se na te odstavke sklicujejo štirje členi, ki jih ZIURS ne spreminja
(ZIURS spreminja 3., 3.a, 5., 29., 42., 44.f, 53.b in 53.c člen; `change-manifest.csv`, vrstice 28–35):

| člen ZZDej | sklic | kaj ureja |
| --- | --- | --- |
| 51.a | »v skladu s prvo alinejo točke a) osmega odstavka 5. člena« | s pogodbo med delodajalcem zdravstvenega delavca in izvajalcem neprekinjenega zdravstvenega varstva se uredijo podrobnejši pogoji vključevanja v neprekinjeno varstvo |
| 53.e | »iz osmega odstavka 5. člena« | sredstva po pogodbi o sodelovanju med javnimi zdravstvenimi zavodi |
| 83.a | »desetega odstavka 5. člena« | nadzor zdravstvene inšpekcije |
| 88 | »v skladu z desetim odstavkom 5. člena« | prekršek, če zavod ne vodi evidence sklenjenih pogodb |

- **Opažanje.** Osmi odstavek 5. člena je v točki e) urejal tudi pogodbo izvajalca neprekinjenega
  zdravstvenega varstva s koncesionarjem za vključevanje njegovih zdravstvenih delavcev, deveti pa zgornjo
  mejo plačila po takih pogodbah (do višine, do katere bi bil zavod upravičen sam, oziroma po ceniku ZZZS).
- **Opažanje.** Obveznost koncesionarja in njegovih zdravstvenih delavcev, da se vključijo v neprekinjeno
  zdravstveno varstvo, ostane v prvem odstavku 51.a člena in v 14. točki prvega odstavka 44.f člena (po
  32. členu ZIURS 13. točka).
- **Možna napaka.** Po črtanju kažejo štirje sklici na odstavke, ki jih ni več. Pri 83.a in 88 sta
  nadzor in prekršek brez predmeta; pri 51.a ostane obveznost brez pogodbene podlage, na katero se
  sklicuje.

Lasten sklep: sklici so ostali neusklajeni. Ali je bilo to namerno (s črtanjem naj bi se vrnila ureditev
pred ZZDej-N) in kako se obveznost iz 51.a izvaja brez črtane pogodbene podlage, je pravno vprašanje; odgovor
bi lahko dalo ministrstvo, pristojno za zdravje, ali sodna praksa. Ugotovitev se opira na neuradno
prečiščeno besedilo; uradnih objav vseh novel ZZDej nismo rekonstruirali.

## Sklici na preštevilčene točke: 30. člen (ZZDej)

30. člen sprejetega besedila v drugem odstavku 29. člena ZZDej črta 7. točko, dosedanje 8. do 11. točko
preštevilči v 7. do 10. in uskladi sklice v tretjem in četrtem odstavku 29. člena (sprejeto besedilo,
str. 12, preverjeno ob sliki strani). Sklicev v 29.a in 29.c členu ZZDej ne spremeni. Ta se po zajetem
besedilu (`pisrs-zzdej-npb-427581289`, NPB 36) glasita:

| člen ZZDej | sklic na drugi odstavek 29. člena | po preštevilčenju |
| --- | --- | --- |
| 29.a (sanacijska uprava) | »2., 3., 5., 6., 7., 8., 9., 10. in 11. točke« | 7. točka zdaj pomeni prejšnjo 8., 11. točke ni |
| 29.c (vodje organizacijskih enot) | »6., 7., 8. in 11. točke« in »9. točke« | 7., 8. in 9. pomenijo prejšnjo 8., 9. in 10., 11. točke ni |

- **Izvor.** ZPS in Vlada sta opozorili, da 29.a in 29.c člen (Vlada tudi deseti odstavek 29. člena) še
  zahtevata pogoj iz 7. točke, ki jo predlog črta (`dz-15x-20aa4c2676bd-1`, str. 20;
  `dz-15x-59cf07104085-2`, str. 40). Predlog točk ni preštevilčil, črtal je le številko »7.,« v tretjem in
  četrtem odstavku (`dz-15x-232cf9f433bc-1`, str. 41, preverjeno ob sliki strani). Preštevilčenje
  »Dosedanje 8. do 11. točka postanejo 7. do 10. točka« je dodal odbor (dopolnjeni predlog,
  `dz-15x-e49ceb539fc7-1`, str. 18, krepko, preverjeno ob sliki strani). Šele s tem so sklici v 29.a in
  29.c začeli kazati na druge točke.
- **Potrjena napaka** (v sprejetem in neuradnem prečiščenem besedilu). Učinek je v členih različen:
  - 29.a: nespremenjeni seznam »2., 3., 5., 6., 7., 8., 9., 10. in 11.« po novem pomeni nove 7. do 10.,
    tj. dosedanje 8. do 11., kar je prav nameravani obseg brez črtane 7. točke; ostane le sklic na 11.
    točko, ki je ni;
  - 29.c: seznam »6., 7., 8. in 11.« po novem zajame dosedanjo 9. točko (članstvo v organih drugih
    zavodov in družb), ne pa dosedanje 11. (osebna integriteta); »9. točka« pomeni dosedanjo 10.
    (politične funkcije) namesto 9. Tu se spremeni, kateri pogoji veljajo.
  O pravnem učinku to ne pove ničesar; pomen bi lahko razjasnila razlaga po namenu.

## Sklic na črtani člen: 202. člen ZPIZ-2 (16. člen ZIURS)

16. člen ZIURS črta 39.a člen ZPIZ-2 (izplačilo dela pokojnine). Osmi odstavek 202. člena ZPIZ-2
(pravice iz poklicnega zavarovanja) določa, da zavarovanec-član, ki pogoj pokojninske dobe izpolni le z
dodano dobo, »ni upravičen do pravic iz 39.a člena tega zakona«, dokler pogoja ne izpolni brez nje
(`ul-2022-48-zpiz2-upb18`, str. 2828, preverjeno ob sliki strani). ZPIZ-2O (`ul-2025-90-zpiz2o`) 202.
člena ne spreminja, ZIURS tudi ne.

- **Napaka.** Po ZIURS se sklic nanaša na člen, ki ga ni. V Uradnem listu sta preverjena UPB18 in ZPIZ-2O;
  vmesne novele (40/23 do 109/24) so pregledane le prek neuradnega prečiščenega besedila (NPB 27).
- **Majhen praktični učinek.** Novi 115.a člen v tretjem odstavku isto omejitev prenese na izplačilo
  100 % pokojnine: »Oseba, ki skupaj z dodano dobo izpolnjuje pogoj dopolnjene pokojninske dobe … ni
  upravičena do 100 % izplačila pokojnine po tem členu, dokler ne izpolni zahtevanega pogoja pokojninske
  dobe brez dodane dobe« (sprejeto besedilo, str. 8). Ostane le sklic na črtani člen.
- **Popravek po adversarialnem pregledu 1. 12. 2026.** Prejšnje besedilo je trdilo, da 115.a take omejitve
  nima, in to postavljalo kot odprto vprašanje; to ni držalo.

## Sklic na preštevilčeni odstavek: 56. člen ZDOsk-1 (23. člen ZIURS)

23. člen ZIURS v 56. členu ZDOsk-1 doda nov četrti odstavek (»Zavarovanci, za katere je že plačan
prispevek … po stopnji 2 odstotka, prispevka za DO od dohodkov iz drugega pravnega razmerja ne
plačajo«) in dosedanji četrti do dvanajsti odstavek preštevilči v peti do trinajsti (sprejeto
besedilo, str. 10, preverjeno ob sliki strani). Deseti odstavek, ki ga je dodal ZDOsk-1B, se začne
»Ne glede na četrti odstavek tega člena se prispevki za zavarovance iz 10. točke prvega odstavka 15.
člena ZZVZZ plačujejo od osnove iz drugega odstavka 53. člena ZZVZZ« (`ul-2025-44-zdosk1b`, str. 4920,
35. člen ZDOsk-1B, preverjeno ob sliki strani). Dosedanji četrti odstavek določa osnovo za prispevek.

- **Potrjena napaka** (v uradnih besedilih). Po ZIURS postane deseti odstavek enajsti in se še vedno
  sklicuje na četrti odstavek, ki je zdaj novi odstavek o oprostitvi pri že plačanih 2 %, ne pa na
  določbo o osnovi (zdaj peti odstavek). Namen je jasen.

## Sklic na preštevilčeno točko: 88. člen ZZDej (32. člen ZIURS)

32. člen ZIURS v prvem odstavku 44.f člena ZZDej črta 7. točko in dosedanje 8. do 20. točko preštevilči
v 7. do 19. (sprejeto besedilo, str. 12, preverjeno ob sliki strani). Kazenska določba v 11. točki
prvega odstavka 88. člena ZZDej kaznuje pravno osebo, ki »ne vodi ločene evidence prihodkov in
odhodkov iz javnih sredstev in zasebne zdravstvene dejavnosti iz 10. točke prvega odstavka 44.f člena
tega zakona«; 10. točka je obveznost voditi ločene računovodske evidence (osnovno besedilo ZZDej-N v
PISRS, `pisrs-zzdejn-osnovni-270002954`, in NPB 36). ZIURS 88. člena ne spreminja.

- **Kdo je opozoril.** Vlada je v mnenju opozorila, da preštevilčenju točk 44.f člena »ne sledijo ostale
  določbe ZZDej (npr. 88. člen)« (`dz-15x-59cf07104085-2`, str. 41, preverjeno ob sliki strani). Sprejeti
  32. člen je enak predlogu.
- **Potrjena napaka.** Po preštevilčenju je obveznost ločenih evidenc 9. točka, sklic v kazenski določbi
  pa kaže na 10., tj. dosedanjo 11. točko (notranji nadzor in sistem kakovosti). Gre za isti vzorec kot
  v 41. členu ZIURS in v 29.a in 29.c členu ZZDej, tokrat v kazenski določbi drugega zakona.
- Preverjeno ob besedilu ZZDej-N, ki ga je Državni zbor 1. 5. 2025 poslal Uradnemu listu
  (`dz-1917ix-zzdejn-ul`, EPA 1917-IX). V 31. členu je 10. točka prvega odstavka 44.f člena »obveznost
  koncesionarja, da vodi ločene računovodske evidence« (str. 27). V 42. členu se 11. točka prvega
  odstavka 88. člena sklicuje na »10. točke prvega odstavka 44.f člena« (str. 42). Obe mesti sta
  preverjeni ob slikah strani. Besedilo se ujema s PISRS.
- Same objave v Uradnem listu RS, št. 32/25, nismo videli. Povezava PISRS na izdajo
  (`api/uradni-list/objava/u2025032.pdf`) je vrnila drugo publikacijo (Mednarodne pogodbe, št. 5/25),
  zato ta zajem ni bil zapisan. Stran uradni-list.si v tem omrežju ne prestane preverjanja certifikata
  (ni obideno). Besedilo, poslano v objavo, je uradno besedilo Državnega zbora. Veljavno neuradno prečiščeno
  besedilo (NPB 36) ima pri obeh točkah enako besedilo. Popravkov v Uradnem listu nismo iskali.

## Uporaben stranski podatek

Dopolnjen predlog zakona spremenjeno besedilo označuje s krepkim tiskom (na strani 23 je
krepko izpisan 39. člen). Prepoznava besedila krepkega tiska ne ohrani, zato je treba za
sledenje sprememb odbora gledati slike strani.

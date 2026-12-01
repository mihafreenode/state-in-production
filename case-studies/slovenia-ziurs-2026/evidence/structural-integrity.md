# Strukturna celovitost sprejetega besedila

**English abstract.** Mechanical checks of the adopted text's internal structure, kept
apart from legal interpretation. A script lists every reference the act makes to its own
articles (10) and flags one: the penalty provision in article 41 cites "article 37".
Tracing it through three versions of the text shows the reference was correct in the bill
and in the committee's amended bill, where four inserted articles were numbered 27.a,
29.a, 33.a and 43.a, and became wrong when the adopted text was renumbered 1 to 63 and the
reference was left unchanged. That is a confirmed drafting defect. What it means legally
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
29.c unchanged, as the Legislative Service and the Government had warned; the captured ZZDej confirms
that they now point to other points or to one that no longer exists.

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
Sklicev znotraj navedenega besedila (na člene spremenjenih zakonov) ne preverja. Veljavna besedila
spremenjenih zakonov so zajeta od 1. 12. 2026 (neuradna prečiščena besedila iz PISRS in uradne objave,
navedene v `change-manifest.csv`), sistematično pa ti sklici niso preverjeni. Ob branju so najdene tri
neusklajenosti (ZPZR, dvakrat ZZDej; spodaj).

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
- **Objava.** Zakon še ni bil objavljen v Uradnem listu, kolikor je ugotovljeno. Ali bo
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

- **Potrjena napaka.** Sklica nista usklajena s preštevilčenjem. Na to sta opozorili ZPS in Vlada
  (`dz-15x-20aa4c2676bd-1`, str. 20; `dz-15x-59cf07104085-2`, str. 40). O pravnem učinku to ne pove ničesar; pomen bi lahko razjasnila
  razlaga po namenu.

## Uporaben stranski podatek

Dopolnjen predlog zakona spremenjeno besedilo označuje s krepkim tiskom (na strani 23 je
krepko izpisan 39. člen). Prepoznava besedila krepkega tiska ne ohrani, zato je treba za
sledenje sprememb odbora gledati slike strani.

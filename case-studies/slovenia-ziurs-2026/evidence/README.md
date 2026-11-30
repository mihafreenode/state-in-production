# Register dokazov / Evidence register

**English abstract.** First layer of the evidence register: a structural reading of the
adopted text of ZIURS, one row per article (63), stating what each article does to which
act, whether it is permanent, temporary or transitional, and when it starts to apply. Every
row is a reading of one captured source and is checked mechanically against it. It records
what the text says, not what it causes: prior law, declared purpose, fiscal and other
effects are not in it yet. The original bill is a 97-page scan without a text layer and has
not been compared.

## Kaj je tukaj

| datoteka | vsebina | vrsta trditev |
| --- | --- | --- |
| [`ziurs-adopted-articles.csv`](ziurs-adopted-articles.csv) | strukturni popis sprejetega besedila, vrstica na člen | preverjeno dejstvo: kaj piše v besedilu |
| [`structural-integrity.md`](structural-integrity.md) | strojno preverjanje notranjih sklicev; sklic v 41. členu izsleden skozi tri besedila | opažanja, potrjena napaka in odprta vprašanja so ločeni |
| [`amendment-tracing.md`](amendment-tracing.md) | izvor 18 od 19 vsebinskih sprememb, upoštevanje pripomb ZPS, spremembe po zadnjem glasovanju; povzetek [zapisa preiskave](../model/amendment-inquiry.json) | opažanja, trditve iz obrazložitev in odprta pravna vprašanja so ločeni |
| [`government-objections.md`](government-objections.md) | ugovori iz mnenja Vlade in kaj je z njimi v sprejetem besedilu; povzetek [zapisa preiskave](../model/government-inquiry.json) | »v smeri ugovora« ne pomeni, da je sprememba nastala zaradi Vlade; mogoče napake niso potrjene |
| [`participants-objections.md`](participants-objections.md) | predlogi ZZZS, dodatno mnenje ZZZS po seji odbora, sklep Sveta ZPIZ in kaj je z njimi v sprejetem besedilu; povzetek [zapisa preiskave](../model/participants-inquiry.json) | zneski so ocene ZZZS; odsotnost analize ZPIZ je ugotovljena le v spisu |
| [`amendment-provenance.md`](amendment-provenance.md) | amandmaji v odboru in dobesedno ujemanje predlaganega besedila s sprejetim | strojna opažanja; izvor in namen še nista ugotovljena |
| [`ziurs-changes-in-procedure.csv`](ziurs-changes-in-procedure.csv) | kaj se je spremenilo v vsakem različnem členu | lasten analitični sklep o razliki besedil |
| [`bill-vs-adopted.md`](bill-vs-adopted.md) | strukturna primerjava predloga in sprejetega besedila | dejstva o obeh besedilih; lastni sklepi so označeni |

Vir vseh vrstic: `dz-15x-2839512cd88e-1`, »Besedilo zakona poslano Državnemu svetu«, DZ,
datum dokumenta 12. 5. 2026, številka 002-01/26-6/, EPA 15-X. Mesto v viru je člen; stran
za vsak člen je v [`data/derived/ziurs-adopted-article-pages.csv`](../data/derived/ziurs-adopted-article-pages.csv).

To je besedilo, kot ga je sprejel DZ in poslal Državnemu svetu. Ali je bilo enako besedilo
objavljeno v Uradnem listu, še ni ugotovljeno.

### Stolpci

| stolpec | pomen |
| --- | --- |
| `article` | člen ZIURS |
| `part`, `section` | del in oddelek zakona |
| `heading` | naslov člena, če ga ima |
| `target_act`, `target_provision` | kateri zakon in katero določbo člen spreminja ali od nje odstopa |
| `operation` | `replace`, `amend`, `insert`, `delete`, `derogate`, `transitional`, `penalty`, `transpose`, `scope`, `entry-into-force` |
| `nature` | `permanent` (trajna sprememba drugega zakona), `temporary` (III. del, začasni ukrepi), `transitional` (IV. del) |
| `application` | začetek uporabe, kot ga določa besedilo, z navedbo člena |
| `summary` | povzetek tega, kar člen določa; brez ocene učinka |

`nature` sledi zgradbi zakona (II., III., IV. del), ne presoji vsebine.

### Preverjanje

```powershell
node ../../tools/check-articles.mjs sources/files/dz-15x-2839512cd88e-1.pdf evidence/ziurs-adopted-articles.csv data/derived/ziurs-adopted-article-pages.csv
```

Skript iz PDF izlušči naslove členov in ne uspe, če tabela nima natanko ene vrstice za
vsak člen od 1 do 63. Potrebuje `pdftotext` (uporabljen xpdf 4.06). Pravilnosti povzetkov
ne preverja; te je treba prebrati ob viru.

## Kaj popis pokaže

Štetje iz tabele, brez razlage:

- 63 členov: 1 splošna določba, 37 v II. delu (spremembe zakonov), 9 v III. delu (začasni
  ukrepi), 16 v IV. delu (prehodne in končna določba).
- 1. člen našteje 10 zakonov, ki se spreminjajo. Besedilo poleg tega odstopa od ZGos-1
  (42. do 46. člen), prehodnih določb ZZDej-N (47. člen), novele ZDoh-2AB (48. člen) in
  ZDavP-2 (49. člen) ter izključi uporabo ene uredbe (45. člen).
- Po zakonih: ZPZR 10 členov, ZPIZ-2 9, ZZDej 9, ZDDV-1 5 (in 3 členi začasnega ukrepa),
  ZGos-1 5, ZDoh-2 4, ZDOsk-1 3, ZDIUPZ 3, ZZVZZ 3, ZPSV 2, ZDR-1 2.
- Po operaciji: 21 sprememb, 8 črtanj, 4 nadomestitve člena, 4 novi členi, 7 odstopov,
  15 prehodnih določb.

## Opažanja ob branju, ki jih je treba preveriti

To so lastna opažanja o besedilu. Vsako je preverljivo v viru, nobeno pa še ni
primerjano z drugimi dokumenti, zato so zapisana kot odprta vprašanja, ne kot ugotovitve.

1. **Sklic v 41. členu.** Prvi odstavek kaznuje obračun DDV po nepravilni stopnji in v
   oklepaju navaja »37. člen«. 37. člen ZIURS spreminja 86. člen ZZVZZ; znižano stopnjo
   DDV ureja 40. člen. Ali gre za napako pri preštevilčenju ali za sklic na drug predpis,
   ni ugotovljeno. Preveriti v dopolnjenem predlogu zakona in pregledih amandmajev.
   **Dopolnjeno 30. 11. 2026:** v predlogu je znižano stopnjo urejal 37. člen in sklic
   je bil takrat pravilen; glej [`bill-vs-adopted.md`](bill-vs-adopted.md), 4. točka.
2. **Koledarski datumi in zamik uveljavitve.** Zakon začne veljati dan po objavi
   (63. člen), več določb pa je vezanih na datume v letu 2026: uporaba 6.a člena ZPSV in
   145.a člena ZPIZ-2 od 1. 7. 2026 (52. in 54. člen), rok 30. 6. 2026 z nadomestnim rokom
   30 dni po uveljavitvi (49. člen), neuporaba ZGos-1 do 31. 12. 2026 (42. in 46. člen),
   pogoj »do 31. 12. 2026« (56. člen). Referendum je razpisan za 6. 12. 2026. Kakšen
   pravni učinek imajo datumi, ki minejo pred uveljavitvijo, je pravno vprašanje, na
   katero ta register ne odgovarja.
3. **Uporaba za davčno leto 2026.** Spremenjeni členi ZDoh-2 in ZPZR se uporabljajo za
   davčna leta od vključno 1. 1. 2026 (50. in 51. člen), torej za leto, ki se je začelo
   pred sprejetjem zakona. Preveriti, kaj o tem pravi mnenje Zakonodajno-pravne službe.
4. **Razlika med 24. in 56. členom.** Novi 119.a člen ZDR-1 veže prenehanje pogodbe na
   pogoje po tretjem ali četrtem odstavku 27. člena ZPIZ-2, prehodni 56. člen pa samo na
   četrti odstavek. Ali je razlika namerna, ni ugotovljeno.
5. **Redakcijske posebnosti.** V 1. členu je naštevanje začasnih ukrepov ločilno
   neusklajeno (»ter« pred drugo od treh točk). Novi 145.a člen ZPIZ-2 se v tretjem
   odstavku sklicuje na »ZPIZ-2« s kratico znotraj istega zakona.

## Česa v registru še ni

- **Prejšnja ureditev** za vsako spremenjeno določbo. Zahteva veljavna besedila desetih
  zakonov, ki še niso zajeta.
- **Deklarirani namen** ukrepov. Je v obrazložitvi predloga zakona.
- **Vsebinska primerjava s prvotnim predlogom.** Strukturna je narejena
  ([`bill-vs-adopted.md`](bill-vs-adopted.md)). Predlog (`dz-15x-232cf9f433bc-1`, 97 strani) in
  poročilo Skupnega odbora z dopolnjenim predlogom (`dz-15x-e49ceb539fc7-1`, 30 strani)
  sta skenirana brez besedilne plasti; orodja za OCR na tem računalniku ni. Tabela
  [`data/derived/source-text-layer.csv`](../data/derived/source-text-layer.csv) kaže, da
  je takih 47 od 94 zajetih PDF-jev (336 strani).
- **Finančni učinki, prizadete skupine, odvisnosti med ukrepi, zahtevnost izvedbe.**
- **Mnenja** Zakonodajno-pravne službe, Vlade, ZZZS in Fiskalnega sveta. Imajo besedilno
  plast in so naslednja na vrsti za branje.

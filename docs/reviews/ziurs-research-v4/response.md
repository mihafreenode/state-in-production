# Odziv raziskave na neodvisni pregled, različica 4

**English abstract.** The research's response to the independent review of candidate `59ae89c`. Only
[Codex](codex/README.md) reviewed this version: the owner decided on one review, so there is no Gemini
review. Codex recommended changes. It found no P1 issue and judged the version 3 corrections to hold. It
made eight new findings, five P2 and three P3.

Each finding was checked before anything was changed, against:
- the captured texts;
- page images;
- the campaign rows and their rules;
- a script, where the finding concerned a number.

All eight held. N7 held in part: the verdict changed from supported to partly, not to contradicted, for the
reason given below.

The corrections are in eight commits, `214d71c` to `bd6cbef`.

No hypothesis verdict changed. Codex judged H6 and H7 still defensible once N4 was corrected. The most
consequential corrections:
- the one-year transition in article 56 is limited to the group the article names;
- the ZZZS estimate is registered, and what rested on its supposed absence is corrected;
- file creation times are no longer read as the time the Government's opinion arrived;
- two campaign rows from a different referendum are removed, and one verdict is lowered.

## Odziv po ugotovitvah

| ugotovitev | presoja | kaj je narejeno | commit |
| --- | --- | --- | --- |
| N1 (P3) — preverjevalnik spregleda člen v seznamu sklicev | drži: 8. člen ZPZR navaja »4., 5., 6. in 7. člena«, izhod je imel le 7. člen | skupni bralnik `tools/pisrs-structure.mjs` prepozna sezname in razpone (`ARTICLE_LIST`, `articleList`, s testi); `check-amending-instructions.mjs` ju uporablja, odstavke in točke bere le pri enem členu; izhod in `structural-integrity.md` posodobljena | `214d71c` |
| N2 (P2) — enoletni prehod za preširoko skupino | drži | prehod po 56. členu velja le za delavce, ki pogoje iz četrtega odstavka 27. člena ZPIZ-2 izpolnijo do konca 2026; »brez odpravnine« je postalo »brez izrecne določbe o odpravnini«; `Q-132` ostaja odprt (precedens, sinteza, povzetek) | `1a339fe` |
| N3 (P2) — zajeta preglednica ZZZS ni obravnavana | drži | mnenje ZZZS (str. 3) in preglednica sta registrirana: 113 mio EUR za OZZ in 24 mio za OZDO, skupaj 136.946.962 EUR; poslanec je navedel 136.964.962 EUR, razlika 18.000 EUR ni pojasnjena; `Q-DOSK-KRITJE` ostaja odprt; štiri presoje v kampanji popravljene (dve podprti, ena deloma, ena v nasprotju) | `5de4cd9` |
| N4 (P2) — čas nastanka datoteke kot čas prejema | drži | navedena sta oba časa nastanka (spremni dopis 7. 5. ob 8.03, priloga 6. 5. ob 22.37) kot časa nastanka datotek; ura prejema je neznana; »največ približno uro pred sejo« je odstranjeno iz poročila, povzetka, pregleda hipotez, eseja in časovnice | `bc68699` |
| N5 (P3) — štetje vabljenih | drži, preverjeno ob sliki str. 3 | 25 alinej, 31 organizacij ali oseb; Skupni odbor DZ je pod »V vednost« in ni štet (časovnica, poročilo, esej, dogodki časovnice) | `005686f` |
| N6 (P2) — dve vrstici 4za.si iz drugega referenduma | drži: razdelek »Posvetovalni referendum ZA nižji DDV« govori o »predlagani« stopnji | vrstici izločeni; sklep, da 4za.si opisuje predlog namesto sprejetega besedila, umaknjen; zagovorniki 163 vrstic namesto 165 | `5b9a360` |
| N7 (P2) — »supported« zoži trditev o zasebnikih | drži delno | prejšnji 53.b ZZDej (`dz-1917ix-zzdejn-ul`, str. 34, ob sliki) je zaposlenim v javnih zavodih s soglasjem dovoljeval delo pri izvajalcih v mreži, tudi pri zasebnih koncesionarjih; presoja je zdaj »deloma«. »V nasprotju« po pravilu 4 ni izbrano, ker stavek opisuje ureditev 53.b, ki je veljala le za zaposlene v javnih zavodih; dobesedno branje in razlog sta zapisana v opombi | `14d0cf5` |
| N8 (P3) — tri zastarele statusne povedi | drži | `participants-objections.md`: obravnava pred glasovanjem je izkazana, pot »prek ZPIZ« je vezana na predlog, ne na sprejeti 22. člen; `constitutional-court.md`: odprt je doseg pritrdilnih mnenj, ne njihova vsebina; `bill-vs-adopted.md`: dopolnjen predlog je v primerjavi | `bd6cbef` |

## Števila po popravkih

`analysis/campaign-claims-summary.mjs` (podprto/deloma/v nasprotju/ni obravnavano):
- strani zagovornikov: 72/57/0/34, 163 vrstic;
- strani nasprotnikov: 188/103/4/85, 380 vrstic;
- klepeti zagovornikov: 200/86/1/97;
- klepeti nasprotnikov: 227/110/6/153.

Razlika od števil v pregledu pri nasprotnikih in klepetih izhaja iz popravkov N3. Števila ne merijo
poštenosti nobene strani.

## Česa ta odziv ne naredi

- Ura, ob kateri je odbor prejel mnenje Vlade, ostaja neznana. Povedala bi jo evidenca prejema DZ ali Vlada.
- Razlika 18.000 EUR med navedbo poslanca in preglednico ZZZS ni pojasnjena.
- Pravna vprašanja `Q-132` in doseg ločenih mnenj k U-I-106/26 ostajajo strokovnjakom.
- Druge vrstice kampanje niso bile ponovno pregledane zunaj tistih, ki jih ugotovitve zadevajo.
- Drugega pregleda (Gemini) za to različico ni.

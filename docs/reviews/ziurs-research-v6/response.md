# Odziv raziskave na neodvisni pregled, različica 6

**English abstract.** The research's response to the independent review of candidate `b386bb4`. Only
[Codex](codex/README.md) reviewed this version, by the owner's choice. Codex recommended changes. It found
no P1 issue and judged all corrections made after the fifth review to hold. It made seven new findings,
three P2 and four P3.

Each finding was checked before anything was changed, against:
- the page images (the Croatian Tax Administration table, the Fiscal Council analysis, the ministry's
  estimate, the adopted text and the headers of the two separate opinions);
- the essay, the architecture table and the report;
- the government inquiry model;
- the archive pages still held from the review of 2 December 2026.

All seven held. The corrections are in seven commits, `fc150c8` to `f2ce8fb`.

No hypothesis verdict changed. The most consequential corrections:
- full VAT pass-through is now called the reference assumption, not an upper bound, because the German
  evidence (126 % on average for reduced-rate goods) and parts of the Croatian table point the other way;
- the gap between the Fiscal Council's and the ministry's estimates is no longer attributed mainly to
  timing, because the first-year ranges overlap and the sources of the gap are not decomposed;
- the urgency of the temporary measures stays an open question in the essay and the architecture table.

## Odziv po ugotovitvah

| ugotovitev | presoja | kaj je narejeno | commit |
| --- | --- | --- | --- |
| N1 (P2) — popoln prenos DDV ni dokazana zgornja meja | drži: CESifo ocenjuje 126 % pri znižani stopnji (PDF str. 4); hrvaška tabela (str. 2, slika) ima tudi padce 7,00 %, 7,05 % in 9,16 % | popoln prenos je referenčna predpostavka; navedeni so 126 % in razpon hrvaških znižanj; deleži so pri trgovcih s temi izdelki; zneski v evrih se lahko zmanjšajo ali povečajo; popravljeni register, A (povzetek in telo), B (povzetek in telo), E (povzetek in H9) in README | `fc150c8` |
| N2 (P2) — časovna dinamika kot glavni razlog razlike | drži: razpon FS za prvo leto 0,7–1,4 % BDP (`fs-2026-09-analiza-ziurs`, str. 10) se prekriva z MF 0,78–0,88 % | Kračunova izjava ostane z pripisom; lasten sklep je omejen na različen časovni poudarek javnih predstavitev; navedeno prekrivanje razponov in da vzroki razlike niso razstavljeni; popravljeni register (povzetek in telo), A, B in H3 | `ee39318` |
| N3 (P2) — začasnost postane dokazana nujnost | drži: A (5. vprašanje) pravi, da nujnost DDV na energente ni presojena | esej: hiter postopek bi prišel v poštev kvečjemu, če bi odlog povzročil škodo, nujnost ni presojena; tabela arhitektur: začasni ukrepi so kandidati za preizkus nujnosti; povzetek arhitektur dopolnjen | `bf67a55` |
| N4 (P3) — primerjava regresov izpusti naklep | drži: 38. člen ZIURS (sprejeto besedilo, str. 15) ohrani celotno povračilo pri namenoma povzročeni škodi | primerjava je razdeljena po stopnji krivde ter po 86. in 87. členu ZZVZZ, z napotilom na `Q-NAMENOMA`; enako v angleškem povzetku | `c1559f0` |
| N5 (P3) — preiskava ne zajema nove dopolnitve | drži: `government-inquiry.json` U-I-181/16 in `Q-REGRES-USTAVA` ne vsebuje | uvodna izjava pove, da je dopolnitev z dne 2. 12. 2026 za zdaj le v besedilnem registru; model ni razširjen | `4cf335e` |
| N6 (P3) — datum odločbe pri ločenih mnenjih | drži: glavi nosita 17. 12. 2018 (Jadek Pensa) in 30. 11. 2018 (Pavčnik), preverjeno ob slikah | vrstice manifesta se ne spreminjajo; pravilna datuma sta v tabeli »Popravki metapodatkov« v `sources/README.md` | `26b8933` |
| N7 (P3) — 73 člankov brez preverljivega seznama | drži | zajetih je šest strani kazala arhiva, kot so bile prebrane ob pregledu (`news-rtv-arhiv-referendum-ziurs-1` do `-6`, zasebni korpus); `evidence/rtv-archive-review.csv` navaja vseh 73 člankov z datumom, načinom branja (21 v celoti, 2 delno, 50 le po naslovu) in odločitvijo; izločitve po naslovu so označene kot presoja brez branja | `f2ce8fb` |

## Česa ta odziv ne naredi

- Model `government-inquiry.json` ob odzivu ni bil razširjen z odločbo U-I-181/16. Dopolnjeno pozneje
  istega dne: dokazi, trditve, analitični sklep `P-REGRES-RAZLIKA` in vprašanje `Q-REGRES-USTAVA` so v
  modelu, izris je obnovljen.
- Razlika med ocenama Fiskalnega sveta in ministrstva ni razstavljena; za to bi bila potrebna primerjava
  modelov ali odgovor obeh ustanov.
- Nujnost začasnih ukrepov ni presojena; za to bi bila potrebna ocena škode ob odlogu.
- Za Slovenijo ni podatkov o prenosu DDV v cene.
- 50 člankov iz arhiva je izločenih le po naslovu.
- Drugega pregleda za to različico ni.

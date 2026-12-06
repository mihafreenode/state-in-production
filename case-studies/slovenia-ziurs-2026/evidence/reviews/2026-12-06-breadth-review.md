# Nasprotni pregled primerjave širine, 6. december 2026

**English abstract.** A fresh-context agent reviewed the breadth comparison of 23 adopted intervention laws
(`analysis/omnibus-breadth.mjs`, OMB05–OMB11 in `../timeline.md`) before it was committed. It reran the script,
counted amended acts by hand for seven laws without an article-1 list and checked article counts for ten laws;
no number was wrong and no finding was P1. It found that the derogation count is not comparable across laws,
that the tie with ZIUPOPDVE hid a real difference (ZIUPOPDVE's ten amended acts include three COVID-19 laws and
one amending act; ZIURS's are nine standing acts), that the selection by title and one overclaim about H6 were
understated or overstated, and that the repeal measure and the suspension of ZGos-1 were not described. All
eight findings were accepted; the corrections added two measures (standing acts amended, amending articles)
and a comparable derogation count, and changed the conclusion from "not exceptional, tied second" to "upper
half by length, second only to ZUJF in permanent change to standing acts". No hypothesis verdict changed.

Pregledovalec: agent s svežim kontekstom, brez pravice do pisanja v repozitorij. Pregledal je skript, izpeljane
tabele, OMB05–OMB10 v prvi različici ter spremembe poročila in pregleda hipotez.

## Kaj je pregled potrdil

- Skript prestane svoje preverbe; dve zaporedni izvedbi dasta enake bajte.
- Ročno štetje noveliranih aktov pri zakonih brez seznama v 1. členu: ZIUOOPE 2 (financiranje občin, lokalna
  samouprava), ZIURKOE 1 (varstvo okolja), ZDIU12, ZIUPDV, ZIUPPP, ZIUJP, ZIUFSZZ po 0; vse se ujema.
- Zadnji lastni člen se ujema pri ZIUOOPE 85, ZIURKOE 19, ZIUPDV 51, ZIUPPP 19, ZIUJP 16, ZIUFSZZ 24, ZUJF 251,
  ZIUOPZP 173, ZIUPOPDVE 133 in ZIURS 63.
- Odstopi s sklicem pri ZDIU12 (8), ZIUJP (3) in ZIUPPP (1) se ujemajo.

## Ugotovitve in odziv

| # | Resnost | Ugotovitev | Odziv |
|---|---|---|---|
| 1 | P2 | Štetje odstopov s sklicem (`derogated`) med zakoni ni primerljivo; po surovem številu »ne glede na« je ZIURS v sredini, ne v zgornji polovici. | Sprejeto. Dodan stolpec `notwithstanding` (ZIURS 10, mediana 11, dvanajst zakonov več); `derogated` je označen kot neprimerljiv; rang odstopov je odstranjen iz poročila in pregleda hipotez (OMB09). |
| 2 | P2 | Začasna neuporaba celotnega ZGos-1 in obuditev prejšnjega zakona (42. člen ZIURS) ni zajeta v nobeni meri. | Sprejeto. Zapisano v meji OMB09 in v glavi skripta. |
| 3 | P2 | Stolpec `repealed` zgreši razveljavitve, zapisane pred sklicem. | Sprejeto. Zaznava zdaj gleda na obe strani sklica; stolpec ostaja zunaj sklepov, meja je v glavi skripta. |
| 4 | P2 | Izenačenost z ZIUPOPDVE skrije razliko: tam so trije od desetih aktov protikoronski zakoni in ena novela, ZIURS spreminja devet stalnih zakonov; po deležu novelirnih členov se zakona močno razlikujeta. | Sprejeto. Dodana stolpca `amended_standing` (ZIURS 9, ZUJF 38, ZIUPOPDVE 6) in `amending_articles` (ZIURS 37 od 63, ZIUPOPDVE 21 od 133, ZUJF 128), z ročno preverjenima razponoma 2.–38. in 2.–22. kot preverbo v skriptu. Sklep je spremenjen: ZIURS je po trajnem spreminjanju stalnih zakonov drugi, za ZUJF (OMB07, OMB08, OMB10). |
| 5 | P2 | »Tveganj ZIURS ni mogoče pripisati izjemnemu obsegu« iz štetja ne sledi; ZUJF in zakoni iz leta 2020 so krizni zakoni. | Sprejeto. Besedilo v pregledu hipotez: obseg po številu aktov ni brez primere, tveganj H6 primerjava ne presoja; krizna narava precedensov je izrecno navedena (OMB10, OMB11). |
| 6 | P2 | Pristranskost izbora po naslovu je v sklepih premalo poudarjena. | Sprejeto. Izbor je naveden v uvodu razdelka, v OMB10, v poročilu in v glavi skripta; rangi veljajo le za ta izbor. |
| 7 | P3 | »Akti« vključujejo tudi uredbe in kolektivno pogodbo; »sredina zgornje polovice« ne velja za odstope; bližina 9 in 8 za ZIURS. | Sprejeto: »predpisi« v OMB05, odstopi opisani ločeno. Bližina ZIUOPDVE (9) in ZIUZDS (8) je razvidna iz OMB07. |
| 8 | P3 | Detektor je preverjen le s seznami iz 1. člena. | Sprejeto. Ročno štetje sedmih zakonov je zapisano v OMB06. |

## Kaj ni bilo storjeno

- Omnibus zakoni z drugačnim naslovom niso dodani; vrzel ostaja zapisana v pregledu hipotez.
- Mera heterogenosti področij in odvisnosti ni izdelana; ločnica »stalni / interventni zakon« je izpeljana iz imena.
- Novelirni členi so šteti po začetku člena, ne po obsegu navodil.

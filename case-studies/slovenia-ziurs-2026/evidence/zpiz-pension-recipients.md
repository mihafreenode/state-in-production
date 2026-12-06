# Prejemniki dela starostne pokojnine marca 2026

**English abstract.** A workbook attached to the ZPIZ council papers records 22,333
recipients of part of an old-age pension in March 2026: 7,355 in the public sector
and 14,978 in the private sector. Counts reconcile across the count tables in the
six-sheet workbook. The workbook
provides grouped counts and mean payments, not individual benefits or a full
benefit distribution. Small differences between sector means and count-weighted
benefit-type means remain unexplained. This snapshot cannot reproduce ZPIZ's
EUR 240 million annual estimate: the original response explicitly uses the 2026
financial plan and also includes partial and increased partial pensions, beyond
the population separately identified here. No forecast or hypothesis verdict is
inferred from the snapshot.

## Vir, obseg in preverjanje

Vir je `zpiz-council-20260507-bundle`, član arhiva
`2_7_1 Podatki uživalcev dela starostne pokojnine_marec2026.xlsx`.
SHA256 člana je
`b9ecc4e0edd3c3cc9081edea1c632cc8d9e4b7631b66037462b21fc67c7a7984`.
Arhiv in izluščeni član ostajata lokalna. Za oznako `XLSX` v registru spodaj velja
ta član, za `odziv` pa član istega arhiva
`2_7_0 Predlog Zakona o interventnih ukrepih za razvoj Slovenije - odziv ZPIZ-a SZ.docx.pdf`,
SHA256 `5c88a4f7ed27647e68289e731911c0b87c4efb4491052aa70b2f824f604d7690`.

`analysis/zpiz-pension-recipients-check.mjs` preveri zgoščeni vrednosti arhiva in
preglednice ter iz shranjenih vrednosti ponovi 24 uskladitev števila oseb. Formul
ali makrov izvirnika ne izvaja. Podrobni izvedeni rezultati so lokalni v
`data/local/zpiz-pension-recipients-check.json`. Datum podatkov je marec 2026;
datum seje oziroma zajema ni opazovano obdobje.

## Register podrobnih ugotovitev

Vsaka vrstica ima eno vrsto trditve. Vrednosti pomenijo izplačevani **del**
starostne pokojnine, ne celotne pokojnine, skupnega osebnega dohodka ali plače.
Celotne tabele dejavnosti in drugi izpeljani podatki niso ponovno objavljeni.

| ID | Vrsta | Ugotovitev | Natančni lokator in meja |
| --- | --- | --- | --- |
| ZPIZ-MAR-COUNT | empirična ugotovitev | Skupaj 22.333 prejemnikov, 7.355 v javnem in 14.978 v zasebnem sektorju. | XLSX `ŠTEVILO PO SEKTORJU!B8:F8`; seštevki se ujemajo z listi spola, zavarovalne podlage in dejavnosti. Mesečno stanje, ne povprečna letna populacija. |
| ZPIZ-MAR-SHARE | rezultat modela | Javni sektor pomeni 32,93 %, zasebni 67,07 % evidentiranih prejemnikov. | Skript iz iste vrstice; ujema se z `C8` in `E8`. Delež med prejemniki, ne delež med vsemi zaposlenimi posameznega sektorja. |
| ZPIZ-MAR-TYPE40 | empirična ugotovitev | 17.520 prejema 40-odstotni del; ločeno je 14 prejemnikov njegovega sorazmernega dela. | XLSX `ŠTEVILO PO SEKTORJU!A4:F5`. Ne seštevati ponovno z drugo tabelo na istem listu, ki ponavlja iste osebe z drugačnimi imenovalci deležev. |
| ZPIZ-MAR-TYPE20 | empirična ugotovitev | 4.797 prejema 20-odstotni del; ločeno sta dva prejemnika njegovega sorazmernega dela. | XLSX `ŠTEVILO PO SEKTORJU!A6:F7`. Ista populacija kot v skupnem seštevku. |
| ZPIZ-MAR-GROSS | empirična ugotovitev | Povprečni bruto izplačani del je 517,64 EUR v javnem in 421,56 EUR v zasebnem sektorju. | XLSX `ZNESKI PO SEKTORJU!A2:C4`; zaokroženo iz shranjene natančnosti. Brez porazdelitve zneskov ali individualnih osnov. |
| ZPIZ-MAR-NET | empirična ugotovitev | Povprečni neto izplačani del je 458,78 EUR v javnem in 374,73 EUR v zasebnem sektorju. | XLSX `ZNESKI PO SEKTORJU!A7:C7`. Razlike bruto/neto ne razlagamo kot eno samo dajatev. |
| ZPIZ-MAR-MEANS | empirična ugotovitev | Bruto povprečji 40-odstotne skupine sta 570,11 in 472,05 EUR; 20-odstotne skupine 315,55 in 242,74 EUR, v zaporedju javni/zasebni. | XLSX `ZNESKI PO SEKTORJU!A5:C6`. Oznaki skupin vključujeta sorazmerni del; deljenje povprečij z 0,4 oziroma 0,2 ne daje preverjene povprečne polne pokojnine. |
| ZPIZ-MAR-SEX | empirična ugotovitev | Evidentiranih je 12.433 moških in 9.900 žensk. | XLSX `ŠTEVILO PO SPOLU!B9:D9`; seštevek se ujema s skupno populacijo. Ne dokazuje razlik v upravičenosti ali vedenjskih odzivih. |
| ZPIZ-MAR-AGE | empirična ugotovitev | Skupna povprečna starost je 63,06 leta. | XLSX `ŠTEVILO PO STAROSTI!D9`, naslov `A1`; kljub imenu lista gre za povprečne starosti, ne frekvenčno starostno porazdelitev. |
| ZPIZ-MAR-BASIS | empirična ugotovitev | 20.104 je zaposlenih pri pravnih osebah, 1.582 zasebnikov in 423 zaposlenih pri zasebnikih. | XLSX `ŠTEVILO PO ZAV.PODL.!A5:F7`; ostale kategorije se ohranijo v izvirniku in uskladitvi. Celotne populacije zato ni pravilno enačiti samo z zaposlenimi pri pravnih osebah. |
| ZPIZ-MAR-8090100 | empirična ugotovitev | Po zavarovalni razvrstitvi je v skupini 80/90/100 evidentiranih 41 oseb. | XLSX `ŠTEVILO PO ZAV.PODL.!A9:F9` in opomba `A12`. To ni isto število kot 16 prejemnikov sorazmernega dela po vrsti prejemka; enakosti kategorij vir ne določa. |
| ZPIZ-MAR-ACTIVITY | empirična ugotovitev | Največje tri prikazane dejavnosti so javna uprava/obramba/obvezna socialna varnost, izobraževanje in zdravstvo: 2.343, 2.333 in 1.976 oseb. | XLSX `ŠTEVILO PO DEJAVNOSTI!A3:D5`; seštevanje vseh podatkovnih vrstic 3–84 se ujema z vrstico 85. Dejavnost delodajalca ni poklic posameznika. |
| ZPIZ-MAR-RESIDUAL | lastna analitična ugotovitev | S številom prejemnikov tehtani povprečji po vrsti prejemka ne reproducirata povsem objavljenih sektorskih povprečij. | Skript iz `ŠTEVILO PO SEKTORJU!B4:E7` in `ZNESKI PO SEKTORJU!B4:C9`: bruto razliki približno 0,11 in 0,19 EUR, neto 0,10 in 0,16 EUR. Razlika ostane pri polni shranjeni natančnosti. Imenovalec ali časovni/plačilni obseg nista pojasnjena; to ni dokaz napačnega posameznega zneska. |
| ZPIZ-MAR-240-SOURCE | preverjeno dejstvo | Odziv ZPIZ oceno približno 240 mio EUR dodatnih letnih odhodkov veže na sredstva finančnega načrta 2026 ter vključuje tudi delne in povečane delne pokojnine. | Odziv, PDF str. 2, odstavek o dvojnem statusu, preverjen na sliki. Trditev dokumentira podlago avtorjeve ocene; ne potrjuje njene napovedne točnosti. |
| ZPIZ-MAR-NOTFORECAST | lastna analitična ugotovitev | Marčevska preglednica sama ne omogoča reprodukcije ocene 240 mio EUR. | Primerjava naslova in vrst prejemkov v XLSX z odzivom str. 2. Manjkajo zneski finančnega načrta za širšo populacijo, letni časovni profil, polne individualne osnove in prehodne predpostavke. |

## Kaj se iz tega ne da izračunati

Sorazmerni del 40- oziroma 20-odstotnega izplačila, ki ga pojasnjuje opomba o
ukrepu 80/90/100, ni samodejno ista kategorija kot pravica do delne ali povečane
delne pokojnine v finančni oceni. Prav tako marčevskega izplačila ni mogoče brez
dodatnih predpostavk pomnožiti z dvanajst in razglasiti za finančni načrt.

Preglednica daje uporabno osnovo za opis velikosti in sestave ene skupine
prejemnikov. Za povezavo z oceno 240 milijonov bi ZPIZ moral posredovati
izračunsko povezavo do finančnega načrta 2026 in pojasniti imenovalce povprečnih
izplačil. Novega zneska letnega stroška iz teh povprečij zato ne postavljamo.

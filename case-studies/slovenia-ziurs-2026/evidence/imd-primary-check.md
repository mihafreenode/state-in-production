# IMD 2026: preveritev slovenskega ranga in pomena kazalnika

**Dopolnitev 5. decembra:** spodnja prvotna vrzel glede ranga je zaprta z razširjenim profilom. Vir `imd-wcy-slovenia-extended-2026`, IMD, *Slovenia: World Competitiveness Yearbook 2026*, sha256 `d82a9cb9f557039b1b5939fa48ece833f05a814c5e60feea644fb7d11523ce06`, je pridobljen prek `imd-wcy-profiles-index-20261205`. Stran 15 je preverjena ob sliki PDF (Poppler 26.09.0-0); izvirnik in izpeljave ostanejo lokalni.

| ID | Vrsta | Lokator | Kaj dokazuje | Omejitev |
|---|---|---|---|---|
| IMD-10 | empirical finding | razširjeni profil, str. 15, vrstica 3.2.23 [S], Value/Avg/Rank/leto | Privlačnost okolja za tuje visoko usposobljene kadre: vrednost 2,62, povprečje 5,66, rang 68, leto 2026. | Anketna presoja, ne migracijski tok ali učinek davkov. Skupni nabor 70 je potrjen v IMD-01; veljavna pokritost posamezne postavke ni navedena. |
| IMD-11 | own analytical conclusion | IMD-07, IMD-10, Q-IMD-68 | Vrzel glede objavljenega ranga je zaprta; Q-IMD-68 ostane odprt samo za pokritost odgovorov. | Zajeta digitalna profila sta druga publikacija in nista dokaz za WCY. |

**English abstract.** The captured IMD World Competitiveness Booklet 2026 confirms Slovenia's
overall rank of 49 among 70 economies. Its retrospective series places Slovenia 38th in 2022,
so the stated eleven-place decline is arithmetically correct. This resolves the numerical part
of LinkedIn record LI-B03, not an attribution of the change to particular policies or a measure
of absolute economic deterioration. The booklet identifies Foreign highly-skilled personnel
as a survey assessment of the business environment's attractiveness. The extended profile now confirms rank 68 and value 2.62 for 2026; item-specific response coverage remains unspecified. The broader labour-market
sub-factor cannot substitute for that indicator.

## Obseg in izvor

Primarni vir `imd-wcy-booklet-2026`, **IMD World Competitiveness Booklet 2026**, IMD World
Competitiveness Center, zajet 5. 12. 2026; sha256
`75c1af29dd7699148923bc325d2c9e40cb6bf38413315edbbb02e42cbc3e0de9`.
Izvirni PDF in izvleček besedila ostaneta lokalna. To je kratek izvirni analitični register,
ne prepis tabel ali celotne publikacije.

Pregledane so skupna razvrstitev, metodologija, petletna preglednica, slovenski profil in
definicija relevantnega kazalnika. Vsi spodaj uporabljeni podatki in lokatorji so bili preverjeni
ob slikah strani, izrisanih s Popplerjem 26.09.0-0. Številke strani PDF so enake natisnjenim
številkam strani. Besedilo je služilo iskanju; ni samostojen vir. Celotna knjiga in izvirna
anketna mikropodatkovna zbirka nista predmet tega pregleda.

| ID | Vrsta | Lokator v `imd-wcy-booklet-2026` | Kaj dokazuje | Omejitev |
|---|---|---|---|---|
| IMD-01 | verified fact | str. 66, pojasnilo k 2026 Overall Results; str. 67, Slovenija; str. 147, zgornji graf | Skupna razvrstitev za 2026 zajema 70 gospodarstev; Slovenija je 49. | Gospodarstva v tej zbirki niso vsa gospodarstva sveta. Rang ni absolutna meritev produktivnosti ali blaginje. |
| IMD-02 | verified fact | str. 84, Factor Rankings: Five-year Overview, Slovenija, stolpci Overall; ponovljeno na str. 147 | IMD za Slovenijo navaja zaporedje rangov 38, 42, 46, 46, 49 za leta 2022–2026. | To je retrospektivna serija v izdaji 2026; posamezne izvirne letne izdaje niso bile zajete in primerjane. |
| IMD-03 | own analytical conclusion | IMD-02, razlika zadnjega in prvega ranga | Premik od 38 do 49 pomeni padec za 11 mest. | Preverjeno z izračunom iz izluščene, ob sliki preverjene vrstice: 49 − 38 = 11. Ne gre za odstotni padec konkurenčnosti ali za ugotovljeno vzročno posledico davkov. |
| IMD-04 | verified fact | str. 67, zadnji stolpec pri Sloveniji; str. 66, razlaga stolpca | IMD v skupni tabeli kaže padec za 3 mesta glede na prejšnje leto. | Razlikovati enoletno spremembo od petletnega primerjalnega obdobja; obe številki sta skladni s serijo IMD-02. |
| IMD-05 | verified fact | str. 68, Methodology, spodnja polovica | Skupna razvrstitev združuje statistične in anketne kriterije; navedeni uteži sta dve tretjini in ena tretjina. | Anketna sestavina je zaznava, ne neposredno opazovana količina. Ozadni kriteriji po istem pojasnilu niso vključeni v izračun skupnega ranga. |
| IMD-06 | verified fact | str. 68, Methodology, štirje dejavniki in poddejavniki | Metodologija razporeja kriterije med štiri dejavnike in 20 poddejavnikov; vsak poddejavnik ima 5-odstotno utež. | Enaka utež poddejavnikov ne pomeni enakega števila kriterijev ali enake uteži vsakega posameznega kazalnika. |
| IMD-07 | verified fact | str. 166, Factor III: Business Efficiency, 3.2 Labor Market, vrstica 3.2.23; legenda [S] | Foreign highly-skilled personnel je označen kot anketni podatek; presoja privlačnost poslovnega okolja za tuje visoko usposobljene kadre. | Ne šteje priselitev, izselitev, delovnih dovoljenj ali diplom. Sam podatek ne identificira učinka prispevne kapice. |
| IMD-08 | verified fact | str. 147, Competitiveness Landscape, Labor Market | Slovenski profil navaja 67. mesto za širši poddejavnik trga dela. | To ni rang posameznega kazalnika 3.2.23; ne potrjuje in ne ovrže njegovega domnevnega 68. mesta. |
| Q-IMD-68 | open question (prvotno stanje; zoženo z IMD-10) | str. 147 in 166; primerjava z `razvojnik-housing-migration.md`, S01 | V pregledanem slovenskem profilu in seznamu definicij ni slovenske vrednosti oziroma ranga 68/70 za kazalnik 3.2.23. | Potrebna je IMD-jeva tabela po kazalniku za ustrezno leto z rangom, vrednostjo in dejansko pokritostjo odgovorov. Splošna pokritost 70 gospodarstev ne potrdi sama imenovalca vsake anketne vrstice. |
| IMD-09 | own analytical conclusion | str. 84, večletna preglednica z manjkajočimi vnosi za nekatere države; IMD-01–07 | Padec ranga dokazuje slabši relativni vrstni red v objavljenih razvrstitvah, ne samostojne razčlenitve vzrokov. | Nabor gospodarstev ni skozi vsa leta enak. Za sklep o absolutnem razvoju in vzrokih so potrebne primerljive osnovne vrednosti, nespremenjena pokritost ter ločena analiza; nobena od teh zahtev ni izpolnjena zgolj z odštevanjem rangov. |

## Posledice za obstoječi trditvi

**LI-B03** v [`linkedin-trebusak-bandelj.md`](linkedin-trebusak-bandelj.md): številčni del
49/70 in padec za 11 mest je zdaj primarno potrjen z IMD-01–03. Opozorilo glede relativnega ranga
ostaja. Trditve o razlogih za padec niso s tem potrjene; zlasti ne pripis davkom, birokraciji,
sodstvu ali določeni vladi brez ločene analize.

**S01** v [`razvojnik-housing-migration.md`](razvojnik-housing-migration.md): anketna narava in
predmet kazalnika sta zdaj preverjena z IMD-07. Objavljeni rang 68 je zdaj potrjen z IMD-10; odprta ostaja pokritost odgovorov.
Prvotni pregled knjižice številke ni razrešil; dopolnitev jo potrdi. Razširjena tabela zdaj potrdi letnik in rang; za pokritost odgovorov je potrebno pojasnilo IMD.

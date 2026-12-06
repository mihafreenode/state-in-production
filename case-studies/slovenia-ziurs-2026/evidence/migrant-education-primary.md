# Izobrazba priseljencev: preverjanje primarnega poročila CReAM

**Stanje: 5. 12. 2026.** Nadaljevanje zapisa `S02` v
[`razvojnik-housing-migration.md`](razvojnik-housing-migration.md). Namen je preveriti,
komu pripadata navedena deleža in kaj primerjava pove o priseljevanju. Tveganje je
zamenjava države rojstva z državljanstvom, izobrazbene strukture prebivalstva s tokom
novih prihodov ter izbranih držav z vsemi članicami EU.

Pregledana sta zajeto poročilo `rfberlin-education-report-202605`, *Immigrant
Educational Attainment in the European Union: Origin, Gender and Cross-Country
Differences* (Christian Dustmann, Tommaso Frattini, Camilla Piovesan), in njegova
predstavitvena stran `rfberlin-education-landing-20261205`. Stran publikacijo označi
kot *No. 4/26 – May 2026*. To je primarni vir za izračune avtorjev poročila; osnovna
Eurostatova zbirka v prvem pregledu ni bila samostojno reproducirana (ponovljeno pozneje, ME15–ME19). Izvirnika in njune
izpeljave ostanejo v lokalnem korpusu skladno z registrom pravic.

## Atomski register

V spodnjih zapisih `RF` pomeni `rfberlin-education-report-202605`, `R` pa
`razvojnik-skilled-migration-20260707`. Strani so tiskane in hkrati zaporedne strani
PDF. Vrednosti in definicije na straneh 2, 11, 22 in 23 so preverjene ob slikah strani;
besedilna izpeljava je bila le pomoč pri iskanju.

| ID | Vrsta | Trditev oziroma ugotovitev | Vir, natančno mesto in meja |
|---|---|---|---|
| ME01 | verified fact | Poročilo razvršča priseljence po državi rojstva, ne po državljanstvu. | RF, str. 22, *Definition of Foreign-Born Population*: oseba prebiva v drugi državi od države rojstva; ločeni sta rojstvo v drugi članici EU in rojstvo zunaj EU. Str. 2, zadnji odstavek, definicijo ponovi ne glede na razlog priselitve. Ne gre za razvrstitev po sedanjem potnem listu. |
| ME02 | verified fact | Izobrazbeni kazalniki zajemajo prebivalce, stare 25–64 let. | RF, str. 22, *Education Categories*, zadnja stavka; str. 23, opomba pod Tabelo A.1. Ne zajemajo vseh starosti in niso omejeni na zaposlene ali posamezne poklice. |
| ME03 | verified fact | Terciarna izobrazba v poročilu pomeni ravni ISCED 2011 od 5 do 8. | RF, str. 22, *Education Categories*. Formalna stopnja izobrazbe ni neposredna mera poklica, plače, produktivnosti ali vseh oblik strokovne usposobljenosti. |
| ME04 | verified fact | Primerjani presečni rezultati se nanašajo na leto 2025, poročilo pa je objavljeno leta 2026. | RF, str. 2, odstavki o stanju leta 2025; str. 11, okvir o Irski; str. 22, izbirni kriterij za države. Predstavitvena stran, oznaka *No. 4/26 – May 2026*. Leto objave ni leto vseh novih prihodov. |
| ME05 | empirical finding | Poročilo za Slovenijo navaja terciarno izobrazbo pri 38,6 % doma rojenih, 34,8 % priseljencev, rojenih v drugi članici EU, in 13,5 % priseljencev, rojenih zunaj EU. | RF, str. 23, Tabela A.1, vrstica *Slovenia* in glave stolpcev; starost in definicije po ME01–ME03. Potrjeni so objavljeni rezultati poročila, ne neodvisna ponovitev iz osnovnih podatkov. |
| ME06 | empirical finding | Za agregat EU27 poročilo navaja ustrezne deleže 37,7 %, 36,0 % in 32,6 %. | RF, str. 23, Tabela A.1, vrstica *EU average*; opomba jo opredeli kot Eurostatov agregat EU27. To ni povprečje samo izbranih držav niti delež tujih državljanov. |
| ME07 | empirical finding | Poročilo za Slovenijo navede negativno razliko 25,1 odstotne točke med zunaj EU rojenimi priseljenci in doma rojenimi. | RF, str. 11, drugi odstavek, ki Slovenijo postavi na začetek seznama največjih negativnih razlik. Enota je odstotna točka; to ni relativno znižanje za 25,1 %. Razvrstitev je treba brati z omejitvijo ME08. |
| ME08 | verified fact | Primerjave posameznih držav v poročilu niso popoln seznam članic EU. | RF, str. 22, *Included Countries*: izbere države, v katerih v tujini rojeni predstavljajo najmanj 10 % prebivalstva leta 2025; str. 23, opomba pod tabelo ponovi kriterij. Agregat EU27 je širši od tega izbora. |
| ME09 | verified fact | Besedilni seznam zajetih držav in Tabela A.1 sta neusklajena glede Portugalske. | RF, str. 22, *Included Countries* navaja vzorec 20 držav in Portugalske ne našteje; str. 23 jo Tabela A.1 vsebuje. Izvirnika ne popravljamo. To ne spremeni odčitanih slovenskih vrednosti, preprečuje pa nekritično prevzemanje navedbe o velikosti vzorca. |
| ME10 | verified fact | Avtorji poročila kot osnovo Tabele A.1 navedejo Eurostatovo zbirko `lfsa_ergaedcob`, preneseno 22. aprila 2026. | RF, str. 23, vrstica vira pod tabelo. V tem koraku niso preverjeni izbor dimenzij, uteži, obravnava manjkajočih vrednosti in poznejše revizije osnovne zbirke. |
| ME11 | own analytical conclusion | Naslov Razvojnikovega razdelka o tujih državljanih ne ohrani populacije primarnega poročila. | R, naslov *Delež terciarno izobraženih tujih državljanov je v Sloveniji bistveno nižji kot v povprečju EU*, v primerjavi z ME01 in ME05. Številki 38,6 in 13,5 se ujemata s poročilom, toda tega ujemanja ni mogoče prenesti na državljanstvo. |
| ME12 | own analytical conclusion | Navedba Razvojnika o največji negativni razliki v celotni EU presega prikazano primerjavo; zapis razlike v odstotkih uporablja napačno enoto. | R, prvi odstavek istega razdelka; RF, str. 11 in 22 (ME07–ME08). Podprta je navedba največje negativne razlike v obravnavanem izboru, ne dokazana razvrstitev vseh članic. Podprta velikost je 25,1 odstotne točke. |
| ME13 | own analytical conclusion | Izobrazbena struktura prebivalcev leta 2025 ne meri strukture novih prihodov leta 2026. | ME01–ME05: poročilo opredeli prebivalce po rojstvu, ne kohorte po letu prihoda. Zato podatek ni neposreden dokaz, koliko visoko izobraženih Slovenija trenutno pridobiva ali izgublja. Ne trdimo, da je Razvojnik izrecno navedel tok za leto 2026; omejitev preprečuje takšno nadaljnjo uporabo njegovega besedila. |
| ME14 | own analytical conclusion | Ta primerjava sama ne identificira učinka obdavčitve ali kapice ZIURS na selitve kadrov. | RF, obseg izobrazbenih primerjav in definicije str. 2 ter 22; R, povezava z nadaljnjo razpravo o razvojni politiki. Opis razlike med skupinami ne loči vzrokov izbire države, izobrazbe pred prihodom in po njem, ponovnih odhodov ali različnih migracijskih poti. Za vzročno presojo je potreben drug raziskovalni načrt. |

## Kaj se pri S02 razreši

Zajeti primarni vir potrdi slovenski številki in opredeli njun imenovalec. Primerjava
govori o izobrazbeni strukturi prebivalcev po državi rojstva v referenčnem letu,
ne o državljanstvu ali samo o najnovejših priseljencih. Poleg tega je treba ohraniti
razliko med odstotki in odstotnimi točkami ter med agregatom EU27 in izborom držav.
To dopolnjuje S02; ne spreminja hipotez raziskave o učinkih ZIURS.

## Kaj ostaja odprto

- **Različica podatkov:** slovenske številke so ponovljene iz Eurostata (ME15–ME19), aprilska
  različica 2026, ki jo navaja poročilo, pa ni rekonstruirana. Morebitno neskladje z
  današnjo zbirko samo po sebi ne dokazuje napake starejšega izračuna.
- **Obseg izbora držav:** avtorji poročila lahko pojasnijo neskladje med seznamom in
  tabelo (ME09). Za trditev o vseh članicah so potrebni ustrezni podatki tudi za države,
  ki jih poročilo v primerjavo ni vključilo.
- **Tokovi in vzroki:** za nove prihode/odhode so potrebne kohorte po letu selitve,
  izobrazbi, starosti in razlogu prihoda; za učinek davkov primerljiva vzročna študija.
  Iz tega pregleda ne izpeljujemo davčne elastičnosti, učinka kapice ali presoje IMD.

## Neposredna ponovitev iz Eurostata, 5. december 2026

Naknadno sta zajeti dve zbirki. Prva preverja navedeni podatkovni izvor, druga
omogoča neodvisno ponovitev izobrazbenega kazalnika. Prejšnja omejitev, da osnovni
podatki še niso preverjeni, se s tem zoži; aprilska različica ni rekonstruirana.

| ID | Vrsta | Ugotovitev | Natančni lokator in meja |
| --- | --- | --- | --- |
| ME15 | verified fact | Koda `lfsa_ergaedcob`, navedena pod tabelo poročila, označuje stopnje zaposlenosti po izobrazbi in rojstvu. | `eurostat-migrant-employment-definition-20261205`, JSON `label`, `extension.id`, dimenzije. To ni delež terciarno izobraženih v populaciji; navedena koda zato sama ne omogoča deklarirane ponovitve tabele. |
| ME16 | empirical finding | Zbirka `edat_lfs_9912` neposredno objavlja slovenske deleže 38,6 %, 34,8 % in 13,5 %. | `eurostat-migrant-attainment-2025`, freq=A, unit=PC, sex=T, isced11=ED5-8, age=Y25-64, geo=SI, time=2025; c_birth=NAT/EU27_2020_FOR/NEU27_2020_FOR, indeksi 139/25/63. Vsi trije so brez pripete oznake zanesljivosti. Zbirka meri prebivalstvo v zasebnih gospodinjstvih. |
| ME17 | own analytical conclusion | Primarne številke neodvisno ponovijo slovensko vrstico poročila, kljub napačni navedbi kode zbirke. | ME15–ME16; `analysis/migrant-attainment-check.mjs`, `slovenia` in `sloveniaEUBorn`. To ne dokazuje, katero datoteko so avtorji dejansko uporabili; njihova koda ali pojasnilo bi razrešila izvorno sled. |
| ME18 | own analytical conclusion | Slovenija ima največjo negativno razliko med zunaj EU rojenimi in doma rojenimi med 26 članicami z obema podatkoma v zajemu. | Isti skript, `ordered`, `available`, `missing`; razlika −25,1 odstotne točke, Malta brez primerljive dvojice. S tem je primerjava širša od izbora poročila, vendar še ni popolna primerjava vseh članic ali test statistične značilnosti razlik. |
| ME19 | verified fact | Zajeta različica podatkov je posodobljena 30. 10. 2026, poročilo pa navaja prenos 22. 4. 2026. | JSON `updated` v ME16 in ME10. Ujemanje slovenskih številk ne dokazuje nespremenjenosti vseh drugih opazovanj med različicama. |
| ME20 | empirical finding | Za Malto, ki v zajetem Eurostatovem izvozu nima primerljive dvojice, poročilo navaja 33,0 % terciarno izobraženih med doma rojenimi in 40,5 % med zunaj EU rojenimi; Malta torej v različici poročila ni imela negativne razlike. | `rfberlin-education-report-202605`, str. 23, Table A.1, vrstica Malta; preverjeno ob sliki strani. Druga različica podatkov (prenos 22. 4. 2026) in koda zbirke, ki jo ME15 označi kot napačno navedeno; vrzel ME18 zoži, ne zapre. Dodano po osmem pregledu (Fable N11). |

Skript bere hash-preverjeni JSON brez omrežja, izbira celice po dimenzijah,
ohrani manjkajoče vrednosti in oznake ter računa razlike. Celoten izhod ostane
v `data/local/migrant-attainment-check.json`. Pogoji interpretacije ostanejo:
rojstvo ni državljanstvo, stanje ni migracijski tok in opisna razlika ni vzročni
učinek davčne politike. ME12 ostane presoja obsega prvotnega poročila; ME18
je nova, širša preverba, ne retroaktivna sprememba vzorca poročila.

**English update.** Direct Eurostat attainment data reproduce all three Slovenian
figures. The report's cited dataset code instead identifies employment rates.
Slovenia has the most negative point-estimate gap among the 26 EU members with
both observations in the captured vintage; Malta is missing (the report's own April table shows Malta with a higher share among non-EU-born than among native-born residents, ME20). This is not a full
27-country ranking, a significance test or evidence of tax-induced migration.

## English abstract (report reading)

The captured CReAM report confirms Slovenia's reported tertiary-attainment shares of
38.6% for native-born residents and 13.5% for non-EU-born residents. Its population is
aged 25–64 and the reference year is 2025. The grouping is by country of birth, not
citizenship, and describes resident populations rather than new arrivals in 2026.
The reported gap is 25.1 percentage points. The report restricts its country comparisons
while using an EU27 aggregate, so its ranking does not establish a ranking of every EU
member. Its country list also omits Portugal although the appendix table includes it.
The relevant PDF pages were checked visually. Direct Eurostat attainment data (`edat_lfs_9912`)
later reproduced the three Slovenian figures (ME15–ME19); the April 2026 vintage the report
cites was not reconstructed, and these descriptive results do not identify a tax
effect on migration or an effect of ZIURS.

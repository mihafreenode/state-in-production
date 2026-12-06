# Delov osebni kalkulator: račun in upravičenost

**English abstract.** The publicly embedded calculator accompanying Delo's 3 December
2026 article was captured and inspected statically. Thirty atomic records distinguish
arithmetic from eligibility: 18 supported, eight partly supported, one contradicted
and three not addressed. The contradiction is a landlord-family checkbox used for
tenant-based rental relief. Automatic exit from lump-sum taxation above one year's
revenue was contradicted until rule 4 was sharpened after independent review v8 (Fable
N4); it is now partly supported, because the threshold is right and only the two-year
averaging condition is misstated, as in the opponents' "must leave at 120,000". Pension savings use a gross input although government
guidance specifies net pension. Independent offline reconstruction checks numerical
boundaries; no publisher code or browser session was executed. These findings do not
change the study's hypothesis verdicts.

## Obseg in sled

Pregled obravnava vdelani kalkulator, na katerega neposredno kaže javni članek
Barbare Hočevar z dne 3. decembra 2026 ob 18.00
(`news-delo-2026-12-03-calculator`). Zajeti `delo-calculator-20261204` vsebuje
izračun in besedila v eni datoteki HTML; zunanja pisava ni del računskega postopka.
Ni bilo obhoda naročniškega dostopa. Celotni zajem in njegovi izvedeni podatki
ostajajo lokalni; javni register vsebuje kratke navedke in lastno presojo.

Vseh 30 zapisov je v `commentary-claims.csv` pod tem identifikatorjem vira.
Lokatorji ločijo polja, posamezne veje `items()`, seštevanje `result()` in opis
metode. Ocene veljajo za konkretne trditve, ne za članek kot celoto. Pogoji in
meje so v opombah vsakega zapisa; pravne primerjave se opirajo na slikovno
preverjene člene v `change-manifest.csv`.

## Kaj se izgubi med pravilnim računom in osebnim rezultatom

Pri normirancu kalkulator iz enega letnega prihodka nad 150.000 EUR sklepa na
izgubo statusa. Pravilo obveznega izstopa uporablja povprečje dveh let, vstopno
pravilo pa prihodke preteklega leta. Reproducirani protiprimer v skriptu pokaže,
zakaj enoletni presežek sam ne zadostuje. Poleg tega splošno polje za normiranca
uporabi lestvico polnega zavarovanja brez preverjanja zavarovalnega pogoja;
popoldanski normiranec ima drugačno lestvico (2. in 3. člen ZIURS). Trditev je bila »v nasprotju«; po
izostrenem pravilu 4 (neodvisni pregled v8, Fable N4) je »deloma«: prag drži, napačno je naveden le pogoj
povprečja, kar sklepa ne obrne (enako kot nasprotnikova »pri 120.000 € letnega dohodka«). Potrditveno polje
za mlado družino ostaja »v nasprotju«, ker je pogoj vezan na napačno osebo in obrne rezultat. Skupaj: 18
podprtih, osem deloma, eden v nasprotju, trije ni obravnavano.

Pri najemnini je pravilno zahtevana davčna osnova po stroških. Potrditveno polje
pa lastnika sprašuje, ali je njegova družina mlada, in na tej podlagi uporabi
5-odstotno stopnjo. Četrti člen pogoje veže na najemnika: rezidentstvo, starost
oziroma vzdrževanega otroka, dejansko bivanje in stalno prebivališče. Pravilna
razlika davčnih stopenj zato ne potrdi osebne upravičenosti.

Pokojninski izračun zahteva bruto pokojnino. Vladna razlaga določa prispevek v
višini enega odstotka neto pokojnine (`gov-long-term-care-system-20261204`, HTML,
vrstica 1659). Kjer se osnovi razlikujeta, prikazana korist zato presega prihranek
zaradi odprave prispevka. Pri plači je nasprotno 50-odstotna mejna dohodnina
izrecno označena kot groba predpostavka; rezultat ni individualna odmera.

Preostale delne ocene ohranijo razliko med ugodnejšim in običajnim vrednotenjem
pokojninske dobe, med prenehanjem zaposlitve po zakonu in odločitvijo delodajalca
ter med modelom mikro prispevkov in nerešenim vprašanjem Q-145A. Povzetek regresov
izpusti naklep in obseg ureditve: 37. in 38. člen urejata zahtevke ZZZS, ne vseh
zahtevkov zaradi poškodbe pri delu ali regresov ZPIZ. Besedila ni dopustno brati
kot odpravo odgovornosti za namerno povzročeno škodo.

## Preverjanje in meje

`node analysis/delo-calculator-check.mjs` preveri zgoščeno vrednost vira ter
neodvisno rekonstruira ročno pregledane formule. Preveri 704 primerov ob mejah
normiranih odhodkov z neodvisnim celoštevilskim računom, osem nizov vhodnega
razčlenjevalnika in devet primerov gospodinjskih zneskov z deli centa. Rezultati
so v lokalnem `delo-calculator-check.json`; različica Node je v skupnem zapisu
različic orodij. Niti izvirna koda niti brskalniška interakcija nista bili izvedeni.
Razčlenitev poljubnega niza zato ne dokazuje, da ga dovoljuje polje brskalnika.

Kalkulator izrecno predpostavlja poln prenos DDV v cene, devet mesecev energentov
in letni prikaz. Sešteje le pozitivne ovrednotene koristi, druge ukrepe pa označi
kot neizračunane. Vsaka komponenta in vsota se zaokrožita ločeno na evre. To je
scenarij neposrednih koristi, ne ocena skupne blaginje ali javnofinančnega učinka.
Shranjeno stanje se ponovno naloži brez številčne validacije; statični pregled
tega dejstva ne nadomešča preizkusa vedenja shrambe ali zasebnosti v brskalniku.

Tri nepresojene trditve ostanejo pripisane viru: napoved trgovcev in kritike
prenosa cen, opozorilo o primanjkljaju ter napoved verjetnosti nižjih najemnin.
Kalkulator sam ne potrdi dejanskega prenosa davčnih sprememb ali prihodnjih cen.

# Razvojnik: pregled relevantnih objav leta 2026

**English abstract.** A bounded review of Razvojnik's homepage, current article index
and linked 2026 analyses covers fiscal alternatives, productivity, contribution caps,
pay-tax comparisons, housing and migration. These are relevant beyond the referendum,
but institutional authorship does not validate every underlying dataset or causal claim.
The cap comparison led to a national-source correction in our own Belgian classification.
The pay study discloses important scenario limitations and December corrections. This is
not a reproduction of every country calculation or an exhaustive review of the yearly archive.

## Obseg in razlog izbire

Pregled 5. decembra izhaja iz `razvojnik-home-20261205` in
`razvojnik-aktualno-20261205`. Namen je preprečiti, da bi referendum obravnavali brez
širših razvojnih možnosti ali da bi mnenje in simulacijo pomotoma uporabili kot meritev.
Zajeti so celotni izbrani članki in navedene priloge; ostanejo lokalni po
`terms-razvojnik-legal`. Pregled glavnih besedil ne zajema vseh slikovnih grafov,
zunanjih povezav ali vsake formule v vseh modelih.

| Sklop | Zajeti viri / vsebinski pregled | Kaj še ni potrjeno |
| --- | --- | --- |
| Fiskalna alternativa in produktivnost | `razvojnik-fiscal-alternative-20260922`, `razvojnik-fiscal-manual-202609`, `razvojnik-productivity-20260223`; [podrobni register](razvojnik-fiscal-alternatives.md) | Celotna reprodukcija scenarijev, izvedljivost omejitve izdatkov in primarne primerljive statistične serije. |
| Primerjava plač in kapic | `razvojnik-eu-pay-20261113`, `razvojnik-eu-pay-pdf-20261202`, `razvojnik-cap-eu-20261019`, `razvojnik-cap-designs-20261111`, `razvojnik-cap-eu-pdf-2026`; register spodaj | Vse državne davčne formule in popravljen razpoložljivi dohodek; ni istega obsega kot že preverjeni slovenski model kapice. |
| Stanovanja, migracije in porazdelitev | `razvojnik-rental-risk-2026`, `razvojnik-housing-policy-2026`, `razvojnik-empty-housing-2026`, `razvojnik-skilled-migration-20260707`, `razvojnik-brain-drain-20260707`, `razvojnik-income-share-2026`; [podrobni register](razvojnik-housing-migration.md) | Osnovni mikropodatki, vzroki selitev in učinki posamezne reforme. |
| Že opravljeno | `razvojnik-cap-comparison-20261105`, primerjalni PDF in septembrska preglednica; [prejšnji pregled](razvojnik-cap-model.md) | Brez podvajanja zapisov; ohranjene omejitve povratnega DDV, OZP in prehodov prek praga. |

Datumi vidnih objav: primerjava plač 13. november, z izrecnim popravkom 2. decembra;
oba primerjalna članka o kapicah 19. oktober. Niz `20261111` v nespremenljivem ID
`razvojnik-cap-designs-20261111` **ni datum objave**; manifest ga ne navaja kot datum.
Priloga o plačah je zajeta v različici, katere ime izrecno vsebuje dopolnitev 2. decembra.

Preostale povezave iz odkrivanja (zgodnejši simulator, spremljevalni članki o stroških
dela, predstavitev orodja institucijam, gospodinjstva kot neto plačniki) ostanejo kandidati,
ne preverjeni dokazi. Institucionalni dogodki in nagrade niso izbrani kot dokazi učinkov
ZIURS. Pregled trenutnega kazala ni trditev o popolnosti vseh objav leta 2026.

## Podrobni register: plače in različni pomeni kapice

`PAY` pomeni `razvojnik-eu-pay-pdf-20261202`; `PAY-HTML` članek
`razvojnik-eu-pay-20261113`; `CAP` pomeni `razvojnik-cap-eu-pdf-2026`.
Slike strani PAY 2, 37–40 in 42 ter CAP 2 so pregledane. Drugi lokatorji so naslovi
in odstavki celotnega zajetega HTML, ne izvlečki iskalnika.

| ID | Vrsta | Trditev / lociranje | Kaj dokazuje in meja |
| --- | --- | --- | --- |
| IR-PAY-01 | verified fact | PAY str. 37–40; PAY-HTML, Kaj smo primerjali | Avtor modelira samsko osebo brez otrok pri enakih nominalnih bruto ravneh po pravilih 2026. Ne gre za enako delo, enak položaj v porazdelitvi ali vse tipe gospodinjstev. |
| IR-PAY-02 | model result | PAY str. 2; PAY-HTML, Slovenija je pri vseh ravneh plače med zadnjimi tremi v EU | Objavljeni scenarij Slovenijo uvrsti na mesta 25–27 pri 14 ravneh. Zapis potrjuje avtorjev rezultat, ne naše neodvisne reprodukcije. Omejitev regresa je sestavni del razlage rezultata. |
| IR-PAY-03 | verified fact | PAY str. 39 in 42, Regres; PAY-HTML, Omejitve | Oprostitev regresa in zimskega regresa ni vključena. Avtor sam navaja višji neto in boljšo uvrstitev ob vključitvi; naslovne lestvice zato ni dopustno brati kot brezpogojen zakonski neto za vse prejemke. |
| IR-PAY-04 | own analytical conclusion | PAY str. 37–39, definicije bruto I, PPS in omejitve | Nominalni neto, delež skupnega stroška dela, relativna plača in kupna moč so različni kazalniki. Zamenjava imenovalca spremeni vprašanje, ne zgolj prikaza istega rezultata. |
| IR-PAY-05 | verified fact | PAY str. 39, čas in valute ter regionalne stopnje | Avtor navede pravila 2026 oziroma zadnja znana, tečaje 2025 in ravni cen 2024 ter izbrane regionalne stopnje. To ni enoten sodobni opazovalni posnetek vseh držav. |
| IR-PAY-06 | verified fact | PAY str. 39, zasebna obvezna zavarovanja | Nekatera obvezna zasebna plačila niso odšteta od tabelarnega neta. Neto zato ni nujno končni razpoložljivi dohodek po vseh obveznih zavarovanjih. |
| IR-PAY-07 | verified fact | PAY str. 40, dva neodvisna modela in medsebojna kontrola | Avtor poroča o Excelovem in Pythonovem modelu ter njuni uskladitvi. Izvorna implementacija te davčne primerjave tu ni zajeta ali izvedena; navedena kontrola ni naš test pravilnosti zakonodajnih vhodov. |
| IR-PAY-08 | verified fact | PAY str. 42, Pokojninska osnova; PAY-HTML, Popravek | Avtor popravi primerjavo najvišje neto pokojninske osnove z bruto plačo in posledično ocenjeno skupino nad pragom. Dokazuje objavljeni popravek; nova približna meja in število nista tu neodvisno verificirana. |
| IR-PAY-09 | verified fact | PAY str. 42, Priseljeni strokovnjaki; PAY-HTML, Popravek | Avtor umakne prejšnjo navedbo, da Slovenija nima posebne ugodnosti za priseljene strokovnjake. Celotnih pogojev olajšave ne potrjujemo iz tega sekundarnega povzetka. |
| IR-CAPS-01 | verified fact | `razvojnik-cap-eu-20261019`, Kapica je v EU pravilo, ne izjema, odstavek o Švedski; CAP str. 2 | Oktobrska razvrstitev izključi Švedsko zaradi vračila prispevka z davčnim dobropisom in vključi Belgijo. Enako število držav v dveh pregledih zato še ne pomeni enakega nabora ali definicije. |
| IR-CAPS-02 | own analytical conclusion | CAP str. 2; PAY str. 2; [cap-study.md](cap-study.md), belgijska dopolnitev | Oktobrska navedba 18 in poznejša 19 ne dokazujeta uvedbe kapice v dodatni državi med objavama. Najprej je treba uskladiti definicijo in nabor. Naša širša definicija zajema tudi švedski prispevek; belgijski nacionalni vir popravi našo opustitev Belgije. |
| IR-CAPS-03 | verified fact | `razvojnik-cap-designs-20261111`, Kako se prispevki obnašajo nad pragom | Ponazoritveni graf izrecno uporablja izmišljene parametre in ne predstavlja konkretne države. Ne sme postati vir za njene dejanske prispevne stopnje ali izpad. |
| IR-CAPS-04 | own analytical conclusion | isti vir, Drugi modeli; `be-onss-high-pay-cap-2026q4`, Travailleurs concernés in Montant | Belgijska delna delodajalska omejitev je potrjena s primarnim virom; znesek 85.000 EUR v članku je osnovni zgodovinski prag, ne indeksirani prag druge polovice 2026. Ne omejuje vseh zaposlenčevih in posebnih prispevkov. |
| IR-CAPS-05 | open question | isti vir, Kam sodi slovenski predlog; [participants-objections.md](participants-objections.md) | Besedilo o vseh prispevkih ne razreši že zabeleženega spora o dolgotrajni oskrbi in predpostavke OZP. Različnost vej, obdobij in posebnih izplačil zahteva ločeno pravno razlago, ne prenos tujega modela po imenu. |

## Uporaba v raziskavi

Razvojnik ponudi uporabne različne zasnove in konkretne alternativne scenarije. Njegove
objave so tudi sled do primarnih virov, ki lahko popravijo naš pregled. Same po sebi pa
ne izmerijo, koliko selitev bi kapica preprečila, kakšen bi bil končni prenos v plače
ali najemnine, ali koliko javnih storitev bi zagotavljala posamezna izdatkovna omejitev.
Te povezave ostajajo ločene hipoteze oziroma vprašanja za podatke in model.

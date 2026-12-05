# Primarni vir: občinske ocene stanovanjskih potreb 2025

Ministrsko poročilo potrjuje izvor navedbe o več kot 20.000 dodatnih javnih
stanovanjih: objavlja **20.407 ocenjenih potreb po dodatnih enotah**. To je vsota
ocen respondentov, ne enoten nacionalni seznam prosilcev ali dokaz potreb po
izključno novogradnjah. Ločitev preprečuje pretvarjanje upravne ankete v popis
vseh gospodinjstev ali napoved izvedene gradnje.

Vir `gov-msp-housing-needs-202507`: Ministrstvo za solidarno prihodnost,
*Anketa o ugotavljanju potreb po vrstah stanovanjskega fonda v občinah ter o
načrtovanih stanovanjskih projektih*, julij 2025. SHA256:
`15a8ae00e465db42e9347296f10eaac6c5e3a2a95137b66ab3c2a8e63c377c03`.
Lokatorji spodaj so natisnjene strani, ki se ujemajo s položajem strani PDF.
Vizualno so preverjene strani **2, 6, 7, 35, 38, 41 in 43**. Izvleček besedila
in slike ostajajo zasebni; občinskih prilog nismo v celoti revidirali.

## Atomski register

Vsi zapisi se nanašajo na navedeni primarni vir. Vrsta opisuje trditev, ne
avtomatične gotovosti vseh podatkov v uradnem dokumentu.

| ID | Vrsta | Ugotovitev | Točen lokator in meja |
|---|---|---|---|
| HN01 | verified fact | Zbiranje je potekalo januar–april 2025; poročilo je iz julija. | Str. 2, Povzetek, prvi odstavek. Ni meritev stanja decembra 2026. |
| HN02 | empirical finding | Poročilo navaja 172 odgovorov za 195 od 212 občin in 91,98-odstotno pokritost občin. | Str. 6, zadnji odstavek pred § 1.1 in prvi odstavek § 1.1. Odgovor, respondent in pokrita občina niso ista enota; ni anketa naključnega vzorca gospodinjstev. |
| HN03 | verified fact | Potrebe so lahko temeljile na anketi, raziskavi, programu, oceni ali upravičenih prosilcih zadnjega razpisa. | Str. 6, drugi seznam, druga točka. Zahtevana je bila tudi letnica vira; zato vse ocene niso nujno istega referenčnega leta ali metode. |
| HN04 | verified fact | Neodziv je bil obravnavan kot odsotnost potrebe, na kar so naslovnike opozorili. | Str. 2, Povzetek, prvi odstavek. To je pravilo zbiranja, ne empiričen dokaz ničelne potrebe v neodzivnih občinah. |
| HN05 | empirical finding | Zajeti fond vključuje različne namene in oblike stanovanjskih enot. | Str. 6, prvi seznam: neprofitni najem, bivalne enote, mladi, starejši, službena in druga stanovanja. Respondenti so občine, javni skladi in neprofitne stanovanjske organizacije; ni celotni zasebni stanovanjski trg. |
| HN06 | empirical finding | Objavljeni seštevek je 30.650 obstoječih enot in 20.407 dodatnih potreb, skupaj 51.057. | Str. 35, tabela 1.28, vrstica Skupaj. Stolpci in regionalne vsote se aritmetično ujemajo; veljavnost posameznih ocen ni s tem dokazana. |
| HN07 | empirical finding | Fond ne vključuje 211 neprimernih stanovanj, pri katerih obnova ni smotrna. | Str. 7, opomba 1; glavno besedilo § 1.2 pove, da so skladi upoštevali tudi občinske enote območja. Potrebna je previdnost pri primerjavi z drugimi evidencami javnega fonda. |
| HN08 | empirical finding | Projektni seznam predvideva 9.018 enot v 164 projektih. | Str. 38, § 2.1, prvi odstavek. Gre za načrte, med drugim za nakup in rekonstrukcijo, ne le fizično nove stanovanjske enote. |
| HN09 | empirical finding | V gradnji je bilo 17 projektov s 517 enotami; večina projektov je predvidevala začetek najkasneje do 2030. | Str. 38, § 2.1, drugi in tretji odstavek. Začetek ni dokončanje; ostale faze vključujejo prostorske akte, projektiranje in dovoljenja. Ni zagotovila izvedbe vseh projektov. |
| HN10 | model result | Ob odštetju vseh načrtovanih enot od ocenjenih potreb ostane 11.389 enot. | Str. 41, tabela 3.1, vrstica Skupaj in dvanajst regionalnih vrstic. Scenarij predpostavlja realizacijo načrtov; ne pomeni, da je današnja potreba že toliko manjša. Regionalne razlike se aritmetično ujemajo. |
| HN11 | own analytical conclusion | Preglednica odzivnosti vsebuje notranje neskladje za Zasavsko. | Str. 7, nadaljevanje tabele 1.1: pet občin v anketi proti štirim v regiji. To zahteva pojasnilo klasifikacije oziroma napake; ne popravljamo samodejno skupnega števila občin ali stanovanj. |
| HN12 | own analytical conclusion | Skupna stopnja potreb na 1.000 prebivalcev ni skladna s prikazanimi agregati. | Str. 43, tabela 3.2: 2.061.973 prebivalcev in stopnja −9,95; str.41: 20.407 potreb. Skript iz teh prikazanih vrednosti dobi približno −9,90. Stopnja preostale vrzeli −5,52 se zaokroženo ujema. Ni ugotovljeno, kateri izvorni podatek ali imenovalec je treba popraviti. |

## Kaj se zapre in kaj ostaja odprto

**DBP22 v [presoji članka Dela](delo-breznik-panic.md)** je mogoče zapreti glede
obstoja in pravilnega pripisa primarne ocene nad 20.000. Ustrezna formulacija je:
»anketa ministrstva iz leta 2025 je zbrala ocene potreb po 20.407 dodatnih enotah
v lasti respondentov«. Še vedno ne gre za število enolično evidentiranih prosilcev,
za celo populacijo potreb na trgu ali za takoj izvedljive novogradnje. Pravilo
neodziva in heterogenost ocen sodita ob navedbo rezultata.

Za [Razvojnikov pregled stanovanj](razvojnik-housing-migration.md) je to primarni
vir javnih potreb in načrtov. Ne potrjuje ocene praznih zasebnih stanovanj, deleža
javnega fonda v celotnem fondu, rasti tržnih najemnin ali vpliva znižanja davka.
Prav tako iz njegovega projektnega seznama ni mogoče izpeljati letne nacionalne
stopnje dokončanj. Javni nakup že obstoječega stanovanja spremeni lastništvo,
ne nujno celotne stanovanjske zaloge.

Odprta ostajajo pojasnila ministrstva o regionalni odzivnosti in imenovalcih stopenj,
primerljivost izvornih občinskih ocen, obravnava podvajanj in kasnejša izvedba
projektov. Ta pregled ne izvaja občinskega popisa iz prilog in ne popravlja uradnega
poročila na podlagi ugibanja. Notranja neskladja ne izničijo dejstva, da dokument
objavlja navedeno oceno potreb; omejujejo nadaljnjo natančno regionalno uporabo.

## Ponovljivost

Iz imenika študije:

```text
node analysis/housing-needs-check.mjs
```

Skript preveri hash zajema, pet vsot stolpcev, dvanajst regionalnih razlik ter
skupni fond z dodatnimi potrebami. Ločeno diagnosticira neskladje stopnje iz HN12.
Vhode ob vsakem zagonu iz hash-preverjenega PDF izlušči Poppler `pdftotext` na PATH,
prek obstoječega `tools/lib-env.mjs`. Parser preveri obliko vrstic iz vizualno
preverjenih tabel. Izvlečki in izhod ostanejo v `data/local/`; javna koda ne vsebuje
celotnih izvornih tabel in ne potrebuje ročno pripravljenih lokalnih vhodov.
Dva zagona sta dala enake izhodne bajte. Node v24.19.0 je zabeležen v skupnem
registru orodij. Pregled uporablja Poppler 26.09.0; opozorila pri nadomestnih
pisavah niso preprečila branja preverjenih številk na slikah.

## English abstract

The July 2025 ministry survey confirms the source of the claim that more than
20,000 additional public-sector housing units were needed: respondents reported
20,407 units. Its 172 responses cover 195 municipalities, using heterogeneous
surveys, studies, programmes, estimates or eligible-applicant lists. Nonresponse
was treated as no need, not measured absence of need. The 9,018 planned units
include projects at different stages; only 517 were under construction. Subtracting
all plans leaves a conditional 11,389-unit gap, not an already achieved reduction.
Regional totals reconcile, but the report contains a municipal-coverage inconsistency
and an aggregate per-capita-rate mismatch. This closes the attribution question,
not the precision of every local estimate or evidence of realised supply.


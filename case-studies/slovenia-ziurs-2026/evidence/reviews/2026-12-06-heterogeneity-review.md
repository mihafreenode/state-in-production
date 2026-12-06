# Nasprotni pregled razširjene primerjave, raznorodnosti in vezi, 6. december 2026

**English abstract.** A fresh-context agent reviewed, before commit, the extension of the breadth comparison
to 80 (then 83) adopted laws and the new measures of policy-field heterogeneity and of ties between fields
(`analysis/omnibus-laws.mjs`, `analysis/omnibus-breadth.mjs`, `analysis/policy-fields.csv`; OMB12–OMB17 in
`../timeline.md`). It found two P1 problems in a draft that was never committed: the claim that ZIURS had
the lowest share of cross-field articles rested on artefacts that favoured it (an abbreviation defined
without a colon, sentence-case division headings leaking into other laws' articles, generic references), and
the measure could not see ties written into the wording a law inserts into other acts. It also found low
precision (9 of 28 sampled ties genuine), field misassignments, a title selection that misses "certain acts"
amending laws, and hand-added laws chosen on the outcome. All findings were accepted. After the corrections,
a second sample found 9 genuine, 14 marginal and 2 artefactual ties in 25, and 9 genuine of 10 ties found only
in inserted wording; ZIURS is below the median, not the lowest. The extended set also corrects OMB10–OMB11:
non-crisis Government laws under the regular procedure (ZFRO, ZDeb) amended as many standing acts. No
hypothesis verdict changed.

Pregledovalec: agent s svežim kontekstom, brez pravice do pisanja v repozitorij; dva kroga.

## Prvi krog: ugotovitve in odziv

| # | Resnost | Ugotovitev | Odziv |
|---|---|---|---|
| 1 | P1 | Trditev o najnižjem deležu veznih členov ZIURS sloni na napakah, ki mu koristijo: kratica ZGos-1 brez dvopičja ni prepoznana (44., 45. člen), naslovi razdelkov z malimi črkami (»17. Zakon o vojnih invalidih«) se pri drugih zakonih pripišejo prejšnjemu členu, splošni sklici (»zakon, ki ureja kontrolo cen«) niso razvrščeni. | Sprejeto. Dvopičje neobvezno, naslovi razdelkov izločeni, ime šteje le, če mu sledi »o«, »za«, »ki ureja« ali je pridevniško; dodane ključne besede. ZIURS: 4 od 58 (0,069), pod mediano, osem zakonov nižje (OMB15). Trditev »najnižji« ni bila nikoli objavljena. |
| 2 | P1 | Mera ne vidi vezi, zapisanih v besedilu, ki ga zakon vstavlja v druge zakone (119.a ZDR-1 s pogoji ZPIZ-2); nizki deleži se ujemajo s pretežno novelirnimi zakoni. | Sprejeto. Dodana `bridge_share_full` (z vstavljenim besedilom; ZIURS 7 od 58, najde 2., 3., 24. člen) in `bridge_share_non_amending`. Meja »mera meri tudi obliko pisanja« je v OMB15. |
| 3 | P2 | Natančnost vezi je nizka: 9 pravih od 28, 9 lažnih. | Sprejeto. Po popravkih nov vzorec (spodaj); mera je opisana kot besedilni približek, ne kot mera odvisnosti. |
| 4 | P2 | Napačne razvrstitve (alternativno reševanje sporov kot okolje, študentska prehrana kot delo, železniške investicije kot gospodarstvo); nerazvrščeni akti ZDeb tiho prevzamejo področje prejšnjega člena. | Sprejeto. Tabela ključnih besed popravljena; nerazvrščen noveliran akt je zdaj »neopredeljeno«, ne prejšnje področje. |
| 5 | P2 | Izbor po naslovu izpusti zakone »o spremembah in dopolnitvah določenih zakonov«; trije ročno dodani zakoni so izbrani po izidu. | Sprejeto. Pravilo »določenih/nekaterih zakonov« doda ZdZPVHVVR, ZdZPZD, ZdZEETD (83 zakonov); povzetek poroča tudi izbor brez ročne trojice; znani izpuščeni zakoni so našteti v OMB12 uvodu. |
| 6 | P3 | »Štiri področja« ne zajame začasne neuporabe ZGos-1; 1. člen je v imenovalcu; besedilo »raznorodno, a ohlapno povezano« preveč trdi. | Sprejeto: meja v OMB14, 1. člen izločen iz števca in imenovalca, besedilo omiljeno (OMB15, OMB16). |

## Drugi krog (po popravkih)

- Vzorec 25 veznih členov drugih zakonov (seme 424242, brez ZIURS, 1. člena in razveljavitev): 9 pravih vezi, 14 robnih
  (9 naštevanj pravnih podlag ali namenskih prejemkov v zakonih o izvrševanju proračuna, preostali sklici, definicije ali
  napačno področje), 2 lažni (»dela« v imenu kriznega zakona, »družinske medicine«).
- Vzorec 10 vezi, najdenih le v vstavljenem besedilu: 9 pravih, 1 robna.
- ZIURS potrjen: lastno besedilo 40., 44., 45. (robna) in 56. člen; z vstavljenim besedilom še 2., 3. in 24. člen; med 39. in
  63. členom ni zgrešene prave vezi (41. člen bi bil robna vez, ker »DDV« ni prepoznan kot ime zakona).
- Besedilo: »pod mediano, v spodnji četrtini na lastnem besedilu in v spodnji tretjini z vstavljenim besedilom«; vez
  pokojnine–delo je edina pravna vez *med sklopi* iz `dependencies.md`, vez davki–pokojninsko zavarovanje (2., 3. člen) je
  znotraj sklopa. Oboje upoštevano v OMB15 in OMB16.

## Kaj ni bilo storjeno

- Popis vseh sprejetih zakonov (nekaj sto besedil) ni opravljen; to je odločitev lastnika o obsegu.
- Robne vezi v zakonih o izvrševanju proračuna niso posebej izločene; zato so njihovi deleži previsoki.
- Enotnost deklariranega namena (ZFRO, ZDeb) ni merjena; v OMB17 je kvalitativna presoja.
- Skupni viri financiranja, plačniki in uprave niso del besedilne mere.

# Nasprotni pregled popisa sprejetih zakonov, 6. december 2026

**English abstract.** A fresh-context agent reviewed the census of adopted laws (`analysis/law-census.mjs`,
`analysis/omnibus-breadth.mjs --census`) before any result was published. On a seeded sample of 30 laws without an
article-1 list, the detector's exact count of amended acts matched a hand count in 22 and the two-or-more
classification in 24. It found one P1 defect: amending clauses written as "V Zakonu o X (…) se:" followed by a list
were missed (ZNOrg 4 instead of 20, ZDU-1O 16 instead of about 35, ZDU-1M 3 instead of 9, ZF 3 instead of 7). It also
found junk act keys from inserted wording in straight quotes, single-act amending laws inflating the two-or-more count,
uncounted partial repeals, an inconsistent population (laws adopted but later failing, and ZPPre-B at the referendum
stage like ZIURS) and an over-precise field rank. All findings were accepted and the census rerun. Corrected (after a second round): 66 laws
amend at least two other standing acts, 22 at least five and 10 at least nine; ZIURS is 10th and the only
non-Government law among the ten. No hypothesis verdict changed.

Pregledovalec: agent s svežim kontekstom, brez pravice do pisanja v repozitorij.

| # | Resnost | Ugotovitev | Odziv |
|---|---|---|---|
| 1 | P1 | Novelirni stavki oblike »V Zakonu o X (…) se:« s seznamom niso zaznani; ZNOrg, ZDU-1O, ZDU-1M, ZF in vsaj devet drugih zakonov podštetih. | Sprejeto. Vzorci (`AMEND_CLAUSE`, sklic, začetek člena, ime) sprejmejo »se:«. Po popravku ZNOrg 20, ZDU-1O 35, ZDU-1M 8 (pregled ročno 9), ZF 7. |
| 2 | P2 | Vstavljeno besedilo v ravnih narekovajih (starejša besedila) daje lažne ključe aktov (42 v 41 zakonih). | Sprejeto. Ravni in ukrivljeni narekovaji (» «, „ “, “ ”, ") so obravnavani kot vstavljeno besedilo; ključ mora biti ime akta. Po popravku 0 neveljavnih ključev; 83-zakonski rezultati nespremenjeni. |
| 3 | P2 | Prag ≥ 2 večinoma polnijo novele (lastni zakon in ena posledična sprememba); navedeno število 141 se ni ujemalo s podatki (142). | Sprejeto. Prag zdaj šteje druge stalne zakone brez zakona, po katerem se novela imenuje (`amended_standing_other`): 66 po drugem krogu. |
| 4 | P2 | Delne razveljavitve v drugih zakonih niso štete. | Sprejeto kot meja definicije (OMB18 uvod). |
| 5 | P2 | Populacija izpusti sprejete zakone s fazo »konec postopka« (po podatkih 16; pregled je navedel 18) in ZPPre-B v referendumski fazi, ZIURS pa vključi. | Sprejeto. Populacija so vsi zakoni, katerih besedilo je DZ poslal DS (1.395); 17 besedil dodatno zajetih. ZPPKŽ (poslanski) spremeni štiri druge stalne zakone. |
| 6 | P2 | »Šesti od 1.378« po efektivnem številu področij vključuje 536 zakonov z vrednostjo 0; ZNOrg zaradi enega člena dobi 1,0; ZUPŠ ima 3,27 na sedmih členih. | Sprejeto. OMB20: šesti od 856 z dodeljenim novelirnim členom, z mejami mere; mera ne meri števila namenov. |
| 7 | P3 | Razvrstitev deseterice je smiselna; več širokih zakonov je po področjih enotnih. | Upoštevano v OMB20–OMB21; trditev o poslanskih zakonih je navedena kot rezultat zaznave po popravkih. |

## Preverbe, ki so zdržale

- Vzorec 30 zakonov brez seznama v 1. členu (seme 20261206): natančno število 22/30, razvrstitev ≥ 2 24/30 (pred popravki).
- Vrh seznama (ZUJF, ZFRO, ZDeb, ZdZEETD, ZUUJFO, ZdZPVHVVR, ZIURS) se ujema z neodvisnim štetjem ali s seznami.
- ZUPŠ (5) in ZUPŠ-1 (6) potrjena ročno; noben poslanski zakon ne pridobi aktov zaradi popravka »se:«.
- Vseh 1.378 (po popravku populacije 1.395) besedil prebranih; populacija se ujema z odprtimi podatki.

## Drugi krog (po popravkih)

- Nov vzorec 20 zakonov (seme 777, brez ZIURS in 83 zakonov izbora): natančno število 18/20, razvrstitev ≥ 2 19/20.
- Ostali napaki (P3): ključ z »;« iz definicije v vstavljenem besedilu (ZOEE-A, ZTFI-1C, ZDCOPMD-I) in novele, katerih naslov v
  odprtih podatkih se začne »Zakona o spremembah …« (ZViS-J, ZIMI-A). Obe popravljeni; ZOEE-A pade pod prag, zato 66 namesto 67.
- Seznam desetih z vsaj devetimi drugimi stalnimi zakoni potrjen; ZDU-1M ima osem (deveti spremenjeni akt je njegov lastni ZDU-1).
- ZPPKŽ (poslanski) spremeni štiri stalne zakone (KZ-1, ZZVZZ, ZLD, ZPacP).

## Kaj ni bilo storjeno

- Delne razveljavitve in zadržanje uporabe celih zakonov niso šteti.
- Namen zakona (enoten ali sestavljen) ni merjen.

## Popravek po osmem neodvisnem pregledu (6. 12. 2026)

Preverba »populacija se ujema z odprtimi podatki« ni zdržala. Izbor je izpustil štiri zakone, katerih mapa je zaradi veta ali
referenduma prešla v izvoz naslednjega mandata s staro oznako EPA (ZIUGDT, ZNPosr-1, ZCes-2, ZZNŠPP). Popis ima zdaj 1.399
zakonov; ZZNŠPP (2022, predlog volivcev) spremeni enajst drugih stalnih zakonov, zato ZIURS ni edini nevladni zakon med
tistimi z vsaj devetimi, ostaja pa edini poslanski ([timeline.md](../timeline.md), OMB18–OMB21;
[pregled v8](../../../../docs/reviews/ziurs-research-v8/fable/README.md), N1).

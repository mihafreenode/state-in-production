# Odvisnosti med ukrepi

**English abstract.** Deliverable F. The 63 articles fall into 14 clusters held together by legal
or operational dependencies:
- income tax and the lump-sum regime;
- the contribution cap;
- the full pension while working together with the end of employment by law and the transitional
  rules;
- the reduced base for the self-employed together with the long-term care contribution;
- food VAT;
- the temporary energy VAT;
- health insurance recovery claims;
- the catering suspension;
- six small health-sector clusters.

Clusters are, by construction, the groups that legal links join, so the substantive finding is
narrower than "no legal dependency between clusters": within the 30 article pairs an independent
review examined, no legal link was found that would merge clusters. The remaining ties are shared
funds (the pension fund, the health insurance fund, VAT revenue) and, among the health clusters, a
shared stated goal. On this reading the clusters are separable from each other and could have been
separate acts, possibly entering into force on the same day. This agrees with the Constitutional
Court's remark that separating the content would have been a simple drafting task.

Separable is not self-contained. Several clusters, the cap above all, depend on statutes the act did
not amend: the Legislative Service and the Government say the cap needs matching changes in the
social insurance acts. The dependency judgments are analytical, made by agents and reviewed once by
another agent; 91 cluster pairs exist and not all were examined; a lawyer specialising in each area
could see links we did not.

Stanje: 30. 11. 2026. Odvisnosti so v stolpcu `dependencies` v
[`change-manifest.csv`](change-manifest.csv), dopolnjene po neodvisnem pregledu
[`dependency-review.csv`](dependency-review.csv). Sklope izračuna
[`analysis/dependency-clusters.mjs`](../analysis/dependency-clusters.mjs)
([`data/derived/dependency-clusters.csv`](../data/derived/dependency-clusters.csv),
[`dependency-cluster-links.csv`](../data/derived/dependency-cluster-links.csv)), sliko pa
[`analysis/dependency-graph.mjs`](../analysis/dependency-graph.mjs).

![Sklopi členov ZIURS in vezi med njimi](../figures/dependency-graph.svg)

## Kako je ugotovljeno

1. Trije osnutki popisa so odvisnosti zapisali vsak za svoj sklop zakonov. Vrste so: `pravna`
   (pravna ali operativna, določba brez druge ne deluje ali spremeni pomen), `fiskalna`
   (skupni javnofinančni vir) in `cilj` (le skupni deklarirani cilj).
2. Ker nihče ni sistematično iskal odvisnosti med sklopi, ki so jih pisali različni ljudje, je
   ločen pregled brez vnaprejšnjega pričakovanega izida pregledal 30 parov. Rezultati:
   - 15 dodanih in 2 spremenjeni odvisnosti, 13 izrecno zavrnjenih;
   - pokojnine in delovno pravo so pravno povezani: pogodba preneha po samem zakonu na dan
     izpolnitve pogojev, nadaljevanje dela s polno pokojnino pa teče prek postopka iz 119.a
     ZDR-1;
   - znižana osnova samozaposlenih je pravno povezana s prispevkom za dolgotrajno oskrbo;
   - dodane so fiskalne vezi med kapico, pokojninami in samozaposlenimi (pokojninska
     blagajna), med kapico in ZZVZZ (zdravstvena blagajna) in med obema znižanjema DDV.
3. Sklop je povezana komponenta grafa pravnih odvisnosti. 1. člen (vsebina) in 63. člen
   (začetek veljavnosti) sta izločena, ker se nanju veže vsak člen in o ločljivosti ne povesta
   ničesar.

Pregled je zavrnil povezave, ki bi se lahko zdele očitne:
- kapica ne seže v prispevek za dolgotrajno oskrbo (po ZPS in Vladi; posredna pot prek osnov za
  zdravstveno zavarovanje ostaja odprta);
- prispevek od pokojnin ni povezan s polno pokojnino ob delu;
- dohodnina od najema ni povezana z ZGos-1;
- delo zdravstvenih delavcev po podjemnih pogodbah ni povezano s 119.a ZDR-1.

## Kako je bil izbran pregled in zunanje odvisnosti

Pregledovalec je dobil seznam področij, kjer so povezave verjetne (skupne osnove in blagajne,
samozaposleni, pokojnine in delovno pravo, zdravstvo in regresni zahtevki, datumi uporabe, tokovi
podatkov, DDV), in sam izbral pare. Pregledal je 30 usmerjenih zapisov parov členov: 7 znotraj istega sklopa, 4 s členom zunaj sklopov
(63. člen), 19 med sklopi. Teh 19 zadene 11 različnih parov sklopov od 91 možnih
([`../analysis/dependency-review-coverage.mjs`](../analysis/dependency-review-coverage.mjs) →
[`../data/derived/dependency-review-coverage.csv`](../data/derived/dependency-review-coverage.csv)).
Pregled para členov ni pregled vseh povezav med njunima sklopoma. Prva različica je navajala »30 od 91
parov sklopov« in s tem mešala pare členov s pari sklopov (neodvisni pregled Codex, R3).
Graf zajema le odvisnosti med členi ZIURS. Odvisnosti od zakonov, ki jih ZIURS ne spreminja, niso v
grafu, so pa za izvedljivost pomembne. Najjasnejša je kapica: po ZPS in Vladi ni usklajena z
pravili o osnovah za pravice v ZPIZ-2, ZZVZZ, ZSDP-1 in ZUTD ([`change-manifest.md`](change-manifest.md),
vrstica 14). Zunanje odvisnosti sistematično še niso popisane.

## Kaj iz tega sledi in česa ne

- **Ločljivost.** Po tem branju bi bil vsak sklop lahko samostojen zakon. To velja za odvisnosti, ki so
  zapisane v popisu; da med sklopi ni drugih pravnih povezav, je preverjeno le za 11 od 91 parov sklopov. Dva sklopa bi morala
  veljati hkrati le, če bi si delila javnofinančni okvir, kar je odločitev o fiskalni politiki,
  ne pravna nuja. Sklopi s skupno blagajno, npr. kapica, polna pokojnina in znižana osnova v
  pokojninski blagajni, zahtevajo skupno fiskalno presojo. Ta pa je mogoča tudi pri ločenih
  zakonih.
- **Kaj ne sledi.** Iz ločljivosti ne sledi, da bi bilo ločevanje politično izvedljivo ali
  boljše. Paket je lahko pogoj za kompromis med strankami. To je vprašanje 13. in 14. poglavja
  naloge, ki ga ta analiza ne razreši.
- **Ustavno sodišče.** Sodišče je presodilo, da bi bila ločitev referendumsko izvzetih vsebin od
  drugih »nomotehnično relativno enostavno opravilo«. To se nanaša na delitev na izvzeti in
  neizvzeti del, ne na 14 sklopov tega popisa. Njegovo merilo iz 59. točke, da mora biti omnibus
  izjema, utemeljena z istovrstnostjo ali neločljivo povezanostjo, je merilo, ki ga ta analiza
  preverja ([`constitutional-court.md`](constitutional-court.md)).
- **Stališče stranke v sporu.** Sindikati so predlagali, naj se ohrani le DDV. To je politično
  stališče, ne dokaz pravne ločljivosti ([`stakeholder-positions.md`](stakeholder-positions.md)).

## Pomanjkljivosti, ki jih je odkrila analiza odvisnosti

Gre za lastno analitično presojo, ki jo je treba preveriti:
- **Prehodne določbe.** 56. člen zajame le delavce po četrtem odstavku 27. člena ZPIZ-2, 115.a in
  119.a pa tretji in četrti odstavek. Za delavce, ki ob uveljavitvi že izpolnjujejo pogoje po
  tretjem odstavku, ni prehodne ureditve.
- **Dosedanji prejemniki delne pokojnine (53. člen)** izpolnjujejo pogoje za pokojnino. Ali jim
  pogodba po 56. členu preneha, besedilo ne pove.
- **Samozaposleni z znižano osnovo.** Ob zavarovanju od okoli 45 % minimalne plače po 145.a in
  testu »2 %« v novem četrtem odstavku 56. člena ZDOsk-1, ki gleda stopnjo, ne zneska, oseba
  morda ne bi plačala prispevka za dolgotrajno oskrbo od drugih dohodkov.
- **Datumi.** 52. in 54. člen določata začetek uporabe 1. 7. 2026, ki je pred uveljavitvijo
  zakona ([`change-manifest.md`](change-manifest.md)).

# Odvisnosti med ukrepi

**English abstract.** Deliverable F. The 63 articles fall into 11 clusters held together by legal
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
- three health-sector clusters, the largest joining the new consent rules for outside work of
  public-institute staff with the director's eligibility, the concession contracts and the responsible
  holder of a health-care provider.

Clusters are, by construction, the groups that legal links join, so the substantive finding is
narrower than "no legal dependency between clusters". Two reviews examined 117 article-pair records;
every one of the 55 pairs of the final clusters has at least one. The second review found two legal
links that merged three health clusters into one. Two of its five open records were
settled on 1 December 2026, once ZZDej was captured, as a legal link between articles 28 and 47, so
12 clusters became 11; three records stay open. The remaining ties are shared
funds (the pension fund, the health insurance fund, VAT revenue) and, among the health clusters, a
shared stated goal. On this reading the clusters are separable from each other and could have been
separate acts, possibly entering into force on the same day. This agrees with the Constitutional
Court's remark that separating the content would have been a relatively simple drafting task. A link between
the cap and the long-term care contribution was rejected on the reading of the Legislative Service
and the Government; ZZZS, which collects the contribution, reads it otherwise. The analysis also found
possible gaps, our own judgment to be verified: no transitional rule for workers who already meet the
conditions of article 27(3) ZPIZ-2; for current partial-pension recipients (article 53) the text does not
say whether their contracts end under article 56; self-employed people on the reduced base might not pay
the long-term care contribution on other income; and application dates (1 July 2026) before entry into
force.

Separable is not self-contained. Several clusters, the cap above all, depend on statutes the act did
not amend: the Legislative Service and the Government say the cap needs matching changes in the
social insurance acts. The dependency judgments are analytical, made by agents and reviewed by other
agents; a reviewed pair of articles is not every link between two clusters; a lawyer specialising in each area
could see links we did not.

Stanje: 1. 12. 2026. Odvisnosti so v stolpcu `dependencies` v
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
  zdravstveno zavarovanje ostaja odprta; ZZZS, ki prispevek pobira, kapico bere kot omejitev tudi
  prispevka za DO in izpad ocenjuje na okoli 13 milijonov evrov letno, glej
  [`cap-study.md`](cap-study.md));
- prispevek od pokojnin ni povezan s polno pokojnino ob delu;
- dohodnina od najema ni povezana z ZGos-1;
- delo zdravstvenih delavcev po podjemnih pogodbah ni povezano s 119.a ZDR-1.

## Kako je bil izbran pregled in zunanje odvisnosti

Pregledovalec je dobil seznam področij, kjer so povezave verjetne (skupne osnove in blagajne,
samozaposleni, pokojnine in delovno pravo, zdravstvo in regresni zahtevki, datumi uporabe, tokovi
podatkov, DDV), in sam izbral pare. Prvi pregled je zajel 30 usmerjenih zapisov parov členov in segel do 11 od takratnih 91 parov
sklopov (prva različica je to napačno navajala kot »30 od 91 parov sklopov«; neodvisni pregled Codex,
R3). Drugi pregled je zato pregledal vse preostale pare sklopov. Zdaj je zapisov 117: 16 znotraj
istega sklopa, 4 s členom zunaj sklopov (63. člen) in 97 med sklopi; ti zadenejo vseh 55 parov
končnih sklopov ([`../analysis/dependency-review-coverage.mjs`](../analysis/dependency-review-coverage.mjs) →
[`../data/derived/dependency-review-coverage.csv`](../data/derived/dependency-review-coverage.csv)).
Pregled para členov ni pregled vseh povezav med njunima sklopoma.
Graf zajema le odvisnosti med členi ZIURS. Odvisnosti od zakonov, ki jih ZIURS ne spreminja, niso v
grafu, so pa za izvedljivost pomembne. Najjasnejša je kapica: po ZPS in Vladi ni usklajena z
pravili o osnovah za pravice v ZPIZ-2, ZZVZZ, ZSDP-1 in ZUTD ([`change-manifest.md`](change-manifest.md),
vrstica 14). Zunanje odvisnosti sistematično še niso popisane.

## Drugi pregled (30. 11. 2026)

Trije pregledovalci (agenti, vsak za svoje področje: zdravstvo, davki in socialna zavarovanja, pari med
obema) so pregledali 80 parov sklopov, ki jih prvi pregled ni zajel. Vsak zapis je v
[`dependency-review.csv`](dependency-review.csv) z oznako »review 2«. Izid po sprejetju:
- **Dve novi pravni vezi.** 30. člen črta pogoj, da direktor javnega zdravstvenega zavoda nima soglasja
  po prvem odstavku 53.b člena ZZDej (prejšnje besedilo v predlogu, str. 85, preverjeno ob sliki strani);
  33. člen 53.b člen na novo uredi. 32. člen črta omejitev, da koncesijski program izvajajo le
  zaposleni pri koncesionarju (prejšnji 44.f člen, predlog, str. 87); zaposleni v javnih zavodih lahko
  zdaj tak program izvajajo s soglasjem po novem 53.b členu (33. člen). Prva vez sledi iz sklica v
  besedilu, druga je lastna pravna interpretacija. Sklopi s 30., 32. in 33. členom so se združili.
- **Tri nove fiskalne vezi.** Kapica in normiranci (dohodnina), kapica in pogodbe v zdravstvu
  (zdravstvena blagajna), znižana osnova za samozaposlene in regresni zahtevki (zdravstvena blagajna).
- **Pravilo za fiskalne vezi.** Pregledovalec je predlagal še fiskalne vezi prek skupnega državnega
  proračuna in prek kritja primanjkljaja pokojninske blagajne (162. člen ZPIZ-2). Teh nismo zapisali:
  vez šteje le, kadar ukrepa posegata v isto blagajno ali isti davek. Skupni proračun bi povezal vsak
  ukrep z vsakim in o ločljivosti ne bi povedal ničesar. To je metodološka odločitev, sprejeta pri
  tem pregledu; zapisi so ohranjeni z razlogom.
- **Odprto (ob drugem pregledu 5 zapisov, zdaj 3).** Vez 28. in 47. člena (odgovorni nosilec
  zdravstvene dejavnosti) je bila odvisna od besedila 3.a člena ZZDej; razrešena je 1. 12. 2026 (spodaj).
  Vezi 31. člena z zdravstveno blagajno (pari s kapico, znižano osnovo in regresnimi zahtevki) ostajajo
  odprte, ker učinek 31. člena na izdatke ZZZS ni ocenjen ne po velikosti ne po predznaku; besedilo
  zakona tega ne more razrešiti. Iskanje 1. 12. 2026 (letno poročilo ZZZS 2025, uredba o programih za
  2026) ocene ni našlo. Zožitev: 32. člen ZDIUPZ, ki ga 36. člen ZIURS črta, velja le do 31. 12. 2026
  (`pisrs-zdiupz-npb-486207407`), zato bi trajni učinek imel le 31. člen (črtanje četrtega odstavka 42.
  člena ZZDej). Odgovor bi dala ocena ZZZS ali ministrstva za zdravje.
- **Brez vezi.** 75 zapisov izrecno potrjuje, da vezi ni.

Pregledovalec za zdravstvo je prejšnje besedilo ZZDej v PISRS prebral v brskalniku le kot napotek;
odločitve se opirajo na zajete vire.

## Dopolnitev 1. 12. 2026: vez 28. in 47. člena

Zajeto neuradno prečiščeno besedilo ZZDej (`pisrs-zzdej-npb-427581289`, NPB 36, zasebni korpus)
potrdi napotek: 1. točka četrtega odstavka 3.a člena zahteva odgovornega nosilca zdravstvene
dejavnosti, tretja alineja petega odstavka pa, da ima najmanj dve leti delovnih izkušenj po izpolnitvi
pogojev za samostojno delo. 28. člen to alinejo črta; 47. člen podaljša roke, v katerih izvajalci
dokažejo pogoje iz 1. točke in koncesionarji sporočijo podatke o odgovornem nosilcu. Kdo je lahko
odgovorni nosilec v rokih 47. člena, je zato odvisno od 28. člena. Vez je zapisana kot pravna v obe
smeri; sklop z 28. členom se je združil z največjim zdravstvenim sklopom, sklopov je 11. Štetje zapisov
po presoji je v [`../data/derived/dependency-review-coverage.csv`](../data/derived/dependency-review-coverage.csv).

## Kaj iz tega sledi in česa ne

- **Ločljivost.** Po tem branju bi bil vsak sklop lahko samostojen zakon. To velja za odvisnosti, ki so
  zapisane v popisu; da med sklopi ni drugih pravnih povezav, je preverjeno za vsak par sklopov vsaj z enim
  zapisom, ne pa za vse pare členov. Dva sklopa bi morala
  veljati hkrati le, če bi si delila javnofinančni okvir, kar je odločitev o fiskalni politiki,
  ne pravna nuja. Sklopi s skupno blagajno, npr. kapica, polna pokojnina in znižana osnova v
  pokojninski blagajni, zahtevajo skupno fiskalno presojo. Ta pa je mogoča tudi pri ločenih
  zakonih.
- **Kaj ne sledi.** Iz ločljivosti ne sledi, da bi bilo ločevanje politično izvedljivo ali
  boljše. Paket je lahko pogoj za kompromis med strankami. To je vprašanje 13. in 14. poglavja
  naloge, ki ga ta analiza ne razreši.
- **Ustavno sodišče.** Sodišče je presodilo, da bi bila ločitev referendumsko izvzetih vsebin od
  drugih »nomotehnično relativno enostavno opravilo«. To se nanaša na delitev na izvzeti in
  neizvzeti del, ne na 11 sklopov tega popisa. Njegovo merilo iz 59. točke, da mora biti omnibus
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

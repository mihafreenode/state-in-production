# Odgovori organizatorjev kampanje v referendumskih klepetih RTV

**English abstract.** Before the 6 December 2026 referendum, MMC RTV SLO put readers' questions to
campaign organisers and published the answers of 33 of them on 25 November 2026; how the questions were
chosen is not known. Because every organiser answered the same
questions, this is the most comparable material the research has from the two sides. All 33 pages are
captured, and every factual claim was checked against the evidence register by the rules used for the
campaign pages ([`campaign-claims.md`](campaign-claims.md)): 880 claim rows after review.

By their own answers, 17 organisers support the act and 16 oppose it. The pattern is the one seen on the
campaign pages:
- both sides describe the act mostly correctly;
- qualifications are lost where an answer persuades;
- many claims rest on figures or effects the register cannot settle.

Six claims are contradicted by the register (seven before rule 4 was sharpened after independent review
v8, Fable N4):
- one supporter says a lease of at least three years lowers the rental tax; the act sets no such
  condition;
- five opponents: the full pension while working is said to be only for employees, the cap is said
  to help only a handful of doctors, two
  organisers say the act was passed by the urgent procedure (it was the regular one), and one puts
  ZZZS's 137 million on the cap alone and the health fund alone (review v4, Codex N3).

Six claims are contradicted, one supporters' and five opponents'; the count is small and sensitive to
where the line between partly and contradicted is drawn, and the research does not use it to judge either
side. After review v8 two rows were recoded to partly: a minimum-wage worker said to gain only the abolition
of the long-term care contribution (the misstated exception does not reverse the conclusion, and the food VAT
cut depends on pass-through), and one organiser's bare "the contract ends by law" without the continuation
route (formerly supported; same verdict as "ends automatically").

An agent that had not seen the verdicts re-judged a random sample of 60 rows and agreed on 51; four
verdicts were corrected. This shows the verdicts are mostly repeatable, not that they are all right.

Stanje: 1. 12. 2026. Zapisi: [`campaign-chats-claims.csv`](campaign-chats-claims.csv) (stran, vir,
mesto, povzetek trditve, navedek do 15 besed, presoja, sklic na register, opomba); štetje:
[`../analysis/campaign-claims-summary.mjs`](../analysis/campaign-claims-summary.mjs) →
[`../data/derived/campaign-claims-summary.csv`](../data/derived/campaign-claims-summary.csv) (vrstice
`camp-rtv-klepet-*` in `klepeti`). Viri so v zasebnem korpusu (`camp-rtv-klepeti-kazalo` in
`camp-rtv-klepet-*`, razred 3). Vir je predlagal lastnik raziskave.

## Kako je preverjeno

- Zajeto je kazalo in vseh 33 strani z odgovori, kolikor jih je bilo 1. 12. 2026 povezanih s kazala.
  Kazalo našteje več organizatorjev, kot jih je odgovorilo; tisti, ki niso odgovorili, niso zajeti.
- Trditve so izluščili in ob registru presodili trije agenti po istem navodilu, vsak za 11
  organizatorjev, s petimi pravili in tremi razjasnitvami iz `campaign-claims.md` ter s 442 že presojenimi
  vrsticami kot vzorcem.
- Vsak navedek je strojno preverjen kot dobeseden ob zajetih bajtih strani in ni daljši od 15 besed.
- Stran organizatorja je razbrana iz njegovih odgovorov (npr. »glasujte ZA«, »smo odločno PROTI«). Pri
  dveh združenjih (lastniki nepremičnin, sobodajalci) je opora šibka: podpirata posamezen ukrep, ne
  izrecno zakona; uvrščena sta med zagovornike.
- Pri pregledu so popravljene štiri presoje (spodaj). Ročno so pregledane vse vrstice »v nasprotju« in
  vrstice s ponavljajočimi se trditvami (milijarda, število upravičencev kapice, prenehanje pogodbe, pripisi
  ZPIZ in Fiskalnemu svetu); naključni vzorec 60 vrstic je slepo presodil še en agent (spodaj).

## Organizatorji

| stran | organizatorji |
| --- | --- |
| za zakon (17) | Ambrož Demšar; Društvo Hervardi; Društvo Nova smer; Društvo ONO; Društvo Usidrani; Družinska pobuda; GZS; Nova socialdemokracija; OZS; SLS; TZS; Zbor za republiko; ZDOPS; ZDS; Združenje lastnikov nepremičnin v Sloveniji; Združenje sobodajalcev Slovenije; Zedinjena Slovenija |
| proti zakonu (16) | Danes je nov dan; Amnesty International Slovenije; Center za družbeno raziskovanje; KNSS - Neodvisnost; KS 90; KSJS; KSS Pergam; Levica; Mi, socialisti!; PIC; Slovenska filantropija; SZS Alternativa; Socialni demokrati; Stranka Nič od tega; Visokošolski sindikat Slovenije; ZSSS |

Število vrstic po organizatorju in presoji je v izpeljani tabeli. Nova socialdemokracija je poslala le
izjavo brez odgovorov na posamezna vprašanja; združenji lastnikov nepremičnin in sobodajalcev sta
odgovorili na eno ali dve vprašanji.

## Kaj pokaže primerjava z registrom

Lastni sklepi na podlagi [`campaign-chats-claims.csv`](campaign-chats-claims.csv):
- **Mehanika ukrepov je na obeh straneh večinoma pravilno opisana**: seznam živil s 5 % DDV, kapica,
  pogoji za polno pokojnino ob delu, postopek po 119.a ZDR-1, regresni zahtevki ZZZS.
- **Zagovorniki izgubijo pridržke** pri dohodnini od najema (vežejo jo na dolgoročni najem, zakon pa le
  na najemnika), pri trditvi, da zakon nikomur ne vzame pravic (delna pokojnina 40 % oziroma 20 % je
  črtana), pri delu prispevkov, ki naj bi se vrnil prek dohodnine, in pri trditvi, da delavci pri
  poškodbah ostanejo nespremenjeno varovani.
- **Nasprotniki izgubijo pridržke** pri »1,2 milijarde na leto« (ocena Fiskalnega sveta velja za 2027 in
  vključuje začasne ukrepe), pri samodejnem prenehanju pogodbe brez postopka za nadaljevanje in pri
  neoznačenih številkah enega ocenjevalca.
- **Obe strani navajata številke, ki jih register ne more potrditi**: »po oceni ZPIZ«, »Fiskalni svet
  približno 900 milijonov« (trije zagovorniki za 2027, SZS Alternativa kot dinamično oceno), povprečno
  pokojnino, učinke na čakalne vrste in najemnine.

## Trditve v nasprotju z registrom

| organizator (stran) | trditev | zakaj |
| --- | --- | --- |
| Družinska pobuda (za) | najemna pogodba vsaj za 3 leta davek zniža še bolj | novi 135.č člen ZDoh-2 trajanja najema ne pogojuje; stopnja 5 % je odvisna le od najemnika |
| Socialni demokrati (proti) | ukrep je za zaposlene, ne za kmete, obrtnike in samostojne poklice | novi 115.a člen ZPIZ-2 zajame tudi tiste, ki opravljajo dejavnost; le prenehanje pogodbe po 119.a velja samo za zaposlene |
| Visokošolski sindikat (proti) | kapica koristi le peščici zdravnikov | prag leži med mediano in zgornjim kvartilom plač zdravnikov ([`cap-study.md`](cap-study.md)); enako kot pri CNVOS |
| KSJS (proti) | zaradi kapice bo »samo zdravstvena blagajna po ocenah ZZZS letno izgubila 137 milijonov evrov« | po oceni ZZZS je to skupni izpad štirih ukrepov v obeh blagajnah; za kapico ZZZS navaja 82,6 milijona za OZZ in 95,8 milijona za obe blagajni ([`participants-objections.md`](participants-objections.md)) |
| SZS Alternativa, ZSSS (proti) | zakon je bil sprejet po nujnem postopku | vložen in sprejet je bil po rednem postopku ([`timeline.md`](timeline.md)); da je omnibus, drži |

## Popravljene presoje

- Po neodvisnem pregledu v8 (Fable N4) je bilo izostreno pravilo 4 ([`campaign-claims.md`](campaign-claims.md)).
  Trditev Stranke Nič od tega, da delavcu z minimalno plačo zakon prinese le prispevek za dolgotrajno oskrbo,
  je iz »v nasprotju« prešla v »deloma«: napačna izjema (prispevek zaposlenemu ostane) delavcu prinese manj, ne
  več, zato sklepa ne obrne, izpuščeno znižanje DDV na hrano pa je odvisno od prenosa v cene. Levičina
  »pogodba se odpove po zakonu« je iz »podprto« prešla v »deloma«, ker vrstica ne omeni nadaljevanja; enako kot
  »avtomatično preneha« (presoja je odvisna od tega, ali vrstica omeni pot nadaljevanja, ne od besede). V
  nasprotju je zdaj šest trditev, ena zagovornikov in pet nasprotnikov; števila so majhna in občutljiva na to mejo.
- Vzdevki bralcev v lokatorjih (npr. »Klepet, vprašanje 8: …«) so po pregledu v8 (Fable N12) nadomeščeni z
  »bralec« oziroma »bralec A/B/C«, kadar si isto številko vprašanja delijo različni bralci; lokator ostane
  uporaben skupaj z identifikatorjem organizatorja. Preslikava ni javna.

- Trditve o oceni ZZZS (137 milijonov; KSJS, Pravni center): prej »ni obravnavano«, ker je register napačno
  navajal, da skupna ocena ZZZS ni zajeta. Zajeta je bila v mnenju ZZZS in preglednici (pregled v4, Codex
  N3). Pravni center: »podprto«; KSJS, ki znesek pripiše le kapici: »v nasprotju«. Enako na straneh
  nasprotnikov (protirazkroju.si »podprto«, ZSSS 207 milijonov »deloma«).

- »Po nujnem postopku« (ZSSS, SZS Alternativa): agenta sta označila »v nasprotju«. Pri pregledu je bilo to
  spremenjeno v »deloma«, ker je zakon po trajanju bližje nujnim zakonom ([`timeline.md`](timeline.md)).
  Neodvisni pregled različice 3 (Codex N1) je pokazal, da je to v nasprotju s pravilom 1: hitrost ne
  spremeni vrste postopka, trditev pa govori o vrsti. Zato znova »v nasprotju«, za oba organizatorja;
  opomba navede trajanje posebej, ne da bi ga presojala.
- »Pogodba avtomatično preneha« brez pridržka (Slovenska filantropija, SZS Alternativa): agent je označil
  »podprto«. Popravljeno v »deloma«, enako kot pri drugih organizatorjih in na straneh kampanje (pravilo 5).
- Kategorični trditvi (GZS: del izpada se bo »zagotovo« vrnil; ZSSS: država »nima prav nobenega
  izračuna«): obe sta bili »podprto«. Po neodvisnem pregledu različice 3 (Codex N2) sta »deloma«: rezultat
  modela ni gotova napoved, odsotnost samofinanciranja v zajetih ocenah pa ne dokaže, da drugega izračuna
  ni ali da sistemov ni mogoče financirati. Enaka presoja kot pri drugih trditvah »denar se vrne«.
- Neodvisni pregled različice 3 (Gemini P2-2, Codex N3): »samodejno prenehanje« (KS 90) iz »podprto« v
  »deloma«, kot pri drugih organizatorjih (prejšnje iskanje po »avtomat« sopomenke ni zajelo); ugodnejše
  vrednotenje dodatne dobe »3 % letno« za prejemnike 100 % pokojnine (SZS Alternativa) iz »deloma« v
  »podprto«, ker ga določa že zajeti 37. člen ZPIZ-2 (1,5 % za šest mesecev). Opombe še šestih vrstic, ki
  so navajale, da pravila ZPIZ-2 niso zajeta, so popravljene; presoje ostanejo.
- Po zajemu zakonov 1. 12. 2026 je neodvisni pregled različice 3 (Codex N3) pokazal, da so nekatere
  presoje še navajale, da zakon ni zajet. Popravljene so ob zajetih besedilih: sodelovanje koncesionarjev v
  24-urnem varstvu (ZZDej 51.a, 44.f in 5. člen; obveznost ostane, črtana sta pogodbena podlaga in zgornja
  meja plačila, zato »deloma«, tudi na straneh kampanje), omejitve kratkotrajnega najema (ZGos-1, 22. člen),
  obseg dohodka iz oddajanja premoženja (ZDoh-2, 75. in 76. člen) in plačnik prispevka za poškodbo pri
  delu (ZZVZZ, 47. in 49. člen).
- Ko sta bili 4. 12. 2026 zajeti spremembi ZDoh-2 iz leta 2022 (`ul-2022-39-zdoh2z`, `ul-2022-158-zdoh2aa`), je
  trditev, da je bil davek na najemnine že leta 2022 znižan na 15 % in so najemnine rasle, iz »ni obravnavano«
  popravljena v »deloma«. Po zajemu SURS 0400608S sta časovni navedbi Pergama in KSJS »podprto«: indeks je leta 2022 zrasel za 12,5 % december/december oziroma 18,9 % na letnih povprečjih. Enaka časovna razlaga velja za obe navedbi; vzročni učinek ni ugotovljen. Trditev Družinske pobude o vplivu zvišanja davka na najemnine in prihodke ostaja »ni obravnavano«. Primerjava 2015–2023 ne ponovi 73 % iz sestavljene navedbe Danes je nov dan; potrebujemo njeno izvorno serijo. Glej `distribution.md` in `analysis/rent-index-check.mjs`.

## Slepi pregled vzorca (1. 12. 2026)

Agent, ki presoj ni videl, je ob registru znova presodil naključni vzorec 60 vrstic (seme 20261201;
30 zagovornikov, 30 nasprotnikov). Ujemal se je v 51 vrsticah. Od devetih razlik:
- **Popravljene (4).** 91 % razvitosti EU je v registru (UMAR), zato »podprto«. Ugodnejše vrednotenje
  dodatne dobe je v 37. členu ZPIZ-2, ki je bil že zajet, zato »podprto«. Trditev, da prejšnja vlada ni
  poskrbela za podzakonske akte ZGos-1, je »deloma«, ker register navaja uredbo in nove pravilnike. Trditev
  o davkih, ki »favorizirajo bogate«, je vrednostna sodba in je odstranjena.
- **Razrešena z novim virom (1).** »Doslej je bila to odločitev delavca«: po zajetem ZDR-1 je »deloma«. Z
  istim virom je popravljenih še šest vrstic o prejšnji ureditvi: štiri v klepetih in dve zrcalni trditvi
  zagovornikov na straneh kampanje (»delodajalec ni imel nobene besede«).
- **Ohranjene (4).** Navedbe tujih zgornjih mej prispevkov register hrani le kot navedbo predlagateljev
  (»ni obravnavano«). Pri 7-odstotni olajšavi za tuje strokovnjake je v registru le obstoj ukrepov. »Samo
  najbolj premožnim« ostane »podprto« kot druge enake trditve (pravilo 5). Za priznanje, da omejitev
  regresa ne omejuje odškodnine delavca, je presoja »deloma« zrcalna presoji zagovornikov.

Ujemanje 51 od 60 pove, da so presoje v večini ponovljive; ne pove, da so vse pravilne.

## Česa ne vemo

- Kako je RTV izbrala vprašanja in ali je kazalo po zajemu dopolnila.
- Ali so odgovori organizatorjev, ki niso odgovorili v klepetu, drugje.

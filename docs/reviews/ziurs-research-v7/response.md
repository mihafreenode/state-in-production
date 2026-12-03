# Odziv raziskave na neodvisni pregled, različica 7

**English abstract.** The research's response to the independent review of candidate `86e6ad5`. Only
[Codex](codex/README.md) reviewed this version, by the owner's choice. Codex asked for corrections. It found
no P1 issue and judged all seven corrections made after the sixth review to hold. It made nine new findings,
five P2 and four P3.

Each finding was checked before anything was changed, against:
- the captured OECD schedules (every schedule per country);
- the MISSOC workbook cells it cites (the Netherlands, Spain, Slovenia);
- the OECD terms;
- the debate transcript row;
- the fiscal table;
- the reader's code.

All nine held. The corrections are in seven commits, `4fe1b3d` to `512fcb2`.

No hypothesis verdict changed. What changed in the EU ceiling comparison:
- the count of 18 members that cap at least one contribution in some form, and of nine that do not, stands;
- the sub-count of "full" ceilings (15) is withdrawn, because the OECD tables show several schedules per
  country and some of them stay uncapped;
- the main ceilings now run from 0.64 to 8.3 times Eurostat's average wage, with a median of 1.84 for the
  16 members on that measure; Lithuania and Poland are shown apart;
- the ZIURS cap stays at 2.31 times the average wage, above 10 of those 16.

In the debate the "800 million to 2 %" claim is again partly supported, so four claims are contradicted, two
on each side.

## Odziv po ugotovitvah

| ugotovitev | presoja | kaj je narejeno | commit |
| --- | --- | --- | --- |
| N1 (P2) — prva lestvica OECD ne utemelji števila polnih mej | drži: Češka ima omejeno le drugo lestvico delojemalca (7,1 % z `U_TH` in `MAX_C`); Luksemburg, Poljska in Litva imajo ob omejeni še neomejeno drugo lestvico | skript razvrsti vse lestvice; stran je »meja«, če se ustavi vsaj ena lestvica, in tabela navede razred vsake; podštevilo »polnih« mej (15 od 27, 11 od 22) je umaknjeno iz registra, poročila, statusa in opomb trditev; ostane 18 od 27 z mejo vsaj enega prispevka ali padajočo stopnjo (OECD: 12 od 22 z lestvico, ki se ustavi, Češka zdaj med njimi; 14 od 22 v neki obliki, nespremenjeno) | `4fe1b3d` |
| N2 (P2) — nizozemska glavna meja ni pokojninska | drži: MISSOC (vrstici 8 in 41) veže starostno zavarovanje na nacionalna zavarovanja z osnovo 38.883 EUR; 79.412 EUR je meja zavarovanj zaposlenih | glavna nizozemska meja je 38.883 EUR (0,64-kratnik), meja zavarovanj zaposlenih ostane navedena; skript preveri tudi navedka o vejah | `e19c11c` |
| N3 (P2) — mediana združuje različna imenovalca | drži: Litva in Poljska sta bili v mediani z zakonskima večkratnikoma (5 in 2,5) | mediana in razvrstitev uporabljata le 16 mej, deljenih z isto Eurostatovo plačo (mediana 1,84, od 0,64 do 8,3; 10 od 16 nižjih od kapice ZIURS); Litva in Poljska sta navedeni posebej; popravljeni register (povzetek in telo), A (povzetek, 7. in 12. poglavje), B, README in status | `e19c11c` |
| N4 (P2) — Španija ni zgled omejenega zdravstvenega prispevka | drži: MISSOC (vrstica 17) zdravstveno varstvo financira iz splošnih davkov; vrstica 10 loči osnovi za brezposelnost in nezgode | Španija je odstranjena iz zgledov; nova vrsta zapisa »tax-funded« (ni prispevka, se ne šteje kot neomejen); opis španske osnove popravljen; število šestih držav z neomejenim zdravstvenim prispevkom ostane | `e19c11c` |
| N5 (P2) — upravičenost ne ovrže koncentracije koristi | drži: register ima podatke o upravičencih in fiskalne stroške po ukrepih, ne porazdelitve zneskov koristi | Šegova trditev je znova »deloma« z razlogom, da podatki o upravičencih delež postavijo pod vprašaj, a ga ne merijo (enako kot zrcalna trditev o »privilegiranem 1 %«); razprava ima 4 trditve v nasprotju (2 in 2), 121 »deloma«; popravljeni `dz-debate.md` (povzetek, ročni pregled, ugotovitve), `campaign-claims.md`, README in status | `a671602` |
| N6 (P3) — pri Glaviču se primerjata različni meri | drži: zakonske stopnje 2026 v MISSOC se seštejejo v 17,10 % za delodajalca in 23,10 % za delojemalca (pred pavšalom) | opomba loči zakonske stopnje od povprečnih stopenj OECD pri povprečni plači: 17,1 % je podprto, 23,2 % odstopa za 0,1 točke, evropskih številk avtorja ni mogoče ponoviti na navedenem naboru; presoja »deloma« ostane | `6c0e303` |
| N7 (P3) — neoznačena ocena izvzeta iz pravila 3 | drži: ministrstvo za finance nižji davek na najemnine ocenjuje na 21 mio EUR, Fiskalni svet na 40 | Verbičev razpon 30–50 mio EUR je »deloma«; Verbič ima 6 podprtih, 14 deloma, 4 v nasprotju in 4 ni obravnavano; popravljena `stakeholder-positions.md` (povzetek in telo) in status | `282ed95` |
| N8 (P3) — bralnik xlsx izgubi položaje izpuščenih vrstic | drži (preverjeno ob kodi) | vrstice se postavijo po atributu `r`; dodan test z izpuščeno vrstico (31 testov); omejitev v `docs/tooling-opportunities.md`; izpeljave iz MISSOC se ne spremenijo | `621c241` |
| N9 (P3) — pravilo OECD izpusti pogoj prenosa zahteve po navedbi | drži: pogoji OECD, razdelek 3, »Permitted Use« | pogoj je v pravilu `oecd-data-` in v `sources/rights.csv`; izpeljana tabela `eu-ssc-ceilings.csv` ga navaja v glavi; `docs/licensing-policy.md` določa, da tabela, izpeljana iz podatkov s takim pogojem, pogoj navede in se deli z njim | `512fcb2` |

## Česa nismo naredili

- Števila »polnih« mej nismo nadomestili z novim: razvrstitev, katere veje so omejene, je zdaj iz tabel
  MISSOC (`eu-ssc-branches.csv`), kot predlaga pregled.
- Nominalnih mej za Litvo in Poljsko nismo zajeli iz nacionalnih virov; ostajata zakonska večkratnika,
  prikazana posebej.
- Ustreznosti licence CC BY 4.0 za izpeljane tabele ob pogojih OECD nismo presojali pravno; pogoj je zapisan
  ob tabeli. Lastnik je 3. 12. 2026 odgovoril, da ga ureditev ne moti; ostane tako: naš prispevek k tabeli
  (razvrstitev, izpeljava) je pod CC BY 4.0, podatki OECD v njej ostanejo pod pogoji OECD, ki jih glava
  tabele navaja.
- Brief pregleda v7 je zamrznjen in še navaja prejšnja števila (pet trditev v nasprotju v razpravi).

Preverjanje po popravkih (3. 12. 2026): testi orodij 31 od 31; viri 355 vrstic, 0 težav; razredi pravic
92 / 71 / 192; vsi skripti in izrisi preiskav brez razlik ob ponovnem zagonu; REUSE skladno.

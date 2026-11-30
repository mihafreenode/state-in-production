# Država ni development branch

**Raziskava o ZIURS, razvojni politiki in upravljanju sprememb v kompleksnih družbenih sistemih**

> **Stanje (30. 11. 2026): zajeti so prvi primarni viri, prebrano je sprejeto besedilo zakona.**
> Repozitorij vsebuje raziskovalno nalogo, metodo, pravila sledljivosti, 99 shranjenih
> virov in strukturni popis vseh 63 členov sprejetega besedila. Popis pove, kaj besedilo
> določa, ne kakšne učinke ima. Ugotovitev raziskave še ni, zato jih ta dokument ne navaja.

## Abstract (English)

This repository holds an independent, interdisciplinary study of Slovenia's *Zakon o
interventnih ukrepih za razvoj Slovenije* (ZIURS, Act on Intervention Measures for the
Development of Slovenia), adopted in May 2026.

- **Question.** Beyond whether individual measures help or harm: how should a mature
  democracy change a complex social system that must keep running while it is reformed?
- **Lens.** The law is read the way an engineer reviews a very large pull request: a full
  change manifest, a dependency matrix, and an assessment against practices for changing
  critical production systems (small batches, blast radius, reversibility, observability).
  The limits of that analogy are a required part of the study, not a footnote.
- **Stance.** Ten starting hypotheses are treated as claims to test and, where the evidence
  says so, to reject. The strongest arguments of both supporters and opponents are examined.
  The study prescribes no political decision.
- **Integrity.** Every source is archived with URL, retrieval time and hash. Every claim
  resolves to an evidence register entry. Every number and chart is produced by a script
  from stored data, so the work can be rerun and audited.
- **Output.** A Slovenian research report and public essay with infographics, each with an
  English abstract.
- **Status.** 99 sources are captured, including the complete parliamentary file. The
  adopted text has been read and indexed article by article (what it says, not what it
  causes). The repository contains no findings yet.

## Kaj je to

Neodvisna interdisciplinarna analiza Zakona o interventnih ukrepih za razvoj Slovenije
(ZIURS), sprejetega maja 2026: njegove vsebine, ekonomskih učinkov, zakonodajnega postopka
in institucionalnih posledic.

Osrednje vprašanje ni samo, ali so posamezni ukrepi koristni ali škodljivi, temveč:

> Kako bi morala zrela demokratična država upravljati spremembe kompleksnega družbenega
> sistema, ki mora med izvajanjem reform neprekinjeno delovati?

Zakon beremo tako, kot inženir pregleda zelo velik pull request: s popolnim popisom
sprememb (change manifest), matriko odvisnosti in presojo po praksah varnega uvajanja
sprememb v kritična produkcijska okolja. Kje se ta analogija poruši, je obvezen del
raziskave.

Raziskava ni referendumska propaganda in ne predpisuje politične odločitve.

## Kaj raziskava preverja

Deset izhodiščnih hipotez (H1 do H10) je predmet preverjanja, ne vnaprejšnji sklep. Za
vsako iščemo najboljše argumente za in proti, posebej dokaze, ki bi jo lahko ovrgli.

| sklop | hipoteze |
| --- | --- |
| razvojni učinek in javne finance | H1, H2, H3 |
| razvojna kapica pri 7.500 EUR bruto | H4 |
| struktura zakona in omnibusni pristop | H5, H6, H8 |
| prenosljivost inženirskih načel | H7 |
| blaginja in institucije | H9, H10 |

Celotno besedilo naloge, z vsemi hipotezami, zahtevanimi viri in končnimi vprašanji, je
shranjeno dobesedno:
[prompts/2026-11-30-initial-research-prompt.md](prompts/2026-11-30-initial-research-prompt.md).

## Kaj bo nastalo

| | rezultat |
| --- | --- |
| A | glavno raziskovalno poročilo |
| B | povzetek za bralca brez predznanja (executive summary) |
| C | popis zakonodajnih sprememb (legislative change manifest) |
| D | register dokazov (evidence register) |
| E | pregled hipotez |
| F | graf odvisnosti med ukrepi |
| G | alternativna, modularna arhitektura reform |
| H | neodvisni kritični pregled raziskave |
| I | javni esej *Država ni development branch* |

Končni izdelek je članek z infografikami, objavljen na LinkedInu, ki vodi nazaj v ta
repozitorij. Vsi izdelki so v slovenščini in imajo angleški povzetek.

## Sledljivost in ponovljivost

Vsako trditev in vsako številko je mogoče preveriti brez zaupanja avtorju.

- **Viri so shranjeni, ne samo navedeni.** Vsak vir ima zapis z naslovom, izdajateljem,
  povezavo, časom pridobitve in zgoščeno vrednostjo (sha256) shranjene datoteke. Če
  dokument ni dostopen, je to izrecno zapisano.
- **Vsaka trditev ima vpis v registru dokazov:** vir, natančno mesto (člen, stran,
  poglavje), kaj vir dejansko dokazuje in kje so njegove omejitve.
- **Vrste trditev so ločene:** preverjeno dejstvo, pravna interpretacija, empirična
  ugotovitev, rezultat modela, strokovno mnenje, lasten analitični sklep, hipoteza, odprto
  vprašanje.
- **Številke in grafi nastanejo s skripti** iz shranjenih podatkov. Nič ni vpisano ali
  narisano ročno, zato je vsak izračun mogoče ponoviti.
- **Nič ni izmišljeno.** Kar ni znano, je zapisano kot neznano, skupaj s tem, kdo bi lahko
  odgovoril.
- **Prvotni predlog zakona in sprejeto besedilo sta ločena predmeta.** Pripomba na prvega
  se ne pripisuje drugemu.
- **Zgodovina sprememb je revizijska sled.** Shranjeni viri in naloga se ne prepisujejo.

Raziskavo izvajajo AI agenti po navodilih človeka. To, česar se model »spomni«, ni vir,
temveč kvečjemu sled, ki jo je treba preveriti v shranjenem dokumentu.

## Kje je kaj

| pot | vsebina | stanje |
| --- | --- | --- |
| [prompts/](prompts/) | raziskovalna naloga, dobesedno | obstaja |
| [docs/language-policy.md](docs/language-policy.md) | jezikovna politika | obstaja |
| [AGENTS.md](AGENTS.md) | pravila dela za agente in sodelavce | obstaja |
| [semantic-core/](semantic-core/) | pripeta metoda, samo za branje ([zapis](semantic-core.pin.md)) | obstaja |
| [sources/](sources/) | shranjeni primarni viri, njihov seznam in register pravic | 107 virov, 83 javnih; prebran eden |
| [evidence/](evidence/) | register dokazov: popis sprejetega besedila po členih | prva plast |
| [data/derived/](data/derived/) | indeks zakonodajnega spisa DZ (dokumenti, priloge, glasovanja) | obstaja |
| [tools/](tools/) | orodja za zajem virov in izpeljavo indeksa | obstaja |
| [docs/tools.md](docs/tools.md) | seznam zunanjih orodij (Node.js, Poppler, Tesseract) in namestitev | obstaja |
| `analysis/` | skripti za izračune in grafe | še ne |
| `model/` | semantični model, odprta vprašanja | še ne |
| `figures/` | infografike | še ne |
| `report/` | rezultati A do I | še ne |
| `article/` | članek za LinkedIn | še ne |

## Metoda

Delo sledi metodi [semantic-core](https://github.com/mihafreenode/semantic-core), ki je v
repozitorij pripeta kot nespremenljiva kopija. Njeno jedro: dokaz ni samodejno resnica,
negotovost se ohrani in ne ugane, vsaka izpeljava pove, iz česa izhaja.

Preverjanje, da pripeta kopija ni spremenjena:

```powershell
node semantic-core/tools/check-pin.mjs
```

## Licenca / Licence

Izvirna raziskovalna vsebina je na voljo pod [CC BY 4.0](LICENSES/CC-BY-4.0.txt), izvirna
programska koda pod [MIT](LICENSES/MIT.txt). Vsebino smete kopirati, razširjati, prevajati,
spreminjati in uporabljati tudi komercialno, če navedete vir. Navedba vira ne pomeni, da
avtor podpira vašo rabo ali vaše sklepe.

Arhivirani viri tretjih oseb v `sources/files/` in pripeti `semantic-core/` s tem **niso**
zajeti; ohranijo svoj pravni status. V repozitoriju so samo viri, za katere je pravica do
nadaljnje objave ugotovljena z razumno gotovostjo (83 od 107). Preostalih 24 je navedenih
z naslovom, URL-jem, časom pridobitve in sha256; pridobite jih z
`node tools/capture-source.mjs --fetch-missing`. Razvrstitev je v
[sources/rights.csv](sources/rights.csv). To ni celovita pravna potrditev.

Podrobnosti: [LICENSE](LICENSE), [docs/licensing-policy.md](docs/licensing-policy.md).
Navajanje: [CITATION.cff](CITATION.cff); navedite tudi commit ali izdajo.

**English.** Original research content is licensed CC BY 4.0 and original software MIT:
copy, share, translate, adapt and reuse commercially, with attribution. Attribution does
not imply endorsement. Archived third-party sources and the pinned `semantic-core/` are
not covered and keep their own status. The repository contains only sources whose
redistribution right is established with reasonable confidence (83 of 107); the other 24
are listed by title, URL, retrieval time and sha256 and can be refetched and verified.
This is not a comprehensive legal clearance.

## Povezave

- Članek na LinkedInu: *bo dodano*
- Javni repozitorij: *bo dodano*

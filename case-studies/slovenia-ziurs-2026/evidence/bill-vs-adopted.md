# Predlog in sprejeto besedilo: strukturna primerjava

**English abstract.** First step of the legislative "code review": the bill filed on
10 April 2026 against the text adopted on 11 May 2026. The bill has 59 articles, the
adopted text 63. Four articles were added during the procedure; the other 59 keep their
order. A word-level similarity score per article pair shows where the texts differ and is
used only to decide what to read next. Among the differences established here: a penalty
provision still cites "article 37" although the provision it refers to became article 40.
Every differing pair was then read. We classify 19 changes as substantive, 11 as technical and
10 as no apparent change; the classification is our own. Among the substantive changes: the
severance sentence in the new article 119.a ZDR-1 was deleted, and the energy VAT cut went from a
fixed period (read only in the OCR text of the bill) to an option the Government may use by decision for at most nine months.
What changed inside each article is recorded in `ziurs-changes-in-procedure.csv`,
and which amendment changed it and why in `amendment-tracing.md`; the four added articles are traced
below (1 December 2026).

Stanje: 30. 11. 2026, dopolnjeno 2. 12. 2026. Primerjava pove, **kje** se besedili razlikujeta in **kaj** se je
spremenilo. **Kdo** je spremembo predlagal in **zakaj**, je izsledeno pozneje v
[`amendment-tracing.md`](amendment-tracing.md).

## Vira

| | vir | oblika |
| --- | --- | --- |
| predlog zakona, 10. 4. 2026 | `dz-15x-232cf9f433bc-1` | sken, 97 strani; členi na straneh 32 do 50 |
| sprejeto besedilo, 11. 5. 2026 | `dz-15x-2839512cd88e-1` | besedilna plast, 23 strani |

Besedilo predloga je prepoznano z OCR (`data/derived/ocr/`), zato vsebuje napake
prepoznave. Kar je spodaj označeno kot preverjeno ob sliki strani, sem prebral na
izvirnem skenu.

## Ugotovljeno

1. **Predlog ima 59 členov, sprejeto besedilo 63.** *Preverjeno dejstvo.* Naslovi členov
   1 do 59 so v prepoznanem besedilu predloga najdeni po vrsti; skript se ustavi, če
   kateri manjka. Za sprejeto besedilo isto preveri `check-articles.mjs`.

2. **Med postopkom so bili dodani štirje členi.** *Preverjeno dejstvo o besedilih.* Dodali so jih
   amandmaji PS NSi, SLS, FOKUS za nove 27.a, 29.a, 33.a in 43.a člen, ki jih je odbor sprejel 7. 5.
   2026 (`P-ODBOR-SPREJEL` v [`../model/amendment-inquiry.json`](../model/amendment-inquiry.json)).
   Obrazložitve (`dz-15x-37343fba1187-1`, preverjeno ob slikah strani; povzetek, ne navedek):
   - 27.a → 28. člen: zahteva po dveh letih izkušenj odgovornega nosilca preprečuje zaposlovanje mladih
     specialistov, zlasti v manjših krajih (str. 9–10);
   - 29.a → 31. člen: koncesionarji naj dobijo plačilo tudi za storitve nad obsegom koncesije, kot ga
     uredba o programih že spodbuja pri preseganju do 20 %, da se skrajšajo čakalne dobe (str. 10);
   - 33.a → 36. člen: 32. člen ZDIUPZ se sklicuje na napačen odstavek ZZDej in ni več potreben, ker
     29.a odpravi omejitev plačila preseganja (str. 12);
   - 43.a → 47. člen: roki iz 46. člena ZZDej-N se podaljšajo za 12 mesecev, da ne bi prenehale
     ambulante (str. 16).

   | sprejeti člen | vsebina | v predlogu |
   | --- | --- | --- |
   | 28. | ZZDej, 3.a člen: črta se tretja alineja petega odstavka | ni |
   | 31. | ZZDej, 42. člen: črta se četrti odstavek | ni |
   | 36. | ZDIUPZ: črta se 32. člen | ni |
   | 47. | tretji začasni ukrep: podaljšanje rokov iz ZZDej-N | ni |

   Predlog v 1. členu našteva dva začasna ukrepa (»se določata«, stran 32), sprejeto
   besedilo tri (»se določajo«). Obrazložitev členov v predlogu (strani 51 do 66) navaja
   za vsak člen spremenjeno določbo in teh štirih ne vsebuje.

3. **Preostalih 59 členov si sledi v istem vrstnem redu.** *Lastni analitični sklep,
   preverljiv.* Vsak sprejeti člen razen štirih dodanih je uparjen s členom predloga na
   istem mestu. Pravilnost uparitve kaže ujemanje besedil: 22 parov se ujema v 97 % besed
   ali več, pri nobenem paru besedili nista nepovezani.

4. **Sklic v kazenski določbi ni bil popravljen po preštevilčenju.** *Preverjeno dejstvo
   o obeh besedilih; da gre za posledico preštevilčenja, je lasten sklep.*
   - V predlogu 37. člen ureja znižano stopnjo DDV za energente, 38. člen pa v prvem
     odstavku kaznuje obračun DDV »po nepravilni stopnji (37. člen)«. Stran 45,
     preverjeno ob sliki strani.
   - V sprejetem besedilu sta ti določbi 40. in 41. člen. 41. člen še vedno navaja
     »(37. člen)«, 37. člen sprejetega besedila pa spreminja 86. člen ZZVZZ (stran 16
     oziroma 15 sprejetega besedila).
   - Kakšen pravni učinek ima tak sklic, je pravno vprašanje, na katero ta zapis ne
     odgovarja.

## Kje se besedili razlikujeta

Tabela [`data/derived/ziurs-bill-vs-adopted.csv`](../data/derived/ziurs-bill-vs-adopted.csv)
ima za vsak sprejeti člen uparjeni člen predloga, strani, število besed in delež ujemanja.
Izpelje jo `node tools/compare-bill.mjs`.

| oznaka | št. členov | pomen |
| --- | --- | --- |
| `same` | 22 | ujemanje 0,97 ali več |
| `edited` | 23 | ujemanje od 0,80 do 0,97 |
| `rewritten` | 14 | ujemanje pod 0,80 |
| `added` | 4 | člena v predlogu ni |

Delež ujemanja je merilo, **kaj prebrati najprej**, ne ugotovitev o spremembi:

- Pri kratkih členih (nekaj besed) ena napaka prepoznave zniža delež pod prag. Oznaka
  `edited` pri členih z manj kot 30 besedami zato sama ne pomeni spremembe.
- Oznaka `rewritten` z veliko razliko v dolžini je zanesljivejši znak. Največje razlike:
  19. člen (novi 115.a člen ZPIZ-2: 74 besed v predlogu, 472 v sprejetem besedilu),
  53. člen (51 in 193), 30. člen (16 in 65), 58. člen (22 in 68), 22. člen (24 in 63).

En primer vsebinske razlike, viden že v prepoznanem besedilu (drugi odstavek je pozneje preverjen ob
sliki strani 45, obdobje v prvem odstavku le v prepoznanem besedilu; glej spodaj): predlog v 37. členu določa znižano stopnjo DDV za energente za obdobje »od
1. julija 2026 do vključno 31. marca 2027« (stran 44), sprejeti 40. člen pa določa, da
jo za enkratno obdobje največ devetih mesecev lahko s sklepom uvede Vlada.

## Kaj se je spremenilo

Vseh 37 parov, ki niso označeni `same`, je prebranih, 1. 12. 2026 pa še vseh deset parov `same` s podobnostjo pod 0,995. Popis je v
[`ziurs-changes-in-procedure.csv`](ziurs-changes-in-procedure.csv): za vsak par vrsta
spremembe, opis in ali je bil predlog preverjen ob sliki strani ali samo v prepoznanem
besedilu.

| vrsta | št. | pomen |
| --- | --- | --- |
| `substantive` | 19 | spremenjena je vsebina pravila: pogoj, obseg, rok, pristojnost ali upravičenci |
| `technical` | 11 | isti poseg, natančneje zapisan, ali posledica druge spremembe |
| `none-apparent` | 10 | razlika je na ravni napak prepoznave ali razporeditve besedila |

Popravek 30. 11. 2026: 23. člen je bil prej označen `none-apparent`. Med pisanjem popisa sprememb
se je izkazalo, da sprejeto besedilo doda »za posamezen mesec« (predlog str. 39, sprejeto besedilo
str. 10, oboje ob sliki), kar je zahtevala Zakonodajno-pravna služba. Sprememba treh besed je bila
pod pragom primerjalnega orodja; zdaj je `technical`. Enako je bil 29. člen označen
`none-apparent`, čeprav sprejeto besedilo v 5. členu ZZDej črta en odstavek več (sedmi do
enajsti namesto osmi do enajsti; predlog str. 41, sprejeto besedilo str. 12, ob sliki); zdaj je
`substantive`.

Popravek 1. 12. 2026: orodje je tri pare z dejansko spremembo označilo kot `same`: 33. člen (53.b ZZDej;
predlog str. 41, sprejeto besedilo str. 12, ob sliki: okrajšava »javni zavod« namesto naštevanja, ki ga
že pokriva 3. člen ZZDej), 41. člen (besedni red) in 50. člen (»členi« → »člen«; predlog str. 47, ob
sliki). Vsi trije so `technical`. Pri drugih parih `same` so razlike napake prepoznave (npr. »8.« namesto
»6.« v 47. členu predloga, preverjeno ob sliki).

Razvrstitev je *lasten analitični sklep* o razliki med besediloma. Ne pove, kakšen učinek
ima sprememba v praksi.

Vsebinske spremembe, preverjene ob sliki strani predloga:

- **119.a člen ZDR-1 (sprejeti 24. člen).** Predlog je določal, da delavcu ob prenehanju
  pogodbe o zaposlitvi zaradi izpolnitve pogojev za starostno pokojnino »pripada
  odpravnina, kot jo določa 108. člen tega zakona« (stran 40). V sprejetem besedilu tega
  stavka ni.
- **DDV na osnovna živila (25. in 26. člen).** »Brezglutenski prehranski izdelki« so
  nadomeščeni s širšo opredelitvijo izdelkov, prilagojenih posebnim zdravstvenim,
  presnovnim ali fiziološkim potrebam; »pšenična bela moka« je postala »pšenična moka«.
- **DDV na energente (40. člen).** Predlog je določal obdobje od 1. julija 2026 do
  31. marca 2027 (prvi odstavek, le v prepoznanem besedilu; drugi odstavek preverjen ob sliki strani 45). Sprejeto besedilo pooblašča Vlado, da ukrep s sklepom uvede za enkratno
  obdobje največ devetih mesecev. Obvezna določba je postala diskrecijska.
- **Neuporaba ZGos-1 (42. člen).** Razširjena na podzakonske predpise; v dopolnjenem
  predlogu je člen izpisan krepko, torej ga je spremenil odbor.

Največja sprememba po obsegu, za zdaj preverjena samo v prepoznanem besedilu: novi
115.a člen ZPIZ-2 o dvojnem statusu je iz enega odstavka zrasel v deset, z novimi pogoji
in izključitvami.

Omejitev: bralni pripomoček (`tools/diff-articles.mjs`) izpušča razlike, krajše od štirih
besed, ker so večinoma napake prepoznave. Sprememba ene številke ali ene besede je zato
lahko spregledana; odkrije jo šele branje ob slikah strani.

## Česa ta korak ne pove

- **Drobne spremembe** (ena beseda, ena številka), glej omejitev zgoraj.
- **Kateri amandma** je spremembo vnesel in **kakšna je bila njegova obrazložitev** (odgovorjeno
  pozneje v [`amendment-tracing.md`](amendment-tracing.md)).
  Viri so v spisu: pregledi amandmajev, poročilo Skupnega odbora z dopolnjenim predlogom,
  uskladitveni amandma, zapisi glasovanj.
- **Katere pripombe** Zakonodajno-pravne službe, Vlade in drugih so bile upoštevane.
- **Vmesno stanje**: dopolnjen predlog zakona iz poročila Skupnega odbora je bil sprva izpuščen; zdaj ga
  `tools/compare-bill.mjs` v drugem koraku primerja s sprejetim besedilom (izhod v
  [`ziurs-changes-in-procedure.csv`](ziurs-changes-in-procedure.csv); uporablja ga tudi sled 41. člena).
  Popravljeno po pregledu v4, Codex N8.

## Metodološka opomba

Ta korak je narejen kot register dokazov z izpeljano tabelo. Zapisa preiskave po metodi
semantic-core (trditve, dokazi, njihova teža, odprta vprašanja v obliki, ki jo preverja
njegovo orodje) še ni. Smiseln postane v naslednjem koraku, kjer je treba ločiti, kaj
amandma trdi, kaj besedilo dokazuje in kaj je naš sklep.

# Neodvisni pregled ZIURS, različica 2 — Codex

**English abstract.** I recommend **requesting changes** before accepting candidate
`6e300b54d2c2e798da928eba2c1c35c45cedc71a`. Of the 21 earlier findings, 16 corrections hold and
five hold only partly, including regressions in the new material. The dependency analysis, fiscal
arithmetic and qualified conclusions on H1, H3 and H5 have improved substantially. Fourteen
derivation scripts reproduced the stored outputs byte for byte; all 18 tool tests passed.
However, the campaign assessments still apply inconsistent standards to equivalent claims, and
one new assessment repeats the pension-rights inference corrected after the first review.
The synthesis also attributes a ZIURS assessment to a pre-ZIURS IMF report, overstates agreement
between institutions, and omits the new Ministry of Finance estimate from the plain-language
cost comparison. There are five new P2 findings and two P3 findings, no P1 findings.
This AI-assisted review used Codex (GPT-6). It is not a fresh-context blind replication: the same
conversation retained the earlier review's context. New findings were formed before reopening
the earlier reviews for comparison.

Datum: 1. 12. 2026. Predmet je navedeni kandidat, ne poznejši razvoj raziskave.
Navodilo: [brief v2](../README.md); preverjeni odziv: [odziv v1](../../ziurs-research-v1/response.md).
Vse spodnje poti `evidence/`, `report/`, `analysis/`, `data/`, `article/` in `model/` so relativne
na [študijo primera](../../../../case-studies/slovenia-ziurs-2026/).
`tools/rights-register.mjs` in `tools/capture-source.mjs` sta orodji v korenu repozitorija.
Številke vrstic se nanašajo na kandidata; pri CSV je glava vrstica 1. Strani PDF so fizične strani
datoteke, razen kjer je izrecno navedena tiskana stran. ID vira pomeni vrstico v manifestu.

## 1. Priporočilo: zahtevati popravke

Popravki so vsebinsko izboljšali raziskavo: neodločeni hipotezi sta zdaj res neodločeni, koalicijska
pogodba ni več uporabljena napačno, omejitve referendumskega sklepa in razdelitve zakonov so
vidne, drugi pregled odvisnosti pa je ponovljiv in širši. Toda osrednja zahteva tega pregleda —
enako merilo za obe strani kampanje — še ni izpolnjena. Napake niso v seštevanju oznak, temveč v
njihovem določanju. Poleg tega kratka sinteza izgubi pomembne omejitve, ki jih podrobni register
pravilno ohranja. Pred sprejemom so potrebni ciljni popravki presoj in sinteze ter ponoven izračun
štetij. Ugotovitve ne dokazujejo namerne pristranskosti in ne razveljavljajo celotne raziskave.

## 2. Presoja vseh 21 popravkov po prvem pregledu

»Drži« pomeni, da popravek odpravi vsebinsko težavo; ne pomeni potrditve vseh sorodnih trditev.
»Delno« vključuje popravljeno glavno mesto z ostankom ali ponovitvijo napake drugje.

| Prejšnja ugotovitev | Presoja popravka | Preverjanje in preostanek |
| --- | --- | --- |
| Codex R1 — kapica in osnova vseh zavezancev | **delno** | `cap-study.md`, razdelek o pokojninskih pravicah, zdaj pravilno loči mesečno primerjavo od osebne odmere; ZPIZ-2O, PDF 5–6, potrjuje večletno osnovo, prehodno obdobje in izločanje let. Toda zadnji izpis `analysis/cap-pension-base.mjs:34` še kategorično napove nižjo osnovo zajetih zavezancev; nova kampanjska presoja ponovi sorodno sklepanje (N2). Popraviti tudi izpis in komentar o »najboljših 40 letih«. |
| Codex R2 — H1 in H3 | **drži** | Angleška tabela in slovenska razdelka H1/H3 v `hypothesis-review.md` ju označujejo kot neodločeni. Manjkajoče merilo preboja in primerjava alternativ pri enakem strošku sta ohranjena; modelni izid ni več dokaz širše hipoteze. |
| Codex R3 — pokritost pregleda odvisnosti | **drži** | Stara razlaga je popravljena na 11 od 91 parov. Novi `dependency-review-coverage.mjs` izpiše 66 od 66 parov **sklopov**, 117 zapisov; raziskava izrecno pove, da to ni pregled vseh parov členov. |
| Codex R4 — razdelitev povezanih členov v G | **drži** | `alternative-architecture.md`, »Usklajena delitev«, navede medsebojno odvisne predlagane zakone, učinek zamude/zavrnitve in izjemo od načel 1 in 5. Člen 60(1) je vezan na 53.b, 60(2) na 53.c ZZDej (sprejeto besedilo, PDF 22). Novega grafa med zakoni ni, kot odziv odkrito pove; besedilni opis vsebinsko odpravi zamolčano odvisnost. Dopustnost pogoja ni razglašena za dokazano. |
| Codex R5 — porazdelitev DDV | **drži** | `distribution.md`, poročilo in povzetek navedejo obe predpostavki: popoln prenos v cene in enak delež zajetih živil v porabi hrane. `food-vat-distribution.mjs` ponovi tabelo; razmerje porabe hrane med najvišjim in najnižjim kvintilom podpira približno dvakratni znesek samo v tem scenariju. |
| Codex R6 — obseg kapice | **delno** | Glavno besedilo pravilno omeji kapico na prispevke po ZPSV in vključi vse zavezance; sprejeto besedilo, PDF 7, novi 6.a člen. Toda `cap-study.md:3` še pravi »all social contributions«, `executive-summary.md:23–24` pa ostaja brez omejitve na ZPSV. Dopolniti ti samostojno berljivi mesti. |
| Codex R7 — pripis procesne kritike vsem zagovornikom | **drži** | Esej in povzetek pripis omejita na gospodarske organizacije. Zajeti `news-rtv-799103-delodajalci`, odstavek o načinu sprejemanja in napovedi popravkov, to podpira. Izvirni bajti so bili tokrat dosegljivi in njihov hash ustreza manifestu. |
| Codex R8 — merilo Ustavnega sodišča | **drži** | Esej ohrani tudi možnost istovrstnosti oziroma neločljive povezanosti in odprtost seznama meril; primerjava z 59. točko odločbe `usrs-u-i-106-26-odlocba`, PDF 22, popravek potrdi. |
| Codex R9 — enoletna prepoved | **drži** | `constitutional-court.md`, poročilo in G obseg vezanosti obravnavajo kot odprt. Odločba, 64. točka, PDF 23, izrecno odkloni presojo obsega; odklonilno mnenje Starmana, PDF 1–2, izrazi nerešeno napetost. |
| Codex R10 — zastareli popisi | **delno** | Izračuni in osrednje tabele so posodobljeni na 218 vezi in 12 sklopov. Novi razvoj je ponovno razšel z angleškima povzetkoma in seznamoma manjkajočih virov: N6. Zgodovinskega briefa v1 ne štejem za napako. |
| Codex R11 — spodnja meja 1,34 % | **drži** | `cap-occupations.mjs` vrne spodnjo mejo 1,339049 % in zgornjo 1,371589 %; objavljeni 1,34–1,37 % pravilno obravnava razred, ki ga prag seka. To ni ocena števila upravičencev po poklicih. |
| Gemini P1-1 — koalicijska pogodba in H5 | **drži** | V izvirnem `kp26-koalicijska-pogodba` (DOCX, `word/document.xml`) odst. 215 vsebuje hkratno prejemanje pokojnine in plače, odst. 48 kapico, odst. 161 zdravstveno zakonodajo. Register in H5 to upoštevata; splošna usmeritev ni izenačena s parametri ZIURS. |
| Gemini P2-1 — 64. točka in odklonilno mnenje | **drži** | Preverjeno ob istih straneh odločbe in mnenja kot Codex R9. Drugi razlog odklonilnega mnenja je dodan; večina ne razreši obsega poznejše prepovedi. |
| Gemini P2-2 — protislovje načel alternativne arhitekture | **drži** | G zdaj izrecno dopusti potrebno koordinirano delitev, pravilno razporedi oba odstavka 60. člena in obravnava tri načine koordinacije 2a/2b. Ne trdi, da je vsaka predlagana delitev neodvisna ali da je pogoj ustavno potrjen. |
| Gemini P2-3 — posplošitev pri pokojninski osnovi | **delno** | V popravljenih osrednjih razdelkih je omejitev pravilna, vendar ostaneta kategorični izpis skripta in nova kampanjska presoja. Dokaz in predlog popravka: Codex R1 ter N2; to ni dodatna ločena napaka. |
| Gemini P2-4 — mnenje nove vlade | **drži** | `dz-15x-72e107f18b4b-2`, PDF 2–4: mnenje podpira zakon, napove preverbo rokov in ne da nove številčne fiskalne ocene. Poročilo ima pravi vir; opis na PDF 3 je pravilno prepoznan kot opis predloga, ne sprejetega besedila. Poznejša novembrska ocena MF je drug dokument. |
| Gemini P2-5 — gotovost napak v eseju | **drži** | Esej loči mogoče vsebinske napake od preverjenih sklicev in prehitenih datumov ter omeji pripis gospodarskim organizacijam. Ni več trditve, da obseg in hitrost dokazano povzročita vse navedene napake. |
| Gemini P2-6 — zastareli seznami dokazov | **delno** | Večina popravkov drži, vendar nova zajema neposrednih virov OZS/ZDS nista prenesena v vse sezname omejitev. N6 je ponovitev iste težave v v2. |
| Gemini P3-1 — pogoji upokojitve | **drži** | `distribution.md` razlikuje tretji in četrti odstavek 27. člena: 62 let in 40 let dobe ter prehodna ureditev brez dokupa. ZPIZ-2O, PDF 4–5 (tiskani 10202–10203), to podpira. |
| Gemini P3-2 — povzetki NBER | **drži** | `cap-study.md`, tabela tujih raziskav, loči tujce od domačih in davke na dohodek od prispevkov; popravljene navedbe ustrezajo izvlečkom na PDF 2. Ta kontrola se opira tudi na preverjanje istih zajetih izvlečkov v prvem pregledu; tu ne ponavljam pregleda celotnih člankov. |
| Gemini P3-3 — 55. člen, PoDZ-1 in število amandmajev | **drži** | `dz-15x-3dcd491e656b-1`, PDF 1, potrdi obrazložitev uskladitve; izvirni PISRS JSON `pisrs-podz1-npb-67965328`, 141(3), potrdi pripravo izvirnika v ZPS. Izvleček `amendment-tracing.md` navaja 19. Zgodovinski `Q-REDAKCIJA` ostane nespremenjen, kar odziv izrecno razkrije; ni nov dokaz za širši sklep. |

Skupaj: **16 drži, 5 delno, 0 ne drži**. Ponavljajoče se težave so povezane v tabeli in spodaj,
ne seštete kot več neodvisnih dokazov.

## 3. Nove ugotovitve

### N1 — P2: kampanjske oznake še ne uporabljajo istega merila

**Mesto:** `evidence/campaign-claims.md`, pravila 1, 3 in 5; `supporters-claims.csv:14–16,42–43,66–67`
in `opponents-claims.csv:25,45,185,196,265–266`.

**Dokaz:** tri ponovljive razlike med vsebino presojane trditve in razlogom za oznako:

- Oprostitev prispevka za dolgotrajno oskrbo ob ohranitvi pravic je pri zagovornikih (14–16)
  »partly«, ker kritje izpada ni rešeno, pri SD (265) pa »supported«. Isto dejstvo je celo pri
  zagovornikih drugje »supported« (124–125, 140). Zajeti FAQ `camp-zaslovenijo-vprasanja`, vprašanje
  03, ne trdi, da je izpad že financiran. Sprejeto besedilo `dz-15x-2839512cd88e-1`, PDF 10,
  spreminja prispevke. Negotovost financiranja je pomembna, vendar ni dokaz spremembe upravičenosti.
- Trditev zagovornikov, da je bila finančna ocena predstavljena v predlogu (42–43), je »partly«
  zaradi njene nepopolnosti. V predlogu `dz-15x-232cf9f433bc-1`, PDF 18, ocena je. Pri nasprotnikih
  je pripis te iste ocene predlagateljem (25, 185) pravilno podprt kot navedek. Obstoj ocene in njena
  zadostnost sta različni trditvi; pravilo 1 zahteva to razlikovanje tudi pri zagovornikih.
- Nasprotnikova navedba 70 milijonov **po ZPIZ** (45, 196, 266) je »supported«, čeprav opomba izrecno
  pove, da ocena ZPIZ ni zajeta. Ujemanje z oceno Vlade ali bližina oceni ZZZS ne potrdi avtorstva.
  Pri 95 EUR **po TZS** (zagovorniki 66–67) pa odsotnost izračuna pravilno ostane »not addressed«.
  Obe navedbi potrebujeta ločeno presojo zneska in pripisa, brez zamenjave ustanove.

**Posledica:** štetje je računsko pravilno, vendar oznake niso primerljive po deklariranih pravilih.
Prvi primer kaže tudi nedoslednost znotraj ene strani; zato iz tega ne sklepam o namenu ocenjevalca.

**Predlog:** razdeliti trditve o pravicah/financiranju in obstoju/kakovosti ocene, nato enako presoditi
vse njihove ponovitve. Nezajeti pripis ZPIZ označiti kot nepreverjen tudi ob podprtem približnem
znesku. Ponovno pregledati sorodne vrstice obeh CSV in pognati `campaign-claims-summary.mjs`.
Ne zadostuje popravek samo primerjalne tabele.

### N2 — P2: nova presoja kapice spet sklepa o vsakem zavarovancu iz mesečne primerjave

**Mesto:** `evidence/opponents-claims.csv:33`; povezan ostanek `analysis/cap-pension-base.mjs:11,34`.

**Dokaz:** trditev iz `camp-protirazkroju-domov`, razlog 4, da po kapici ne bi bilo nikogar, ki bi
plačeval več, kot se odrazi v odmerjenih pokojninskih pravicah, dobi »supported«. Opomba to izpelje
iz primerjave približno 4.738 EUR z najvišjo osnovo 5.159,12 EUR, nato doda zavarovalno zgodovino.
Ponovni zagon skripta potrdi **aritmetiko**, ne te univerzalne posledice. ZPIZ-2O, PDF 5–6,
30. člen, določa večletno povprečje, prehodna obdobja ter neupoštevana leta. Mesečno vplačilo pod
navedenim pragom zato samo po sebi ne dokazuje dodatne pravice konkretnega zavarovanca. ZPS dodatno
pušča prenos kapice v odmero odprt (`dz-15x-20aa4c2676bd-1`, PDF 9; navedeno v popravljenem registru).

**Predlog:** oznako omejiti na dokazano konstrukcijo mesečne primerjave, univerzalno trditev pa
označiti najmanj kot le delno podprto z izrecnim manjkajočim dokazom. Izpis skripta naj pove,
da je preračunana kapica pod najvišjo osnovo, ne da bo zato osnova vseh zajetih nižja.
To je **nova uporaba stare napake** Codex R1/Gemini P2-3, ne nov očitek aritmetiki.

### N3 — P2: sinteza razširi institucionalno soglasje preko zajetih virov

**Mesto:** `report/executive-summary.md:122–124`; `evidence/international-assessments.md:16–19`;
`report/report.md:214–216`.

**Dokaz:** povzetek med ustanove, ki »vse štejejo ZIURS« za povečanje primanjkljaja, vključi IMF.
Zajeti `imf-cr-26-15-slovenia-article-iv-2025` je iz januarja 2026, pred predlogom zakona. Register
to pravilno pove in ga označi za izhodišče, ne oceno ZIURS. Poleg tega angleški izvleček registra
vsem štirim mednarodnim telesom pripiše širitev osnov DDV in dohodnine ter zoženje znižanih stopenj.
Svet, `eu-council-2026-slovenia-csr`, PDF 11 in 22, zahteva splošnejšo preusmeritev obdavčitve;
za znižane stopnje DDV ima že primerjalna tabela registra pri Komisiji/Svetu pomišljaj.
IMF (PDF 18 in 55, tiskani 13 in 50) in OECD (PDF 15) imata konkretnejša davčna priporočila,
vendar vseh podrobnosti ni mogoče pripisati vsakemu članu skupine.

**Predlog:** ločiti ustanove, ki zakon dejansko obravnavajo, od predhodnih priporočil IMF.
Skupno priporočilo omejiti na nižjo obremenitev dela z nadomestnimi viri, podrobnejše davčne
predloge pa pripisati posameznim ustanovam. Enake omejitve prenesti v slovenske in angleške povzetke.

### N4 — P2: ocene MF ni mogoče označiti za nižjo od razpona Komisije

**Mesto:** `evidence/fiscal-estimates.md:201–202`.

**Dokaz:** sklep pravi, da je nova vladna ocena nižja od ocen Fiskalnega sveta **in Komisije**.
MF navaja 647 mio EUR oziroma 0,8 % BDP (`mf-2026-11-ocena-ucinkov-ziurs`, PDF 1).
Komisijin razpon je 0,5–1,0 % BDP za 2026 (Svet, PDF 7, uvodna izjava 11).
0,8 je znotraj tega razpona. Poleg tega raziskava sama pravilno opozarja na različna leta in metode.
Ponovljeni `tools/fiscal-compare.mjs` podpira nižje posamezne zneske MF glede na FS, ne te razvrstitve
glede na Komisijo.

**Predlog:** obdržati konkretno primerjavo postavk MF/FS z omejitvami; pri Komisiji navesti razpon
in neprimerljivost obdobij/metod. Izbrisati nedokazano strogo razvrstitev.

### N5 — P2: kratek stroškovni povzetek izpusti novo oceno MF

**Mesto:** `report/executive-summary.md`, »Koliko stane« (vrstice 54–64).

**Dokaz:** bralec dobi le približno 1,2 milijarde FS in manj kot pol toliko pri predlagateljih.
Nova ocena MF, ki je osrednja novost v2, manjka. Iz `mf-2026-11-ocena-ucinkov-ziurs`, PDF 1–2,
in ponovljenega `fiscal-compare.mjs` sledita 766 mio EUR kot vsota postavk ter 647 mio EUR po
odštetju navedenih pozitivnih učinkov. Raziskava pravilno opozarja na metodološke razlike in
nerazloženo ministrovo številko 848 mio EUR. V `campaign-claims.md` prav odsotnost vmesne ocene MF
očita obema kampanjama; brez nje ostane tudi njena lastna poljudna primerjava nepopolna.

**Predlog:** dodati kratek stavek o 647 mio EUR po MF in o različni metodi oziroma obdobju.
Ocene ni treba potrditi kot boljšo ali je postaviti na isto metodološko raven z FS; bralec pa mora
vedeti, da poleg predlagateljev obstaja novejša, nižja vladna ocena. Ohraniti obstoječi pridržek,
da vsota FS vključuje začasne ukrepe in ni trajni letni strošek.

### N6 — P3: po drugem pregledu odvisnosti sta izvlečka in seznama virov spet zastarela

**Mesto:** `report/report.md:17,71–72`; `report/alternative-architecture.md:4`;
`report/hypothesis-review.md:242–243`.

**Dokaz:** angleška izvlečka še navajata 14 sklopov; `dependency-clusters.mjs` reproducira 12.
Poročilo in H10 med manjkajoče neposredne vire delodajalcev štejeta gradivo, čeprav sta v kandidatu
že `camp-ozs-skupna-izjava` in `camp-zds-prvi-korak`; uporabljena sta v kampanjskem registru in
poročilu. To ne pomeni, da so zajeta vsa delodajalska stališča, pomeni pa, da »le novinarsko poročilo«
ni več pravilen opis.

**Predlog:** uskladiti izvlečka z 12 sklopi in zožiti seznam dejansko manjkajočih virov.
Gre za regresijo Codex R10/Gemini P2-6 v novem gradivu.

### N7 — P3: dokaz licence OECD kaže na napačno stran

**Mesto:** korenski `tools/rights-register.mjs:87`; `sources/rights.csv`, vrstica vira OECD.

**Dokaz:** pravilo navaja »PDF page 3«. Pri zajetem `oecd-economic-survey-slovenia-2026`
je PDF 3 naslovna stran, obvestilo CC BY 4.0 z izjemami za gradivo tretjih oseb in pravili za
priredbe pa je na **PDF 4**. Obe strani sem pregledal kot sliki. Podlaga za razred 1 obstaja;
ugotovitev ne izpodbija licence in ne pomeni pravne potrditve vseh drugih pravic.

**Predlog:** popraviti lokator na PDF 4 in ponovno ustvariti register pravic.

## 4. Kar je preverjeno in drži

### Vsebinska preverjanja

- **Nova pravna robova 30–33 in 32–33:** primerjava sprejetega besedila, PDF 12–13, s prikazom
  dotedanje ureditve v predlogu, PDF 85 in 87, podpira povezavi. Izračun 12 sklopov sledi zapisanim
  pravnim robovom. Odsotnost robov med povezanimi komponentami sama ni neodvisen dokaz njihove
  samostojnosti; besedilo to omejitev in nepopoln pregled parov členov ohranja.
- **Pravilo fiskalnih vezi:** razlikovanje med konkretno skupno blagajno oziroma davkom in zgolj
  skupnim državnim proračunom je zapisano in uporabljeno kot analitična konvencija. Ne najdem dokaza,
  da bi bilo izbrano samo za izločitev neželene vezi. Pet odprtih zapisov ni prikazanih kot razrešenih.
- **Alternativna arhitektura:** tabela sledi novim sklopom; opis uskladitve pove, kje potrebujemo
  dodatne zakone. Pogoj 2a/2b ostane pravno odprt; zaporedni sprejem je obrazložen predlog, ne sodna
  ugotovitev. Nisem našel podlage za očitek, da raziskava ustavno dopustnost pogoja že dokazuje.
- **Identifikacija ZIURS v priporočilu Sveta:** datum sprejema 11. maj in opis svežnja na PDF 7
  utemeljujeta identifikacijo. Register jo pravilno označi kot lasten sklep, ne kot izrecno ime v viru.
- **OECD ni obravnavan nekritično:** register opozori, da OECD hrano opiše kot začasno znižanje DDV,
  medtem ko sprejeto besedilo to določa trajno. OECD-jeva omejitev kazalnika presoje posledic na
  predloge izvršilne oblasti je preverljiva na PDF 106–108 in ohranjena.
- **Fiskalna aritmetika:** ponovljena tabela razlikuje izvirno vsoto FS 1.195 mio EUR od vsote
  zaokroženih postavk 1.196 mio EUR. MF: 766 − (53 + 15 + 7 + 44) = 647 mio EUR. Tega ne štejem za
  dokaz primerljivosti modelov. Iz novembrskega dokumenta ni mogoče reproducirati ministrovih
  848 mio EUR; oznaka odprtega vprašanja je ustrezna. Prav tako januarja izdano poročilo IMF ne
  potrdi navedbe o njegovi oceni 0,85 % BDP. To ni dokaz, da noben poznejši dokument ne obstaja.
- **Kampanji:** razlika med »sam se odloči« in »prisilno upokojevanje« je na obeh straneh presojena
  s pridržkom. Nezajete podlage za 5-odstotno stopnjo DDV in tuje primerjave niso avtomatično
  razglašene za neresnične. Opozorila, da podvajanje strani in izbor korpusa preprečujeta merjenje
  poštenosti iz štetij, so ustrezna. Iz razmerja 0 proti 3 ni dopustno sklepati, katera stran je
  na splošno verodostojnejša; raziskava na to izrecno opozori.
- **Izbor kampanjskega gradiva:** na obeh straneh so skupne strani ter strankarski in interesni
  viri, manjkajoče vsebine so razkrite. Nisem našel dokaza namernega enostranskega izbiranja.
  Vzorec pa ni reprezentativen in celovitosti izluščenih trditev nisem potrdil.
- **Zajem iz datoteke:** prebral sem implementacijo in oba testa `--from-file`. Orodje ohrani bajte,
  zabeleži hash in omejitev, zavrne ponovljeni ID ter ne izmisli statusa HTTP ali končnega URL-ja.
  Čas je izrecno čas evidentiranja. To podpira sledljivost lokalnega zajema, ne dokazuje, da je
  poljubna lokalna datoteka avtentičen odgovor navedenega spletnega strežnika.
- **Pravice novih virov:** konservativna lokalna hramba kampanjskih, MF, BS in IMF gradiv ostane;
  OECD-jeva licenca je vidna v samem dokumentu. Pri ponovnem ustvarjanju registra ni razlik.
  Nezajeti pogoji IMF ostanejo izrecna omejitev, ne domnevno dovoljenje za javno objavo.

### Ponovljivost in obseg kontrol

Izolirano kopijo sem ustvaril iz točnega kandidata. Manjkajoče zasebne zajeme sem dopolnil z
obstoječimi lokalnimi kopijami in jih sprejel šele ob ujemanju z manifestom. Raziskovalnih datotek
v delovnem repozitoriju nisem spreminjal. Razlika med kandidatom in začetnim delovnim HEAD
`019800fd8c7fe479c9bf6fda1f998ed1a1ceb537` ni spreminjala obravnavane raziskovalne vsebine.

| Kontrola | Izid |
| --- | --- |
| `node ../../tools/capture-source.mjs --verify` iz študije | 199 vrstic, 198 prisotnih datotek z ustreznim hashom, 1 nedosegljiv zasebni vir, 0 težav |
| `node --test "tools/*.test.mjs"` iz korena | 18/18 uspešnih |
| `node semantic-core/tools/check-pin.mjs` | pin nespremenjen; sha256 `573f25240fc90ea81b81cac5f00f350500da2803a21047742cf5c880b058192d` |
| `inquiry-provenance.mjs` za tri datoteke preiskav | vsi 38 zapisi z zajetimi viri ustrezajo; `E-NALOGA` je lastnikova naloga, ne zajet vir |
| `inquiry.mjs validate` za iste tri preiskave | vse veljavne; to ni vsebinska potrditev vseh odgovorov |
| `rights-register.mjs` v začasni kopiji | enak izhod: 80 virov razreda 1, 38 razreda 2, 81 razreda 3 |
| `personal-data-scan.mjs` | 118 javnih virov, 7 že znanih zadetkov; pregled zadetkov ni pokazal novih osebnih podatkov |
| Spodnjih 14 izpeljav, brez omrežja | vsi zagoni uspešni; SHA-256 datotek v `data/derived/` in `figures/` pred in po zagonih enak |

Ponovljeni ukazi iz mape študije:

```text
node tools/compare-bill.mjs
node tools/check-references.mjs
node tools/amendments-index.mjs
node tools/timeline.mjs
node tools/manifest.mjs
node tools/fiscal-compare.mjs
node analysis/cap-occupations.mjs
node analysis/cap-pension-base.mjs
node analysis/food-vat-distribution.mjs
node analysis/dependency-clusters.mjs
node analysis/dependency-review-coverage.mjs
node analysis/dependency-graph.mjs
node analysis/procedure-durations.mjs
node analysis/campaign-claims-summary.mjs
```

Uporabljeni različici: Node 24.19.0 in Poppler 26.09.0. Slike preverjenih strani sem ustvaril s
`pdftoppm -r 100 -f N -l N -png <zajeti-pdf> <predpona>` v začasni kopiji. Med drugim sem pregledal
navedene strani odločbe in odklonilnega mnenja, ZPIZ-2O, sprejetega besedila in predloga, novega
vladnega mnenja, uskladitvenega amandmaja, FS, MF, Sveta, IMF ter OECD. Pri HTML sem bral zajete
bajte in kontekst izjav; pri DOCX izvirno strukturo odstavkov XML, ne OCR.

Skripti reproducirajo 63 členov, 218 vezi (183 pravnih, 18 fiskalnih, 17 ciljnih), 12 sklopov in
66 zajetih parov sklopov. Kampanjsko štetje reproducira 151 vrstic zagovornikov
(56 podprtih, 58 deloma, 0 v nasprotju, 37 neobravnavanih) in 290 nasprotnikov
(144, 77, 3, 66). To so pravilna štetja **obstoječih oznak**, ki jih N1 in N2 deloma izpodbijata.

## 5. Česa nisem preveril

- Nisem neodvisno ponovno izluščil vseh trditev iz vseh kampanjskih strani. Prebral sem oba CSV,
  podrobno pa preveril vzorec ob registru in izvirnem kontekstu. Ne potrjujem popolnosti zajema,
  reprezentativnosti kampanj ali vseh 441 oznak.
- Nisem ponovno prebral vsake strani vseh 198 prisotnih virov. Ujemanje hashov dokazuje celovitost
  glede na manifest, ne pravilnosti vsakega navedka ali avtentičnosti prvotnega zajema.
- Vir `ds-2026-izredna-25-veto` ni dosegljiv. Drugi trije v briefu navedeni problematični dinamični
  viri so bili v lokalnem korpusu dosegljivi z ustreznim hashom; to ne pomeni, da jih je danes mogoče
  znova pridobiti z javnega spleta z enakimi bajti.
- Nisem zajemal poznejših objav IMF ali jesenskega svežnja Komisije, manjkajočih prečiščenih zakonov
  in izpuščenih kampanjskih orodij. Pregled presoja sklepanje iz zajetega korpusa; manjkajočega
  dokaza ne šteje za dokaz neresničnosti.
- Nisem rekonstruiral makroekonomskih modelov FS/MF, preveril vseh empiričnih rezultatov NBER ali
  izračunal dejanskega individualnega pokojninskega učinka. Ponovil sem raziskovalne izpeljave iz
  shranjenih vhodov. Nisem ponovno izvajal OCR, vseh pomožnih orodij za izluščanje členov, izrisov
  preiskav semantic-core ali Dockerjevega `REUSE lint`.
- Nisem opravil izčrpnega pregleda avtorskih pravic, zasebnosti ali varnosti orodij. Niti veljavni
  testi niti register pravic ne pomenijo pravne odobritve repozitorija.
- Nisem iskal dodatne ustavnosodne prakse ali pridobil pravniške presoje pogojevanja 2a/2b.
  Preverjeno je razlikovanje med izrekom vira in predlagano interpretacijo, ne njena dokončna
  ustavna dopustnost. Pripeti semantic-core ni bil vsebinsko presojan.

## 6. Izjava o AI in neodvisnosti

Pregled je pripravljen s pomočjo AI: **Codex, model GPT-6**; natančnejša podrazličica modela v tej
seji ni bila razkrita. Podagentov nisem uporabljal. To ni človeška pravna, ekonomska ali strokovna
certifikacija. Znanje modela je služilo kot sled za preverjanje, ne kot dokazni vir.

Brief v2, pravila repozitorija, pravila študije, nalogo in odziv v1 sem prebral pred vsebinskim
pregledom. Pri novih prioritetah 2–5 sem ugotovitve oblikoval pred ponovnim odprtjem obeh pregledov
v1 in nato označil prekrivanja. Ker ista pogovorna seja vsebuje prejšnji pregled, ne trdim, da je
šlo za slepi pregled iz povsem svežega konteksta. Drugega pregleda v2 nisem uporabljal.
Edina oddaja tega pregleda je ta datoteka; raziskava ni popravljena.

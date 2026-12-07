# Viri / Sources

Zajeti primarni viri. Vsak ima vrstico v [`manifest.csv`](manifest.csv): naslov, izdajatelj,
URL, čas pridobitve (UTC), sha256 in pot do shranjene datoteke. Datoteke v `files/` so
natančno to, kar je vrnil strežnik, in se ne urejajo.

Captured primary sources. Each has a row in `manifest.csv`. Files under `files/` are the
bytes the server returned and are never edited.

**Stanje 7. 12. 2026.** 1.963 zapisov virov: 1.954 zajemov in devet zgodovinsko neuspešnih pridobivanj; 1.317 zajemov so besedila popisa sprejetih zakonov (`dz-census-*`, glej spodaj). Posodobljeno po osmem neodvisnem pregledu (Fable N5); 7. 12. dodani začasni izidi DVK (javno) ter sedem zasebnih poročil RTV, Dela in 24ur o izidu referenduma. Ta stran jih razvršča po tem, kako jih imenuje izdajatelj, in ne
povzema, kaj pravijo; to je v registru dokazov ([`../evidence/`](../evidence/)). (Prva različica te
strani je opisovala stanje ob prvem zajemu, ko vsebina še ni bila prebrana; posodobljeno po neodvisnem
pregledu Gemini, P2-6.)

## Javni in zasebni korpus

V repozitoriju (`files/`) so samo viri, za katere je pravica do nadaljnje objave
ugotovljena z razumno gotovostjo in ki niso zasebni zaradi odločitve o hrambi: 283 od 1.954 zajetih (7. 12. 2026). Preostali (med njimi stališča tretjih
oseb v spisu DZ, gradiva in strani Državnega sveta, druge spletne strani, neuradna prečiščena besedila iz
PISRS, Nomotehnične smernice, koalicijska pogodba, novinarska poročila, gradiva Ministrstva za finance in
Banke Slovenije, dokumenti IMF, delovni dokument CESifo, analiza hrvaške Porezne uprave, gradiva strank in
referendumske kampanje) so v zasebni lokalni mapi `local/`,
ki je git ne sledi. Izjema so besedila popisa (`dz-census-*`, 1.317): uradna besedila razreda 1, ki so lokalna
samo zaradi obsega (okoli 600 MB) po odločitvi lastnika ([`../prompts/2026-12-06-full-census-adopted-laws.md`](../prompts/2026-12-06-full-census-adopted-laws.md)),
ne zaradi pravic. Razred 4 (objava ni dovoljena) imajo viri, katerih pogoji to izrecno izključujejo; tudi ti so lokalni.
Zanje repozitorij hrani vrstico manifesta in vrstico v [`rights.csv`](rights.csv).
Manifest v stolpcu `path` navaja pot ob zajemu; ali je vir javen, pove `rights.csv`.

Manjkajoče vire pridobi in preveri:

```powershell
node ../../tools/capture-source.mjs --fetch-missing
```

Datoteko obdrži samo, če se njen sha256 ujema z zapisanim.

## Preverjanje / Verification

```powershell
node ../../tools/capture-source.mjs --verify
```

Ponovno izračuna sha256 vsake datoteke in ga primerja z manifestom.

## Kaj je zajeto

Ob prvem zajemu 99 virov, 35 MB; pozneje dodanih 8 pravnih virov za pregled pravic in 2 objavi Uradnega lista za preverbo sklica (skupaj 109); nato 2 številki Uradnega lista in prečiščeno besedilo ZPIZ-2 za veljavni 40.a člen ter pogoji uporabe PISRS (skupaj 113); nato gradiva 25. izredne seje Državnega sveta, odločba US U-I-106/26 z ločenimi mnenji in Nomotehnične smernice (skupaj 127); nato analize Fiskalnega sveta, statistični podatki SURS in Eurostat,
poročilo UMAR, literatura, objave Uradnega lista o povprečni stopnji, mnenje nove vlade, koalicijska
pogodba, novinarsko poročilo in Poslovnik DZ (skupaj 157); nato dokumenti evropskega semestra, ocene OECD,
IMF in Banke Slovenije, osnutek proračunskega načrta za 2027 in pogoji uporabe (skupaj 169); nato ZRLI in
Ustava iz PISRS, ocena in novice Ministrstva za finance ter gradiva obeh strani referendumske kampanje
(skupaj 199); nato neuradna prečiščena besedila ZDDV-1, ZZDej in ZDOsk-1 iz PISRS (skupaj 202); nato mnenje Komisije o osnutku proračunskega načrta 2027 (skupaj 203); nato stran Levice o referendumu (skupaj 204); nato neuradno prečiščeno besedilo ZDoh-2 (skupaj 205); nato kazalo in 33 odgovorov organizatorjev kampanje v referendumskih klepetih MMC RTV SLO z dne 25. 11. 2026 (`camp-rtv-klepet*`, skupaj 239); nato besedila ZZVZZ, ZDavP-2, ZGos-1, ZDIUPZ, ZZDej-N in ZPZR iz PISRS
(skupaj 245); nato Uradni list RS, št. 91/2025 z ZPZR (skupaj 246); nato neuradno prečiščeno besedilo ZDR-1 (skupaj 247); nato prilogi I in IV k ZDDV-1, NPB 20 (skupaj 249); nato kalkulator ZSSS in tri strani zakonzabogate.si (skupaj 253); nato intervju z Igorjem Kaučičem (Ob osmih, 1. 12. 2026; skupaj 254); nato Uradni list RS, št. 47/2013 z ustavnim zakonom UZ90,97,99 in
prečiščeno besedilo Ustave pred njim (skupaj 256); nato neuradno prečiščeno besedilo ZPSV in Uradni list RS, št. 44/2025 z ZDOsk-1B za strojni pregled navodil (skupaj 258); nato ZUJF (Uradni list RS, št. 40/2012), odločba US U-I-146/12 in tri sodbe iz zbirke sodne prakse kot domači precedens za 119.a člen ZDR-1 (skupaj 263); nato ZUPPJS17 (Uradni list RS, št. 88/2016) in sodba VDSS Pdp 1049/2018 (skupaj 265); nato tri odklonilna ločena mnenja k U-I-146/12 (skupaj 268); nato domača stran in obvestilo o oglaševanju spletišča 4za.si (skupaj 270); nato besedilo ZZDej-N, ki ga je DZ poslal Uradnemu listu (EPA 1917-IX), za preverbo 88. člena ZZDej (skupaj 271); nato Uradni list RS, št. 109/2024 z ZMEPIZ-1B za preverbo navedbe ZPIZ-2 (skupaj 272); nato novica in obvestilo o oglaševanju KSS Pergam (skupaj 274); nato prilogi k pozivu Združenja sobodajalcev na strani Državnega sveta (skupaj 276); nato poročilo STA o seji ESS 17. 4. 2026 (skupaj 277); nato sejni zapis 6. izredne seje DZ z dne 11. 5. 2026 (skupaj 278); nato dobesedni zapis 3. nujne seje Skupnega odbora z dne 7. 5. 2026 (skupaj 279); nato sklic, odpoved in stran odpovedane skupne seje komisij DS 7. 5. 2026 ter stališče ZDUS (skupaj 283); nato program koalicije 2022–2026 (kopija Levice) in pregled »Rezultati dela vlade 2022–2026« (skupaj 285); 2. 12. 2026 nato sporočilo Banke Slovenije o obisku IMF, stran »Aktualno« ESS s povzetkom seje 17. 4. 2026, poročilo MMC RTV SLO o izpadu v blagajni za dolgotrajno oskrbo, tri strani GZS in Gospodarskega kroga, intervju z Igorjem Mastnom (Siol.net) ter dve tabeli Eurostatove ankete o porabi gospodinjstev (skupaj 294); nato odprti podatki DZ o predlogih zakonov mandatov VI–IX za primerjavo z drugimi interventnimi zakoni (skupaj 298); nato gradiva koalicijskih strank (povzetek programskih predstavitev SDS, davčni program NSi, programska stran Demokratov), predlog ZDDV-1P (EPA 2412-IX) in odgovori strank za MMC RTV SLO o hrani (skupaj 303); nato programska stran FOKUS (skupaj 304); nato devet člankov iz arhiva MMC RTV SLO o referendumu in odločba US U-I-181/16 o regresnih zahtevkih ZZZS in ZPIZ (skupaj 314); nato analiza hrvaške Porezne uprave o prenosu znižanja DDV v cene (prek Internet Archive), delovna dokumenta IMF 15/214 in CESifo 12922 o prenosu DDV, dva članka MMC s Fiskalnim svetom in ekonomisti ter ločeni mnenji k U-I-181/16 (skupaj 321); nato kazalo arhiva MMC o referendumu, šest strani, kot je bilo prebrano ob pregledu arhiva (skupaj 327); 3. 12. 2026 analiza Primoža Verbiča na LinkedInu, zajeta kot posnetki zaslona (skupaj 328); nato članek MMC o upokojevanju in odločba US U-I-16/21, U-I-27/21 s pritrdilnim mnenjem in sklepom o zadržanju (skupaj 332); nato članek MMC z ekonomistoma o DDV in Eurostatovi indeksi ravni cen hrane za Slovenijo in sosede, 2025 (skupaj 334); nato stopnje DDV za Slovenijo in sosede iz zbirke Taxes in Europe Evropske komisije (skupaj 335); nato kolumna Petra Glaviča v Delu in Eurostatovi skupni davki in prispevki v % BDP (skupaj 337); nato tri tabele OECD o prispevkih za socialno varnost za leto 2025 (skupaj 340); nato osem odgovorov TEDB o prispevkih v Bolgariji, na Hrvaškem, Malti in v Romuniji, hrvaška naredba o osnovah za prispevke za leto 2026 (NN 150/2025) in obvestilo ciprske službe za socialno zavarovanje o najvišjem zavarovanem zaslužku (skupaj 350); nato primerjalne tabele MISSOC Evropske komisije za januar 2026 in Eurostatova povprečna bruto plača 2025 (skupaj 352); nato članek MMC o 32. izredni seji DZ, dobesedni zapis te seje in glasovanje o priporočilu o komunikacijski etiki (skupaj 355); nato poročilo STA na 24ur.com z izjavami politikov in sindikatov (skupaj 356); nato stran soočenja v Delu (skupaj 357); nato kolumna Jožka Čuka v Delu (skupaj 358); nato sprotno poročilo MMC s sklepnega soočenja na TV Slovenija (skupaj 359); 4. 12. 2026 članek MMC o najemninah in kratkoročnem oddajanju (skupaj 360); nato spremembi ZDoh-2 iz leta 2022, ZDoh-2Z in ZDoh-2AA (Uradni list RS, št. 39/2022 in 158/2022; skupaj 362); nato razlagalni članek 24ur.com (skupaj 363); nato dnevni red seje ZZZS za 16. 12., letno poročilo ZZZS 2025, pravna obvestila ZZZS ter vstopni HTML in aplikacijski paket zazakon.si (skupaj 368); nato članek Dnevnika o regresnih zahtevkih, pogoji uporabe Dnevnika ter dnevni red upravnega odbora ZZZS za 3. 12. (skupaj 371).
Štirje viri
razreda 1 ali 2 (dokumenti Komisije in Sveta 2026, poročilo OECD) so bili zajeti kot zasebni; po
neodvisnem pregledu različice 2 (Gemini P2-3) so z nespremenjenimi bajti premaknjeni v `files/`.
Njihova vrstica manifesta še navaja pot ob zajemu (`sources/local/`).

Tabela razvršča prvih 127 virov; poznejši so našteti po skupinah v odstavku zgoraj.

| sklop | št. | id | opomba |
| --- | --- | --- | --- |
| Odprti podatki DZ, vsi predlogi zakonov mandata X | 1 | `dz-opendata-pz-20261130` | posnetek živega izvoza; iz njega je izpeljan indeks spisa |
| Sprejeta besedila 82 drugih interventnih, ukrepnih in proračunskih zakonov mandatov VI–X (6. 12. 2026) | 82 | `dz-adopted-*` | »Besedilo zakona poslano Državnemu svetu« iz spisov DZ, izbrano iz odprtih podatkov (`analysis/omnibus-laws.mjs`); javno (uradna besedila); za primerjavo širine, raznorodnosti in vezi med področji (`analysis/omnibus-breadth.mjs`) |
| Popis vseh sprejetih zakonov mandatov VI–X (6. 12. 2026) | 1.317 | `dz-census-*` | »Besedilo zakona poslano Državnemu svetu« iz odprtih podatkov DZ (`analysis/law-census.mjs`); lokalno po odločitvi lastnika o hrambi, vrstice manifesta javne, ponovna pridobitev z `--fetch-missing`; Družinski zakonik (`dz-census-0817-v-dz`) je zajet, a je zunaj mandatov VI–X in ni v popisu |
| Strani Državne volilne komisije o izidih drugih referendumov (6. 12. 2026) | 4 | `dvk-referendum-zppkz`, `-zdpidu`, `-zppre-b`, `-zv-1g` | izidi referendumov o sprejetih zakonih iz popisa (OMB22); javno |
| Zakonodajni spis ZIURS, EPA 15-X: vse priloge | 86 | `dz-15x-*` | seznam v [`data/derived/dz-epa-0015-x-attachments.csv`](../data/derived/dz-epa-0015-x-attachments.csv) |
| Uradni list RS | 6 | `ul-*` | sklep o nedopustnosti referenduma; odlok o razpisu referenduma; uredba o občinah z visokim tveganjem (321/2026) in ZPZR-A (32/2026), za preverbo sklica v 45. členu; celotni številki 48/2022 (ZPIZ-2-UPB18) in 90/2025 (ZPIZ-2O), za veljavni 40.a člen ZPIZ-2 |
| PISRS, prečiščeno besedilo | 1 | `pisrs-zpiz2-npb-400298307` | ZPIZ-2, NPB 27, neuradno; zasebno, ker pogoji uporabe PISRS (8. točka) odpirajo vprašanje pravic |
| Ustavno sodišče | 6 | `usrs-u-i-106-26*` | stran z odločbo; odločba v PDF in štiri ločena mnenja |
| Fiskalni svet | 5 | `fs-2026-*` | analiza ZIURS (september 2026), ocena koalicijske pogodbe (junij 2026), dva govora, stran objave |
| Državni svet | 9 | `ds-2026-*` | novica o seji (dva zajema; ob drugem je izdajatelj stregel druge bajte), stran in gradiva 25. izredne seje (predlog veta, poročilo komisije, predlog zahteve, stališče delodajalcev, glasovanje), poziv Združenja sobodajalcev |
| Služba Vlade za zakonodajo | 1 | `svz-nomotehnicne-smernice-2018` | Nomotehnične smernice; zasebno, pogoji uporabe niso prebrani |
| Državna volilna komisija | 1 | `dvk-referendum-ziurs` | živa stran, vsebina se bo še spreminjala |
| Državna volilna komisija, aplikacija z izidi (6. 12. 2026) | 1 | `dvk-referendum-ziurs-results-2210` | začasni izidi referenduma o ZIURS, osvežitev 22.10, 99,96 % preštetih; zajeto v brskalniku (stran za preverbo Cloudflare), bajti preverjeni s sha256; javno |
| Kopije pri tretjih | 2 | `iusinfo-*`, `ozs-*` | glej »Dvojniki« |
| Dokazi za pregled pravic (dodano pozneje) | 9 | `terms-*`, `pisrs-zasp-*`, `pisrs-zdijz-*` | pogoji uporabe izdajateljev (od 30. 11. 2026 tudi PISRS) ter besedili ZASP in ZDIJZ; glej [`rights.csv`](rights.csv) in [`docs/licensing-policy.md`](../../../docs/licensing-policy.md) |

### Ključni dokumenti spisa EPA 15-X

Nazivi in avtorji so tisti, ki jih navaja DZ v odprtih podatkih.

| dokument | datum | id |
| --- | --- | --- |
| Besedilo predloga zakona (osnovno besedilo) | 2026-04-10 | `dz-15x-232cf9f433bc-1` |
| Mnenje Zakonodajno-pravne službe | 2026-05-06 | `dz-15x-20aa4c2676bd-1` |
| Mnenje Vlade o predlogu zakona | 2026-05-07 | `dz-15x-59cf07104085-1`, `-2` |
| Mnenji ZZZS | 2026-05-06, 2026-05-08 | `dz-15x-81b0572696ad-1`, `-2`, `dz-15x-802f77f64daa-1` |
| Seznanitev ZPIZ | 2026-05-07 | `dz-15x-5958d2d880f9-1`, `-2` |
| Pregledi amandmajev | 2026-05-06, 2026-05-11 | `dz-15x-8537077bb6f4-1`, `-2`, `dz-15x-07116cdab9a4-1` |
| Poročilo Skupnega odbora, dopolnjen predlog zakona | 2026-05-11 | `dz-15x-e49ceb539fc7-1` |
| Uskladitveni amandma | 2026-05-11 | `dz-15x-3dcd491e656b-1` |
| Besedilo zakona, poslano Državnemu svetu (sprejeto besedilo) | 2026-05-12 | `dz-15x-2839512cd88e-1` |
| Mnenja ZPS o referendumski pobudi in o sklepu o nedopustnosti | 2026-05-19, 2026-05-26 | `dz-15x-1df72ecb3607-1`, `dz-15x-ecce6b3ea776-1` |
| Predlog sklepa o nedopustnosti referenduma | 2026-05-20 | `dz-15x-99abd0ee8674-1` |
| Zahteva za razpis referenduma | 2026-10-09 | `dz-15x-25bd81a52645-1` |
| Mnenje Vlade o predlogu odloka o razpisu referenduma | 2026-10-14 | `dz-15x-72e107f18b4b-1`, `-2` |

V spisu so tudi stališča sindikalnih central, združenj občin, zdravniških organizacij,
KGZS, Skupnosti socialnih zavodov, Slovenskega tehnološkega foruma in drugih.

### Indeks spisa

`../../tools/dz-file-index.mjs` iz posnetka odprtih podatkov izpelje tri tabele v `data/derived/`:

- `dz-epa-0015-x-documents.csv`: 243 zapisov spisa (mapa, 6 obravnav, 236 dokumentov), od
  tega 125 amandmajev;
- `dz-epa-0015-x-attachments.csv`: 86 prilog z id-jem vira;
- `dz-epa-0015-x-votes.csv`: 32 zabeleženih glasovanj s časom, kvorumom ter glasovi za in proti.

## Dvojniki

Dve kopiji pri tretjih sta bajt za bajtom enaki izvirnikoma DZ (enak sha256):

- `ozs-interventni-zakon-2026` = `dz-15x-2839512cd88e-1` (besedilo zakona, poslano DS);
- `iusinfo-pripdz-epa15x-n53` = `dz-15x-744d40479599-1` (besedilo sklepa, poslano Uradnemu listu).

Kot vir se navaja izvirnik DZ. Kopiji ostaneta v manifestu kot zapis, da sta bili preverjeni.

## Znane omejitve zajetega

- **Polje »avtor« v odprtih podatkih DZ ni zanesljivo.** Pri več dokumentih je kot avtor
  naveden predlagatelj zakona, čeprav naziv kaže na drugega avtorja. Avtorja je treba
  prebrati iz dokumenta.
- **En vložitveni dokument ima datum 2025-05-06**, pred vložitvijo zakona. Verjetno napaka
  v podatkih DZ; ni preverjeno.
- **Amandmaji nimajo lastnih prilog.** Njihovo besedilo je v vložitvenih dokumentih in
  pregledih amandmajev.
- **Odprti podatki DZ so živ izvoz.** Poznejši prenos iste povezave bo dal drugačno datoteko.
- **Strani v HTML** (US, DVK, DS, FS) so posnetek na dan zajema, brez slik in skript.

## Popravki metapodatkov

Vrstice manifesta se ne spreminjajo. Napake v naslovih zato popravljamo tukaj:

| id | napaka | pravilno |
| --- | --- | --- |
| `zazakon-home-20261204`, `zazakon-app-20261204` | izdajatelj ob zajemu naveden kot domena; upravljavec še nepreverjen | aplikacijski paket, objekt `yt` in `terms.sections`, kot upravljavca navaja Društvo Nova smer; to je navedba strani, ne neodvisna registrska preverba |
| `usrs-u-i-106-26-odklonilno-starman` | naslov pravi »sodnice mag. Starman« | odklonilno ločeno mnenje sodnika mag. Marka Starmana (odločba, str. 23) |
| `ul-2026-1093-povprecna-stopnja` | naslov pravi »povprečna letna stopnja davka in prispevkov … predvidoma« | objava 1093/2026 so valorizacijski količniki za preračun osnov iz prejšnjih let na raven povprečne plače za leto 2025 (35. člen ZPIZ-2), z dne 30. 6. 2026 |
| `usrs-u-i-16-21-pritrdilno-accetto` | `document_date` 2021-11-18 je datum odločbe | mnenje nosi datum 9. 12. 2021 (glava str. 1) |
| `usrs-u-i-16-21-sklep` | `document_date` le 2021-02 | sklep z dne 18. 2. 2021 (glava str. 1) |
| `usrs-u-i-181-16-pritrdilno-jadek-pensa` | `document_date` 2018-11-15 je datum odločbe | mnenje nosi datum 17. 12. 2018 (glava str. 1, preverjeno ob sliki; neodvisni pregled v6, Codex N6) |
| `usrs-u-i-181-16-pritrdilno-pavcnik` | `document_date` 2018-11-15 je datum odločbe | mnenje nosi datum 30. 11. 2018 (glava str. 1, preverjeno ob sliki; neodvisni pregled v6, Codex N6) |

## Česa še ni

Dopolnitev 4. 12.: zajeti so priročnik FURS za začetnike (41. izdaja, marec 2026), novembrska
razporeda prispevkov za samozaposlene in posebno prehodno skupino kmetov, kolofon FURS ter
stran ministrstva o minimalni plači. Celotni zajemi ostajajo zasebni; ugotovitve sodijo v register.
Razpored posebne skupine kmetov ni razpored vseh kmetov. / Added on 4 December: the FURS beginner
guide, November contribution schedules for the self-employed and a specific transitional farmer
category, the FURS colophon and the ministry minimum-wage page. Complete captures remain private.

Glede na seznam v raziskovalni nalogi, 3. poglavje. Nič od tega še ni bilo iskano do konca;
»ni zajeto« ne pomeni »ne obstaja«.

| zahtevano | stanje |
| --- | --- |
| objava zakona v Uradnem listu | zakon do konca referendumskega postopka ni razglašen (ZRLI, 9. in 24.a člen); objave zato še ni |
| zapis predpisa v PISRS (ZAKO9444) | ni zajeto, stran se naloži s skriptom |
| gradiva Državnega sveta: vabilo in odpoved skupne seje komisij 7. 5. 2026 | zajeto (sklic, odpoved in stran odpovedane seje) |
| Poslovnik DZ (roki rednega postopka) | zajeto neuradno prečiščeno besedilo (`pisrs-podz1-npb-67965328`, zasebni korpus); uradne objave niso primerjane |
| zapisniki Ekonomsko-socialnega sveta, april–maj 2026 | zapisnik ni objavljen; zajeta sta uradni povzetek seje 17. 4. 2026 na strani ESS in poročilo STA |
| magnetogrami sej Skupnega odbora in DZ | zajeta dobesedni zapis 3. nujne seje Skupnega odbora (7. 5. 2026) in sejni zapis 6. izredne seje DZ (11. 5. 2026) |
| spis odloka o razpisu referenduma (EPA 341-X) | delno: mnenje nove vlade k predlogu odloka (`dz-15x-72e107f18b4b-1`, `-2`) in odlok (`ul-2026-1692-odlok-referendum`) |
| mnenja posameznih ministrstev | v spisu je samo mnenje Vlade |
| ocene Ministrstva za finance kot samostojni dokumenti | zajeto: ocena učinkov sprejetega besedila (`mf-2026-11-ocena-ucinkov-ziurs`) in osnutek proračunskega načrta 2027 (`mf-draft-budgetary-plan-2027`), zasebni korpus |
| koalicijska pogodba | zajeto (`kp26-koalicijska-pogodba`, kopija na gov.si, zasebni korpus) |
| referendumska gradiva kampanje | obe strani zajeti (`camp-*`, zasebni korpus); kalkulator ZSSS in zakonzabogate.si zajeta kot HTML z vgrajenimi skriptami; seznam organizatorjev DVK ne (osebni podatki) |
| analize neodvisnih ekonomistov in pravnikov | delno, večinoma prek medijev: ekonomisti Masten, Damijan, Mrak in Jaklič, predsednik Fiskalnega sveta, pravniki Kaučič, Avbelj, Kukavica in Strban; delovna dokumenta IMF in CESifo o prenosu DDV v cene; sistematičnega pregleda stroke ni |
| UMAR, OECD, Evropska komisija, Eurostat, SURS, Banka Slovenije, IMF | vsi zajeti; OECD, IMF in pogoji Sveta EU prek brskalnika (`--from-file`); jesensko mnenje Komisije o osnutku proračunskega načrta 2027 zajeto (`eu-com-2026-9515-slovenia-dbp-opinion`) |
| podatki o porazdelitvi plač (SURS, FURS) | SURS zajet (`surs-0782584s`, `surs-0711359s`); FURS ne |
| sodna praksa US o omnibusnih in interventnih zakonih | zajeta odločba U-I-106/26 z ločenimi mnenji; prejšnje odločbe, ki jih navaja, ne; zajeti še U-I-146/12 (ZUJF), U-I-16/21 (odpoved ob izpolnitvi pogojev za pokojnino) in U-I-181/16 (regresni zahtevki) z ločenimi mnenji |
| inženirska literatura | delno: Google (pregled kode, SRE), DORA, Herzig in Zeller 2013; Sadowski in sod. 2018 ni zajet (ni neposredne povezave na PDF) |
| primerjalnopravna literatura o kakovosti zakonodaje | delno: ReNDej, sporočilo Komisije COM(2021) 219. Beneška komisija (Rule of Law Checklist), OECD (Priporočilo 2012) in EUR-Lex so 30. 11. 2026 avtomatiziran prenos zavrnili (zaščita pred roboti); zajem je mogoč ročno ali prek brskalnika |

Nadaljevanje 4. 12.: zajetih je šest ločenih videoposnetkov zgodb ZaZakon
(`zazakon-video-*-20261204`); vsi ostanejo lokalno. Besedila zgodb niso prepisi posnetkov;
avdiovizualna vsebina še ni pregledana. Zajeta sta tudi navodilo SPOT o ustanovitvi d.o.o.
in pogoji uporabe (`spot-doo-capital-20261204`, `terms-spot-use`), oba lokalno.

Naslednji zajemi 4. 12.: Delo (članek in namerno vdelani kalkulator), njegovi pogoji uporabe,
SURS-ova mesečna serija CPI z najemninami in metodologija, nacionalni metapodatki Eurostata
ter pregled iz leta 2016, uradni prispevni pojasnili Sodra in ZUS, pogoji ponovne uporabe ZUS,
pojasnilo GOV.SI o osnovi prispevka od pokojnin ter oktobrska in decembrska objava Fiskalnega
sveta. To je 13 novih zajemov. Pogoji Dela so pregledani: celotni zajemi ostajajo lokalno,
zdaj v razredu 4; kratki pripisani analitični zapisi v registru ne pomenijo dovoljenja za ponovno objavo virov.

Dva dodatna zapisa imata prazno pot in sha256, ker datoteka ni bila pridobljena: HTML Sodra
(403; običajni brskalnik ga prikaže, shranjevanje HTML pa ni uspelo) in Eurostatov nadaljnji
pregled iz leta 2019 (502). PDF Sodra je ločeno zajet prek običajnega prenosa v brskalniku.
Neuspešni povezavi nista dokaz vsebine in ne štejeta med 397 zajemov.

Nadaljnja zahteva lastnika: od šestih povezav RTV sta bila članka 802022 in 801963 že zajeta
in pregledana. Na novo so zajeti 802222, 802225, 802236 in 802196; celotne datoteke ostanejo
zasebne po obstoječem pravilu RTV in zajetih pogojih. Register in `rtv-archive-review.csv`
povezujeta vseh šest s presojo. Skupni korpus je s tem 401 zajem in dva neuspešna zapisa.

Primarna dopolnitev 4. 12. dodaja 13 zajemov: Razvojnikovo primerjavo kapice, PDF,
stran modela in preglednico; arhiv gradiv Sveta ZPIZ za 7. maj; zahteve OZS 2019,
kazalo zahtev in majsko številko Obrtnika podjetnika; objavo ministrstva o spremljanju
DDV ter štiri strani pogojev oziroma pravnih obvestil. Vsi ostanejo lokalni.
Datum knjižice `ozs-demands-2019`, ki v nespremenjenem manifestu ni vpisan, je po
kolofonu maj 2019. Arhiv ZPIZ vsebuje več dokumentov; pregled odziva ZPIZ ne pomeni
vsebinskega pregleda vseh prilog. Korpus ima zdaj 414 zajemov in dva neuspešna zapisa.


Dopolnitev 5. 12.: prvotni neuspešni zapis Eurostata 2019 ostane zgodovinski;
`eurostat-hicp-si-followup-2019-retry` zdaj vsebuje preverjen PDF.
`ahk-investment-survey-2026` je odziv HTML kljub končnici .pdf in naslovu;
pravilni dokument je ločeni `ahk-investment-survey-2026-pdf`. Izvorni zajemi
in manifest se ne popravljajo. Stanovanjska anketa MSP, CReAM, IMD, AHK,
MF/FURS in startup poročilo so zasebni; novi uradni predpisi ter Eurostatov
pregled so javni. Pregled posameznih tabel ni pregled celotnih publikacij.

Nadaljevanje 5. 12. zajema Eurostatove izdatke in izobrazbo, SPOT, izvrševanje
obeh blagajn ZZZS, OECD WP 1810, ministrski predlog o dostopnosti zdravstva,
Renerjevo predstavitev, objavo SURS o stanovanjih ter uradno pojasnilo INR.
Različici DOCX in PDF ministrskega predloga nista datirani po stanju kazala:
PDF podnožje določa 28. 10. 2026; nepreverjeni datum DOCX v manifestu je
pojasnjen v ZAR13. OECD WP nima preverjene odprte licence in ostane zaseben.

Ponovni poskus pridobitve starega zasebnega `ds-2026-izredna-25-veto` vrne
drugačne bajte od manifestnega hasha. Starega zajema zato ni mogoče obnoviti
iz današnjega odziva; hash ni zamenjan. Preverba najde 496 prisotnih pravilnih
datotek in eno predhodno zasebno odsotno, brez drugih problemov.

Dopolnitev 5. 12.: ahk-investment-survey-2025-pdf je HTML kljub končnici; pravilni PDF je ahk-investment-survey-2025-document. Razširjeni imd-wcy-slovenia-extended-2026 potrdi rang 3.2.23. Zajeta digitalna profila sta druga publikacija, ne nadomestilo WCY. Vseh šest novih zajemov ostane zasebnih po obstoječih pravilih AHK/IMD in zajetih pogojih. Manifest in odzivi niso popravljeni.

Nadaljnja dopolnitev 5. 12.: TAXC/OECDPT/STF/ZLI/DDP/TRP dodajo ciljne primarne preverbe, 23 zajemov in štiri zgodovinske neuspešne poizvedbe. OECD Trust in Eurobarometer ostaneta zasebna zaradi omejitev celotnih zajemov; sodna besedila in Eurostatovi podatki/definicije so javni. Eurobarometer je originalna priloga z gostovanja EU NEIGHBOURS east; OECD HTML in IMF priročnik sta zavrnila prenos. Ministrski DOCX je zajet, vendar števila iz njegovega XML niso vizualno potrjena. Stari odsotni DS zajem ostane nespremenjen.

Dopolnitev širšega pregleda 5. decembra: novo poglavje v
`evidence/razvojnik-2026-review.md` pojasni obseg letnega API zajema. Zajeta so
celotna telesa vrnjenih javnih objav, ne dokaz preverbe vseh trditev. Izvirni
`glo-net-fiscal-1620.pdf` je dejansko HTML zaščitna stran in ne študija;
manifestni hash in odziv ostaneta nespremenjena. Vsebina GLO je še nepridobljena.
SURS in Eurostat dopolnijo javno statistično osnovo, PISRS SZ-1 in ZZZS pojasnilo
pa ločita pravno možnost od avtomatične ali praktične dostopnosti postopka.

Dodatno pridobljen `eu-eurograduate-2022-report`: izvirno poročilo za Komisijo, 2025, kopija na institucionalnem repozitoriju IHS. Imprint in strani 111–112 so vizualno preverjeni. Popravi interpretacijo kohortnih median; celotna datoteka ostane lokalna zaradi nepreverjenih pravic posameznih tujih elementov. Ni opravljena recenzija vseh strani poročila.

Poznejši poskus revijalne različice gospodinjske študije na Wiley (DOI 10.1111/kykl.70009) vrne HTTP 403; zapis `wiley-net-fiscal-2025-unavailable` ohrani neuspeh. Iskalni izvleček ni zajet polni vir in ni uporabljen za potrditev slovenskih številk.

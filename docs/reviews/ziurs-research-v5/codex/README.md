# Neodvisni pregled raziskave ZIURS, različica 5 — Codex

**English abstract.** I recommend requesting changes. Seven of the eight version 4 corrections hold;
the downgrade of the private-provider campaign claim is useful, but its exception to the campaign
coding rule is not justified. The new long-term-care evidence is properly attributed in its register,
and the energy VAT scenario reproduces correctly. However, the care findings have not reached all
dependent campaign assessments and summaries; the synthesis overstates how many missing measures the
party programmes supply; and the claim that supporters name no replacement funding source erases
alternatives they do name. A search for a public IMF assessment does not establish that no assessment
exists. The personal-data filter can suppress a formatted telephone number because it does not check
that the matched text itself is hexadecimal. I report five new P2 and four new P3 findings, no P1.
The procedural comparison supports a limited observation about its selected sample, not the
completeness of referendum records or the future establishment of a precedent. The research and the
pinned method were not edited. This is an AI-assisted review, not legal or economic certification.

Kandidat: **`c2a880f35e2b9cdeef268ba2f6d0e469ed16d3eb`** na `main`. Pregled: **2. 12. 2026**.
Delovna kopija je bila na `2c741e6`, nasledniku, ki ureja pripravo pregleda. Izračuni so tekli v
ločeni začasni kopiji natančnega kandidata z že zajetim lokalnim korpusom. Edina dodana datoteka
za oddajo je ta pregled. Zajetih virov, raziskave in pina nisem popravljal.

Obseg določa [navodilo za peti pregled](../README.md). Najprej sem prebral odziv in ugotovitve v4
za preverjanje osmih popravkov. Novo gradivo sem presojal iz njegovih dokaznih poti; starega pregleda
nisem uporabil kot dokaz pravilnosti novih sklepov. Dva ločena agenta sta po navodilu za občasni
adversarialni pregled iz svežega konteksta preverila primerjavi H5/H8 ter povzetke in sintezo. Nista
brala pregledov v1–v4 ali izhoda Gemini. Končno presojo in spodaj navedene omejitve sem oblikoval na
podlagi preverjenih rezultatov.

Poti in številke vrstic spodaj veljajo za kandidat in so relativne na
[`case-studies/slovenia-ziurs-2026/`](../../../../case-studies/slovenia-ziurs-2026/), razen kjer je
izrecno naveden koren repozitorija. Pri CSV štejem tudi glavo. Identitete, zajemi, SHA-256 in poti
navedenih virov so v [manifestu](../../../../case-studies/slovenia-ziurs-2026/sources/manifest.csv).
Nejavnih virov, njihovih kopij ali izpeljanih slik pregledu ne prilagam. Ugotovitve spodaj so
pregledovalčeve analitične presoje, ne nove avtoritativne pravne ali ekonomske ugotovitve.

## 1. Priporočilo

**Zahtevati popravke.** Glavne nove dokazne poti so uporabne: nasprotni branji kapice sta razkriti,
kratkoročno kritje DO je pripisano poročanim navedbam ZZZS, povezava z lastno udeležbo ni razglašena
za napoved, distribucijski izračun pa ostane scenarij. Pomembne napake nastanejo pri prenosu teh
ugotovitev v presoje in sintezo ter pri moči negativnih sklepov. Pred sprejemom je treba popraviti
pet novih ugotovitev P2 in preostanek v4 N7; štiri nove P3 so manjše, konkretne napake. P1 nisem
ugotovil. Pregled ne daje podlage za močnejšo oceno H5 ali za razglasitev H8 za potrjeno; zlasti
ujemanje s programi samo po sebi ne dokazuje odsotnosti sistemske koherence.

## 2. Presoja popravkov po četrtem pregledu

Preverjam imenovane popravke iz [odziva v4](../../ziurs-research-v4/response.md), ne vseh sorodnih
trditev v celotnem korpusu. Nove težave zaradi poznejšega gradiva so ločene v naslednjem razdelku.

| Ugotovitev v4 | Presoja | Dokaz in meja preverjanja |
| --- | --- | --- |
| N1 — seznami sklicev | **drži** | Ponovni zagon `tools/check-amending-instructions.mjs` zdaj izpiše oba sklica ZPZR 8(1), na črtana 6. in 7. člen; `ziurs-affected-references.csv:2,3`. Skupaj 24 prepoznanih sklicev, 16 v nespremenjenih določbah. Test za sezname in razpone uspe. To ni dokaz popolnosti vseh sklicev. |
| N2 — enoletni prehod | **drži** | `zujf-precedent.md`, zaključna primerjava, A in B omejijo prehod na 27(4) ZPIZ-2 do konca 2026, razliko od 27(3) ohranijo; »brez izrecne določbe« ne zapre `Q-132`. Preverjeni sliki sprejetega besedila, str. 10 in 21. |
| N3 — preglednica ZZZS | **drži** | Sliki `dz-15x-81b0572696ad-1`, str. 3, in `-2`, str. 1, potrdita obseg OZZ/OZDO in vsoto; slika `dz-sz-2026-05-11-is6`, PDF str. 29, potrdi drugačno sejno navedbo. Izračun `112956056 + 23990906` da 136946962, razlika do 136964962 je 18000. Razlika je pravilno nerešena. Prebrane štiri spremenjene presoje: strani nasprotnikov 29 in 188, klepeti 552 in 675; skupni izpad ni več pripisan samo kapici ali samo DO. Poznejša nepropagirana ocena 98 milijonov je nova N1 spodaj. |
| N4 — nastanek PDF proti prejemu | **drži** | `pdfinfo` ponovno potrdi 7. 5. ob 08:03 za spremni dopis in 6. 5. ob 22:37 za prilogo. Časovnica, A, B, E in I jih ne uporabljajo več kot dokaz razpona »največ približno uro«; ura prejema ostane neznana. |
| N5 — vabljeni | **drži** | Slika sklica `ds-2026-05-07-komisiji-sklic`, str. 3: 25 alinej pred »V vednost«, ena vsebuje sedem central, torej 31 organizacij ali oseb. Prešteto tudi iz besedilne plasti z vzorcem za začetni pomišljaj, omejenim na seznam vabljenih. |
| N6 — drug referendum na 4za.si | **drži** | Iz registra sta izločeni dve vrstici posvetovalnega referenduma; ostaja 12 vrstic `camp-4za-domov`. Zajeti HTML loči oba referenduma. Umaknjen je sklep, ki je iz njune vsebine nepravilno sklepal na zastarel opis ZIURS. Novi skupni seštevki vključujejo dodatnih 21 vrstic GZS, zato jih ni pravilno primerjati le z v4 številom 163. |
| N7 — zasebniki v zdravstvu | **delno** | Polna podprtost je odpravljena, vendar razlog za odstop od pravila 4 ni izkazan. `supporters-claims.csv:155` sama prizna, da trditev ne velja za koncesionarje in njihove zaposlene, nato pa izbere ožje branje, ker naj bi stavek opisoval 53.b. Zajeti HTML ne omeji »javne mreže« na javne zavode ali »zasebnikov« na izvajalce zunaj mreže. Tudi za zaposlene javnega zavoda je slika `dz-1917ix-zzdejn-ul`, str. 34, dovoljenje za delo pri zasebniku znotraj mreže ob soglasju. Ožji subjekt torej ne odpravi druge preširoke kategorije. Po sedanjem pravilu 4 je utemeljena oznaka »v nasprotju«; alternativa je izrecna, za obe strani veljavna sprememba pravila oziroma z virom podprta drugačna razmejitev, ne le opomba ob tej vrstici. |
| N8 — tri statusne povedi | **drži za imenovana mesta** | `participants-objections.md` loči obravnavo izpada od njegovega kritja ter staro pot prek ZPIZ od sprejetega 22. člena; `constitutional-court.md`, tabela »Odprto«, sprašuje po pravnem dosegu mnenj; `bill-vs-adopted.md` pravilno navede že vključeno vmesno besedilo. Novi preostanki v sintezi so N1 in N9 spodaj. |

Pri N7 ne sklepam o pravilnosti današnje ureditve iz nezajete sodne spremembe. Gre za dosledno
uporabo lastnega pravila na zajeti stavek in besedilo, ki ga uporablja raziskava. Število oznak
»v nasprotju« ni merilo poštenosti ene ali druge strani.

## 3. Nove ugotovitve

### N1 — P2: novo gradivo o DO ni preneseno v odvisne presoje in sintezo

**Mesta:** `evidence/opponents-claims.csv:46,197`; `evidence/campaign-chats-claims.csv:425`;
`evidence/opponents-material.md:26,98`; `report/report.md:390`; `report/executive-summary.md:13,119`.

**Dokaz:** `participants-objections.md:90–107` zdaj vsebuje poročano oceno ZZZS o skupnem letnem
izpadu DO 98 milijonov in kratkoročno kritje s presežkom, prenesenim v 2027. Oboje je preverljivo
v zajetem HTML `news-rtv-801829-dolgotrajna-oskrba`, v odstavkih pred naslovom o skupnem izpadu
ZZZS 211 milijonov. To so navedbe ZZZS prek MMC, ne neodvisno potrjen finančni načrt.

Vendar obe vrstici strani in vrstica klepeta o **skupnem** izpadu okoli 100 milijonov še pravijo,
da zajete ocene blizu tega zneska ni. Povzetek nasprotnikovega gradiva zato še očita, da znesek
presega vse ocene v registru. To po dopolnitvi ne drži. Ne gre za enačenje 98 milijonov s 74
milijoni samo zaradi pokojnin: novi register prav to razliko izrecno pojasni.

A in B obenem brez časovne omejitve še pravita, da kritje izpada ni znano; B tudi v angleščini.
E v H9 pravilno loči poročano kratkoročno kritje od odprtega dolgoročnega vira. S tem bralci različnih
končnih izdelkov dobijo različno stanje dokazov.

**Predlog:** ponovno presoditi odvisne vrstice glede na isti obseg ukrepov in datum ocene. »Deloma«
lahko zaradi neimenovanega ocenjevalca po pravilu 3 ostane; razlog »take ocene ni« mora odpasti.
V A in B dodati pripisano, začasno kritje ter izrecno omejiti neznanko na zadostnost, trajanje in
financiranje po porabi presežka. Ne spreminjati poročane ocene v zagotovilo kritja ali v dokaz, da
proračunski vir iz 58. člena ne obstaja. Pri drugih trditvah o »ukinitvi prispevka« je treba najprej
razjasniti, ali govorijo o enem ukrepu ali o celotnem izpadu DO.

### N2 — P2: sinteza H5 poveča obseg ujemanja s strankarskimi gradivi

**Mesta:** `report/report.md:42,518`; `report/hypothesis-review.md:24,170`;
`evidence/coalition-agreement.md:160–180`.

**Dokaz:** register v razdelku »Kaj to pomeni« izrecno najde v strankarskem gradivu **dve od petih**
skupin, ki jih v koalicijski pogodbi ni: DDV na živila in ZGos-1. Tri ostanejo brez programskega
vira. Zato povedi »most of the rest« in »večino drugih« v A/E ne sledita primerjavi. Natančnejši
parametri že ujemajočih se skupin niso dodatne skupine.

Pri kapici se dodatno izgubi omejitev: program NSi na tiskani str. 9 (PDF str. 5), preverjen ob
sliki, določa **najmanj** 7.500 EUR, ne enolično izbranega praga. Tabela to ohrani, zaključek o
»natančnih parametrih« pa ga enači s fiksnim zneskom ZIURS. Natančno ujemanje razredov normiranih
odhodkov je drugačen, močnejši dokaz.

V isti novi tabeli sta dve manjši neskladji: pri normirancih je pogodba označena »smer«, pri
znižani osnovi »ni«, čeprav ju tabela celotnega branja označi »izrecno, splošno« in »smer«.
To sta različni razvrstitvi istih skupin, brez pojasnjene spremembe pravila.

**Predlog:** zapisati »dve od petih manjkajočih skupin ter podrobnejši parametri več že zajetih
ukrepov«; pri kapici ohraniti spodnjo mejo programa; uskladiti obe tabeli. Izvor opisati kot lastno
sklepanje iz predhodnih ujemanj, ne kot neposredno izpričano zgodovino priprave. Ujemanje s
programom je združljivo tudi s sistemsko reformo; strukturni del H5 mora imeti samostojno podlago.
Ocene »deloma« zaradi te ugotovitve ni treba avtomatično zamenjati, njena okrepitev pa mora biti
omejena na dejansko ugotovljena ujemanja.

### N3 — P2: sklep o nenavedenem financiranju izbriše navedene alternative zagovornikov

**Mesto:** `evidence/stakeholder-positions.md:36,181–184`.

**Dokaz:** sklep »Nobeden ne navaja vira za nadomestitev izpada« in angleški ustreznik ne sledita
zajetima besediloma. `camp-gzs-referendum-stalisce`, odstavek o javnofinančni skrbi in financiranju,
navede dodatne davčne prihodke zaradi rasti ter spremembo strukture izdatkov. Raziskava to sama
povzame v vrstici 165. V `news-siol-707296-masten`, odgovor na vprašanje o drugih stopnjah DDV,
Masten predlaga višjo stopnjo za preostale dobrine v znižani skupini, podrejeno višjo splošno stopnjo,
če se znižanje za hrano izvede. Tudi to je že povzeto neposredno pred spornim sklepom.

**Predlog:** ločiti navedbo vira, konkreten ukrep in ovrednoten načrt, ki bi pokril celoten zakon.
V teh odlomkih ni prikazan slednji; iz tega ne sledi, da nihče ne poimenuje virov ali delne
kompenzacije. GZS-jeva pričakovanja in Mastnov predlog ohraniti kot njihova stališča. Ta popravek
ne potrjuje velikosti pričakovanih prihodkov, izvedljivosti prihrankov ali zadostnosti kritja.

### N4 — P2: odsotnost najdene javne ocene IMF postane trditev o neobstoju ocene

**Mesto:** `evidence/international-assessments.md:20–22`, v razmerju do vrstice 58 in
`evidence/fiscal-estimates.md`, razdelek »Odprto«.

**Dokaz:** angleški povzetek pravi, da poznejša ocena IMF ne obstaja. Zajeto sporočilo Banke
Slovenije `bs-2026-09-23-imf-obisk` napove vmesni obisk in redno misijo januarja 2027; ne potrdi
neobstoja vseh drugih, tudi nejavnih ocen. Slovenski register svojo negativno ugotovitev opira na
iskanje javnih objav na imf.org in bsi.si. Fiskalni register obenem pušča odprto, na kateri dokument
IMF se opira ministrova navedba 0,85 % BDP. Iskanje te neznanke ne razreši.

**Predlog:** zapisati, da do navedenega datuma pri dokumentiranem iskanju poznejša **javna** ocena
ni bila najdena oziroma zajeta; ohraniti nepreverjen ministrov pripis in pristojnega naslovnika
vprašanja. Ne sklepati niti, da taka ocena obstaja, niti, da minister zanesljivo navaja neobstoječ
dokument. Tu nisem izvedel novega iskanja zunaj kandidatovega korpusa.

### N5 — P2: filter za identifikatorje lahko skrije oblikovano telefonsko številko

**Mesto v korenu repozitorija:** `tools/lib-env.mjs:95–100`; klic v
`tools/personal-data-scan.mjs:28`.

**Dokaz:** `inHexId` razširi robova zadetka čez šestnajstiške znake ter preveri dolžino in prisotnost
črke. Ne preveri, da je **sam zadetek** sestavljen iz šestnajstiških znakov. Zato lahko šteje tudi
presledke in znak `+`, bližnji `Fa` pa prispeva črki in dolžino. Neposredna reprodukcija iz korena:

```js
import { inHexId } from "./tools/lib-env.mjs";
const text = "Tel. +386 41 000 000Fax:"; // sintetični preizkus, ne zajet osebni podatek
const phone = "+386 41 000 000";
console.log(inHexId(text, text.indexOf(phone), phone.length)); // true
```

Preverjen je tudi celoten skener v začasni sintetični zbirki z eno javno besedilno datoteko:

| Vhod | Rezultat skenerja |
| --- | --- |
| `Tel. +386 41 000 000Fax:` | 0 zadetkov |
| `Tel. +386 41 000 000 Fax:` | 1 zadetek |
| `C1257A70003EE6A1C1258A040034011B` | 0 zadetkov, pravilno prezrt ID |

Oba telefonska zapisa ustrezata obstoječemu vzorcu za mobilno številko; prvi izgine šele v novem
filtru. To ni dokaz, da je v dejanskem javnem korpusu ušel zasebni podatek, temveč dokaz regresije
pri zaščitnem orodju. Opozorilo, da skener ni jamstvo, ne odpravi te popravljive napake.

**Predlog:** pred razširitvijo zahtevati, da je celoten zadetek sestavljen samo iz šestnajstiških
znakov, oziroma preveriti celoten neprekinjeni niz. Dodati primer oblikovane številke neposredno
ob besedilu ter ohraniti preizkus resničnega ID iz izvoza DZ. Raziskave v tem pregledu nisem popravil.

### N6 — P3: nekaj zabeleženih referendumov ne dokazuje popolnosti zapisov

**Mesto:** `evidence/timeline.md:250–252`.

**Dokaz:** po navedbi referendumskih faz v starejših mandatih sledi sklep, da edinstvenost zadetka
ZIURS »ni posledica manjkajočih zapisov«. Obstoj nekaterih zapisov potrdi uporabo polja, ne popolnosti
za vsak zakon in mandat. Skript prebere najdene faze; nima neodvisnega popisa referendumov, s katerim
bi preverjal manjkajoče zapise.

**Predlog:** ohraniti rezultat »edini z zabeleženo fazo v izbranem korpusu«, umakniti sklep o
dokazani popolnosti. To ne ovrže ponovljivega rezultata za 28 izbranih predlogov ali previdnega
stališča, da bodoči precedens še ni opazljiv.

### N7 — P3: angleški povzetek A izpusti vladno izbiro pri DDV za energente

**Mesto:** `report/report.md:13–14`.

**Dokaz:** naštevanje sprememb vsebuje nižji DDV na hrano in začasno na energente. Slika sprejetega
besedila `dz-15x-2839512cd88e-1`, str. 16, 40. člen, določa možnost sklepa Vlade za enkratno obdobje
največ devetih mesecev; slovenska tabela v A to pravilno ohrani. Sam zakon torej ne sproži znižanja.

**Predlog:** v povzetku navesti možnost začasnega znižanja po odločitvi Vlade. To je tudi merilo,
ki ga raziskava že uporablja pri kampanjskih trditvah in v distribucijskem scenariju.

### N8 — P3: angleški povzetek pripiše napako napačnemu amandmaju

**Mesto:** `evidence/government-objections.md:17–24`.

**Dokaz:** po dodani zadnji alineji o vrednotenju pokojninske dobe poved »That last amendment«
nadaljuje z letno/mesečno osnovo samozaposlenih in kmetov. To je prejšnja alineja, 145.a ZPIZ-2,
ne amandma o vrednotenju dobe med prejemanjem polne pokojnine. Slovenski razdelek in preiskava
ločita oba predmeta.

**Predlog:** izrecno imenovati amandma k osnovi samozaposlenih in kmetov. Te ugotovitve ne uporabljam
kot novo presojo pravnega učinka že registrirane možne napake.

### N9 — P3: angleški status študije ni usklajen s kandidatom

**Mesto:** `README.md:102–106` v študiji primera, ne v korenu repozitorija.

**Dokaz:** angleški status kandidata še navaja tri kroge neodvisnih pregledov in 279 virov,
slovensko besedilo pa četrti pregled in 304 vire. Manifest in ponovna verifikacija potrdita 304
vrstice. Ta datoteka sicer ni med 30 datotekami, spremenjenimi prav v commitu `c2a880f`, je pa med
živimi dokumenti, za katere brief zahteva skladnost obeh jezikov.

**Predlog:** uskladiti status in jasno povedati, da je v4 pregledal samo Codex. Zgodovinskih
pregledov ali zajetih navodil pri tem ne prepisovati.

## 4. Kar je preverjeno in drži

### Dolgotrajna oskrba in kapica

Prebrani so novi odseki treh nosilnih registrov in zajeti članek MMC. Številke 98 in 211 milijonov,
sestavni ukrepi ter izjava o presežku so v članku in so v registru označeni kot poročane navedbe
ZZZS. To je ustrezna oznaka. Primerjane so tudi slike prvotnega mnenja ZZZS in preglednice;
predlog, poznejši amandma ter decembrska ocena niso isti predmet.

V izvirnem zajetem JSON PISRS `pisrs-zdosk1-npb-296817353` so preverjeni 56(4), 57, 58(1) in 150.
Pogoj za odložitev lastne udeležbe v 150(3) se nanaša na načrtovane prihodke iz prispevkov po 56.
členu. Raziskovalčev sklep o težjem izpolnjevanju tega pogoja ob nižjih prihodkih je pogojna
pravna povezava, ne dokaz, da bodo doplačila nujno uvedena zaradi ZIURS. Neuradnost prečiščenega
besedila ostaja omejitev; nove uradne objave teh določb nisem pridobil.

Sliki ZPS, `dz-15x-20aa4c2676bd-1`, str. 9, in ZZZS, `dz-15x-81b0572696ad-1`, str. 3, podpirata
zapis nasprotnih branj. Preverjena je tudi slika vladnega mnenja, str. 15, o osnovah v drugih
zakonih. ZZZS-jeva preglednica vsebuje 13.213.847 EUR za OZDO pri kapici. Register spora ne skrije
in ga ne razreši samo z institucionalnim položajem ZPS ali ZZZS.

Ponovni izračun grafa daje 11 sklopov **iz zapisanih presoj**. Vrstica 14–23 v
`dependency-review.csv` ostaja `confirm-absent`, vendar opomba in besedilo izrecno razkrijeta odprto
posredno pot in branje ZZZS. Tega ne štejem za pravno potrjeno odsotnost vseh drugih povezav.
Tudi nasprotno: samo ocena izpada DO še ne dokazuje točno določene pravne vezi med spremenjenima
členoma 14 in 23. Ta pregled je ne more avtoritativno določiti. Odprta razlaga ostaja pri
pristojnih institucijah; strojna veljavnost grafa je ne reši.

### Izvor ukrepov in postopkovna primerjava

Pri H5 je vzorec **19 navedenih odstavkov** koalicijske pogodbe, programskih odlomkov SDS in
Demokratov ter odgovora NSi za RTV. Vizualno so preverjene tiskane strani **9, 13 in 14** programa
NSi in stran **9** predloga ZDDV-1P. Ujemajo se razredi normiranih odhodkov in predlagani seznam
živil; razlika med prispevki ZZ/PIZ v programu NSi in DO v ZIURS je ohranjena. Pripis predloga
NSi potrdi zajeti odgovor stranke `news-rtv-775888-stranke-hrana`, ne le ime prvopodpisanega.
Pri kapici velja omejitev iz N2. Metapodatki zajete strani Demokratov navajajo objavo in spremembo
pred zakonom; prazno datumsko polje manifesta samo po sebi ni dokaz, da je program nastal pozneje.

Za H8 je pregledana koda in izbor naslovov v **vseh petih** zajetih izvozih DZ. Ponovitev vrne
28 predlogov, 23 sprejetih, od tega 22 vladnih po nujnem postopku, z mediano 11,5 dneva in razponom
2–24. V tem izboru ZIURS res ostane edini sprejeti poslanski predlog in edini sprejeti po rednem
postopku. Namensko so bile poleg ZIURS preverjene faze in glasovanja za **1472-VIII, 0290-VIII in
1286-VI**. Pri teh primerih izračun ne zamenja poznejšega datuma zapisa »sprejet predlog« z datumom
glasovanja o sprejetju. To ni ročna preverba vseh 23 datumov.

Izključitev novel in izbor po naslovu sta navedena; širina, vsebina in upravičenost niso izmerjene.
Sklep o posebnosti **v izboru** je dopusten. Sklep o prihodnjem precedensu ostane nepreizkušen;
nepoznavanje širine preprečuje posplošitev na vse zgodovinske omnibuse. N6 zadeva le premočan
sklep o popolnosti referendumskih zapisov.

### ESS, delodajalci, ekonomist in kampanja

Prebran je razdelek uradnega povzetka ESS za **17. 4. 2026**. Podpira skupno strinjanje z umikom
točk po razpravi o dnevnem redu in ugotovitev, da pravila ne zajemajo takega poslanskega predloga
pred imenovanjem vlade. Ne vsebuje poteka razprave, ki bi razdelil odgovornost med udeležence.
Zato ohranitev STA in izjave predlagatelja kot drugih pogledov ter odprto vprašanje zapisnika
ustrezno omejijo sklep o tem, kdo je obravnavo preprečil. Nisem neodvisno preveril vseh poznejših
dnevnih redov ESS.

Prebranih je **vseh 21 novih vrstic** `supporters-claims.csv` in tri zajete objave GZS/Gospodarskega
kroga, ter relevantni odgovori v enem Mastnovem intervjuju. Izbor je celotna nova dopolnitev,
ne naključni vzorec kampanje. Preverljive zahteve glede praga kapice in postopka 119.a so pravilno
pripisane. Ocenam prihodnjih učinkov ni dano dokazno mesto že izmerjenih učinkov. Osem vrstic z
oznako »ni obravnavano« pravilno ne uporablja nezajetih tujih primerjav, programa GZS ali lestvice
IMD kot preverjenih dejstev. Iz tega ne potrjujem njihove vsebinske pravilnosti. Nisem ponovno
izmeril mednarodne uvrstitve obremenitve dela ali vseh že prej registriranih statističnih navedb.
Ugotovitev N3 zadeva sklep o financiranju, ne sam obstoj podpore.

Poleg tega so ciljno pregledane štiri vrstice, spremenjene zaradi v4 N3, preostala sporna vrstica
4za.si ter tri vrstice o skupnem izpadu DO okoli 100 milijonov, navedene v novi N1. To ni ponovna
presoja celotne kampanje. Štetje oznak se ponovi, njihova utemeljitev pa zahteva vsebinski pregled.

### Porazdelitev in končni izdelki

Pri energiji so neposredno preverjene dimenzije, enote in **vseh pet parov celic** v zajetih
JSON-stat tabelah: deleži CP045 za 2020 so 96, 81, 70, 59 in 52 promilov; izdatki so iz stolpca
`PPS_HH`, ne `PPS_AE`. Izračun indeksov je pravilen. Hrana in energija uporabljata različni
normalizaciji, kar je v registru izrecno zapisano. Primerjava razmerij skrajnih kvintilov je
neodvisna od te normalizacije: `96/52` je približno 1,846, `20.98/13.11` približno 1,600.
To podpira ožji sklep o večjem razmerju relativne koristi pri energiji v obeh scenarijih, ne
primerjave absolutnih zneskov davčne razbremenitve med energijo in hrano.

Predpostavke o uporabi vladne možnosti, prenosu v cene, enakem deležu zajetih energentov in stari
strukturi porabe so ohranjene. Podatki ne preizkusijo njihove resničnosti. Scenarij ne postane
izmerjena incidenca in ne reši porazdelitve stroška financiranja.

Primerjani so angleški povzetki **32 živih dokumentov**: 24 neposredno v `evidence/`, pet v
`report/`, esej in oba README študije. A, B, E, G in I so bili prebrani v celoti. Pri
`report/critical-review.md` je bil za jezikovno primerjavo prebran le povzetek in uvod do vrstice
65, ne ponovno njegove stare ugotovitve. Ostale primerjave so sledile slovenskim odsekom, iz
katerih povzetki črpajo; to ni ponovna preverba vsake njihove trditve ob prvotnem viru.

Poleg navedenih napak povzetki večinoma ohranijo vrsto dokaza in omejitve. A/B/E/I ne priporočajo
referendumskega glasu. H1 in H3 ostajata neodločeni, H8 nepreizkusljiva; esej prizna legitimnost
paketnega kompromisa in nedokazano vzročnost med obsegom zakona in napakami. Prenos
inženirskih načel ostane omejena analogija.

### Ponovljivost in tehnična preverjanja

Spodnji rezultati so iz dejanskih zagonov. Uporabljeni so Node 24.19.0, Git 2.55.0.windows.3,
Poppler 26.09.0 in Tesseract 5.5.3.20260724 z jezikoma `slv` in `eng`. Prvi pregled okolja je
pokazal neustrezen PATH; za končne zagone je bil nastavljen na že nameščene različice iz
`docs/tools.md`. Novega programa ali različice nisem uvedel.

| Preverjanje | Rezultat in omejitev |
| --- | --- |
| `node tools/check-tools.mjs` iz korena | Vseh sedem postavk prisotnih z navedenimi različicami. |
| `node semantic-core/tools/check-pin.mjs` | Ujemanje `sha256:809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca`. |
| `node --test "tools/*.test.mjs"` | 27/27 uspešnih; dodatni sintetični preizkus N5 razkrije nepokrit primer. |
| `capture-source.mjs --verify` iz študije | 304 vrstice, 303 prisotne datoteke z ujemajočim se hashom, en nejavni vir manjka, 0 težav. |
| `inquiry-provenance.mjs` za tri preiskave | Amandmaji 19/20, Vlada 11/11, udeleženci 14/14; `E-NALOGA` je lastnikova naloga, ne manifestni vir. |
| `inquiry.mjs validate` in `render` za vse tri | 30, 52 in 29 propozicij; vsi trije izrisi enaki shranjenim bajtom. To preverja strukturo in izris, ne resničnosti. |
| Vseh 18 zapisovalnih skriptov študije | Vsi izhodi uspešni; SHA-256 za 72 datotek v `data/derived/` in `figures/` pred in po brez sprememb. Nezapisovalni `diff-articles.mjs` ni del teh 18. |
| `check-amending-instructions.mjs` | 185 preverjanj: 175 `ok`, eno `missing`, eno `wording-not-found`, tri `not-checked`, pet `inserted`; 24 prepoznanih prizadetih sklicev. |
| `manifest.mjs`; `dependency-review-coverage.mjs` | 63 členov, 218 odvisnosti; 117 zapisov pregleda, trije z oznako `open`, pokritih 55 parov izračunanih sklopov. Štetje ne potrjuje vsebinske popolnosti. |
| `campaign-claims-summary.mjs` | Strani: zagovorniki 81/61/0/42, nasprotniki 188/103/4/85; klepeti 200/86/1/97 in 227/110/6/153, po vrsti podprto/deloma/v nasprotju/neobravnavano. To so seštevki kandidatovih oznak pred popravki tega pregleda. |
| `personal-data-scan.mjs` | 139 javnih virov, en zadetek zakonske besedne zveze o naslovu prebivališča; N5 omeji zagotovilo tega rezultata. |
| `rights-register.mjs` brez `--apply` | Razredi 1/2/3: 90/49/165. Preverjena je ponovljivost razvrstitve, ne nova pravna presoja dovoljenj. |

Zapisovalni skripti so: `compare-bill`, `check-references`, `amendments-index`,
`check-amending-instructions`, `fiscal-compare`, `manifest`, `timeline` v `tools/`; ter
`campaign-claims-summary`, `cap-occupations`, `cap-pension-base`, `dependency-clusters`,
`dependency-graph`, `dependency-review-coverage`, `energy-vat-distribution`, `food-vat-distribution`,
`intervention-laws`, `procedure-durations`, `sick-leave-threshold-days` v `analysis/` (vsi `.mjs`).
Vsi so tekli iz mape študije, brez pridobivanja novih virov. Drugi preverjevalniki so navedeni
ločeno. Ujemanje izpeljav ni uporabljeno kot dokaz, da so njihove vhodne presoje pravilne.

## 5. Česa nisem preveril

- Nisem ponovno prebral vseh 304 virov, celotne pogodbe po vseh 376 odstavkih ali vseh programov
  za dokaz popolne odsotnosti drugih ukrepov. Vzorec H5 preverja navedene pozitivne povezave in
  doslednost sinteze; negativne ugotovitve ostajajo omejene na pregledani korpus in opisani postopek.
- Nisem ročno preveril vseh faz vseh primerjanih zakonov, vseh možnih omnibusov ali vseh dogodkov
  referendumske zgodovine. H8 ni potrjena vzročna trditev ali izčrpen zgodovinski popis.
- Nisem ponovno presodil vseh kampanjskih vrstic, vseh parov odvisnosti ali vsakega navodila
  noveliranja. Za nove gospodarske vrstice nisem neodvisno revidiral vseh podrejenih statistik;
  nepreverjenih mednarodnih uvrstitev ne potrjujem.
- Nisem preveril vsake vrstice OCR ob sliki. Glavni pregled je vizualno preveril trinajst PDF strani:
  sprejeto besedilo 3, 4, 10, 11, 16, 21; ZZDej-N 34; ZZZS mnenje 3 in preglednico 1; ZPS 9; mnenje Vlade 15;
  sklic DS 3; plenarni zapis 29. Ločeni pregled H5 je preveril še zgoraj imenovane strani NSi in
  ZDDV-1P. Native HTML, JSON in XML so bili pregledani kot zajeti digitalni viri, ne kot OCR.
- Nisem razrešil pravnega dosega kapice za DO, 119.a/132, sodnih mnenj ali nepravilnih sklicev.
  Nisem pridobil nove uradne objave ZZDej-N, evidence ure prejema mnenja Vlade ali zapisnika ESS.
- Nisem ugotovil dejanske zadostnosti presežka DO, preveril prihodnjega finančnega načrta ZZZS,
  sklepa Vlade po 150. členu ali izida referenduma. Ne napovedujem doplačil ali ekonomskih učinkov.
- Nisem izvedel novega zunanjega iskanja IMF, preverjal poznejših sprememb spletnih strani ali
  dopolnjeval zajetega korpusa. S tem ni trditve, da javne objave zunaj korpusa ni.
- Nisem ponovil celovite presoje pravic, REUSE ali revizije zasebnosti vseh virov. Hashi,
  razvrstitev po pravilih in skener niso pravna ali varnostna potrditev. Obstoječega pina nisem
  vsebinsko ocenjeval ali spreminjal.

## 6. AI, neodvisnost in odgovornost

Pregled je opravljen **s pomočjo AI: Codex na osnovi GPT-6**, kot je model identificiran v tej seji;
natančnejša podrazličica ni bila neodvisno razkrita. Dva agenta iste seje v ločenem kontekstu sta
opravila omejena pregleda H5/H8 in povzetkov. Njune ugotovitve so bile vsebinsko preverjene oziroma
omejene na dejanski obseg pregleda. To ni neodvisnost človeške strokovne institucije in ni pregled
pravnika ali ekonomista.

Modelno znanje je bilo uporabljeno le za oblikovanje vprašanj, ne kot vir. Dokazi so kandidatove
datoteke, zajeti izvirniki, navedene slike in izvedeni izračuni. Vsaka materialna neznanka ostaja
označena. Popravke raziskave naj avtorji izvedejo v ločenih commitih z odzivom na ugotovitve;
ta oddaja spreminja samo pregled.

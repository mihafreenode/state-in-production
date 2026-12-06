# Zaupanje: opisni podatki in meja vzročnega sklepa

**English abstract.** OECD's original table confirms low Slovenian trust and the decline in local-government trust. Its methodology explicitly warns against causal interpretation. The survey predates ZIURS. Razvojnik's causal language is therefore stronger than the verified evidence, even though its methodological note acknowledges that correlation is not causation. Later checks (TRP10–21) reproduce the Eurobarometer annex values, the article's trust index and its IMD rank averages; but Belgium is ranked in the IMD (32nd), so Slovenia is 20th of 26 EU members, not 19th of 25. The correlations stay strong with Belgium included; none is causal.

Odstotki OECD pomenijo visoko ali zmerno visoko zaupanje; dopolnilo do celote ni samodejno nezaupanje.

Namen: preprečiti, da bi korelacije postale dokaz H10 ali učinka ZIURS. **O** = `oecd-trust-report-2026`, OECD (2026), *OECD Survey on Drivers of Trust in Public Institutions 2026 Results*, DOI 10.1787/9eb63fec-en, sha256 `6a477383c8b04bd3db47565765090fa39f8800be04658eecb729d02a0f72a7cf`; **R** = `razvojnik-trust-2026`, 1. 10. 2026. OECD HTML strani sta zavrnili zajem; celotni PDF je pridobljen. Navedene strani preverjene ob slikah (Poppler 26.09.0-0); tiskana stran je PDF minus dve. OECD-jevo delo ima CC BY 4.0, toda celotni zajem zaradi izvzete fotografije na naslovnici ostane lokalen; nespremenjene pravice so zapisane v registru. Naslednje so naše razlage, ne stališča OECD.

| ID | Vrsta | Lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| TRP01 | empirical finding | O, tabela 1.3, PDF 43–44 / tisk 41–42 | V Sloveniji je zaupanje lokalni oblasti 38 % v 2023 in 26 % v 2025; OECD povprečje 45 % in 46 %. | Anketna ocena, ne neposredna meritev uspešnosti lokalne uprave; povprečji vseh sodelujočih držav nista nujno enak panel. |
| TRP02 | empirical finding | O, isti tabeli, Slovenija / OECD average | Zaupanje nacionalni vladi je 28 % v obeh valovih; OECD 39 % in 40 %. Zaupanje sodiščem v Sloveniji zraste z 41 % na 43 %, čeprav ostaja pod OECD. | Nasprotna evidenca splošnemu sklepu, da prav vsako zaupanje pada. |
| TRP03 | verified fact | O, PDF 167 / tisk 165, tabela vzorca | Slovenski vzorec šteje 2.021 oseb; Ipsos, spletno, 11. september–17. november 2025. | Pred sprejetjem ZIURS; ne sme se razlagati kot odziv nanj. |
| TRP04 | verified fact | O, PDF 167 in 169 / tisk 165 in 167, Regression analysis | Regresija obravnava povezave zaznav upravljanja in zaupanja. Avtorji izrecno opozorijo, da statistična značilnost ne dokazuje vzročnosti in da je povezava verjetno vzajemna. | Neodvisni razvojni učinek institucij s tem ni identificiran. |
| TRP05 | own analytical conclusion | R, uvod, Pravila so zapisana dobro, Kako smo računali?; TRP04 | Članek iz razlik in korelacij premočno izključi druge razlage ter loči dobra formalna pravila od slabega izvajanja. Lastna metodološka opomba pravilno prizna nevzročnost korelacije. | Razlika med trdimi in anketnimi kazalniki sama ni izolirana primerjava zakona in njegove izvedbe. |
| TRP06 | open question | R, Viri / Kako smo računali? | Prvotna vrzel: Eurobarometrovo povprečje, lastni indeks in Spearmanovi koeficienti. Opisni izračuni so naknadno preverjeni v TRP10–21; vzročni obseg ostane odprt. | Neposredni strani nista ponudili berljivih tabel; naknadno pridobljena izvirna priloga prek EU NEIGHBOURS east omogoča ciljno preverbo spodaj. Naknadno sta indeks in EU korelacijska primerjava reproducirana spodaj (TRP10–15); OECD primerjava in povprečja rangov IMD so naknadno preverjeni v TRP16–21. |
| TRP07 | own analytical conclusion | TRP01–05, H10 | Nov primarni vir okrepi opis institucionalnega nezaupanja in potrebo po spremljanju, hkrati omeji vzročno razlago. | Ocena H10 ostaja strokovno podprta, vzročno nedokazana; ne postane dokaz za ali proti glasovanju o ZIURS. |

OECD preverba je omejena na navedeno tabelo, vzorec in metodološko omejitev; ne zajame celotne publikacije, vseh enajstih rangov ali ločenih političnih skupin. Naknadni Eurobarometer/IMD in OECD korelacijski preverbi sta opisani spodaj.

## Eurobarometer: pridobljena podatkovna priloga

Vir **E** = `eu-eurobarometer-105-annex-mirror`, Evropska komisija, *Standard Eurobarometer 105, Data Annex*, naslovnica marec–april 2026. Izvirni dokument je pridobljen z gostovanja programa EU NEIGHBOURS east, ne neposredno iz dinamičnega portala Komisije. Hash v manifestu; pregledane slike PDF 1, 73 in 124. To je preverba primarnega besedila, ne potrditev identičnosti z nedostopnim prenosom portala.

| ID | Vrsta | Lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| TRP08 | empirical finding | E, PDF 73 / tisk 71, QA6.3, SI/EU27 | K zaupanju pravosodju se nagiba 39 % v Sloveniji in 58 % v EU. | Potrjena navedba R; drugačno vprašanje od OECD, vrednosti se ne spajajo v trend. |
| TRP09 | empirical finding | E, PDF 124 / tisk 122, QA12.1, SI/EU27 | Evropskemu parlamentu se nagiba zaupati 43 % v Sloveniji in 55 % v EU. | Potrjena navedba R; ne presoja vzrokov ali učinkovitosti institucije. |

## Ponovitev indeksa in EU korelacij

`node analysis/trust-index-check.mjs` (Node 24.19.0, Poppler 26.09.0-0) preveri hasha E in `imd-wcy-booklet-2026`, razčleni izvirni tabeli ter lokalno shrani `data/local/trust-index-check.json`. Indeks je neutežena sredina zaokroženih deležev QA6.1–14; primerjava EU je sredina objavljenih EU27 postavk, ne neutežena sredina držav. Za Spearmana se uporabijo povprečni rangi pri vezanih vrednostih. Vsi uporabljeni Eurobarometrovi tabelni listi so pregledani ob slikah: PDF 69–95 po lihih straneh ter 124, 126, 128, 130. IMD-jeva skupna lestvica je na pregledanih PDF/tiskanih straneh 66–67. Celotne izpeljane tabele ostanejo lokalne po pravilih virov.

| ID | Vrsta | Lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| TRP10 | own analytical conclusion | E, QA6.1–14; skripta, slovenia/eu/sloveniaRank | Sredini 47,9286 in 57,7143 ter 24. mesto SI od 27 reproducirajo zaokroženi indeks članka. | Lastni indeks, ne uradni kazalnik Eurobarometra ali meritev kakovosti izvajanja pravil. |
| TRP11 | own analytical conclusion | E, QA6.1–14 in QA12.1–4; skripta, all18BelowEU | SI je pod objavljenim EU27 deležem pri vseh osemnajstih postavkah. | V indeksu je samo štirinajst postavk QA6; odsotnost intervalov preprečuje sklep o značilnosti vsake razlike. |
| TRP12 | verified fact | IMD booklet, str. 67 | Belgija je na svetovni lestvici na 32. mestu. | Trditev članka, da Belgija ni vključena, je napačna. |
| TRP13 | own analytical conclusion | IMD, str. 66–67; skripta, imd.missingEU/sloveniaEUrank | Med članicami EU manjka samo Malta; SI je 20. od 26 vključenih, ne 19. od 25. | Popravek imenovalca in relativnega ranga, ne sprememba svetovnega ranga SI. |
| TRP14 | own analytical conclusion | E QA6.3/4/10 + IMD; skripta, imd.allAvailable | Spearman za 26 držav: pravosodje −0,848931, policija −0,848444, vlada −0,648307. | Opisna povezava s kompozitnim rangom; vzročnost, smer povezave in morebitno prekrivanje meril niso identificirani. |
| TRP15 | own analytical conclusion | isti viri; skripta, imd.articleExclusion | Rekonstrukcija z izločitvijo Belgije ponovi vrednosti članka po zaokrožitvi: −0,85, −0,85 in −0,64. Vključitev Belgije ohrani močni povezavi in šibkejšo povezavo z vlado. | To ni dokaz dejanske avtorjeve implementacije. Napaka izbora ne odpravi opisnega vzorca; ne dokazuje pa močnejše teze o izključnem vzroku nezaupanja. |

Kritična omejitev: indeks ni delež ljudi, ki na splošno zaupajo institucijam, temveč povprečje ločenih deležev. Negativni predznak korelacije izhaja iz tega, da nižji IMD rang pomeni boljšo uvrstitev. IMD vsebuje tudi anketne komponente, zato primerjava ni čista neodvisna meritev institucij proti gospodarskemu izidu. Skripta preveri tudi hash Eurostatovega vira imen držav; izrecni preslikavi Czechia/Slovakia v IMD poimenovanji sta objavljeni v kodi.

## Zaprtje opisnih izračunov IMD in OECD

`analysis/imd-rank-averages.mjs` preveri hash `imd-wcy-slovenia-extended-2026`,
razčleni vseh 342 označenih kriterijev in izloči deset vrstic brez ranga. Oznaki
[S] in [B] obravnava ločeno; številčne opombe niso oznake vrste. Vse strani
PDF 6–23 so pregledane ob slikah. Polni izvlečki ostanejo lokalni.
`analysis/trust-index-check.mjs` zdaj ločeno razčleni tudi OECD tabelo 1.3,
PDF 43–44 (sliki ponovno preverjeni), in jo poveže z IMD. Izračuna ne meša
vprašanj ali let Eurobarometra in OECD. Obe skripti: Node 24.19.0, Poppler 26.09.0-0.

| ID | Vrsta | Lokator | Ugotovitev | Meja |
|---|---|---|---|---|
| TRP16 | own analytical conclusion | IMD profil, PDF 6–23; imd-rank-averages.mjs | Neuteženo povprečje 172 rangov brez oznak S/B je 33,5349; 92 rangov S je 51,4130. Zaokrožitev ponovi navedbo 34 proti 51. | Razvrstitev sledi oznakam profila, ne neodvisni reviziji vseh izvornih metod. To ni uradni agregat IMD. |
| TRP17 | own analytical conclusion | isti izračun, vključitev B | Z vključitvijo razvrščenih ozadnih kriterijev je povprečje 240 ne-S rangov 33,9875. | Isto zaokroženo število ne določi, katero implementacijo je uporabil avtor. Nerangirane vrstice niso ničle. |
| TRP18 | own analytical conclusion | IMD profil, PDF 11, 2.3; isti skript | Brez B je institucionalno povprečje devetih ne-S kriterijev 26,1111, sedmih S kriterijev 59,1429. | Ponovi zaokroženi navedbi 26 in 59. Z B bi bilo prvo povprečje 29,7273, zato je izbira pomembna. |
| TRP19 | own analytical conclusion | IMD profil, PDF 11–12, oznake in opisi | Ne-S skupina vsebuje kreditne ocene, obrestni razmik, devizne rezerve, indekse pravne države in demokracije; S vključuje oceno pravnega okvira. Razlika ne izolira formalnih pravil od izvedbe. | Potrjena aritmetika ne potrdi razlage vzroka. Tudi ne-S ni sinonim za neposredno objektivno meritev kakovosti zakona. |
| TRP20 | own analytical conclusion | O, tabela 1.3; IMD, PDF 66–67; trust-index-check.mjs | Presek s podatki 2025 šteje 32 članic OECD: Češka nima podatkov za ta val, Kostarike ni v IMD. Korelacije so −0,837888 za sodišča, −0,734747 za policijo in −0,599432 za vlado. | Najmočnejša od teh povezav je sodna; uporabljeni so zaokroženi objavljeni deleži. Ne gre za test vzročnosti ali statistične razlike med koeficienti. |
| TRP21 | own analytical conclusion | isti skript, občutljivost brez Belgije | Brez Belgije ostane 31 držav; korelacije so −0,832560, −0,737034 in −0,595865 v istem vrstnem redu. | Število ustreza članku, vendar ni dokaz njegovega dejanskega nabora. Belgije ni razloga izločiti zaradi domnevne odsotnosti iz IMD. |

S tem je TRP06 zaprt za reproducirane opisne izračune. Odprti ostanejo dejanski
avtorjev nabor in koda, primerljivost merjenih konstruktov ter vzročna razlaga.
H10 ostaja enako kategorizirana; dokazna podlaga za opis je močnejša, sklep o
izključno slabem izvajanju pa ni potrjen.

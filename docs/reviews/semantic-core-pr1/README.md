# Neodvisni sprejemni pregled semantic-core PR #1

**Priporočilo: zahtevati popravke (request changes).** Kandidat bistveno izboljša
strukturno varovanje odgovorov, vendar v predstavitvi še dodaja neobstoječ izvor
sklepa in izpušča strukturirano vsebino trditve. Obe ugotovitvi sta P2; za nobeno
ni potrebno splošno razumevanje naravnega jezika.

**English abstract.** Request changes on candidate
`94aab33f37da287eae7ec9e36667b32c296f3169`. Two reproducible P2 findings remain:
implementation/schema/contract evidence is incorrectly described as a bounded
search; relationship cardinalities disappear from the supposedly canonical
answer, and strict validation rejects wording that includes the count. The first
is new; the second combines an inherited rendering omission with new mandatory
wording. Independently, all 829 regression tests and all 18 inquiry mutations
pass. Strict wording, acceptance qualification, language validation and tested
markup escaping work within their stated boundaries. Legacy weaknesses and
unverified evidence bearings are documented limitations, not demands for this PR
to solve entailment or institutional authority. The PR is already merged; this
verdict concerns the exact candidate and calls for a follow-up correction.

Pregled je izvedel ločen pregledni pogovor Codex na izrecno naročilo lastnika,
30. novembra 2026. To je pregled s pomočjo AI, ne neodvisno človeško potrdilo.
Prvih 98 sintetičnih preizkusov je bilo sestavljenih in izvedenih pred branjem
implementatorjevih testov in njegovega `critical-review.md`; preizkusi kardinalnosti
so sledili pozneje. Implementacija ni bila popravljena. Mutacije so tekle samo v
ločeni začasni kopiji, ki jo je harness povrnil; pregledovana kopija in pin sta
ostala nespremenjena.

## Ugotovitvi

**F1 — P2: opredelitev sklepa izmisli omejeni pregled.**
[Minimalni vhod](implementation-only.json) vsebuje samo dokaz `IMPLEMENTATION`,
povezavo `SUPPORTS` in odgovor na kanonično trditev. Ne vsebuje dokaza `SEARCH`,
enumeracije ali postopka. Validacija uspe; odgovor in sled v Markdownu in HTML
vsebujeta `Inferred from a bounded search, not independently verified.` Slovenska
predstavitev izpiše `Izpeljano iz omejenega pregleda, ne neodvisno preverjeno.`
Enako se zgodi z `SCHEMA` in `CONTRACT`, tudi ob dodatnem pričevanju.

Vzrok: [standing, vrstica 1062](https://github.com/mihafreenode/semantic-core/blob/94aab33f37da287eae7ec9e36667b32c296f3169/src/reconnaissance/model.ts#L1062)
izpelje `INFERRED` iz `implements` **ali** `searched`.
[requiredQualification, vrstica 553](https://github.com/mihafreenode/semantic-core/blob/94aab33f37da287eae7ec9e36667b32c296f3169/src/inquiry/inquiry.ts#L553)
in [answerQualification, vrstica 274](https://github.com/mihafreenode/semantic-core/blob/94aab33f37da287eae7ec9e36667b32c296f3169/src/inquiry/document.ts#L274)
celoten status pretvorita v pregled. Predpostavka, da vsak `INFERRED` izvira iz
iskanja, ni uveljavljena; obstoječi model ji izrecno nasprotuje. Napačno jo ponovi
tudi `docs/inquiry/critical-review.md`, vrstice 51–55 in 99.

To je **nova napaka PR**: osnovna različica tega pojasnila ne izpiše. Status ostane
`INFERRED`, vendar predstavitev doda trditev o postopku, ki ga zapis ne vsebuje.
Popravek naj opredelitev veže na dejansko licenco dokazov ali uporabi nevtralno
besedilo o sklepanju; dopolni naj tudi dokumentacijo in teste za nepregledne izvore
statusa. Samo dodatna splošna omejitev v dokumentaciji ne popravi napačnega izpisa.

**F2 — P2: obvezna kanonična ubeseditev izgubi kardinalnost.**
[Angleški vhod](cardinality-en.json) in [slovenski vhod](cardinality-sl.json)
vsebujeta dovoljeni relaciji `HAS` med istima pojmoma, eno s kardinalnostjo `1`,
drugo z `0..*`. Obe se pravilno ohranita kot različna zapisa in validacija uspe.
V tabeli trditev, odgovoru in sledi pa obe postaneta `Archive has Attachment`
oziroma `»Archive« — ima — »Attachment«`. Različna identifikatorja ostaneta,
razlikovalna vsebina pa nikjer ni prikazana.

[inquiryPhrase, vrstice 67–70](https://github.com/mihafreenode/semantic-core/blob/94aab33f37da287eae7ec9e36667b32c296f3169/src/inquiry/language.ts#L67)
ignorira kardinalnost; angleška veja jo podeduje od `phrase()`.
[Novi strogi pogoj, vrstica 492](https://github.com/mihafreenode/semantic-core/blob/94aab33f37da287eae7ec9e36667b32c296f3169/src/inquiry/inquiry.ts#L492)
zavrne tudi `Archive has exactly 1 Attachment`, čeprav je `1` strukturiran podatek
v citirani trditvi. Osnovna različica tak odgovor sprejme.

**Izpust je podedovan; obveznost uporabe nepopolne ubeseditve je nova.** To ni
zahteva po preverjanju poljubne parafraze. Stroga projekcija naj ohrani strukturirano
kardinalnost ali izrecno zavrne obliko, ki je ne zna zvesto predstaviti. Omejitev ni
navedena v deklariranem zagotovilu o ponovitvi kanonične trditve.

## Kaj zagotovilo dejansko prenese

V neodvisnih preizkusih je eksplicitna jezikovna politika zavrnila dodatno trditev,
zanikanje in okrepitev dokumentarne navedbe v preverjeno dejstvo. Nepodprte trditve,
pričevanje, poimenovanja in nasprotni dokazi ohranijo potrebno opredelitev tudi po
`Acceptance`; potrditev ni ustvarila dokazne povezave. Neveljavne kode, nepopolna
konfiguracija in dodan slovar kvalifikatorjev so bili zavrnjeni. Vse štiri kombinacije
`en`/`sl` delujejo za pregledane primere; avtorsko besedilo ni prevedeno.

Komentar HTML, oznaka `style`, povezava, ločilo tabele, blok kode, entiteta,
prelom vrstice in prečrtanje v preizkušenih trditvah niso skrili opredelitve v
generiranem izvoru. Pregledal sem dejanski Markdown in HTML, ne le testnih pričakovanj.
**Vizualnega prikaza nisem preveril:** vgrajeni brskalnik ni dosegel lokalnega
strežnika, Chrome ni bil na voljo. Prav tako ni bil uporabljen zunanji parser
Markdowna; to ni dokaz za vsak odjemalec ali vsak Unicode prikaz.

Podobnost niza ne dokazuje resničnosti ali upravičenosti povezave z virom. Model
sprejme napačno klasifikacijo dokaza, preširoko trditev ali neutemeljeno povezavo;
institucionalne pristojnosti potrjevalca ne preveri. To so pravilno dokumentirane
širše omejitve, vključno s Q16/Q58. Pregled predpostavlja uporabo tovarne
`buildInquiry` in njenega rezultata brez naknadnega spreminjanja; ni preizkus
odpornosti pred poljubnim spreminjanjem objektov JavaScript.

Pri **izpuščeni jezikovni politiki** sta še vedno sprejeta nepodprta trditev s
kvalifikatorjem o drugi trditvi in ploski odgovor po potrditvi brez dokazov.
Oboje je ponovljeno na osnovni in novi različici ter jasno dokumentirano kot
ohranjena združljivost. Tega ne štejem za novo napako. Podedovane poti za prosto
besedilo, izjemo ob potrditvi in Markdown PR popravi le v eksplicitnem načinu;
potrošnik, ki potrebuje strogo zagotovilo, mora ta način zahtevati.

Slovenske razlike `IZKAZANO`, `NAVEDENO V VIRU`, `ZATRJEVANO`/`PRIČEVANJE`,
`IZPELJANO`, `NEPODPRTO` in `Z NASPROTNIMI DOKAZI` so razumljive in se ne zlivajo.
`Z NASPROTNIMI DOKAZI` ustrezno ne pomeni ovrženosti. `Zabeležena potrditev` ne
pomeni institucionalne veljavnosti. Nebistvena jezikovna izboljšava: namesto
`Trditev je sporna; dokazi je ne razrešijo` je naravneje `Trditev je sporna;
razpoložljivi dokazi spora ne razrešijo`. Napačen izvor `IZPELJANO` je F1, ne zgolj
prevajalska pripomba. To je lastna jezikovna presoja, ne potrdilo lektorja.

## Preverjanje in sled

[Identitete in različice](verification.json): glava PR je točno zahtevani kandidat;
PR je bil združen 30. novembra 2026 ob 13:06:11 CET, merge
`5004c3031dd3fc337189f5b502fc2eb2c8377d35` ima enako drevo. Pregled ne spreminja pina.

| zapis | neodvisni rezultat | meja |
| --- | --- | --- |
| [regression.txt](regression.txt) | `npm run check`: 829 testov v 60 datotekah; typecheck, corpus, catalog in generirani primeri uspejo | LF checkout; to ni dokaz vseh možnih vhodov |
| [mutations.txt](mutations.txt) | vseh 18 mutacij inquiry zaznanih; brez preživelih ali no-op | ostali mutacijski paketi niso bili ponovno izvedeni |
| [results.json](results.json) | 102 lastna preizkusa, z izpisi in izbranimi primerjavami osnovne različice | `accepted` pomeni uspešno gradnjo in generiranje, ne resničnosti trditve |
| `results.json`, `candidate.integration` | izvirni ZIURS uspe v legacy načinu; strogi izvirnik zavrnjen pri `P-IZVOR-18`; kanonična projekcija uspe v slovenski in mešani predstavitvi | 26 trditev, 16 odgovorov; dokazi in izvirnik nespremenjeni; vsebina zakonodajnih virov ni ponovno presojana |

Testi dobro pokrijejo dodajanje prostega besedila in izgubo kvalifikatorja.
Njihov uspeh ni zadosten za sprejem: `INFERRED` je v novih testih predstavljen s
pregledom, ne tudi z implementacijo; test relacije ne vsebuje kardinalnosti.
Mutacije preverjajo odstranjevanje varoval, ne pravilnosti teh dveh preslikav.
F1 in F2 zato obstaneta ob povsem uspešni zbirki.

**Register dokaznih trditev.** Vsi `sc-pr1-review-*` so enolični identifikatorji v
[manifestu zajetih virov](sources/manifest.csv); pravice so v
[rights.csv](sources/rights.csv). Gitovi arhivi in zajeti pogoji ostanejo lokalno;
arhiva je mogoče obnoviti z `git archive --format=tar <revision>` in preveriti SHA-256.
Metapodatki GitHub so časovni posnetek. Ni novih zajemov zakonodajnih virov.

| trditev | vrsta in dokazni lokator | kaj dokazuje / meja |
| --- | --- | --- |
| F1 | empirična ugotovitev: `results.json`, `counterexample-implementation-without-search`, vse vrstice `*/IMPLEMENTATION`, `*/SCHEMA`, `*/CONTRACT`; `sc-pr1-review-candidate`, zgoraj povezane vrstice | napačno dodan postopek; P2 in zahtevani popravek sta lastni analitični zaključek |
| F2 | empirična ugotovitev: `results.json`, `cardinality/*`; `sc-pr1-review-candidate`, `language.ts:67–70`, `inquiry.ts:492`; `sc-pr1-review-baseline`, `model.ts`, `phrase()` | izpust in nova zavrnitev; ne ocenjuje upravičenosti sintetičnih dokazov |
| stroga/legacy meja | empirična ugotovitev: `results.json`, `extra-or-altered/*`, `accepted-*`, `config/*`, `contradiction-*`, `literal/*`, `legacy-*`; oba zajeta commita | vedenje teh vhodov; širše meje so dokumentirane v kandidatovem `critical-review.md:62–89` in `conferred-standing.md` |
| identitete, regresija, integracija | preverjeno dejstvo o izvedbi: `sc-pr1-review-metadata`, polja HEAD/merge; `verification.json`, oba dnevnika, `candidate.integration` | točna izvajana različica in izidi, ne vsebinska pravilnost ZIURS; izvirnik iz State in Production `e87774a72e95dc179d7e3c7e6cf6c7debd134aaf`, `model/amendment-inquiry.json` v študiji ZIURS, hash v rezultatu |
| slovenska presoja in priporočilo | lastni analitični zaključek: `sc-pr1-review-candidate`, `messages.ts`, `language.ts`, `docs/inquiry/example/slovenian.md` in `.html`; F1/F2 | pomenske razlike in opažena ubeseditev; brez neodvisnega človeškega jezikovnega pregleda |

Ponovitev iz korena State in Production, z ločenim checkoutom kandidata:

```sh
node docs/reviews/semantic-core-pr1/reproduce.mjs <candidate-checkout> <output-dir> case-studies/slovenia-ziurs-2026/model/amendment-inquiry.json
node <candidate-checkout>/tools/inquiry.mjs validate <absolute-path-to-implementation-only.json>
node <candidate-checkout>/tools/inquiry.mjs render <absolute-path-to-implementation-only.json> --as markdown
```

Prvi ukaz je brez omrežja, izpiše rezultate JSON in ustvari pregledne artefakte samo
v izhodni mapi. Za osnovno različico izpustite zadnji argument. Regresijo izvedite
z `npm ci --ignore-scripts` in `npm run check` v LF checkoutu; `npm run mutate:inquiry`
poženite v dodatni začasni kopiji. Celotna izvajana okolja so zapisana v
`verification.json`. Nespremenjenost pina preveri
`node semantic-core/tools/check-pin.mjs`.

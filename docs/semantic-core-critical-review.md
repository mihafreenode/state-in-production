# Kritični pregled PR #1: meje zagotovil odgovora

**Popravek, 30. 11. 2026:** spodnje priporočilo za sprejem je umaknjeno.
Neodvisni pregled je našel izmišljen izvor sklepanja in izgubo kardinalnosti.
[Naknadni popravek in preverjanje](semantic-core-followup.md) sta ločena od tega
zgodovinskega pregleda; pripeta metoda ostaja nespremenjena.

Popravljena upstream revizija je `94aab33f37da287eae7ec9e36667b32c296f3169`,
objavljena v [PR #1](https://github.com/mihafreenode/semantic-core/pull/1).
Priporočam sprejem popravljenega PR v opisanem obsegu strukturnega preverjanja.
To ni priporočilo za samodejno posodobitev pripete metode ali potrditev
raziskovalnih ugotovitev. Pin, izvirna poizvedba in dokazi ostajajo nespremenjeni.

To je kritični drugi pregled istega implementacijskega agenta, ne neodvisna
človeška ali slepa evalvacija. [Celoten upstream zapis pregleda](https://github.com/mihafreenode/semantic-core/blob/94aab33f37da287eae7ec9e36667b32c296f3169/docs/inquiry/critical-review.md)
navaja ugotovitve, njihove meje, terminološke odločitve in reprodukcije na osnovi
`e9f9881b75b4b66f02143c8c47d7c2001bc1322c`, začetnem PR
`87fe25e9444a2e42fb8518416851c873a1a1ab32` ter popravku.

## Ugotovitve in popravki

1. **P1 — dodatne ali močnejše trditve v odgovoru.** Validator je sprejel
   izkazano trditev z dodatno nepodprto izjavo, dokumentirano navedbo, preoblikovano
   v neodvisno dokazano dejstvo, in sklep iz pregleda, preoblikovan v preverjeno
   vzročnost. Omejitev predhaja PR, toda novi strogi način je ni odpravil.
   Sedaj vsak odgovor v izrecnem jezikovnem načinu ostane vezan na natančno
   kanonično trditev ali njeno nadzorovano kvalifikacijo. Ne preverjamo pomenskega
   sledenja s ključnimi besedami.
2. **P1 — potrditev brez novih dokazov odpravi zadržek.** Modelova acceptance je
   omogočala nekvalificiran nepodprt odgovor. Strogi način sedaj ohrani potrebno
   kvalifikacijo tudi po potrditvi. Podatki o potrditvi in modelova semantika
   ostajajo; s tem ne rešujemo pristojnosti potrjevalca.
3. **P1 — Markdown lahko skrije omejitev.** Avtorski začetek komentarja HTML je
   lahko skril preostanek dokumenta. Izrecni jezikovni način sedaj izpisuje
   avtorsko besedilo kot dobesedno vsebino. Tudi ta ranljivost predhaja PR.
4. **P2 — slovenska terminologija in prikaz.** `OVRŽENO` je premočan prevod za
   `CONTRADICTED`; popravljeno je v `Z NASPROTNIMI DOKAZI`. `ASSERTED` je
   `NAVEDENO V VIRU`, ločeno od pričevanja `ZATRJEVANO`. Izvorna trditev in njena
   opredelitev sta sedaj ločeni vrstici; v sledi sta ločena stolpca. Relacijski
   prikaz uporablja citirani imeni in ločen glagol, brez izmišljenega pregibanja.
   Te jezikovne pomanjkljivosti je uvedel PR.

Preizkusi vključujejo tudi pravilno kvalificirano nepodprto trditev z dodatno
nekvalificirano izjavo ter zavajanje z vezniki, zanikanjem in dodatnimi stavki.
Začetni strogi način PR je te primere že zavračal; popravki ohranijo zavrnitev.
Stari način brez jezikovne politike še vedno sprejme nekatere zavajajoče primere.
To je izrecno zabeležena omejitev združljivosti, ne zagotovilo varnosti.

## Dejanska integracija ZIURS

[Posodobljeni izvedljivi preizkus](../case-studies/slovenia-ziurs-2026/tools/semantic-core-compatibility.mjs)
je tekel proti čistemu checkoutu točne popravljene revizije. Njegov
[strojni rezultat](../case-studies/slovenia-ziurs-2026/data/derived/semantic-core-compatibility-review.json)
zabeleži identitete, SHA-256 izvirnika in izhodov ter izhodne kode. Prvotni rezultat
za `87fe25e` ostaja ločeno shranjen.

Izvirnik se še vedno validira v starem načinu. Dodajanje jezikovne politike
izvirnim prostim parafrazam pa sedaj pravilno odpove: njihov pomen ni strojno
preverjen. Izolirana kopija izrecno zamenja parafraze z besedili njihovih kanoničnih
trditev, pri čemer ne spreminja trditev, dokazov, dokaznih povezav ali izvirne
datoteke. To ni tiho potrjevanje enakovrednosti obeh besedil.

Konkreten razlog za to mejo je izvirni odgovor na `P-NI-GLASOVANO`: poleg navedbe,
da spremembe niso v izglasovanih amandmajih, doda »v tem koraku je nastal napačen
sklic v 41. členu«. Sklic nastopa tudi v drugi kanonični trditvi, vendar ga ta
odgovor ne citira. Zato iz samega sklica na `P-NI-GLASOVANO` ni mogoče sklepati,
da dokazna sled utemeljuje vse njegove stavke. Tu ne presojamo resničnosti dodatne
navedbe; ugotavljamo mejo strukturne povezave odgovora z modelom.

V novem prikazu je pri `P-132-VELJA` izrecno navedeno, da gre za navedeno, ne
neodvisno ugotovljeno trditev. Pri `P-NI-GLASOVANO` je izrecno zapisana omejitev
sklepa iz pregleda. Sintetični nepodprti preizkus ohrani izvirno besedilo trditve
in ločeno vrstico »Opredelitev: Ni ugotovljeno, da trditev drži.«. Nekvalificirana,
zanikana in okrepljena različica so zavrnjene. Angleški predstavitveni jezik ob
slovenskem kanoničnem besedilu še vedno deluje.

Ponovitev iz imenika študije:

```sh
node tools/semantic-core-compatibility.mjs ../../data/local/semantic-core-baseline ../../data/local/semantic-core-review-candidate data/local/semantic-core-review-integration
```

Izolirani Markdown in HTML sta v `data/local/semantic-core-review-integration/`:
`configured.*` za kanonični prikaz, `qualified.*` za dodani sintetični preizkus,
`mixed.md` za mešani jezik. Pregledani so bili slovensko besedilo, opredelitve in
sledljivost. Orodje Computer Use je ponovni vizualni pregled ustavilo, ker v
Windows ni moglo dovolj zanesljivo določiti trenutnega URL-ja brskalnika.
Zato ne trdimo, da je bil popravljeni HTML tudi vizualno pregledan.

## Preverjanje in preostale meje

[Dnevniki](https://github.com/mihafreenode/semantic-core/tree/94aab33f37da287eae7ec9e36667b32c296f3169/docs/inquiry/validation)
potrjujejo celoten `npm run check`: 829 uspešnih testov v 60 datotekah, preverjanje
tipov, korpusa, kataloga in generiranih primerov. Vseh 18 mutacij poizvedbe je
zaznanih, nobena ni preskočena. Skupna orodja raziskave imajo 9 uspešnih testov.
Prvotna angleška primera ostajata nespremenjena. Integracijske trditve in ponovljivi
izpisi uspejo; `check-pin` in SHA-256 izvirne poizvedbe ostaneta enaka prejšnjemu
preizkusu. Prvi poskus novega integracijskega testa je pravilno razkril napako
preizkusnega adapterja: stara osnova ne zna ustvariti besedila iz samega sklica.
Adapter zato sedaj obema revizijama izrecno poda enako kanonično besedilo.

Natančno ujemanje besedila ne dokazuje, da kanonična trditev vsebuje samo eno
propozicijo, da sledi viru, da je vzročna zveza veljavna ali da je dokazna povezava
utemeljena. Te širše meje so dokumentirane ločeno in ostajajo naloga vsebinskega
pregleda. Conferred standing ostaja ločeno odprto vprašanje Q16. Priporočilo za
sprejem velja za večjezični prikaz in strukturna zagotovila strogega načina;
ne velja za splošno semantično preverjanje prostega besedila. Združljivost starega
angleškega načina in njegovo morebitno prihodnjo opustitev mora lastnik obravnavati
kot posebno odločitev. Združitev PR in posodobitev pin-a nista bili izvedeni.

## English abstract

The critical pass found inherited answer-prose, acceptance and Markdown assurance
gaps, plus Slovenian terminology and presentation defects introduced by PR #1.
Corrected commit `94aab33f37da287eae7ec9e36667b32c296f3169` binds strict answers to
canonical propositions, retains required qualification after acceptance, renders
proposition and qualification separately, and prevents authored Markdown from
hiding the qualification. All 829 regression tests and 18 inquiry mutations pass.
Actual ZIURS integration explicitly migrates free paraphrases to a canonical
projection in an isolated copy; original evidence and the pin are unchanged.
Acceptance is recommended for this bounded structural scope. Semantic entailment,
evidence validity, legacy free-prose assurance and conferred standing remain
outside the guarantee. This was a second pass by the implementation agent, not an
independent human evaluation. Browser policy prevented a new visual HTML check.

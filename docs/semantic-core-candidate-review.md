# Večjezična poizvedba: kandidat za pregled, 30. november 2026

**Poznejši pregled:** ta zapis opisuje začetni kandidat `87fe25e`.
[Kritični pregled in ponovljena integracija](semantic-core-critical-review.md)
opisujeta popravek `94aab33`, nove zavrnitve prostih parafraz in ločen prikaz
trditve ter kvalifikacije. Za trenutno priporočilo velja poznejši zapis.

Kandidat je pripravljen v [upstream PR #1](https://github.com/mihafreenode/semantic-core/pull/1).
Preizkus dejanske poizvedbe ZIURS je uspel. Pripeta metoda, izvirna poizvedba in
izvirni dokazi so ostali nespremenjeni. To je preverjanje združljivosti programske
opreme, ne nova presoja raziskovalnih ali pravnih trditev. Sprejem kandidata in
morebitna poznejša posodobitev pripete metode ostajata ločeni odločitvi lastnika.

## Obseg in identitete

| zapis | točna revizija |
| --- | --- |
| pregledana upstream osnova | `e9f9881b75b4b66f02143c8c47d7c2001bc1322c` |
| samostojna priča o institucionalni veljavi zapisa | `01cd979f5533880c42b93f213ee955b26d1d125a` |
| izvedba in preizkušeni upstream kandidat | `87fe25e9444a2e42fb8518416851c873a1a1ab32` |
| izhodišče tega raziskovalnega repozitorija | `e87774a72e95dc179d7e3c7e6cf6c7debd134aaf` |

Kandidat je na veji `codex/multilingual-inquiry`; lokalni HEAD in oddaljena veja sta
bila po običajnem pushu preverjena kot enaka. Upstream `main` je ostal na osnovi.
Čist ločen checkout kandidata je bil uporabljen za integracijo; pripeta kopija ni
bila nadomeščena. Ta dokument in rezultat sta na ločeni pregledni veji raziskave.

## Izvedba in dokazila za pregled

- [Nevtralni scenariji](https://github.com/mihafreenode/semantic-core/blob/87fe25e9444a2e42fb8518416851c873a1a1ab32/corpus/sources/inquiry-language-and-standing.md)
  reproducirajo jezikovno omejitev, jezik prikaza in institucionalni zapis brez
  odvisnosti od ZIURS ali slovenskega parlamentarnega postopka.
- [Utemeljitev zasnove](https://github.com/mihafreenode/semantic-core/blob/87fe25e9444a2e42fb8518416851c873a1a1ab32/docs/inquiry/language-design.md)
  primerja slovarje kvalifikatorjev, strukturno oznako in nadzorovan stavek.
  Izbrana kvalifikacija je govorno dejanje odgovora, vezano na izpeljani dokazni
  status; sama ne ustvarja dokazne povezave ali podpore.
- Angleška in slovenska konfiguracija sta v `src/inquiry/language.ts` in
  `src/inquiry/messages.ts`. `language.canonical` in `language.presentation` sta
  neodvisna. Neznana, nepopolna ali razširjena konfiguracija se izrecno zavrne.
  Brez konfiguracije ostane zgodovinski angleški način za združljivost.
- [Slovenski referenčni primer](https://github.com/mihafreenode/semantic-core/blob/87fe25e9444a2e42fb8518416851c873a1a1ab32/docs/inquiry/example/slovenian.md)
  vsebuje izkazane, nepodprte in sporne trditve, odprta vprašanja, postopke,
  dokaze, izvor in sledljivost. JSON in HTML sta ob njem. Gre za izmišljeni arhiv.
- [Izvedbeni dnevniki](https://github.com/mihafreenode/semantic-core/tree/87fe25e9444a2e42fb8518416851c873a1a1ab32/docs/inquiry/validation)
  vsebujejo reprodukcijo pred spremembo in po njej, celoten `npm run check`
  (818 uspešnih testov v 59 datotekah) ter vseh 14 zaznanih mutacij poizvedbe.
  Shranjen je tudi prvotni preživeli mutant I13 in pojasnilo dopolnjenega testa.
  Drugi mutation manifesti niso bili ponovno izvedeni; njihovi običajni testi so
  vključeni v celotno regresijsko zbirko. Obstoječa angleška primera ostajata enaka.

## Integracija z dejansko poizvedbo

[Izvedljivi preizkus](../case-studies/slovenia-ziurs-2026/tools/semantic-core-compatibility.mjs)
preprečuje zamenjavo pin-a ali izvirnika med preverjanjem kandidata. Ne potrebuje
novih odvisnosti ali omrežja. [Strojni rezultat](../case-studies/slovenia-ziurs-2026/data/derived/semantic-core-compatibility.json)
zabeleži reviziji, različico Node, izhodne kode in SHA-256 izhodov vsakega ukaza.
Števila so prebrana iz izvirnika: 26 trditev, 15 dokaznih zapisov in 16 izjav odgovora.

Izvirnik se validira na osnovi in kandidatu. Izolirana kopija z nastavitvijo
`{"canonical":"sl","presentation":"sl"}` se validira in v celoti izpiše v
Markdown in HTML. Dokazi v vseh različicah so enaki izvirniku.

Preizkus doda posebej označeno sintetično trditev brez dokazne povezave. Stavek
»Za trditev »Pristojnost za vse redakcijske spremembe po glasovanju je ugotovljena.«
ni ugotovljeno, da drži.« osnova zavrne, kandidat pa sprejme brez angleškega
dodatka. Kandidat sprejme tudi strukturno oznako `NOT_ESTABLISHED` brez ročno
napisanega stavka. Nepodprto trditev brez kvalifikacije in zanikano kvalifikacijo
zavrne. Status ostaja nepodprt, podlaga pa sklepanje. To ni nova raziskovalna trditev.

Preizkus preveri vseh sedem razdelkov, prisotnost vseh izvirnih dokazov, vprašanj,
postopkov in odgovorov, slovenske generirane oznake, ponovljiv izpis in kombinacijo
slovenskega kanoničnega ter angleškega predstavitvenega jezika. Celoten slovenski
Markdown je bil prebran, vključno z izvorom dokazov, kvalificiranim odgovorom in
sledjo. Referenčni HTML je bil vizualno pregledan v Chromu. Ponovni poskus odprtja
dejanskega HTML v istem oknu je orodje zavrnilo z `failed to activate captured
window`; zato za dejanski HTML ne trdimo dodatnega vizualnega pregleda. Njegova
vsebina je preverjena s preizkusom, celotni dokumenti pa so na voljo za pregled.

Ponovitev iz imenika študije po checkoutu navedenih revizij:

```sh
node tools/semantic-core-compatibility.mjs ../../data/local/semantic-core-baseline ../../data/local/semantic-core-candidate data/local/semantic-core-integration
```

Lokalni izhodi v `data/local/semantic-core-integration/`: `configured.md` in
`configured.html` sta popolna prikaza izvirne poizvedbe z novo jezikovno politiko;
`qualified.md` in `qualified.html` dodata označeni preizkus kvalifikacije;
`mixed.md` preverja različen kanonični in predstavitveni jezik. Kopije in dokumenti
ostajajo prezrti v Gitu. Javni rezultat ne vsebuje kopij virov ali zasebnih poti.

SHA-256 izvirne poizvedbe pred preizkusom in po njem:
`f5da9742a22d0998734e892378d75e69b1e57cea59276653376c376e287f270d`.
`check-pin` pred preizkusom in po njem potrdi
`sha256:a4e293c2a6ed2818c155b01a887ca2c59642a8067b5c4fac6697c96a5745a036`.
Obstoječi testi skupnih orodij raziskave (`node --test "tools/*.test.mjs"`) so
prav tako uspeli: 9 uspešnih, brez neuspeha.

## Institucionalna veljava in preostale omejitve

[Ločena presoja conferred standing](https://github.com/mihafreenode/semantic-core/blob/87fe25e9444a2e42fb8518416851c873a1a1ab32/docs/inquiry/conferred-standing.md)
razlikuje opazovano vsebino zapisa, trditve v njem in odločitev, ki ji postopek
podeli institucionalno veljavo. Sedanja shema omogoča ločene trditve, ne pa
izvršljivega preverjanja podeljene pristojnosti in pogojev. Notes ohranijo razlago
za človeka, ne odpravijo pa pomenske izgube za avtomatskega uporabnika. Testi
izrecno pokažejo to omejitev. Predlog možne razširitve, meje, protiprimeri in
posledice za assurance so pripravljeni za lastnikov pregled. Nov evidence kind
ni dodan; Q16 ostaja odprto. Izvirnih dokaznih povezav ZIURS nismo popravljali.

Stari angleški način ostaja hevrističen; stroga zagotovila zahtevajo izrecno
konfiguracijo tudi za angleščino. Poljubne slovenske parafraze se ne razumejo
samodejno: podprti so strukturna kvalifikacija in točni nadzorovani stavki.
Avtorsko besedilo se ne prevaja, slovenski relacijski stavki ne pregibajo imen,
drugi pogledi metode pa niso lokalizirani. Terminologija čaka lastnikov pregled.
Noben uspešen test ne potrjuje pravne veljavnosti ali resničnosti vhodnih trditev.

## English abstract

Upstream candidate `87fe25e9444a2e42fb8518416851c873a1a1ab32` provides independent
canonical and presentation languages, complete English and Slovenian inquiry
configurations, and qualification speech acts bound to derived evidence standing.
The complete regression check passes 818 tests; all 14 inquiry mutations are
detected. An isolated test of the actual ZIURS inquiry demonstrates Slovenian
qualification, rejection of unqualified and negated probes, complete rendering,
and mixed language operation. Original evidence, inquiry bytes and the pinned
method remain unchanged. The complete actual Markdown was inspected; visual
browser inspection succeeded for the reference HTML but was blocked for the
actual HTML by window activation failure. Conferred standing has a separate
assessment and neutral witness; Q16 remains open. This is a draft review candidate,
not an adopted pin, a release, or a new finding about ZIURS.

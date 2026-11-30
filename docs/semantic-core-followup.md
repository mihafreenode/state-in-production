# Popravek izvora sklepanja in kardinalnosti

[Upstream PR #2](https://github.com/mihafreenode/semantic-core/pull/2) popravlja
obe ugotovitvi F1/F2 iz [neodvisnega pregleda](https://github.com/mihafreenode/state-in-production/blob/8c87b2abb771b9d78c0dcd0c69baffe070c690a2/docs/reviews/semantic-core-pr1/README.md).
Kandidat je `71ea75b45e201a05da5b52a00e1c46ff4e5c0769`; osnova je združeni
PR #1, `5004c3031dd3fc337189f5b502fc2eb2c8377d35`, z enakim drevesom kot
pregledani `94aab33f37da287eae7ec9e36667b32c296f3169`.
To je preverjanje popravka s strani implementacijskega agenta, ne nov neodvisni
sprejemni pregled. Prejšnje priporočilo za sprejem je umaknjeno. PR #2 je osnutek
za pregled; ni združen. Predlog za spremembo pina ostaja zadržan.

## Kaj se je spremenilo

**F1:** dokazne vrste IMPLEMENTATION, SCHEMA in CONTRACT ne dobijo več izmišljene
razlage »izpeljano iz omejenega pregleda«. Kvalifikacija se izpelje iz dejanskih
podpornih povezav. Če sodelujejo implementacijski dokazi, uporablja
INFERRED_FROM_EVIDENCE: »Izpeljano iz zabeleženih dokazov, ne neodvisno preverjeno.«
To velja tudi ob hkratnih dokazih SEARCH. SEARCH brez implementacijske podpore
ohrani specifično opredelitev. Napačna strukturna kvalifikacija je zavrnjena.
Izvorna trditev in kvalifikacija ostaneta ločeni; dokazni status se ne spremeni.

**F2:** izrecni jezikovni način v kanonični opis relacije vključi kardinalnost
in smer štetja, npr. `[število ciljnih primerkov na izvorni primerek: 1]` oziroma
`[število ciljnih primerkov na izvorni primerek: 0..*]`. Ista vsebina se ohrani v
validaciji, razumevanju, odgovoru in sledi. Strogi odgovor brez tega podatka je
zavrnjen; natančno kanonično besedilo je sprejeto. Poljubna parafraza s številom
še vedno ni strojno potrjena kot pomensko enakovredna.

[Upstream razlaga in meje](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/docs/inquiry/evidence-cardinality-correction.md)
ohranijo staro oblikovanje brez jezikovne politike, vključno z njegovo podedovano
izgubo kardinalnosti. To je omejitev združljivosti, ne strogo zagotovilo.

## Izvedeno preverjanje

- Novi regresijski preizkusi na osnovi: šest neuspešnih in trije uspešni;
  [izpis pred popravkom](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/docs/inquiry/validation/followup-before-tests.txt).
- `npm run check`: 838 uspešnih testov, preverjanje tipov in vseh obstoječih
  generiranih artefaktov;
  [celoten izpis](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/docs/inquiry/validation/followup-regression.txt).
- `npm run mutate:inquiry`: zaznanih vseh 21 mutacij, brez preživelih ali praznih
  zamenjav; tri nove ponovno uvedejo napačni razlagi in izgubo kardinalnosti;
  [izpis](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/docs/inquiry/validation/followup-mutations.txt).
- Ponovljenih vseh 102 opisnih sond neodvisnega pregleda. Edini spremembi
  sprejema sta `cardinality/en` in `cardinality/sl`: nepopolna odgovora sta zdaj
  zavrnjena. To ni trditev, da »102 testa dokazuje pravilnost«.
  [Celotni rezultati](../case-studies/slovenia-ziurs-2026/data/derived/semantic-core-followup-probes.json)
  vsebujejo tudi projekcijo obeh relacij brez avtorskega besedila odgovora;
  različno kardinalnost ohranijo vse štiri kombinacije jezikov.
- [Integracija ZIURS](../case-studies/slovenia-ziurs-2026/data/derived/semantic-core-compatibility-followup.json)
  je tekla proti čistemu checkoutu kandidata. Izvirnik se validira v starem
  načinu; stroga projekcija kanoničnih trditev in slovenska kvalifikacija se
  validirata, nekvalificirana, zanikana in okrepljena besedila pa so zavrnjena.
  Markdown in HTML sta generirana in vsebinsko preverjena. Vizualni pregled v
  brskalniku ni bil izveden. Izvirne proste parafraze niso razglašene za potrjene.

Za ponovitev uporabite Node v24.19.0, npm 11.17.0 in čisti checkout kandidata.
Upstream ukaza sta `npm ci` in `npm run check`, nato `npm run mutate:inquiry`.
[Skripta neodvisnega pregleda](https://github.com/mihafreenode/state-in-production/blob/8c87b2abb771b9d78c0dcd0c69baffe070c690a2/docs/reviews/semantic-core-pr1/reproduce.mjs)
se zažene kot `node reproduce.mjs <candidate> <output-dir> <ziurs-inquiry.json>`.
Za projekcijo kardinalnosti v njenih dveh JSON primerih zamenjajte vsak odgovor
z `{ "proposition": "<isti id>" }`; drugih podatkov ne spreminjajte.
Integracijo ponovi `node tools/semantic-core-compatibility.mjs <baseline> <candidate> data/local/followup`
iz imenika študije. Baseline je `e9f9881b75b4b66f02143c8c47d7c2001bc1322c`.

Pin je preverjen in nespremenjen; izvirna poizvedba, dokazni register in viri niso
spremenjeni. Preizkus ne presoja resničnosti trditev ZIURS ali pravilnosti njihovih
dokaznih povezav. Splošno pomensko sledenje in conferred standing ostajata ločeni,
nerazrešeni vprašanji. Pred sprejemom je potreben ponoven pregled obeh popravkov;
posodobitev pina zahteva ločeno odobritev lastnika.

## English abstract

Draft upstream PR #2 fixes both independent findings: inference explanations no
longer invent a bounded search, and strict relationship wording preserves recorded
cardinality. Verification passed 838 tests and detected all 21 inquiry mutations.
Rerunning the reviewer's 102 descriptive probes changed only the two count-dropping
answers from accepted to rejected; count-preserving projections work in all four
English/Slovenian combinations. ZIURS integration passed against the exact clean
candidate. This is implementer verification, not independent acceptance. The earlier
acceptance recommendation is withdrawn. The pin, original inquiry and evidence are
unchanged; the follow-up remains unmerged and awaits review. Legacy limitations,
general entailment and conferred standing remain outside this correction.

# Neodvisni sprejemni pregled semantic-core PR #2

**Priporočilo: sprejeti z izrecnimi omejitvami (accept with explicit limitations).**
Za omejeni popravek F1/F2 nisem našel napake, ki bi zahtevala spremembo. Obe
prejšnji ugotovitvi P2 sta odpravljeni; spodaj navedene omejitve ostanejo del
sprejetega zagotovila, ne predlog za razširitev tega PR.

**English abstract.** Accept with explicit limitations. The actual PR head exactly
matches expected candidate `71ea75b45e201a05da5b52a00e1c46ff4e5c0769`; PR #2
remains open. Independent attacks did not reproduce either former P2 defect:
implementation-backed inference no longer invents a search, and strict canonical
relationships preserve recorded cardinality and its direction. Mixed evidence,
contradiction, acceptance, explicit qualifications, bare answers and all four
English/Slovenian combinations were exercised. The complete suite passes 838
tests and detects all 21 inquiry mutations. Original counterexamples and ZIURS
integration were rerun; representative HTML was visually inspected in Chrome.
Legacy omissions and heuristic prose remain outside strict assurance. The result
does not verify evidence truth, entailment, interval validity or institutional
authority. This is an independent AI-assisted review, not implementer verification
or human certification. No implementation, pin or original evidence was changed.

Pregled je opravil pregledni pogovor Codex na naročilo lastnika 30. novembra 2026,
ločeno od implementacijskega agenta. Prvotnih 1.400 različic preizkusov je bilo
sestavljenih in izvedenih pred branjem novih testov PR #2 in
[implementatorjevega zapisa](https://github.com/mihafreenode/state-in-production/blob/f560855e9abb45adee55b245cbcca0e1f21e9449/docs/semantic-core-followup.md).
Pozneje so bile dodane štiri projekcije izvirnega protiprimera in okrepljene
kontrole potrditve ter odsotnosti napačne oznake. Gre za kombinacije nekaj
sintetičnih scenarijev, ne za toliko neodvisnih dokazov splošne pravilnosti.

## Ugotovitve po resnosti

**Ni novih ugotovitev za popravek. Prejšnji F1 — P2: odpravljen.**
`IMPLEMENTATION`, `SCHEMA` in `CONTRACT`, sami ali skupaj s pregledom, pričevanjem
ali poimenovanjem, dobijo nevtralno opredelitev sklepanja iz zabeleženih dokazov.
`SEARCH` brez implementacijske podpore ohrani specifično opredelitev pregleda.
Pregled, ki je samo navzoč v modelu in ne podpira trditve, te opredelitve ne omogoči.
Nedosežena implementacija ostane deklaracija: če podpira trditev le pregled,
specifična opredelitev pregleda ni izmišljena.

Nasprotni dokazi prevladajo nad obema opredelitvama; zahtevajo `DISPUTED` tudi po
`Acceptance`. Ploska kanonična trditev z nasprotnimi dokazi je zavrnjena. Potrditev
ohrani status dokazov in ne ustvari nove dokazne povezave. Napačna eksplicitna
opredelitev pregleda ob implementacijski podpori je zavrnjena, ne tiho popravljena.
Pravilna opredelitev ostane v odgovoru in sledi v obeh formatih.

Ključni mehanizem je [izbira po dejanskih licencah, vrstice 553–558](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/src/inquiry/inquiry.ts#L553),
ki jo porabi tudi [prikaz ploskega odgovora](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/src/inquiry/document.ts#L274).
Izpeljava statusa v `src/reconnaissance/model.ts` ni spremenjena. To potrjuje
pregled implementacije, ne samo uspeh testov.

**Prejšnji F2 — P2: odpravljen.** Kardinalnosti `1`, `0..*`, `0..1`, `1..*`,
`2..5`, `0`, `*`, `12`, `0001` in `9007199254740993` ostanejo natančni nizi.
Smer je izrecno »ciljni primerki na izvorni primerek«. V vseh kombinacijah jezikov
se ista vsebina ohrani v validaciji, razumevanju, odgovoru in sledi, tudi pri
nepodprti relaciji s potrebno opredelitvijo. Izvirni relaciji `1` in `0..*` sta
razločljivi tudi skupaj v istem dokumentu.

Odgovori brez števila, s spremenjenim številom, obrnjeno smerjo ali dodano trditvijo
so zavrnjeni. Pravilna kanonična oblika je sprejeta; poljubna parafraza »exactly 1«
še vedno ni strojno potrjena kot enakovredna. [Ena funkcija](https://github.com/mihafreenode/semantic-core/blob/71ea75b45e201a05da5b52a00e1c46ff4e5c0769/src/inquiry/language.ts#L68)
doda zabeleženo kardinalnost za vse te poti. Markdown zaščiti oklepaje in zvezdico
z entitetami, HTML pa ju prikaže kot besedilo. Oznaka števila sledi kanoničnemu
jeziku, opredelitev pa predstavitvenemu; mešana jezika zato nista nedoslednost.

**Novih regresij v pregledanem obsegu nisem zaznal.** Izvirne sonde spremenijo
sprejem samo pri dveh odgovorih, ki sta prej izpuščala kardinalnost; noben skupno
sprejeti primer ne spremeni statusa. Napačen prej dovoljeni
`INFERRED_FROM_SEARCH` je treba popraviti: ta zavrnitev je nameren popravek F1,
ne obljuba združljivosti z napačno razlago.

## Preverjanje in meje

| izvedba | neodvisni rezultat / dokaz |
| --- | --- |
| točna identiteta | pričakovani in dejanski HEAD: `71ea75b45e201a05da5b52a00e1c46ff4e5c0769`; osnova `5004c3031dd3fc337189f5b502fc2eb2c8377d35`, drevo enako prej pregledanemu `94aab33f37da287eae7ec9e36667b32c296f3169`; [verification.json](verification.json) |
| celotna regresija | 838 testov v 61 datotekah, typecheck, corpus/catalog in generirani primeri uspejo; [regression.txt](regression.txt) |
| mutacije inquiry | vseh 21 zaznanih, brez preživelih ali no-op; [mutations.txt](mutations.txt); harness je začasno spreminjal samo dodatno kopijo in jo povrnil |
| lastni napadi | 1.404 primeri, brez nepričakovanega izida; [probes.json](probes.json), [reproduce.mjs](reproduce.mjs); isti preizkusi na prejšnjem kandidatu ne izpolnijo 560 popravljenih pričakovanj |
| izvirni protiprimeri | ponovljenih vseh 102 sond; le `cardinality/en` in `cardinality/sl` preideta iz sprejema v zavrnitev; [integration.json](integration.json), `originalCounterexamples` |
| ZIURS | izvirnik uspe v legacy načinu; strogi izvirnik zavrnjen pri `P-IZVOR-18`; kanonična projekcija uspe v slovenski in mešani predstavitvi; dokazi in izvirne datoteke nespremenjeni; `integration.json`, `ziurs` |
| prikaz | pregledan generirani Markdown in HTML; v lokalnem Chrome vizualno pregledani odgovor/sled za vse štiri jezikovne kombinacije, vključno z oznako `style` v imenu pojma; opredelitev in število vidna; datoteke in hashi v `verification.json`, `visualInspection` |

Regresijski in mutacijski testi ustrezno zaznajo ponovitev obeh napak: I19 izbiro
napačne opredelitve, I20 napačno razlago ploskega odgovora, I21 izgubo kardinalnosti.
Lastni preizkusi dodajo nasprotne dokaze, potrditev, nepovezan pregled, nedoseženo
implementacijo, spremenjene smeri in velike literalne številke. Uspeh teh testov
je dokaz za te primere, ne dokaz vseh možnih modelov.

Slovensko »Izpeljano iz zabeleženih dokazov« ustrezno ne izmisli pregleda in ne
spremeni sklepa v izkazano dejstvo. »Število ciljnih primerkov na izvorni primerek«
je natančna tehnična oznaka smeri. Nebistvena slogovna možnost je »Izpeljano iz
zabeleženih dokazov; ni neodvisno preverjeno«, ki je naravnejša od »ne neodvisno
preverjeno« in ohrani pomen. Razlike med `IZKAZANO`, `NAVEDENO V VIRU`,
`ZATRJEVANO`, `NEPODPRTO` in `Z NASPROTNIMI DOKAZI` ostanejo ohranjene; sprejem
trditve ne pomeni ugotovljene institucionalne veljavnosti. To je lastna jezikovna
presoja, ne potrdilo neodvisnega lektorja.

Omejitve so jasno ločene:

- **Dokumentirani legacy način:** brez eksplicitne jezikovne politike ostajajo
  podedovani izpust kardinalnosti, prosto besedilo in izjema ob potrditvi. Ponovljena
  protiprimera sta v `integration.json`, `originalCounterexamples.legacy`.
- **Širša metodološka meja:** klasifikacija dokazov, upravičenost povezav, resničnost,
  pomensko sledenje in conferred standing niso preverjeni. Literalni izpis intervala
  tudi ne potrdi njegove smiselnosti. Izjava o tem v kandidatovem
  `docs/inquiry/evidence-cardinality-correction.md` ustreza implementaciji.
- **Meja uporabe:** zagotovilo velja za rezultat tovarne `buildInquiry`, uporabljen
  brez naknadnega spreminjanja, in eksplicitno politiko. Ni preizkus poljubnega
  spreminjanja objektov JavaScript ali zamenjave konfiguracije zunaj validatorja.
- **Vrzeli preverjanja:** drugi mutacijski paketi niso bili ponovno izvedeni.
  Markdown ni bil preverjen z neodvisnim parserjem; HTML je bil vizualno pregledan
  na reprezentativnem namiznem prikazu, ne na vseh napravah. Izvorni zakonodajni
  dokazi ZIURS niso bili ponovno vsebinsko presojani. Ne gre za človeško certifikacijo.

## Ponovitev in dokazni register

Iz korena State in Production, z ločenim LF checkoutom točnega kandidata:

```sh
node docs/reviews/semantic-core-pr2/reproduce.mjs <candidate-checkout> <output-dir> --summary
node docs/reviews/semantic-core-pr1/reproduce.mjs <candidate-checkout> <other-output-dir> case-studies/slovenia-ziurs-2026/model/amendment-inquiry.json
```

Brez `--summary` prvi ukaz izpiše vse izide. Skripti ne potrebujejo omrežja in
pišejo samo izhodne artefakte. Za ponovitev originalnih napadov je uporabljena
nespremenjena skripta pregleda PR #1. V checkoutu izvedite
`npm ci --ignore-scripts`, `npm run check`; `npm run mutate:inquiry` v dodatni kopiji.
Različice orodij so v `verification.json`. Pin preveri
`node semantic-core/tools/check-pin.mjs`.

| trditev / vrsta | vir in točen lokator | kaj dokazuje in česa ne |
| --- | --- | --- |
| F1 odpravljen — empirična ugotovitev; sprejem je lastni analitični zaključek | `sc-pr2-review-candidate`, `src/inquiry/inquiry.ts:553–558`, `document.ts:274`; `probes.json`, družine `origins`, `unreached`, `irrelevant-search` | izbira in izpis po zabeleženih licencah; ne resničnosti dokazov |
| F2 odpravljen — empirična ugotovitev | isti vir, `src/inquiry/language.ts:68–76`; družini `counts`, `original-projection` | zvest niz in smer v modelu in dokumentu; ne splošne veljavnosti kardinalnosti |
| identitete in izvajanje — preverjena dejstva o izvedbi | `sc-pr2-review-metadata`, HEAD/base/state; `verification.json`, oba dnevnika, `integration.json` | točno pregledana revizija in rezultati; ne jamstva o prihodnjem HEAD |
| primerjava z obema podanima zapisoma — lastni analitični zaključek | `sip-pr2-original-review`, F1/F2; `sip-pr2-followup`, »Izvedeno preverjanje«; lastni dnevniki in sonde | potrjene navedene ključne izvedbe; implementatorjevih zgodovinskih šestih neuspehov pred popravkom nisem posebej poustvarjal |
| jezik, prikaz in omejitve — lastna presoja / opažanje | kandidatov `language.ts`, generirani artefakti s hashi v `verification.json`; `evidence-cardinality-correction.md:33–80` | pregledano besedilo in vidni primeri; ne vsesplošne uporabnosti ali strokovne jezikovne potrditve |

[Manifest](sources/manifest.csv) vsebuje zajeme, čase in SHA-256, vključno s
pogoji obeh založnikov. Kopije virov ostanejo lokalno; objavljeni so samo pregledni
artefakti. Zaradi tega obsega skupna pravila pravic niso bila spreminjana:
[rights.csv](sources/rights.csv) uporabi obstoječi konservativni privzeti razred.
Gitov arhiv je mogoče obnoviti z `git archive --format=tar <revision>`; blob z
`git show <revision>:<path>`. Posnetek metapodatkov PR časovno ni stabilen.
Posnetki zaslona z nepovezanimi zavihki niso objavljeni. Pin, implementacija in
izvirno gradivo študije ostanejo nespremenjeni; PR ni bil združen.

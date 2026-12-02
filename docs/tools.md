# Orodja / Tools

Neodvisni pregled semantic-core PR #1 (`docs/reviews/semantic-core-pr1/`) uporablja
Node.js 24.19.0, npm 11.17.0, Git 2.55.0.windows.3 in GitHub CLI 2.103.3.
Zaklenjene razvojne odvisnosti pregledovanega projekta so TypeScript 7.0.2,
Vitest 5.0.0 in @types/node 26.5.0; nameščene so samo v ločenih preglednih kopijah.
GitHub CLI je namenjen zajemu metapodatkov PR; za ponovitev sintetičnih preizkusov
zadoščata Node.js in Git, brez omrežja. To ni sprememba pripete različice orodja.

**English abstract.** The external programs this repository needs, why each is needed, and
how to install them on Windows. Extracted text and OCR output depend on the tool and its
version, so the same tools must be used by anyone rerunning the work, and the versions
actually used are recorded in `data/derived/tool-versions.txt`. Check an installation with
`node tools/check-tools.mjs`. It also records the tool versions used for the independent review of
semantic-core PR #1 (Node.js 24.19.0, npm 11.17.0, Git 2.55.0, GitHub CLI 2.103.3).

Rezultati luščenja besedila in OCR so odvisni od orodja in njegove različice. Kdor želi
izračune ponoviti, mora uporabiti ista orodja. Ta seznam in seznam v
[`tools/check-tools.mjs`](../tools/check-tools.mjs) sta isti seznam.

## Seznam

| orodje | zahtevano | za kaj | paket (Scoop) |
| --- | --- | --- | --- |
| Node.js | 24 ali novejši | vsi skripti v `tools/` in pripeti `semantic-core/` | `nodejs` |
| Git | katerakoli novejša | zgodovina kot revizijska sled | `git` |
| Poppler: `pdftotext` | Poppler | luščenje besedila iz PDF z besedilno plastjo | `poppler` |
| Poppler: `pdftoppm` | Poppler | pretvorba strani skeniranih PDF v slike za OCR | `poppler` |
| Tesseract OCR | 5 ali novejši | prepoznava besedila v skeniranih dokumentih | `tesseract` |
| Tesseract: jezik `slv` | | slovenska besedila (večina virov) | `tesseract-languages` |
| Tesseract: jezik `eng` | | angleška besedila in angleški izrazi v slovenskih | `tesseract-languages` |

Skripti nimajo odvisnosti iz npm; `npm install` za delo v tem repozitoriju ni potreben.

## Namestitev (Windows, Scoop)

```powershell
scoop install nodejs git poppler tesseract tesseract-languages
```

Paketi so v Scoopovem glavnem vedru (`main`). Dne 30. 11. 2026 so bile tam različice
`tesseract` 5.5.3.20260724, `tesseract-languages` 4.1.0 in `poppler` 26.09.0-0. Paket
`tesseract-languages` namesti jezikovne datoteke za vse jezike, tudi `slv` in `eng`. Kdor
želi samo ta dva, lahko `slv.traineddata` in `eng.traineddata` prenese iz uradnega
repozitorija `tesseract-ocr/tessdata` in ju shrani v Tesseractovo mapo `tessdata`; v tem
primeru se v zapis različic doda, od kod sta datoteki.

Tesseract ne bere PDF neposredno; zato je potreben `pdftoppm`, ki vsako stran pretvori v
sliko.

## Preverjanje

```powershell
node tools/check-tools.mjs
```

Izpiše najdene različice in se konča z napako, če kaj manjka. Ko je vse nameščeno, se
uporabljene različice zapišejo:

```powershell
node ../../tools/check-tools.mjs --record data/derived/tool-versions.txt
```

## Pravila

- **OCR je izpeljava, ne vir.** Prepoznano besedilo gre v `data/derived/`, skupaj z
  imenom vira, jezikom in različico orodja. Izvirnik ostane skenirani PDF v
  `sources/files/`.
- **OCR dela napake.** Trditev, ki sloni na prepoznanem besedilu, navaja stran, navedek pa
  se pred objavo preveri ob sliki strani. Številke se vedno preverijo ob sliki.
- **Jezik prepoznave je `slv+eng`**, ker slovenski dokumenti vsebujejo angleške izraze in
  kratice.
- **Sprememba orodja ali različice** pomeni ponovno izpeljavo prizadetih datotek v
  `data/derived/` študije primera in nov zapis različic, v istem commitu.

## Opombe

Ukazi z `../../tools/` se poženejo iz mape študije primera. Validatorja `cffconvert` in
`reuse` sta bila za preverjanje pred objavo pognana v Dockerju in nista potrebna za
raziskovalno delo.

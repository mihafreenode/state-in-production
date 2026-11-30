# Licensing, attribution and source rights

Adopted 30 November 2026 by the repository owner. The decisions are recorded verbatim in
[`prompts/2026-11-30-licensing-and-citation-policy.md`](../prompts/2026-11-30-licensing-and-citation-policy.md)
and [`prompts/2026-11-30-conservative-publication-policy.md`](../prompts/2026-11-30-conservative-publication-policy.md).

**Povzetek (slovensko).** Izvirna raziskovalna vsebina je na voljo pod CC BY 4.0, izvirna
programska koda pod MIT. Arhivirani viri tretjih oseb in pripeti `semantic-core/` s tem
niso zajeti in ohranijo svoj status. Javni repozitorij vsebuje samo vire, za katere je
pravica do nadaljnje objave ugotovljena z razumno gotovostjo (83 od 107). Preostalih 24
ostane v zasebnem lokalnem korpusu; v repozitoriju so njihov naslov, URL, čas pridobitve
in sha256, tako da jih lahko vsak pridobi sam in preveri. To ni pravno mnenje in ne
pomeni celovite pravne potrditve.

This is not legal advice. Where it interprets the law it says so.

## 1. The scheme

| what | licence | where declared |
| --- | --- | --- |
| original research content: documentation, prompts, model, evidence registers, reports, articles, figures, original datasets | CC BY 4.0 | [`LICENSE`](../LICENSE), [`REUSE.toml`](../REUSE.toml) |
| original software: `tools/`, `analysis/` | MIT | same |
| archived third-party sources `sources/files/`, and text recognised from them `data/derived/ocr/` | none granted; each keeps its own status | [`LICENSES/LicenseRef-ThirdParty-Sources.txt`](../LICENSES/LicenseRef-ThirdParty-Sources.txt), [`sources/rights.csv`](../sources/rights.csv) |
| `semantic-core/` | Apache-2.0, upstream's | `semantic-core/LICENSE`, unmodified |

No non-commercial, no-derivatives, share-alike or political-use restriction applies to the
project's own work.

Coverage is declared by directory in `REUSE.toml`, following the REUSE convention, rather
than by a header in every file. Three directories are mixed and are split there:

- `sources/`: the manifest, the rights register and the README are ours (CC BY 4.0);
  everything under `files/` and `local/` is third-party.
- `data/derived/`: tables we derive are ours; `ocr/` is the text of third-party documents
  and follows its sources.
- `evidence/`: ours. It quotes and summarises official texts; the quoted law is not ours
  and is not protected (section 4).

Licence texts are the official ones, unmodified:

| file | retrieved from | sha256 |
| --- | --- | --- |
| `LICENSES/CC-BY-4.0.txt` | `https://creativecommons.org/licenses/by/4.0/legalcode.txt` | `9ba9550ad48438d0836ddab3da480b3b69ffa0aac7b7878b5a0039e7ab429411` |
| `LICENSES/MIT.txt` | `https://raw.githubusercontent.com/spdx/license-list-data/main/text/MIT.txt` | `b05785f9f18e6716bab63424b11454513b9943a222595b70411009202fc592b5` |
| `LICENSES/Apache-2.0.txt` (for the pin; same licence as `semantic-core/LICENSE`) | `https://raw.githubusercontent.com/spdx/license-list-data/main/text/Apache-2.0.txt` | `074e6e32c86a4c0ef8b3ed25b721ca23aca83df277cd88106ef7177c354615ff` |

## 2. Attribution

**What the licences require.** CC BY 4.0, section 3(a): keep the identification of the
creator, the copyright notice, the licence notice, the disclaimer notice and a link to the
material where these are supplied; say whether you modified it; state that it is under
CC BY 4.0. MIT: keep the copyright and permission notice in copies of the software. Nothing
here adds to those conditions.

**What we recommend, and do not require.** Cite the commit or release you used, so a reader
can retrieve exactly what you read:

> Miha Pirnat. *Država ni development branch — Raziskava o ZIURS, razvojni politiki in
> upravljanju sprememb v kompleksnih družbenih sistemih.* [repository URL], commit
> [hash] or release [version]. CC BY 4.0.

If you changed it, say so. Machine-readable metadata is in [`CITATION.cff`](../CITATION.cff).

**No endorsement.** Attribution identifies the source. It does not mean the project or its
author endorses a derivative work, an interpretation, a political position or any later
use (CC BY 4.0, section 2(a)(6)).

## 3. AI-assisted work and authorship

The research is carried out by AI agents under the owner's direction; the README says so.
What follows for rights:

- **An author is a person.** Under Slovenian law a work is an individual intellectual
  creation and its author is the natural person who created it (ZASP, articles 5 and 10;
  source `pisrs-zasp-npb-36623472`). An AI agent is not listed as an author or copyright
  holder anywhere in this repository.
- **Not everything here is necessarily protected.** Text or code produced by an agent
  without a person's creative contribution may not be a protected work at all. Which
  parts of this repository that describes has not been assessed, and may depend on the
  jurisdiction. *Interpretation.*
- **The licence covers what exists.** CC BY 4.0 and MIT are applied to whatever rights the
  owner holds. Applying them does not create copyright where there is none, and does not
  restrict uses the law already allows (CC BY 4.0, section 2(a)(2)). The practical effect
  for a reuser is the same either way: use it, and please attribute.
- **Human contributions.** The research assignment, the direction of the work, the
  decisions recorded in `prompts/` and the acceptance of results are the owner's.
- **Third-party text reproduced by a model.** A model can reproduce protected text from
  its training. The existing rule that model knowledge is never a source (`AGENTS.md`)
  is also the copyright safeguard: quotations come from captured sources, with a locator.

## 4. Transparency, accessibility and redistribution are three things

- **Research transparency** needs a reader to be able to check a claim against its source.
  A URL, a retrieval time and a hash achieve that; a copy in the repository is a
  convenience, not a requirement.
- **Accessibility** means the publisher lets anyone read the document. Every source here
  was publicly accessible when captured.
- **Redistribution** means we may publish our own copy. It does not follow from
  accessibility, and the absence of a copyright notice grants nothing.

The basis for redistribution that matters most here, verified in the captured statute:
ZASP article 9(1), point 2, says that official texts of the legislative, administrative
and judicial fields are not protected by copyright. Article 9(2) adds that translations of
such texts are protected unless published as official texts. Which documents count as
"official texts" is a legal interpretation, and it is the weak point of this audit.

## 5. What is published and what stays private

The owner's rule: a source is kept in the public repository only where the right to
redistribute it is established with reasonable confidence. Everything else stays on the
machine that captured it. The same rule applies to anything derived from a source: text
recognised or extracted from a document follows that document.

[`sources/rights.csv`](../sources/rights.csv) has one row per source: category, class,
whether it is public, conditions, and the basis with the id of the source that supports
it. `node tools/rights-register.mjs` produces it; the rules in that script are the
classification, and a source no rule covers is class 3 and therefore private.

107 sources as of 30 November 2026:

| class | count | public | what is in it | basis |
| --- | --- | --- | --- | --- |
| 1 supported by documented rights | 67 | yes | Official Gazette items; documents of the National Assembly, deputies, the Government and ministries in the legislative file; election commission pages; two third-party copies byte-identical to Assembly originals | ZASP 9(1)(2): official texts are not protected; the election commission's legal notice |
| 2 permitted subject to conditions | 16 | yes | Fiscal Council publications; Constitutional Court pages; opinions of ZZZS and ZPIZ; the Assembly's open-data export; the two statutes as consolidated by PISRS | the publishers' own terms; ZDIJZ articles 1, 4(3), 6.d and 10.b on reuse of public-sector information. Condition: name the source, respect personal-data law |
| 3 uncertain | 24 | no | 20 third-party submissions in the legislative file (trade unions, associations of municipalities, medical organisations, chambers, an individual expert, the referendum initiators); 4 web pages of the Assembly and the National Council | no licence; ZDIJZ article 6(6), point 2, excludes from reuse information protected by third parties' intellectual property |
| 4 not permitted | 0 | | | |

**For a private source the public repository keeps** its manifest row (id, title,
publisher, document date, URL, retrieval time, sha256), its row in the rights register,
its entry in the index of the legislative file, and the size and hash of its recognised
text. Evidence register entries may cite it by id and locator and quote it briefly.

**To retrieve the private sources and check them:**

```powershell
node tools/capture-source.mjs --fetch-missing
```

It downloads every file that is in the manifest and not on the machine, and keeps a file
only if its sha256 equals the recorded one. `node tools/capture-source.mjs --verify`
then reports how many files are present and matching, and fails if a private file is
found in the public tree. A publisher can take a document offline or change it; the hash
then shows that, and the private corpus is the only copy.

### Limits of this audit

- **It is a reading of two statutes and the publishers' terms, not a legal opinion.**
  Which documents count as "official texts", and how far ZDIJZ reuse reaches for a
  document one public body sent to another, are interpretations.
- **Class 1 in the legislative file is provisional.** Those 61 documents were classified
  from the Assembly's author and title metadata, which is known to be unreliable.
- **No rightsholder was asked**, by the owner's decision, unless a source turns out to be
  indispensable.
- **Captured HTML pages kept public** (Constitutional Court, election commission, Fiscal
  Council) include the sites' markup along with the content their terms release.
- **Source categories not yet captured** (statistics, OECD, EU, academic papers, media,
  third-party datasets and charts) have no rows. Each needs its terms checked at capture.

## 6. Personal data

A proportionate screen, not an audit. `node tools/personal-data-scan.mjs` reads the text
of the 83 public sources for private e-mail addresses, mobile numbers, personal
identification numbers and home addresses. Result on 30 November 2026: no real hit. The
six reported matches are digit runs inside record identifiers of the open-data export.
The referendum-procedure documents that stay public were read for private persons'
details; they give institutional addresses only.

What remains, knowingly:

- **Names and handwritten signatures of deputies and officials** on bills, amendments and
  letters. They act in a public office, the documents are official texts published by the
  Assembly, and altering a captured file would break its hash. They stay.
- **Documents of private persons and organisations** (submissions, the referendum
  initiative and request) are in the private corpus for copyright reasons, which also
  keeps their signatures and contact details out of the public repository.
- **The screen cannot see** handwriting, stamps, or text the OCR misread.

## 7. History

The local history was rewritten once, on 30 November 2026, before anything was pushed, on
the owner's explicit authorisation, for one purpose: to remove the 24 class 3 files so
that they are absent from every commit intended for publication. Nothing else was
changed. Commit messages, order, authorship and dates are as they were, and each affected
message carries a note. The original history and the complete corpus are kept in a
private backup outside the repository. The old identifiers do not exist in the rewritten history.

| before | after | commit |
| --- | --- | --- |
| `ca26999` | `ca26999` | Initialise repository with pinned semantic-core |
| `5025dd9` | `5025dd9` | Set up as a research repository and save the research prompt |
| `d88a939` | `f0f5074` | Capture primary sources and index the parliamentary file (21 files removed) |
| `dee9587` | `d27557d` | Index the adopted text of ZIURS article by article |
| `2c63572` | `fe1c819` | List the required external tools and add OCR tooling |
| `37f4b92` | `3272dc7` | Adopt the owner's working principles |
| `71a5fe8` | `6dcef22` | Adopt CC BY 4.0 and MIT, and audit rights in captured sources (3 files removed) |
| `13c8465` | `fcb51b7` | Keep only redistributable sources in the public tree |
| `ed52448` | `052add3` | Add recognised text of the public scanned sources |

Commits after the first two changed identifier because each depends on its parent. Text
written before the rewrite, in commit messages and in earlier versions of documents,
still names the old identifiers and the original file counts.

## 8. Publication readiness (licensing and copyright only)

Conservative policy implemented and verified. This is not a comprehensive legal
clearance. Before publishing, the owner should know:

1. The classification rests on the interpretations listed under "Limits of this audit".
2. The personal-data screen is partial (section 6).
3. Nothing has been pushed; the owner decides when.
4. `CITATION.cff` has no repository URL, version, release date or DOI yet.

## 9. Validation, 30 November 2026

| check | result |
| --- | --- |
| licence texts | official texts from Creative Commons and the SPDX licence list, hashes in section 1 |
| `CITATION.cff` | valid against CFF schema 1.2.0 (`cffconvert --validate` 2.0.0, in Docker) |
| REUSE | compliant with REUSE Specification 3.3 (`reuse lint`, in Docker): 764 of 764 files have copyright and licence information |
| public and private corpus | `capture-source --verify`: 107 rows, all files present and matching on the capturing machine; fails if a private file is in `sources/files/` |
| manifest integrity and identifier stability | the manifest is append-only: every earlier row is unchanged, ids are never reused |
| evidence register references | every source id cited in `evidence/` is in the manifest and is public |
| retrieval | in a clean clone of the rewritten history `--fetch-missing` retrieved 23 of the 24 private files with matching sha256. The 24th, the National Council news page `ds-2026-izredna-25-veto`, is served with different bytes on each request and cannot be reproduced; the private corpus holds the captured copy |
| restricted material absent from history | none of the 24 private files or the 8 private recognised texts exists as an object in the repository (checked by content hash after pruning), and none of their paths appears in any commit; one branch, no tags, no stash |
| pin | `node semantic-core/tools/check-pin.mjs` passes; `semantic-core/` unmodified |

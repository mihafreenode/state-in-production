# Licensing, attribution and source rights

Adopted 30 November 2026 by the repository owner; the decision is recorded verbatim in
[`prompts/2026-11-30-licensing-and-citation-policy.md`](../prompts/2026-11-30-licensing-and-citation-policy.md).

**Povzetek (slovensko).** Izvirna raziskovalna vsebina je na voljo pod CC BY 4.0, izvirna
programska koda pod MIT. Arhivirani viri tretjih oseb in pripeti `semantic-core/` s tem
niso zajeti in ohranijo svoj status. Pregled pravic za 106 zajetih virov je v
[`sources/rights.csv`](../sources/rights.csv): za 30 virov pravica do nadaljnje objave ni
ugotovljena, zato repozitorij glede avtorskih pravic **še ni pripravljen za javno objavo**.
Odločitev o teh virih je lastnikova (poglavje 6).

This is not legal advice. Where it interprets the law it says so.

## 1. The scheme

| what | licence | where declared |
| --- | --- | --- |
| original research content: documentation, prompts, model, evidence registers, reports, articles, figures, original datasets | CC BY 4.0 | [`LICENSE`](../LICENSE), [`REUSE.toml`](../REUSE.toml) |
| original software: `tools/`, `analysis/` | MIT | same |
| archived third-party sources `sources/files/`, `sources/local/`, and text recognised from them `data/derived/ocr/` | none granted; each keeps its own status | [`LICENSES/LicenseRef-ThirdParty-Sources.txt`](../LICENSES/LicenseRef-ThirdParty-Sources.txt), [`sources/rights.csv`](../sources/rights.csv) |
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

## 5. Audit of captured sources

[`sources/rights.csv`](../sources/rights.csv) has one row per source: category, class,
conditions, and the basis with the id of the source that supports it. It is produced by
`node tools/rights-register.mjs`, whose rules are the classification; a source no rule
covers is class 3, "not reviewed". The manifest itself is not changed.

106 sources as of 30 November 2026:

| class | count | what is in it | basis |
| --- | --- | --- | --- |
| 1 supported by documented rights | 67 | Official Gazette items; documents of the National Assembly, deputies, the Government and ministries in the legislative file; election commission pages; two third-party copies byte-identical to Assembly originals | ZASP 9(1)(2); the election commission's legal notice |
| 2 permitted subject to conditions | 9 | Fiscal Council publications; Constitutional Court pages; the ZASP consolidation | the publishers' own terms: reuse permitted, source to be named |
| 3 uncertain | 30 | 20 third-party submissions in the legislative file (trade unions, associations of municipalities, medical organisations, chambers, an individual expert, the referendum initiators); 5 opinions of public institutes (ZZZS, ZPIZ); the Assembly's open-data export; 4 web pages of the Assembly and the National Council | no licence found; public accessibility only |
| 4 not permitted | 0 | | |

Evidence captured for the audit: the statute (`pisrs-zasp-npb-36623472`) and the terms of
use of each publisher (`terms-*`).

What the audit did not do:

- **Class 1 in the legislative file is provisional.** Those 61 documents were classified
  from the Assembly's author and title metadata, which is known to be unreliable. A
  document filed under the proposers' name can turn out to be someone else's.
- **ZDIJZ was not read.** The rules on reuse of public-sector information probably settle
  the Assembly's open data and may bear on the public institutes' opinions.
- **No rightsholder was asked.**
- **Personal data was not reviewed.** Submissions and referendum documents can contain
  names, signatures and contact details of private persons. That is a separate question
  from copyright and it is open.
- **Source categories not yet captured** (statistics, OECD, EU, academic papers, media,
  third-party datasets and charts) have no rows. Each needs its terms checked at capture;
  several of those publishers are known to use their own licences.

## 6. Publication readiness (licensing and copyright only)

**Not cleared for public publication.**

1. **30 sources are class 3.** 25 of them are PDFs, 10.7 MB, in `sources/files/`, and all
   are already in local history since commit `d88a939`. Their recognised text is in
   `data/derived/ocr/`, not yet committed.
2. **History.** Nothing has been pushed. Deleting a file later does not remove it from
   history, so whatever is to be kept out of the public repository has to be kept out
   before the first push.
3. **Personal data** in captured documents has not been reviewed.
4. **Author and copyright-holder name** in `CITATION.cff`, `LICENSE` and `REUSE.toml` is
   taken from the Git author name and is not confirmed by the owner.

### Decision for the owner

For the class 3 sources, three ways forward. They can be combined per category.

| option | effect | cost |
| --- | --- | --- |
| A. Publish as captured | full reproducibility from the repository alone | publishes copies whose redistribution right is not established |
| B. Publish references, keep copies local | the public repository holds the manifest row (title, publisher, URL, retrieval time, sha256) and short lawful quotations; the file stays in the gitignored `sources/local/`; anyone can refetch and verify the hash | requires rebuilding the unpublished local history before the first push; a reader depends on the publisher keeping the document online |
| C. Establish the right | read ZDIJZ, ask the authors or the Assembly; move a source to class 1 or 2 with evidence | time; some answers may not come |

Suggested: B for the 20 third-party submissions, C first for the public institutes'
opinions and the open-data export, and drop the 4 class 3 web pages in favour of their
URLs. None of this has been done. Rewriting history and removing captures both need the
owner's explicit approval.

## 7. Open questions for the owner

1. Is "Miha Pirnat" the author and copyright holder as it should appear? Any co-authors,
   affiliation or ORCID?
2. Which option in section 6 for each class 3 category?
3. Should OCR text of class 3 documents be committed at all before that decision?
4. Repository URL, and whether releases will be archived on Zenodo for a DOI. `CITATION.cff`
   has no `repository-code`, `version`, `date-released` or `doi` yet; none was invented.
5. Should a qualified lawyer confirm the reading of ZASP article 9 for parliamentary
   working documents before publication?

## 8. Validation, 30 November 2026

| check | result |
| --- | --- |
| licence texts are official | downloaded from Creative Commons and the SPDX licence list; hashes above; the SPDX copy of CC BY 4.0 has the same wording as the Creative Commons file but different line layout, so the hashes differ |
| `CITATION.cff` | has the keys CFF 1.2.0 requires (`cff-version`, `message`, `title`, `authors`); **not validated with a CFF validator**, none is installed; GitHub rendering untested |
| REUSE | declarations follow the `REUSE.toml` format; **not linted** with the `reuse` tool, none is installed. `semantic-core/` is declared Apache-2.0 with its text in the pin, not in `LICENSES/`, which the linter would flag |
| third-party material is not covered by CC BY or MIT | `REUSE.toml` overrides `sources/files/`, `sources/local/`, `data/derived/ocr/` and `semantic-core/` |
| existing notices intact | `semantic-core/` unchanged: `node semantic-core/tools/check-pin.mjs` passes; no captured file was modified: `node tools/capture-source.mjs --verify` passes |
| pinned licence | `semantic-core/LICENSE` is the Apache License, Version 2.0 |
| links in new documentation | checked, all resolve |
| original research assignment | unchanged, sha256 matches `prompts/README.md` |

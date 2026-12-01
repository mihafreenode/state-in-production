# Tooling opportunities

Reusable review tools and methods that the research has actually run into. An entry is
added when a concrete problem showed up in a case study, not before. The owner's
instruction is [`prompts/2026-11-30-reusable-legislative-review-tools.md`](../prompts/2026-11-30-reusable-legislative-review-tools.md).

Kinds: **A** deterministic tool, **B** hybrid (mechanical extraction, human or agent
reading), **C** reusable reasoning procedure, **D** human expert judgment.

## 1. References an act makes to its own articles — built

- **Problem that revealed it.** In ZIURS the penalty for charging the wrong VAT rate cites
  "article 37", which after renumbering amends the health insurance act
  ([evidence](../case-studies/slovenia-ziurs-2026/evidence/structural-integrity.md)).
  Found by eye while reading; nothing would have caught it otherwise.
- **Kind.** B. Finding the references and checking that the target exists is mechanical.
  Whether an existing target is the *right* one is not.
- **Tool.** [`tools/law-references.mjs`](../tools/law-references.mjs), tests in
  `tools/law-references.test.mjs` (`node --test "tools/*.test.mjs"`). Input: the articles of one act,
  each with a number, text and a subject label. Output per reference: `missing`,
  `other-subject` or `ok`.
- **Real example.** `node tools/check-references.mjs` in the ZIURS case study: 10
  references, 9 `ok`, 1 `other-subject` (article 41 → 37).
- **Limits.** The subject labels come from the caller, and the signal is only as good as
  they are. A wrong reference that stays within one subject is not flagged: had the
  citation pointed at article 39 instead of 40, the check would pass (there is a test for
  exactly this). It reads Slovenian drafting conventions and guillemet quotation marks.
  It does not check references into other acts, which is where most references in an
  amending act point; that needs the consolidated texts of those acts.
- **False findings so far.** One case study: no false positive, no known miss. That is
  one document, not a measured rate.
- **Beyond ZIURS.** Any act that is renumbered late in the procedure. Not yet tried on a
  second act.

## 2. Aligning and comparing two versions of a bill — partly built, case-specific

- **Problem.** The bill had 59 articles and the adopted act 63; which article corresponds
  to which, and what changed inside each?
- **Kind.** B. Alignment and a word-level difference are mechanical; deciding whether a
  difference changes the rule is not.
- **What exists.** `compare-bill.mjs` and `diff-articles.mjs` in the ZIURS case study.
  They are not shared tools: the inserted articles are given by hand, and the source
  locations are written in.
- **What the research showed.**
  - Similarity scores are useless for short articles when one text is OCR output; a
    single misread character moves a five-word article below any threshold.
  - Tables and page breaks reorder recognised text, which produces differences that are
    not there (a paragraph reported as removed from one article and added to the next).
  - Dropping differences shorter than four words removes the OCR noise and also hides
    exactly the changes that matter most in law: one number, one date, "may" for "shall".
    A targeted comparison of numbers, dates, percentages and amounts per article pair
    would cover that gap. Not built.
  - The parliamentary committee marks its changes in bold in the amended bill. OCR loses
    it. Reading bold from the page images would give amendment provenance almost for free.
    Not built.
- **Generalising** needs a second document pair before it is worth doing.

## 3. Calendar dates against the date of entry into force — observed, not built

- **Problem.** ZIURS enters into force the day after publication, and several provisions
  are tied to fixed dates in 2026 that passed while the act awaited a referendum
  ([evidence](../case-studies/slovenia-ziurs-2026/evidence/README.md), observation 2).
- **Kind.** B. Extracting every date and every "upon entry into force" trigger is
  mechanical; what a lapsed date means is legal interpretation (**D**).
- **Would need.** A list of dated provisions with their trigger, compared with a supplied
  or hypothetical entry-into-force date.

## 4. Is the wording an amendment proposed in the adopted text? — built, case-specific

- **Problem.** Tracing 18 substantive changes to their amendments by reading 31 pages of
  amendments against 23 pages of adopted text.
- **Kind.** B. Whether a quoted passage occurs verbatim in another text is mechanical.
  Whether that amendment is the origin, and whether it was adopted, is not.
- **What exists.** `amendments-index.mjs` in the ZIURS case study
  ([reading](../case-studies/slovenia-ziurs-2026/evidence/amendment-provenance.md)).
- **What the research showed.** It separated proposers sharply on the first run. It also
  misreads: 12 of 92 entries have no recognised proposer, and an amendment that replaces
  a whole article containing nested quotation marks is only partly captured, which shows
  as "not found". A miss is therefore not evidence of rejection.
- **Would make it trustworthy.** Parsing nested quotations; joining with the committee
  report and the recorded votes for the actual decision. No tests yet; it stays in the
  case study until it has them.

## 5. Text changed after the last vote — built, case-specific

- **Problem.** Between the committee's amended bill and the adopted text, drafting
  instructions were reworded and articles renumbered without any voted amendment; the
  stale reference in article 41 arose in that step
  ([evidence](../case-studies/slovenia-ziurs-2026/evidence/amendment-tracing.md)).
- **Kind.** A for finding the differences between the last voted text and the final text;
  D for judging whether an editorial change is within what the rules allow.
- **What exists.** The second stage of `compare-bill.mjs` in the ZIURS case study. It is
  the legislative analogue of diffing what was approved in review against what was
  merged.
- **Limits.** One side is OCR output; short articles score below the threshold on
  recognition noise alone. Every difference it reported was checked against the page
  images.

## 6. Inquiry provenance against the manifest — built, shared

- **Problem.** semantic-core validates an inquiry's structure but cannot know this
  repository's manifest. While writing the ZIURS participants inquiry, three of seven
  capture times were typed wrongly; the inquiry still validated. A wrong time breaks the
  link between a claim and the exact bytes it was read from.
- **What exists.** `tools/inquiry-provenance.mjs`, with tests. It compares each evidence
  record's source id and `capturedAt` with `sources/manifest.csv`; a wrong time fails it,
  and a source outside the manifest (the owner's prompt) is listed but is not an error.
- **Limits.** It checks the id and the time, not that the excerpt is in the source.

## 7. A missing Poppler is named, not a crash — built, shared

- **Problem.** On a new machine, a shell opened before Poppler was installed ran
  `personal-data-scan.mjs`; `poppler()` found nothing and the tool died with
  `ERR_INVALID_ARG_TYPE` from `spawnSync`, which does not say what is missing.
- **What exists.** `requirePoppler()` in `tools/lib-env.mjs`, with a test; every tool that
  runs `pdftotext` or `pdftoppm` uses it and stops with a message naming the program.
  `check-tools.mjs` keeps `poppler()`, which reports rather than stops.
- **Limits.** It checks PATH when the tool starts; it does not check the Poppler version
  (`check-tools.mjs` does).

## 8. Reading SiStat tables — built, shared

- **Problem.** The cap study needs SURS percentiles by occupation. SiStat's data API
  answers only POST queries, which `capture-source.mjs` does not send, and a filtered query
  is not the table. SiStat also serves each whole table as a raw PC-Axis file over GET.
- **What exists.** `tools/px.mjs` reads such a file (windows-1250, STUB and HEADING order,
  missing values as null), with tests. Tables are captured whole with
  `capture-source.mjs --ext px`.
- **Limits.** No KEYS (sparse) tables, no TIMEVAL syntax, no language variants; it stops
  on KEYS.

## 9. Sources that refuse automated download — built, shared

- **Problem.** The assignment requires IMF, OECD and Council of the EU material. On
  30 November 2026 their servers answered `capture-source.mjs` with HTTP 403, while a person
  in a browser could open the same documents.
- **What exists.** `capture-source.mjs --from-file <path>` records the bytes a person saved
  from a browser: same id rules, hash and manifest row; HTTP status and final URL stay empty,
  and the row's limitations say the response was not observed. Tested in
  `tools/capture-source.test.mjs`.
- **Limits.** Nothing proves the saved bytes are what the server sent; the hash only fixes
  them from the moment of recording. `--fetch-missing` cannot restore such a file either; it
  lists such rows and goes on.

## 10. Failed downloads and sources captured privately but public by class — fixed, shared

- **Problem.** The independent review of version 2 (Gemini P2-3) found that one failed download
  stopped `--fetch-missing` for every later row, and that four class 1 and 2 sources captured with
  `--no-git` stayed out of the public tree, because `rights-register.mjs --apply` only moved files
  out of it and `--verify` judged publicness by the capture directory.
- **What exists.** `--fetch-missing` reports a failed or refused download and continues;
  `--verify` and `personal-data-scan.mjs` take publicness from `sources/rights.csv`;
  `rights-register.mjs --apply` moves files both ways. Tested in `tools/capture-source.test.mjs`.
- **Limits.** The manifest's `path` and `in_git` keep what was true at capture, so for a moved
  source they name the other directory; `lib-env.mjs` `locate()` looks in both.

## What is not here

Regression scenarios and fiscal consistency checks have not come up in the research yet.
Dependency graphs and review coverage were built inside the ZIURS case study
(`analysis/dependency-graph.mjs`, `analysis/dependency-review-coverage.mjs`). They get a
shared entry when another case needs them.

# AGENTS.md

## Purpose

This is a research repository. Its subject is the Slovenian *Zakon o interventnih ukrepih
za razvoj Slovenije* (ZIURS) and, through it, how a state should manage change in a complex
social system that cannot be stopped while it is being reformed.

The assignment is `prompts/2026-11-30-initial-research-prompt.md`, saved verbatim. It
governs scope, hypotheses, required sources, deliverables and integrity rules. Read it
before any research task. Do not edit it; a change of direction is a new dated file in
`prompts/`.

The end product is a Slovenian article with infographics, published on LinkedIn and
linking back to this repository, where every claim and figure can be traced and rerun.

## Working principles

The owner's instruction, verbatim, is `prompts/2026-11-30-working-principles.md`. In short:
this repository practises what the research examines.

- Small, coherent, independently reviewable changes. One concern per commit.
- State the scope and what done looks like before starting; say what was not done.
- Evidence before conclusions. Decisions and assumptions are written where they are made.
- Results are reproducible and independently checkable; corrections are visible.
- Proportionate rigour. Every file serves a concrete purpose and every rule addresses a
  risk that can be named. No ceremonial documents, redundant registers, speculative
  infrastructure or abstractions without a second use. Prefer the simple thing that can
  be inspected.

Before adding a file, a tool or a rule, name the risk it addresses. If you cannot, do
not add it.

## Where meaning lives

This project's semantic model is in `model/`, its evidence in `evidence/`, and its open
questions and precedents in `model/questions/` and `model/precedents/`. They are ours.

The method is in the pinned release below us. Read `semantic-core/AGENTS.md` first; for a
semantic-modeling task load `semantic-core/.agents/skills/semantic-modeling/SKILL.md` and
follow its routing. Paths those files name are inside `semantic-core/` and are read, not
written; anything they tell you to record belongs in this project's locations above.
For examining source material against expectations or answering from a corpus, the pin's
`inquiry`, `audit` and `rag` skills apply the same way.

## Layout

Create a directory when there is something to put in it, not before.

| path | holds | rule |
| --- | --- | --- |
| `prompts/` | the research assignment and later direction changes, verbatim | append-only |
| `sources/` | archived primary sources and `sources/manifest.csv` | never edited after capture |
| `data/raw/` | datasets as downloaded | never edited after capture |
| `data/derived/` | datasets produced by scripts | regenerated, never hand-edited |
| `analysis/` | the scripts that produce `data/derived/` and `figures/` | deterministic |
| `tools/` | source capture (`capture-source.mjs`, the only code that touches the network) and index derivation | capture appends to the manifest; ids are never reused |
| `evidence/` | the evidence register | every claim in a deliverable resolves here |
| `model/` | semantic model, open questions, precedents | ours, canonical language Slovenian |
| `figures/` | infographics and charts | generated from `data/` by `analysis/` |
| `report/` | deliverables A to I of the assignment | Slovenian, English abstract each |
| `article/` | the LinkedIn article | derived from `report/` |
| `docs/` | project decisions such as `docs/language-policy.md` | |
| `semantic-core/` | the pinned method | read and run, never written |

## Reproducibility and auditability

These are requirements of the owner, not preferences.

1. **Every source is captured, not just cited.** Each row of `sources/manifest.csv`
   records: an id, title, publisher, document date, URL, retrieval timestamp (UTC), the
   sha256 of the captured file, its local path, and access limitations. If a document
   cannot be obtained, it gets a row that says so.
2. **Respect copyright.** Official texts (laws, parliamentary material, court decisions,
   official statistics) are archived in full. For media and other copyrighted material,
   record the URL, retrieval time, hash and short quoted passages only; keep any full
   capture out of git.
3. **Every claim has a register entry.** An entry in `evidence/` names the source id, the
   exact locator (article, page, section, table), what the source actually demonstrates,
   its limitations, and its kind: verified fact, legal interpretation, empirical finding,
   model result, expert opinion, own analytical conclusion, hypothesis, or open question.
   These kinds are never merged.
4. **No number without a path.** A figure in a deliverable is either quoted from a
   register entry or computed by a script in `analysis/` from files in `data/`. No number
   is typed in by hand, and no chart is drawn by hand.
5. **Derivations rerun.** Scripts take no input from the network at run time, use no
   randomness without a fixed seed, and write the same bytes on every run. Dependencies
   are pinned with exact versions.
6. **Nothing is invented.** No fabricated data, court decisions, studies, quotes or
   references. What is unknown is recorded as unknown, with who or what could settle it.
7. **Original proposal and adopted text are different objects.** A comment on one is not
   attributed to the other.
8. **Model knowledge is not a source.** What an agent recalls about ZIURS or anything else
   is a lead to verify against a captured source, never an entry in the register.
9. **History is the audit trail.** Captured sources and prompts are not rewritten;
   corrections are new commits that say what was wrong.

## Licensing and third-party rights

`docs/licensing-policy.md` is the policy; `LICENSE` and `REUSE.toml` declare it. Original
research content is CC BY 4.0, original software (`tools/`, `analysis/`) is MIT, archived
sources keep their own status, and `semantic-core/` keeps its upstream Apache-2.0 licence.

- **Public only where the right is established.** A source is kept in the public tree
  only if `sources/rights.csv` classes it 1 or 2. Anything else, and everything derived
  from it (recognised or extracted text, cached copies), stays in `sources/local/` and
  `data/local/`, which git ignores. The public repository keeps the manifest row, so the
  file can be refetched and its hash checked: `node tools/capture-source.mjs --fetch-missing`.
- **Check redistribution rights when capturing a source.** Capture the publisher's terms
  as a source too, add a rule to `tools/rights-register.mjs`, and run it with `--apply`.
  Publicly accessible does not mean redistributable, and a missing copyright notice
  grants nothing. Converting a document to text does not change its status.
- **Avoid republishing unnecessary personal data.** Run `node tools/personal-data-scan.mjs`
  after capturing; private contact details and private persons' signatures do not belong
  in the public tree.
- **Preserve third-party licence and copyright notices.** Never strip or alter them, in
  captured files or in the pin.
- **Do not put our licence on what is not ours.** A new directory that holds third-party
  material gets its own entry in `REUSE.toml`.
- **Check licensing before anything is published or pushed to a public remote**: every
  source is in `sources/rights.csv`, no class 3 or 4 file is about to be published
  without the owner's decision, and the readiness section of the policy is current.
- **AI agents are not authors or copyright holders.**

Nothing is pushed or published without the owner saying so. The policy's sections 5 to 8
say what was established and what was not; do not describe the repository as legally
cleared.

## Tools

`docs/tools.md` lists every external program the work depends on (Node.js, Git, Poppler,
Tesseract with the `slv` and `eng` languages), how to install it, and the rules for OCR.
`node tools/check-tools.mjs` checks an installation. Do not introduce another external
tool, or a different build of a listed one, without adding it to both places and recording
the version; extracted and recognised text differ between tools.

OCR output is a derivation in `data/derived/`, never a source. A quotation or number taken
from recognised text is checked against the page image before it is used.

## Language

`docs/language-policy.md`. Deliverables are Slovenian with an English abstract written
from the finished Slovenian text. File and directory names are ASCII English.

## The pin

`semantic-core/` is the upstream tree recorded in `semantic-core.pin.md`, exactly. It is
read-only on disk and must stay unmodified: no project file goes inside it, the pin
record included. Check it with:

    node semantic-core/tools/check-pin.mjs

Machinery runs from inside the pin with project paths passed as arguments. Updating the
pin is a deliberate change; follow "Updating the pin" in `semantic-core/docs/adoption.md`.

## Not yet decided

- **Operating method.** The optional `repository-method` skill in the pin has not been
  adopted. This file carries the routing and the rules above only.
- **The public repository URL and the LinkedIn article link.** The owner supplies them
  later; `README.md` has the placeholders.

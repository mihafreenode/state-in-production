# AGENTS.md

Shared rules for every agent and contributor working in this repository. A case study
adds its own in `case-studies/<name>/AGENTS.md`; read both. The owner's instructions,
verbatim, are in `prompts/` and outrank this file.

## What this is

State in Production is open research on how societies change laws and institutions
without breaking systems already in operation. Each case study is a directory under
`case-studies/` that owns its assignment, sources, evidence, data, analysis and outputs.
The root holds what is shared: principles, policies, tools and the pinned method.

## Minimum necessary process

- Small, coherent, independently reviewable changes. One concern per commit.
- State the scope and what done looks like; say what was not done.
- Evidence before conclusions. Decisions and assumptions are written where they are made.
- Every file serves a concrete purpose and every rule addresses a risk that can be named.
  No ceremonial documents, redundant registers, speculative infrastructure or frameworks
  for case studies that do not exist. Before adding a file, a tool or a rule, name the
  risk it addresses; if you cannot, do not add it.

## Research integrity

1. **Every source is captured, not just cited**: a manifest row with id, title, publisher,
   date, URL, retrieval time and sha256. A document that cannot be obtained gets a row
   that says so. A source id is never reused and a captured file is never edited.
2. **Every claim has a register entry** naming the source id, the exact locator, what the
   source demonstrates, its limits, and its kind: verified fact, legal interpretation,
   empirical finding, model result, expert opinion, own analytical conclusion, hypothesis
   or open question. These kinds are never merged.
3. **No number without a path.** A figure is quoted from a register entry or computed by a
   script from stored data. Nothing is typed in or drawn by hand.
4. **Derivations rerun**: no network at run time, no unseeded randomness, same bytes every
   run, tool versions recorded.
5. **Nothing is invented.** What is unknown is recorded as unknown, with who could settle it.
6. **Model knowledge is not a source.** What an agent recalls is a lead to verify against
   a captured source, never an entry in a register.
7. **OCR and extracted text are derivations**, never sources; a quotation or number taken
   from them is checked against the page image.

## Method

The method is the pinned release in `semantic-core/`; `semantic-core.pin.md` records it.
Read `semantic-core/AGENTS.md`; for modelling load
`semantic-core/.agents/skills/semantic-modeling/SKILL.md`, and for examining material or
answering from a corpus the `inquiry`, `audit` and `rag` skills. Paths those files name
are inside the pin and are read, never written; what they tell you to record belongs in
the case study. The pin is read-only and must stay byte for byte what upstream published:
`node semantic-core/tools/check-pin.mjs`. Updating it is a deliberate change described in
`semantic-core/docs/adoption.md`. What using it has taught us, including shortcomings, is in
`docs/semantic-core-findings.md`.

## Tools

Shared tools are in `tools/` and are run from a case-study directory, for example
`node ../../tools/capture-source.mjs --verify`. `docs/tools.md` lists the external
programs they need; do not introduce another, or a different build, without adding it
there and recording the version.

A tool is built only for a problem the research actually met, as the smallest thing that
solves it, with tests (`node --test "tools/*.test.mjs"`) and its limits written down.
`docs/tooling-opportunities.md` records what was met and what was built.

## Licensing, third-party rights and privacy

`docs/licensing-policy.md`. In short:

- Original research is CC BY 4.0, original software MIT, declared in `REUSE.toml`.
  Third-party material and the pin keep their own status; never put our licence on them
  and never strip their notices. AI agents are not authors or copyright holders.
- **Public only where the right is established.** A source stays in the public tree only
  if the case study's `sources/rights.csv` classes it 1 or 2. Anything else, and
  everything derived from it, lives in `sources/local/` and `data/local/`, which git
  ignores; the manifest row stays public so the file can be refetched and checked.
- **When capturing a source**, capture the publisher's terms too, add a rule to
  `tools/rights-register.mjs`, run it with `--apply`, and run
  `tools/personal-data-scan.mjs`. Publicly accessible is not redistributable.
- No private contact details, private persons' signatures, secrets or machine-local paths
  in the public tree.

## Git and publication

`docs/publication-policy.md`. GitHub `main` is the canonical, permanent history.

- Before starting, check `git status` and fetch `origin`.
- Every completed unit of work is a focused commit, pushed promptly with an ordinary
  push. No backlog of finished commits, no completed work left uncommitted.
- Never force-push, amend, rebase or delete published history. A correction is a new
  commit; a retraction is explicit. Prompts and source captures are never rewritten.
- Do not push restricted sources, secrets or unreviewed changes. If something blocks a
  commit or push, say so; do not claim synchronisation that was not verified.
- A legal or security incident that seems to need removal from history goes to the owner.
- At the end of a task report: commit id, what changed, validation results, push status,
  local and remote HEAD, clean working tree, and blockers.

## Owner authority

The owner decides scope, direction, publication and anything irreversible. Do not
describe the repository as legally cleared, and do not present work in progress as findings.

Within those limits, research runs autonomously (`prompts/2026-11-30-standing-authorization.md`):
work toward the assignment's final products in a loop of find, capture, verify, analyse,
record, validate, commit, push, and continue. Do not ask whether to continue, fetch, rerun
OCR, investigate or push; the answer is yes. Escalate only what the owner must decide
(scope, an uncovered methodological or rights question, anything irreversible or costly,
access, conflicting instructions, readiness for independent review), and keep working on
whatever does not depend on it. Factual and analytical questions are not the owner's to
decide. Keep the next steps and open questions in the case study's status so a new session
can resume.

Occasionally, after a substantial topic or before a consequential conclusion or synthesis,
run a proportionate adversarial review, from a fresh context where practical, that looks for
contrary evidence and lost uncertainty (`prompts/2026-11-30-periodic-adversarial-review.md`).
Record what it finds and correct what it disproves.

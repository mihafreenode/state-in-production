# What using semantic-core taught us

Findings about the pinned method, from actual use. The pin is never edited; a finding is
recorded here, and travels upstream as a neutral scenario if the owner chooses to send it.

## 1. Hedge words are English only

**Problem.** An inquiry's answer may state an unsupported proposition only if the sentence
says so, using one of the words in `QUALIFIERS` (`semantic-core/src/reconnaissance/draft.ts`):
"not established", "unresolved", "disputed" and so on. The list is English. The method's
own language rule says the canonical model language is the project's choice and must not
be assumed to be English (`semantic-core/.agents/skills/semantic-modeling/core.md`, 11).

**Example.** The ZIURS inquiry (`case-studies/slovenia-ziurs-2026/model/amendment-inquiry.json`)
is written in Slovenian, as its language policy requires. An answer sentence ending in
"ni ugotovljeno" ("not established") is refused; the same sentence with "(not established)"
appended passes. To reproduce: add to that inquiry a proposition nothing bears on, cite it
in an answer claim phrased with "ni ugotovljeno", and run
`node semantic-core/tools/inquiry.mjs validate` on it.

**What we did instead.** Kept every weak proposition out of the answer and recorded it as
an open question. That is allowed by the method, but it means the answer of a
non-English inquiry cannot carry a hedged statement at all.

**Smallest useful improvement.** Let an inquiry (or the language policy) supply the hedge
words for its canonical language, with the English list as the default. Validation: the
existing refusal test passes in English, and an equivalent test passes with a supplied
Slovenian list and fails without it.

The rendered inquiry document also has English headings ("What was understood", "The
answer, grounded"), while the project's presentation language is Slovenian. Less urgent:
the document is a reviewer's artefact, and the case study writes its own Slovenian summary.

## 2. A parliamentary record establishes a decision by conferred standing

**Problem.** The evidence kinds license what a source can establish: documentation
asserts, an observation demonstrates. The committee's report is the official record of
what the committee decided. It does not merely assert the decision, and nobody observed
it in the sense of a sample or a log; its standing is conferred by the procedure. The
method names this gap itself (`core.md`, 2: "institutional domains run on a third,
conferred standing ... which no corpus here has witnessed").

**What we did.** Recorded the report, the amendment filings and the Legislative Service
opinion as OBSERVATION of the record ("the record says X"), and kept every claim *inside*
those documents (for example an amendment's assertion about which severance applies) as
DOCUMENTATION, which only asserts.

**Why it matters.** This works, but the distinction between "the record shows the
committee decided X" and "an observer saw X" is carried only by our notes, not by the
model. ZIURS is a witness for the open question the method already holds; it does not yet
justify a change.

## Upstream candidate, 30 November 2026

The [candidate review and integration record](semantic-core-candidate-review.md)
documents the implementation at upstream `87fe25e9444a2e42fb8518416851c873a1a1ab32`.
It supersedes the suggested caller-supplied qualifier list in finding 1 with
controlled, language-aware qualification tied to derived standing. Both findings
have neutral upstream witnesses; conferred standing remains open. The original
findings above, pinned method, inquiry and evidence are preserved. Adoption awaits
owner review.

The [critical PR review](semantic-core-critical-review.md) additionally reproduces
the older free-answer entailment gap and acceptance exemption. The corrected
candidate binds strict answer wording to canonical propositions, preserves
qualification after acceptance, and separates qualification from proposition
wording. General semantic entailment and conferred standing remain outside its
guarantees; no pinned or case-study evidence bytes were changed.

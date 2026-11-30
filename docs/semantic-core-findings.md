# What using semantic-core taught us

Findings about the pinned method, from actual use. The pin is never edited; a finding is
recorded here, and travels upstream as a neutral scenario if the owner chooses to send it.

Independent acceptance review of upstream PR #1, candidate
`94aab33f37da287eae7ec9e36667b32c296f3169`:
[`reviews/semantic-core-pr1/`](reviews/semantic-core-pr1/README.md). The review
requests corrections to generated inference qualifications and relationship
cardinality rendering. It includes reproducible counterexamples and independently
run validation. The pin remains at the baseline recorded in `semantic-core.pin.md`.

## 1. Hedge words are English only

**Status, 30 November 2026.** Corrected upstream in `7b8b3fe` (PR #1 and #2): an inquiry
may declare `language`, and hedges become controlled qualifications. Adopted: the pin is at
`7b8b3fe`, and the ZIURS inquiry uses the explicit Slovenian policy
([`proposals/semantic-core-pin-7b8b3fe`](proposals/semantic-core-pin-7b8b3fe/README.md)).
The text below describes the previous pin.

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

**Status, 30 November 2026.** Still open. Upstream recorded a neutral witness for it
(`docs/inquiry/conferred-standing.md` at `7b8b3fe`) and left the question open.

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

## 3. A comparison drawn from target records cannot be marked as our conclusion

**Status, 30 November 2026.** Open; not sent upstream.

**Problem.** `AGENTS.md` keeps verified facts and our own analytical conclusions apart.
In an inquiry, a proposition whose bearings are all OBSERVATION of target records has
standing ASSERTED, and the only answer qualification the validator then accepts is
REPORTED ("navedena, ni pa neodvisno ugotovljena"), which describes someone else's
statement, not our comparison. INFERRED_FROM_EVIDENCE is refused because it "cannot
change the derived grounding".

**Example.** `case-studies/slovenia-ziurs-2026/model/participants-inquiry.json`,
`P-PRAG-SPREMENJEN`: the current 40.a člen ZPIZ-2 sets the threshold in working days
(Gazette 48/22), the adopted ZIURS deletes it and sets 30 calendar days (adopted text,
pp. 7–8); that the new threshold is shorter is our comparison of the two. To reproduce: add
`"qualification": "INFERRED_FROM_EVIDENCE"` to that answer claim and run
`node tools/inquiry.mjs validate` from `semantic-core/`.

**What we did.** Left the claim unqualified, as the other target propositions are, and
said in `evidence/participants-objections.md` which part is our comparison.

**Why it matters.** Every later finding that compares two legal texts (the change manifest,
transitional gaps, contradictions) has this shape. If it recurs, it is a witness for a
qualification that marks an analyst's comparison of target records.

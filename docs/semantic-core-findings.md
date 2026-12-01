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

**Status, 1 December 2026.** Still fixed under the pin at `655e82e` (PR #3): all three ZIURS
inquiries declare `sl/sl`, validate, and render byte for byte as under `7b8b3fe` until migrated;
the new analytical qualification has Slovenian wording.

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

**Status, 1 December 2026.** Still unresolved at `655e82e`. PR #3 adds guidance on keeping a
record's content, the assertions in it and the institutional act apart
(`.agents/skills/inquiry/method.md`, "Institutional records") and states in
`docs/inquiry/conferred-standing.md` that no new evidence kind, conferral engine or authority
check is implemented: an unsupported decision stays qualified after an acceptance, but a false
bearing that has already made an institutional claim DEMONSTRATED is not detected, and an
affirmer's credentials are not validated. Our practice (the record as OBSERVATION of what it says)
is unchanged.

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

**Status, 1 December 2026.** Addressed by the pin at `655e82e` (PR #3, `analyses`) and adopted for
`P-PRAG-SPREMENJEN` in commit f655a4b. The diagnosis below was wrong in one respect, corrected here.

**Correction of the diagnosis.** The text below says the proposition had standing ASSERTED. It
had DEMONSTRATED: its three bearings were OBSERVATION, which demonstrates, and the rendered
inquiry showed `IZKAZANO`. The validator demanded REPORTED not because of the standing but because
`requiredQualification` in `src/inquiry/inquiry.ts` (at `7b8b3fe`) returns REPORTED as its fallback
for any standing without a specific rule; the bare answer needed no qualification at all. So the
defect was worse than stated: our comparison was shown as demonstrated by the sources. Upstream's
own analysis (`docs/inquiry/analytical-conclusions.md`, "Baseline diagnosis") reaches the same
reading.

**Measured before and after** (same inquiry file; validation run on scratch copies):

| check | pin `7b8b3fe` | pin `655e82e` |
| --- | --- | --- |
| unchanged inquiries validate and render | yes | yes, byte for byte |
| `P-PRAG-SPREMENJEN` standing | DEMONSTRATED (three direct observation bearings) | UNSUPPORTED, grounding INFERENCE; premises DEMONSTRATED and traced separately |
| answer qualification `INFERRED_FROM_EVIDENCE` | refused: »must be REPORTED« | refused: »must be ANALYST_INFERENCE« |
| answer qualification `REPORTED` | accepted (misattributes our comparison to a source) | refused |
| answer without qualification | accepted | refused |
| analyst attribution in the answer | not available | »Analitični sklep iz zabeleženih premis; sklepanje ni strojno preverjeno.« |
| direct SUPPORTS bearing on the conclusion | accepted | refused: bear the evidence on the premises |
| the conclusion as a question's `answeredBy` | accepted (`Q-BOLNISKA-PRAG`) | refused |
| an irrelevant but evidenced extra premise | – | accepted |
| a one-word rationale (»Ker.«) | – | accepted |

The last two rows are the limits upstream states: the structure is checked, not entailment,
relevance or authority. Validation therefore does not show that the comparison follows; we
checked it against the Gazette text and the adopted text ourselves, and corrected it (the two
thresholds govern different payments; see `case-studies/slovenia-ziurs-2026/evidence/participants-objections.md`).

**Upstream checks, run in a disposable copy of `655e82e` (never in the pin).** `npm ci` and
`npm run check` (typecheck; 63 test files, 886 tests; corpus, catalog, reconnaissance, scenario and
inquiry witnesses) pass; `npm run mutate:inquiry` reports 47 mutations, 0 survived (Node 24.19.0).
They test the feature, not our conclusion.

**Other candidates, not migrated.** Propositions resting on `E-PRIMERJAVA` (equal or changed
article text) are left as observations: identity of two texts is checked by a script. One
interpretive proposition, `P-145A-KMETJE-ODZIV` in the government inquiry (the amendment
»responds to« the Government's concern), has the same shape as `P-PRAG-SPREMENJEN` and should be
reviewed the same way. Done later on 1 December 2026: its facts are now two premises (the amendment's
stated purpose and amounts, the Government's amounts, both checked on page images), and the
conclusion that the amendment addresses the same problem is an analyst conclusion; whether the
explanation was copied from the opinion or from a common source is left open in the rationale. Chained and mixed-scope analysis is not available (upstream Q62).

**Missed at the re-pin, found by independent review v3 (Gemini P2-1).** The amendment inquiry held two
more conclusions of ours shown as demonstrated by a source. `P-41-PRESTEVILCENJE` (the article 41
reference became wrong when the adopted text was renumbered) rested on one record, `E-STRUKTURA`,
whose revision was our own register file; the register itself calls it our inference from three texts.
`P-IZVOR-18` (all 18 substantive changes came in by amendments) rested partly on `E-PRIMERJAVA`, whose
revision included our own classification of the changes. Both are now analyses: the three versions of
article 41 are separate premises with their own page-image records, the origin of the changes rests on
the committee's and the Assembly's decisions, and the classification is named in the rationale as our
judgement. The rule we had applied, that a comparison checked by a script is an observation, was right
for identical or changed text, but not for what we concluded from it. All three inquiries now mark every
conclusion of ours that we know of; validation still does not check that any of them follows.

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

## 4. The pin fingerprint depends on line endings in the working tree

**Status, 1 December 2026.** Recorded; not sent upstream.

**Problem.** `tools/check-pin.mjs` hashes the files as they are on disk. A clone on Windows with
`core.autocrlf=true` converts text files to CRLF, and its hash differs from the commit's bytes.
For `655e82e` the instruction gave `sha256:e398ccba…`, which is the hash of such a checkout;
`git archive` without conversion gives `sha256:809d8b7f…`. For `7b8b3fe` the recorded `573f2524…`
is the LF hash, and a CRLF checkout gives `a06592e1…`.

**What we did.** Pinned the exact bytes (`git archive` with `core.autocrlf=false`), as the previous
records did, and stated the discrepancy in `semantic-core.pin.md`. This repository's
`.gitattributes` keeps `semantic-core/**` unconverted, so the pin hash holds on every clone.

**Smallest useful improvement.** State in `docs/adoption.md` which bytes the fingerprint covers,
or have `check-pin --print` warn when it sees CRLF in a tree whose commit stores LF.


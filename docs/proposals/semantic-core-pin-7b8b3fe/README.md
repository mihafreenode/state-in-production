# Proposal: re-pin semantic-core to `7b8b3fe`

**Status: adopted 30 November 2026.** The owner approved decisions 1 and 2 below (pin and
migration) and then decision 3, the correction of the gloss, which is done in
`evidence/amendment-tracing.md`. Decision 4 is not yet taken. The pin was replaced in its own commit, and
the ZIURS inquiry was migrated in the next one. The migrated inquiry has the same content as
`amendment-inquiry.strict.json` here, with the original file's formatting kept, and it
renders byte for byte as `amendment-inquiry.strict.md`. The text below is the proposal as
it was approved.

**Summary.** The candidate is upstream merge `7b8b3fe`, PR #2 of semantic-core. Its tree is
identical to the independently reviewed candidate `71ea75b`. We ran it in isolation
against the ZIURS amendment inquiry, and it can be adopted without breaking anything:
- Without a language policy, the original inquiry builds and renders byte for byte as now.
- Under the explicit Slovenian policy, none of the 16 authored answer sentences is accepted.
  These are free paraphrases, and the new contract does not treat a paraphrase as
  equivalent to its proposition. Every canonical proposition is accepted.

Strict assurance therefore needs a migration of the answer. This proposal supplies one as a
separate candidate file, with every mapping and its reason written out. The migration does
not certify any paraphrase as equivalent. Two decisions in it matter:
- The legal claim about severance is supported only by an amendment's rationale. The new
  contract would accept it unqualified, so the migration cites it with an explicit
  "reported" qualification.
- A proposition that rests only on a search is cited as an inference from that search.

The Slovenian Markdown and HTML are complete, and they keep the evidence kinds and both
qualifications apart. ZIURS has no relationship propositions, so it does not exercise the
cardinality correction. What stays a limitation:
- legacy behaviour;
- correctness of the evidence;
- semantic entailment;
- institutional authority.

Conferred standing remains unresolved.

Prepared on 30 November 2026 by Claude Code (Opus 5.5), at the owner's request. It builds
on the [independent review of PR #2](../../reviews/semantic-core-pr2/README.md).

## Revisions

| | revision | identity |
| --- | --- | --- |
| current pin | `e9f9881b75b4b66f02143c8c47d7c2001bc1322c` | pin tree hash `sha256:a4e293c2a6ed2818c155b01a887ca2c59642a8067b5c4fac6697c96a5745a036`; `check-pin` passes |
| candidate | `7b8b3fe32c0873d894887b82f3eb363dc9f16d9c` | merge of PR #2; parents `5004c303…` (main after PR #1) and `71ea75b4…` (PR head) |
| reviewed candidate | `71ea75b45e201a05da5b52a00e1c46ff4e5c0769` | the revision the independent review examined |
| tree identity | git tree `08069b8724719d5f2cefc8944a5111e349eec930` | the same for `7b8b3fe` and `71ea75b`; `git diff 71ea75b 7b8b3fe` is empty |
| pin tree hash | `sha256:573f25240fc90ea81b81cac5f00f350500da2803a21047742cf5c880b058192d` | what `check-pin.mjs --print` gives for the candidate tree, and what the new pin record would carry |

Other facts checked:
- PR #2 is `MERGED`, at 2026-11-30T13:20:24Z, into `main`, with head `71ea75b`.
- Upstream `main` was at `7b8b3fe` when checked.
- The current pin is an ancestor of the candidate. There are six commits between them: PR #1, PR #2 and a record of the conferred-standing witness.
- Upstream still has no release tag. The departure already recorded in `semantic-core.pin.md` would carry over: commit only, no tag.

To check the identities, from an LF clone of upstream:

```sh
git -c core.autocrlf=false clone https://github.com/mihafreenode/semantic-core.git sc && cd sc
git rev-parse 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c^{tree} 71ea75b45e201a05da5b52a00e1c46ff4e5c0769^{tree}
git diff --stat 71ea75b45e201a05da5b52a00e1c46ff4e5c0769 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c   # empty
gh pr view 2 --repo mihafreenode/semantic-core --json state,mergeCommit,headRefOid
mkdir ../cand && git archive 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c | tar -x -C ../cand
node ../cand/tools/check-pin.mjs --print
```

## ZIURS integration, in isolation

The candidate was extracted with `git archive` into a scratch directory outside this
repository. No `npm install` is needed, and nothing was written to the pin, the case study
or the candidate. From the repository root:

```sh
node docs/proposals/semantic-core-pin-7b8b3fe/reproduce.mjs <candidate-tree> <output-dir>
```

The script reads the case study's inquiry, and that file is now migrated. To rerun the
script, check out `3c1f5791ddcebebd64993fe84f1f064d1f8a337e`, the last commit before
adoption, in a separate worktree. The script makes no network calls. Two runs gave identical bytes. It writes:
- the strict migration candidate and its Markdown and HTML renderings;
- a per-claim probe;
- `results.json` with hashes.

The files in this directory are its output. The candidate's own CLI gives the same result
(`node tools/inquiry.mjs validate|render`, run from the candidate tree): the strict
candidate validates, and its Markdown and HTML match these files byte for byte. Node 24.19.0, Git 2.55.0.

| check | result |
| --- | --- |
| original inquiry, no language policy (legacy) | builds with 26 propositions, 15 evidence records, 6 open questions and 16 answer claims; the rendering is byte-identical to the committed `data/derived/amendment-inquiry.md` |
| original answer, explicit `{"canonical":"sl","presentation":"sl"}` | refused at the first claim, `P-IZVOR-18`: "must use its exact canonical proposition or controlled qualification" |
| each authored claim on its own, strict ([probe.json](probe.json)) | authored text accepted 0 of 16; exact canonical proposition accepted 16 of 16 |
| strict migration candidate ([amendment-inquiry.strict.json](amendment-inquiry.strict.json)) | validates with 26 answer claims, two of them qualified: `P-132-VELJA` REPORTED and `P-NI-GLASOVANO` INFERRED_FROM_SEARCH |

These results agree with the review's ZIURS rows: the original passes in legacy mode, and
strict mode refuses it at `P-IZVOR-18`.

## Inspection of the Slovenian output

Read in full: [Markdown](amendment-inquiry.strict.md) and [HTML](amendment-inquiry.strict.html).

- **Language.** Every heading, label, explanation and the footer are in Slovenian, and the HTML
  declares `lang="sl"`. The only English left in the HTML is anchor ids and our own file
  paths. Authored text appears verbatim, as the design specifies.
- **Evidence kinds stay distinct.** OBSERVATION renders as IZKAZANO / izkazuje, DOCUMENTATION
  as NAVEDENO V VIRU / navaja, and SEARCH as IZPELJANO / pregledano, together with its
  enumeration ("pregledano: … po načinu BESEDILO"). `P-108-CRTANO` shows both
  kinds of support side by side. TESTIMONY (`E-NALOGA`) stays under SPRAŠEVALEC.
- **Qualifications.** Each renders as its own line next to the verbatim canonical
  proposition: "Trditev je navedena, ni pa neodvisno ugotovljena." and "Izpeljano iz
  omejenega pregleda, ne neodvisno preverjeno." No search is invented for an observed
  proposition. The six open questions are listed as "Ni ugotovljeno in je tako tudi navedeno".
- **Cardinality.** Not exercised: all 26 ZIURS propositions are `STATEMENT`, with no
  relationships. The F2 correction is covered only by the review's synthetic cases.
- **Wording points** (our own judgement, not a proofreader's):
  - The footer for an unpinned tree reads "z orodjem nepripeto drevo semantic-core", which is ungrammatical. It should read "z nepripetim drevesom semantic-core". It is the `by` string at `src/presentation/document.ts:253`, and a regex at line 264 parses it, so the fix belongs upstream.
  - The review's suggestion to say "…; ni neodvisno preverjeno" is a matter of style.
- **HTML checked as text only.** The rendering was checked for `lang`, labels, external references (none) and machine-local paths (none). It was not inspected visually here, because the in-app browser cannot screenshot local files. The review inspected representative HTML visually.

## Migration: what it changes, and what it does not certify

**Adopting the pin does not require a migration.** Without a `language` field the inquiry
keeps the legacy English heuristic and renders as now. That mode guarantees no more than it
does today: Slovenian hedges still cannot be used in it.

**Strict assurance requires one.** Under the strict contract an answer sentence must be the
canonical proposition or a controlled qualification of it. The
16 authored sentences are paraphrases. The probe shows how far each departs from its
proposition. They are not equivalent, and this proposal does not treat them as equivalent:

| authored claim | what the paraphrase does that the proposition does not | migration |
| --- | --- | --- |
| `P-IZVOR-18`, `P-ODBOR-SPREJEL`, `P-ODBOR-GLASOVANJE`, `P-ROKI`, `P-SEJA-DZ`, `P-OBRAZLOZITVE-ZPS`, `P-ZPS-NA-ODBORU` | shortens: drops article lists, dates, vote counts and names ("opozicijske" for the named groups) | exact canonical proposition |
| `P-96-CRTANO` | adds the Legislative Service's objection | cite `P-ZPS-96`, then `P-96-CRTANO` |
| `P-ZIVILA-RAZSIRJENO` | adds the objection; glosses the new scope as "posebne prehranske potrebe", where the proposition says "posebne zdravstvene, presnovne ali fiziološke potrebe" | cite `P-ZPS-ENAKOST`, then `P-ZIVILA-RAZSIRJENO` |
| `P-108-CRTANO` | adds the objection ("nerazumljivo") | cite `P-ZPS-108`, then `P-108-CRTANO` |
| `P-132-VELJA` | says that the *rationale* claims the severance, that the Service found it unclear, and that the question is open; the proposition states the legal claim itself | cite `P-NSI-132-NAVEDBA` and `P-ZPS-132-NEJASNO`, then `P-132-VELJA` with REPORTED |
| `P-ZGOS-AMANDMA`, `P-ZGOS-JEDRO` | add the Service's assessment | cite `P-ZPS-ZGOS`, then both |
| `P-KAPICA-NESPREMENJENA` | adds the Service's objection | cite `P-ZPS-KAPICA`, then it |
| `P-ENERGENTI-LAHKO` | adds the comparison with the bill ("iz obveznosti … postala pooblastilo") | cite `P-ENERGENTI-RAZLOG`, then it; the bill-side comparison is not in any proposition and is dropped |
| `P-NI-GLASOVANO` | adds the editorial changes and the article 41 reference | cite `P-PO-GLASOVANJU`, `P-NI-GLASOVANO` with INFERRED_FROM_SEARCH, and `P-41-PRESTEVILCENJE` |

The mapping is the `MIGRATION` table in [reproduce.mjs](reproduce.mjs). Every proposition it
adds to the answer already exists in the model with its own evidence. No proposition,
bearing, evidence record or question is added or changed. The answer grows from 16 to 26
claims, and the paraphrased wording disappears from the inquiry. The readable account stays
in `evidence/amendment-tracing.md`.

What the migration found, beyond the mechanics:

1. **A legal claim asserted only in a source can be given unqualified.** `P-132-VELJA` is
   supported only by DOCUMENTATION, and its standing is NAVEDENO V VIRU (ASSERTED). The
   contract demands a qualification only for an inference, an unresolved proposition, or
   a claimed or suggested one (`needsQualifier`, `src/inquiry/inquiry.ts`). The bare
   canonical sentence, which states the contested severance rule as if it held, is
   therefore accepted. The standing line still shows NAVEDENO V VIRU, but the sentence
   does not. A naive migration (drop every text, keep the canonical proposition) would
   have made that statement. The candidate uses REPORTED. This is by design upstream:
   documentation asserts, and an asserted proposition is party-grounded. We record it
   as a limitation that ZIURS meets, not as a defect.
2. **A weaker qualification is not refused.** REPORTED is accepted for every
   demonstrated proposition (`probe.json`, `qualificationsAccepted`), so an answer can
   under-state a demonstrated proposition. That causes no harm to assurance, but the
   wording would then be wrong.
3. **A proposition that leans on another reads badly alone.** `P-96-CRTANO` says "to
   omejitev" and depends on `P-ZPS-96` for its referent. In the candidate it follows
   that proposition. A future model should state such propositions self-contained.
4. **Our summary has an imprecise gloss.** `evidence/amendment-tracing.md` (the table row
   on the food list) says the scope was "razširjeno na vse izdelke za posebne prehranske
   potrebe". The proposition, taken from the sources, says "posebne zdravstvene,
   presnovne ali fiziološke potrebe". The evidence is unchanged, as instructed. The
   correction is a separate commit for the owner to approve.

## For the owner to decide

1. **Adopt the pin** to `7b8b3fe`, or not. Following `semantic-core/docs/adoption.md`
   "Updating the pin", adoption would:
   - replace `semantic-core/` with the candidate tree, whole;
   - update `semantic-core.pin.md` with the commit, the tree hash above and the date, keeping the no-tag departure;
   - run `check-pin`, the project tests and the inquiry validate and render;
   - record the semantic delta for this project: `src/inquiry`, `src/presentation`, `tools/inquiry.mjs` and `mutations/inquiry.json`. The kernel, library and precedents do not change; the conferred-standing note and its test are added.
2. **Adopt the strict migration**, as a separate commit after the pin: replace the inquiry's
   `answer` and add `language`, as in `amendment-inquiry.strict.json`, then regenerate
   `data/derived/amendment-inquiry.md`. Alternatively, keep legacy mode and accept its lesser
   guarantee.
3. **Correct the gloss** in `evidence/amendment-tracing.md` (finding 4).
4. **Optionally, send upstream** the footer grammar and, if you consider it worth raising,
   finding 1 as a neutral scenario.

## Limitations that remain

These hold whether or not the pin is adopted. Multilingual support does not resolve any of them.

- **Legacy mode** keeps the English lexical heuristic. It omits cardinality and keeps the
  exemption on acceptance. It cannot show that a sentence qualifies the proposition it cites.
- **Evidence correctness** is not checked: whether a source says what the record says, or
  whether a bearing is justified. The ZIURS evidence was not re-examined for this proposal.
- **Semantic entailment** is not checked. Exact text is what is enforced. Whether a
  proposition follows from its evidence is our judgement, recorded in notes.
- **Institutional authority and conferred standing** stay open. The upstream note
  (`docs/inquiry/conferred-standing.md`, test `tests/inquiry/conferred-standing.test.ts`)
  records the same gap as our `docs/semantic-core-findings.md`, 2. The committee report is
  still modelled as OBSERVATION of a record. Acceptance does not check the authority of the
  person accepting (upstream Q58).

## Not done here

- The candidate's full test suite (838 tests) and mutation run were not repeated. They need
  `npm ci` and network access, and the independent review ran them on the same tree.
- No visual check of the HTML (see above), and no proofreading by a Slovenian speaker.
- No change to the pin, the inquiry, the derived rendering or the evidence.

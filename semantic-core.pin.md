# Pinned semantic-core

| | |
| --- | --- |
| upstream | https://github.com/mihafreenode/semantic-core |
| release tag | none: upstream has cut no release tag; pinned to a merge commit on `main` |
| commit | 655e82eb144a6f7ff7e4359179fe6aa38fc88bfc (merge of PR #3, inquiry analytical conclusions) |
| tree hash | sha256:809d8b7f3d866ecc1f6c4ec1c300e4dd54b81223d8e8d6b469b5b9cc4be0bdca |
| imported | 2026-12-01 |
| how | copied from the commit's tree (`git archive` with `core.autocrlf=false`, no line-ending conversion), replacing the previous tree whole |
| by | Claude Code (Opus 5.5), on the repository owner's instruction (`prompts/2026-12-01-semantic-core-pr3-update.md`) |
| previous | 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c, `sha256:573f25240fc90ea81b81cac5f00f350500da2803a21047742cf5c880b058192d`, imported 2026-11-30; before it e9f9881b75b4b66f02143c8c47d7c2001bc1322c, `sha256:a4e293c2a6ed2818c155b01a887ca2c59642a8067b5c4fac6697c96a5745a036` |

`semantic-core/` is that commit's tree, exactly. It is read and run, never written.
Verify with `node semantic-core/tools/check-pin.mjs`.

**Fingerprint differs from the one in the owner's instruction.** The instruction expected
`sha256:e398ccba39e985b04335e451a338a075f2ce1044243d878243d44ef24201bb1d`. That is the hash of
a working checkout of 655e82e made with `core.autocrlf=true`, which converts text files to CRLF.
The commit's own bytes, from `git archive` without conversion, hash to `809d8b7f…`. This project
pins exact bytes: the previous record's `573f2524…` is the hash of 7b8b3fe's LF bytes, and a CRLF
checkout of 7b8b3fe hashes to `a06592e1…` instead. So the record states `809d8b7f…`. The owner confirmed
the exact-bytes fingerprint on 1 December 2026.

**Read-only guard.** `docs/adoption.md` asks for a filesystem guard beside the hash check. On
this checkout none was in place before this update: none of the 638 files was read-only. After
the update every file under `semantic-core/` is marked read-only (`attrib +R /S /D`). The
attribute is not stored by git, so a fresh clone must set it again; lift it with `attrib -R /S /D`
for the next update.

Known departure from `semantic-core/docs/adoption.md`: a pin should name a tag and a
commit. Upstream still has no release tag (checked 2026-12-01: `git tag` lists none), so this
record states a merge commit on `main`, as the previous two did. The commit is fixed by its
hash and the tree by its fingerprint, which is what the tag would guarantee; what is missing
is upstream's declaration that the commit is a release. When upstream cuts a release, re-pin
to it following "Updating the pin" in that document.

## What the update to 655e82e changed for this project

- Changed: `src/inquiry` (`inquiry.ts`, `document.ts`, `language.ts`, `messages.ts`, `index.ts`),
  `tools/inquiry.mjs`, new `tools/reproduce-inquiry-analysis.mjs`, `mutations/inquiry.json`,
  inquiry tests and documentation (`docs/inquiry/analytical-conclusions.md` and validation
  records), `.agents/skills/inquiry/method.md`, two lines of `.agents/skills/audit/SKILL.md`,
  and a new open question Q62 in `corpus/open-questions.md`.
- What it adds: an inquiry may record `analyses`, each a conclusion with premise ids and an
  authored rationale. A supported analytical answer is qualified `ANALYST_INFERENCE`, attributed
  to the analyst and captioned as unverified reasoning in English and Slovenian. Premise evidence
  stays on the premises; no standing propagates to the conclusion. A missing or disputed premise
  requires `NOT_ESTABLISHED`, a disputed conclusion `DISPUTED`. An analysis has an explicit
  language, one level and premises in the conclusion's scope; a direct `SUPPORTS` bearing on an
  analytical conclusion is refused. Q62 leaves chained and mixed-scope analysis open.
- Unchanged: `src/kernel/`, `src/library/`, `corpus/precedents/`.
- What this project uses: the three ZIURS inquiries. The migration of `participants-inquiry.json`
  is a separate commit; what it changed is in `docs/semantic-core-findings.md`.

## What the update to 7b8b3fe changed for this project

The case for it, the verification and the review it rests on are in
[`docs/proposals/semantic-core-pin-7b8b3fe`](docs/proposals/semantic-core-pin-7b8b3fe/README.md)
and [`docs/reviews/semantic-core-pr2`](docs/reviews/semantic-core-pr2/README.md).

- Changed: `src/inquiry`, `src/presentation`, `tools/inquiry.mjs`, `mutations/inquiry.json`,
  one line of `docs/language-policy.md`. An inquiry may now declare
  `language: {canonical, presentation}` (`en` or `sl`). With it, an answer sentence must be
  the canonical proposition or a controlled qualification of it, and the document renders
  wholly in the presentation language.
- Unchanged: `src/kernel/`, `src/library/`, `corpus/precedents/`, `corpus/open-questions.md`,
  `.agents/skills/`. Added: a neutral witness for conferred standing
  (`docs/inquiry/conferred-standing.md`), which leaves that question open.
- What this project uses: the ZIURS amendment inquiry. Without a `language` field it builds
  and renders byte for byte as under the previous pin; it was then migrated to the explicit
  Slovenian policy in a separate commit.

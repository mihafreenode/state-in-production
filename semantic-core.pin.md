# Pinned semantic-core

| | |
| --- | --- |
| upstream | https://github.com/mihafreenode/semantic-core |
| release tag | none: upstream has cut no release tag; pinned to a merge commit on `main` |
| commit | 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c (merge of PR #2; tree identical to the independently reviewed `71ea75b45e201a05da5b52a00e1c46ff4e5c0769`) |
| tree hash | sha256:573f25240fc90ea81b81cac5f00f350500da2803a21047742cf5c880b058192d |
| imported | 2026-11-30 |
| how | copied from the commit's tree (`git archive`, no line-ending conversion), replacing the previous tree whole |
| by | Claude Code (Opus 5.5), on the repository owner's approval |
| previous | e9f9881b75b4b66f02143c8c47d7c2001bc1322c, `sha256:a4e293c2a6ed2818c155b01a887ca2c59642a8067b5c4fac6697c96a5745a036`, imported 2026-11-30 |

`semantic-core/` is that commit's tree, exactly. It is read and run, never written.
Verify with `node semantic-core/tools/check-pin.mjs`.

Known departure from `semantic-core/docs/adoption.md`: a pin should name a tag and a
commit. There was no tag to name, so this record states a commit only. When upstream
cuts a release, re-pin to it following "Updating the pin" in that document.

## What the update changed for this project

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

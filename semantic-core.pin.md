# Pinned semantic-core

| | |
| --- | --- |
| upstream | https://github.com/mihafreenode/semantic-core |
| release tag | none: upstream had cut no release tag on the import date (its README says so); pinned to the tip of `main` |
| commit | e9f9881b75b4b66f02143c8c47d7c2001bc1322c |
| tree hash | sha256:a4e293c2a6ed2818c155b01a887ca2c59642a8067b5c4fac6697c96a5745a036 |
| imported | 2026-11-30 |
| how | copied from the commit's tree (`git archive`, no line-ending conversion) |
| by | Claude Code (Fable 5.2), on the repository owner's direction |

`semantic-core/` is that commit's tree, exactly. It is read and run, never written.
Verify with `node semantic-core/tools/check-pin.mjs`.

Known departure from `semantic-core/docs/adoption.md`: a pin should name a tag and a
commit. There was no tag to name, so this record states a commit only. When upstream
cuts a release, re-pin to it following "Updating the pin" in that document.

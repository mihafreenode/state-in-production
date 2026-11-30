# Publication policy

The owner's decision, verbatim: [`prompts/2026-11-30-state-in-production.md`](../prompts/2026-11-30-state-in-production.md).

## The public history is permanent

The canonical repository is <https://github.com/mihafreenode/state-in-production>. Its
`main` branch is the public record of the research.

- Finished work is committed in small, focused commits and pushed promptly.
- Published history is never force-pushed, amended, rebased or deleted.
- A correction is a new commit that says what was wrong. A retraction is explicit. A
  changed conclusion stays traceable to what it replaced.
- Owner instructions and captured sources are never rewritten.
- Material that may not be published (sources without an established redistribution
  right, private data, secrets) is not pushed; see the [licensing policy](licensing-policy.md).
- An incident that seems to require removing something from history is the owner's
  decision, not an agent's.

## Before the first publication

The history was rewritten before anything was published, and this is the only time.
It was done on the owner's explicit authorisation, for three purposes:

1. to remove 24 captured documents whose redistribution right was not established
   (positions of third parties in the parliamentary file, and four web pages), so that
   they are absent from every published commit;
2. to set the author and committer of every commit to the owner's project identity. This
   normalises the owner's history; it is not a claim that a person wrote every artefact,
   and the research openly uses AI agents;
3. nothing else. Commit boundaries, order, messages and dates were kept.

Commits that lost files carry a note in their message. Some messages and earlier versions
of documents name commit identifiers from before the rewrite; those identifiers do not
exist in the public history. The original history and the complete captured corpus are
kept privately by the owner and are not published.

## Pre-publication verification, 30 November 2026

| criterion | result |
| --- | --- |
| private backup, complete and restorable | yes; restored from the bundle and counted |
| author and committer of every commit | the owner's project identity on all commits |
| restricted sources and their recognised text absent from history | no such object in the repository, checked by content hash; no such path in any commit |
| no backup or original-history refs | one branch, no tags, no stash, no other refs |
| secrets, private paths, personal data | none found in tracked content or in any commit; personal-data screen of the public sources clean |
| licensing declarations | REUSE Specification 3.3 compliant (`reuse lint`) |
| `CITATION.cff` | valid, CFF 1.2.0 (`cffconvert --validate`) |
| pinned method | `check-pin` passes |
| sources and evidence | manifest rows and source ids unchanged; every file matches its hash; evidence cites public sources only |
| new layout | every tool rerun from the case-study directory; documentation links resolve |
| clean checkout | a clone verifies, and refetches the non-public sources that can be refetched |
| prompts | verbatim; hashes in the `prompts/` indexes |
| target remote | exists and is empty |

This is a verification of what was checked, not a legal clearance; the
[licensing policy](licensing-policy.md) lists the interpretations it rests on.

## Initial publication, 30 November 2026

The `main` branch was published to the canonical repository with an ordinary push, into
an empty remote. Checked afterwards: local and remote `main` are the same commit; all 13
published commits carry the owner's project identity; the licence, citation and case-study
files are present; no private-corpus path exists in the published tree; there is one
branch and no tag. A repository ruleset now blocks force pushes to `main` and its
deletion. From here on, history is corrected by adding to it.

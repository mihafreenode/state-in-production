Update state-in-production to the merged semantic-core PR #3 and retry
the affected inquiries.

Upstream: https://github.com/mihafreenode/semantic-core
New commit: 655e82eb144a6f7ff7e4359179fe6aa38fc88bfc
Previous pin: 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c
Expected check-pin fingerprint:
sha256:e398ccba39e985b04335e451a338a075f2ce1044243d878243d44ef24201bb1d

Start from current downstream origin/main, not the older checkout used
for upstream development. Read root/case-study AGENTS.md, owner prompts,
the pin adoption procedure, and current semantic-core-findings.md.

1. Replace the pin whole using git archive, preserving exact bytes.
   Update semantic-core.pin.md, verify its fingerprint, and restore the
   read-only guard. Upstream still has no release tags: retain and explain
   the existing commit-pin exception. Commit the pin update separately
   from case-study migration.

2. Understand the change:
   - analyses records a conclusion, premise IDs and authored rationale.
   - Supported analytical answers use ANALYST_INFERENCE, with explicit
     analyst attribution and an unverified-reasoning caveat in English
     and Slovenian.
   - Premise evidence stays on the premises. No standing propagates.
   - Missing/disputed premises require NOT_ESTABLISHED; a disputed
     conclusion requires DISPUTED.
   - Traces retain premise standings/parties, contrary evidence,
     conclusion identifiers and open conflict IDs.
   - Analyses require explicit language, one level and matching scopes.
     Direct SUPPORTS bearings on analytical conclusions are refused.

3. Retry participants-inquiry.json, especially P-PRAG-SPREMENJEN.
   Separate source-established facts from the analyst's comparison.
   Review the premises, comparability and assumptions against captured
   sources; validation does not prove that the comparison follows.
   Preserve provenance and record any substantive correction explicitly.

4. Review Q-BOLNISKA-PRAG, which currently names that proposition as
   answeredBy. An analytical conclusion cannot close a question.
   Split factual and analytical questions where justified, or retain
   uncertainty. Do not substitute an unrelated premise merely to pass.

5. Validate all case-study inquiries, check provenance, regenerate
   affected outputs, and run relevant project tests and check-pin.
   Keep generated research outside the pin. Run any mutation testing
   in a disposable upstream checkout, never against the protected pin.

6. Update the findings with measured before/after results:
   language support was already fixed; analyst attribution is newly
   available; institutional/conferred authority remains unresolved.
   Verify and correct the old ASSERTED-versus-DEMONSTRATED diagnosis.
   Entailment, relevance and authority remain unchecked.

Preserve historical records. Push focused commits and report changed
behavior, remaining uncertainty, validation, local/remote HEADs and
working-tree status. Do not describe successful validation as proof
of the legal or analytical conclusion.

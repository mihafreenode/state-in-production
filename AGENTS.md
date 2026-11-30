# AGENTS.md

## Where meaning lives

This project's semantic model is in `model/`, its evidence in `evidence/`, and its open
questions and precedents in `model/questions/` and `model/precedents/`. They are ours.
None of these exist yet; create each when there is something to put in it.

The method is in the pinned release below us. Read `semantic-core/AGENTS.md` first; for a
semantic-modeling task load `semantic-core/.agents/skills/semantic-modeling/SKILL.md` and
follow its routing. Paths those files name are inside `semantic-core/` and are read, not
written; anything they tell you to record belongs in this project's locations above.

## The pin

`semantic-core/` is the upstream tree recorded in `semantic-core.pin.md`, exactly. It is
read-only on disk and must stay unmodified: no project file goes inside it, the pin
record included. Check it with:

    node semantic-core/tools/check-pin.mjs

Machinery runs from inside the pin with project paths passed as arguments. Updating the
pin is a deliberate change; follow "Updating the pin" in `semantic-core/docs/adoption.md`.
`.gitattributes` keeps git from converting line endings inside the pin, which would
change its hash.

## Not yet decided

- **Language policy.** The working language, the canonical language of the model and the
  language of generated perspectives have not been established. Settle this with the
  person directing the work before creating the model
  (`semantic-core/.agents/skills/semantic-modeling/templates/language-policy.md`), and
  record it in this repository.
- **Operating method.** The optional `repository-method` skill in the pin has not been
  adopted. This file carries only the routing above.

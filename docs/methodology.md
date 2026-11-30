# How the research is done

## The idea

People who run critical software systems have built up habits for changing them safely:
make changes small, keep unrelated changes apart, know what depends on what, watch what
happens after a change, and be able to undo it. The project asks which of those habits
carry over to changing laws and institutions, and tests that question on real cases.

## The analogy is examined, not assumed

A state is not software, and the research is required to say where the comparison fails:
democratic legitimacy, legitimately conflicting interests, political compromise, people
who respond unpredictably, the absence of a test environment, constitutional rights,
effects across generations, and changes that cannot be fully undone. It also has to take
seriously the opposite risk, that insisting on small steps produces paralysis. An
engineering term is used only where the mechanism behind it can be shown to apply.

## How a claim is built

1. **Capture the source.** The document is stored with where and when it was obtained
   and a hash of its content.
2. **Record what it says**, with the exact place, and keep that apart from what we
   conclude. A fact, a legal interpretation, a model result, an opinion and our own
   conclusion are different kinds of statement and stay labelled.
3. **Compute, do not type.** Numbers and charts come from scripts over stored data.
4. **Look for what would prove us wrong.** Hypotheses are tested, including against the
   strongest arguments of those who disagree.
5. **Keep what is unknown visible**, with who could settle it.

The working method for building the model of each case is
[semantic-core](https://github.com/mihafreenode/semantic-core), included here as an
unmodified, pinned copy.

## AI agents under human direction

The research is carried out by AI agents working to the owner's written instructions,
which are published verbatim in `prompts/`. Two consequences are built into the rules:

- What a model "remembers" is never a source. It is at most a lead, to be verified
  against a captured document.
- The owner decides scope, direction and publication. Agents are not authors.

Text recognised from scanned documents contains errors, so a quotation or number taken
from it is checked against the page image.

## Principles the repository itself follows

Small, reviewable changes; explicit scope; evidence before conclusions; reproducible
results; corrections made in the open; a permanent public history. The operational rules
are in [AGENTS.md](../AGENTS.md).

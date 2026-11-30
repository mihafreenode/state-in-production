# Verify and reproduce

You do not need to trust the author. This page says how to check the work.

## Without installing anything

- Each case study has a **source manifest** (`sources/manifest.csv`): every document used,
  its publisher, URL, the time it was retrieved and the sha256 of the file.
- Each has an **evidence register** (`evidence/`): what a source says, with the article or
  page, kept apart from any conclusion.
- The **owner's instructions** to the agents are in `prompts/`, verbatim.
- The **history** of every file is the commit log; nothing published is rewritten.

## Where things are

| path | what |
| --- | --- |
| `case-studies/<name>/` | one case study: assignment, sources, evidence, data, analysis, outputs |
| `tools/` | shared scripts |
| `semantic-core/` | the pinned method, unmodified |
| `docs/` | policies and guides |
| `prompts/` | project-level owner decisions |

## Rerunning the checks

Install the programs listed in [tools.md](tools.md), then from a case-study directory:

```
node ../../tools/capture-source.mjs --verify
```

This re-hashes every captured file and compares it with the manifest.

## Sources that are not in the repository

Some documents were public when captured but may not be redistributed by us, for example
positions that organisations sent to parliament. For those the repository keeps the
manifest row and not the file. To obtain them:

```
node ../../tools/capture-source.mjs --fetch-missing
```

It downloads each missing file from its recorded URL and keeps it only if the sha256
matches. If a publisher has removed or changed a document, the tool says so; it never
substitutes a different file. A web page that is generated afresh on every request
cannot be reproduced this way, and the manifest notes such pages.

Scripts that need a file you do not have stop with a message naming it. They do not
produce a partial result that looks complete.

## Rerunning derivations

Derived tables are in `data/derived/` and are produced by the scripts in `tools/`; each
case study's `AGENTS.md` lists the commands. Text extraction and OCR depend on the tool
versions, which are recorded in `data/derived/tool-versions.txt`.

Shared tools have tests: `node --test "tools/*.test.mjs"` from the repository root. What
each tool was built for and what it cannot do is in
[tooling-opportunities.md](tooling-opportunities.md).

The pinned method is checked with `node semantic-core/tools/check-pin.mjs`, run from the
repository root.

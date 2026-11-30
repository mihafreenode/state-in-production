State in Production — establish the public repository and permanent research history
1. Owner decisions
The project is named State in Production.
The canonical GitHub repository is:
https://github.com/mihafreenode/state-in-production
Repository description:
Open, reproducible research on legislative change management through the lens of software engineering. How can societies evolve without compromising the stability of systems already in production? Slovenia's ZIURS as the first case study.
The canonical Git identity for existing and future project commits is:

* Name: `Miha Pirnat`
* Email: `miha@freenode.si`

ZIURS 2026 is the first case study, not the permanent scope of the entire repository.
The repository must support future case studies without requiring another fundamental restructuring.
I authorize the final rewrite of unpublished local Git history for:

* normalization of project commit authorship and committer identity;
* removal of materials without established redistribution rights;
* removal of inappropriate personal data and restricted derivatives;
* necessary corrections to references affected by the history rewrite.

Once the initial public history is established, the repository becomes an append-only, publicly auditable research record.
The first push is the publication boundary. After that, there is no turning back.
2. Lead by example
This repository must demonstrate the change-management principles that the research itself investigates.

* Small, coherent commits.
* Explicit scope.
* Evidence before conclusions.
* Independent verification.
* Public accountability.
* Reproducibility.
* Transparent corrections.
* No hidden rewriting of history.
* No accumulation of uncommitted research work.

Do not create unnecessary process, infrastructure or documentation.
Minimum ceremony. Maximum substance.
3. Pre-publication inventory and backup
Before changing anything:

* Inspect the current working tree, branches, tags, stashes, remotes and worktrees.
* Identify committed and uncommitted research artifacts, including the completed OCR work.
* Review the outstanding licensing and source redistribution issues.
* Inspect the existing repository governance, licensing and semantic-core integration.
* Verify the integrity of the pinned semantic-core tree.
* Record the original HEAD, tree identity and relevant commit identifiers.
* Inspect the target GitHub repository and determine whether it already contains commits.

Create a complete private backup outside the repository intended for publication.
The backup must preserve:

* original Git history;
* all captured source files;
* OCR and extracted text;
* uncommitted work;
* source manifests;
* evidence registers;
* existing research conclusions, if any.

Verify that the backup is usable before proceeding.
Do not place backups, original-history bundles or private source archives inside the public repository.
4. Final copyright and privacy cleanup
Complete the previously authorized conservative publication cleanup.
Where redistribution rights have not been established:

* retain original materials in the private local research corpus;
* retain public bibliographic metadata, URLs, timestamps, hashes and lawful evidence references;
* provide reproducible retrieval instructions;
* exclude restricted source copies and their OCR or extracted-text derivatives from public Git history.

Perform a focused review of ZDIJZ where it may establish reuse rights for official documents and open data.
Do not turn this into an unnecessarily extensive legal research project.
Complete the proportionate privacy review.
Check every historical path under which restricted material may have existed.
Inspect all Git references that could make removed material reachable.
Check for secrets, credentials, private paths, sensitive personal data and inappropriate embedded metadata.
Do not treat `.gitignore` as a mechanism for removing previously committed files.
Prefer established tools such as `git-filter-repo` where appropriate.
Do not publish the original or backup history under any circumstances.
5. Normalize existing Git authorship
Rewrite existing unpublished project commits so that both author and committer identities are:
`Miha Pirnat <miha@freenode.si>`
Preserve:

* logical commit boundaries;
* commit ordering;
* meaningful commit messages;
* original timestamps where practical;
* research provenance;
* transparent disclosure of AI-assisted work;
* third-party attribution and copyright notices.

This is normalization of the owner's project history, not a claim of human authorship over every generated artifact.
Do not rewrite third-party upstream history or remove upstream attribution.
The pinned semantic-core tree must remain byte-for-byte identical to the upstream commit it represents.
Configure repository-local Git settings for future commits:

```
git config --local user.name "Miha Pirnat"
git config --local user.email "miha@freenode.si"
```

Do not change global Git configuration.
Verify the author and committer identities of every commit intended for publication.
Document the fact that the unpublished history was rewritten before initial publication.
Preserve the old-to-new commit mapping privately. Update internal references where necessary without exposing restricted historical content.
Do not squash the entire project into an artificial initial commit.
6. Establish the multi-case-study repository structure
Reorganize the repository before initial publication.
Use the following structure as the preferred starting point, adapting it only where the existing implementation provides a concrete reason.

```
state-in-production/
├── README.md
├── AGENTS.md
├── LICENSE
├── LICENSES/
├── REUSE.toml
├── CITATION.cff
├── .gitignore
│
├── docs/
│   ├── licensing-policy.md
│   ├── language-policy.md
│   ├── tools.md
│   └── publication-policy.md
│
├── prompts/
│   └── project-level-owner-decisions
│
├── semantic-core/
├── semantic-core.pin.md
│
├── tools/
│   └── genuinely-shared-tooling
│
└── case-studies/
    └── slovenia-ziurs-2026/
        ├── README.md
        ├── AGENTS.md
        ├── prompts/
        ├── sources/
        ├── evidence/
        ├── data/
        │   ├── raw/
        │   └── derived/
        ├── model/
        ├── analysis/
        ├── tools/
        ├── figures/
        ├── report/
        └── article/
```

This is a proposed layout, not a requirement to create empty directories.
Create directories only when they have actual content.
Root-level responsibilities
The root of the repository represents the entire State in Production project.
It contains:

* project purpose;
* shared research principles;
* shared licensing and citation policy;
* shared tooling where genuinely reusable;
* the pinned semantic-core methodology;
* an index of case studies.

Case-study responsibilities
`case-studies/slovenia-ziurs-2026/` contains the complete ZIURS research project.
It owns:

* original research assignment;
* research-specific owner decisions;
* sources and source manifests;
* evidence registers;
* research-specific scripts;
* semantic models;
* datasets;
* analysis;
* figures;
* reports;
* public article.

Keep the original research assignment verbatim.
Moving it is permitted. Rewriting it is not.
Preserve source identifiers, evidence identifiers, hashes and provenance relationships.
Do not introduce a generalized case-study framework, registry service, plugin architecture or configuration system merely because future case studies are possible.
One shared methodology and one well-organized case study are sufficient.
7. Update root README
Replace the current ZIURS-specific root README with a project-level README.
Title:
State in Production
Explain that this is an open research project investigating how complex societies can manage legislative and institutional changes while maintaining the stability of already-operating systems.
The research uses software engineering, systems thinking, production reliability, economics, law and institutional governance as analytical lenses.
Make clear that engineering analogies have limitations and must be critically examined.
Introduce the first case study:
Država ni development branch — Slovenia, ZIURS 2026
Link to its dedicated directory and README.
Preserve the substantive existing ZIURS README as the case-study README, updating paths and references.
Do not invent findings, project maturity, completed deliverables or future case studies.
Keep the root README concise.
The public repository is not a political campaign. Its purpose is evidence-based research into the quality and consequences of public-system change.
8. Update agent instructions
Establish two levels of agent instructions.
Root AGENTS.md
Contains shared requirements applicable to the entire project:

* research integrity;
* evidence traceability;
* reproducibility;
* source licensing;
* privacy;
* Git discipline;
* publication policy;
* semantic-core integration;
* owner authority;
* minimum necessary process.

Case-study AGENTS.md
Contains ZIURS-specific requirements:

* scope;
* research assignment;
* language requirements;
* source locations;
* evidence locations;
* deliverables;
* case-specific tools;
* current research status.

Avoid duplicating entire policies between the two files.
Ensure an agent starting work anywhere inside the case-study directory can discover and correctly follow the applicable instructions.
Record this owner decision as a new dated, immutable prompt at the appropriate project-level path.
9. Preserve reproducibility during restructuring
Update all affected:

* relative paths;
* documentation links;
* source manifest paths;
* evidence references;
* script inputs and outputs;
* semantic-core invocations;
* licensing declarations;
* Git ignore rules;
* citation metadata;
* validation commands.

Do not change source identifiers merely because files move.
Distinguish a source's identity and content hash from its storage location.
Do not change research conclusions as part of this restructuring.
Run existing validations and derivations against the new layout.
Verify reproducibility from a clean checkout, using the documented mechanism for obtaining sources that cannot be publicly redistributed.
Ensure unavailable private sources produce explicit, understandable diagnostics rather than misleading successful results.
Do not commit restricted OCR output simply to make the checkout appear self-contained.
10. Permanent Git discipline after publication
After the initial public push, the following policy is mandatory.
Canonical history
GitHub is the canonical public history of the project.
Local `main` and `origin/main` must be synchronized at the completion of every accepted work unit.
Commit discipline
Every completed research or engineering work unit must become a focused commit.
Do not:

* accumulate unrelated changes;
* leave completed work uncommitted;
* silently modify previously accepted artifacts;
* hide unsuccessful findings;
* rewrite prompts;
* replace historical source captures;
* modify conclusions without a traceable correction.

Temporary working-tree changes during an active task are normal. Ending a completed task with unexplained dirty changes is not.
Push discipline
Every accepted, publication-safe project commit must be pushed to GitHub promptly.
Do not accumulate a private backlog of completed commits.
Use ordinary non-force pushes.
For multi-step work, push coherent and understandable milestones rather than waiting until the entire research assignment is complete.
Do not automatically push unreviewed changes, restricted source captures, secrets or generated private artifacts.
The obligation to publish applies to accepted public research work, not private material that has no right to be published.
If a commit or push is blocked by a licensing, privacy, validation or authentication issue, report the blocker explicitly.
Do not claim synchronization unless it has been verified.
Permanent history
After the initial push:

* no force pushes;
* no amendment of published commits;
* no rebasing published history;
* no deletion of published research history;
* no destructive reset of accepted work;
* no silent correction of previously published research.

Corrections are new commits.
Retractions are explicit.
Changed conclusions remain traceable.
Any exceptional legal or security incident that genuinely requires historical removal must be escalated to the owner. It is not covered by normal agent authority.
Concurrent work
Before starting a new task, check the current repository status and fetch the canonical remote.
Do not overwrite another agent's or contributor's work.
Use isolated branches or worktrees where genuinely useful, but do not introduce unnecessary branch-management ceremony.
End-of-task invariant
At the end of every completed task, verify and report:

* commit identifier;
* concise description of changes;
* validation results;
* push status;
* local HEAD;
* remote branch HEAD;
* clean tracked and non-ignored working-tree status;
* remaining blockers, if any.

Ignored private research inputs and caches are explicitly outside the clean-public-working-tree requirement.
No hidden state. No unpublished completed work. No unexplained dirty edits.
11. Final pre-publication gate
Before pushing anything to GitHub, perform a final verification.
Mandatory acceptance criteria:

* Complete, recoverable private backup exists.
* All intended public commits have the canonical author and committer identity.
* Restricted source material is absent from the entire history intended for publication.
* Restricted OCR and extracted-text derivatives are absent.
* No private backup refs or original-history refs are included.
* No secrets or inappropriate personal data are identified in the intended public content.
* Licensing declarations match the reorganized repository.
* `CITATION.cff` passes validation.
* REUSE validation passes, or any remaining limitation is explicitly identified and resolved before publication.
* Semantic-core integrity check passes.
* Source and evidence identifiers remain consistent.
* Documentation and scripts use the new paths correctly.
* Public/private corpus separation is verified.
* Existing research work remains intact.
* Original research prompts remain verbatim.
* All intended public changes are committed.
* Working tree is clean.
* Target remote has been verified.
* No existing remote history will be overwritten unexpectedly.

Perform the gate against the full intended public history, not merely the current working tree.
Record a concise pre-publication validation report.
If a mandatory criterion fails, stop before publication and explain the blocker.
Do not relax the gate just to finish the task.
12. Initial GitHub publication
Configure the canonical remote:

```
origin = https://github.com/mihafreenode/state-in-production.git
```

Inspect the remote before pushing.
If it is empty, publish the verified `main` branch.
If it already contains commits, inspect and reconcile them without discarding existing remote work. Escalate unexpected or conflicting history to the owner.
Do not use `git push --mirror`.
Do not push all branches, tags or refs indiscriminately.
Push only explicitly reviewed, publication-safe references.
For an empty remote, the normal initial publication command should be equivalent to:

```
git push -u origin main
```

The owner authorizes the initial push after successful completion of the pre-publication gate.
No additional confirmation is required when all mandatory criteria are satisfied and the destination has been verified.
If authentication fails, request the necessary owner action. Do not expose or persist credentials insecurely.
Do not change repository visibility, delete remote content or modify organization-wide settings.
13. Post-publication verification
After the initial push:

* Fetch the remote again.
* Verify that local `main` and remote `main` resolve to the same commit.
* Verify the published repository structure.
* Verify author and committer metadata.
* Verify publicly visible README links.
* Verify that the first case study is discoverable.
* Verify that the GitHub citation metadata is usable.
* Verify that the intended license files are present.
* Verify that prohibited historical references were not pushed.

Where permissions and repository settings allow, enable appropriate protection against force pushes and accidental deletion of the canonical branch.
Do not introduce mandatory workflow complexity merely for appearance.
If branch protection cannot be configured under the current permissions or plan, report that limitation and retain the explicit agent policy.
14. Final report
Provide a concise report containing:

* canonical repository URL;
* final directory structure;
* publication commit identifier;
* number of rewritten commits;
* confirmation of author and committer normalization;
* summary of removed material categories;
* location and validation status of the private backup;
* licensing and privacy audit results;
* semantic-core integrity result;
* validation results;
* local and remote HEAD comparison;
* publication status;
* working-tree status;
* unresolved limitations;
* next substantive research task.

Keep sensitive local details and restricted materials out of the public report.
Once publication is complete, return to the substantive ZIURS research.
Do not spend further time polishing repository infrastructure unless there is an identifiable research need.
The repository itself must be an example of disciplined, incremental, transparent change management.
State in Production.
The first public push establishes the permanent audit trail. From that point forward, history is corrected by adding to it, not by rewriting it.
Cut the crap. Ship small. Preserve evidence. Keep GitHub synchronized.

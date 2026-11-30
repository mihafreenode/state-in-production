Adopt an open licensing and citation policy
Implement the licensing and citation policy for this research repository.
1. Owner's decision
The research is intended to be openly available, reusable, reproducible and extensible.
Anyone should be free to copy, distribute, translate, modify, criticize, extend and commercially reuse the original research and software, subject to appropriate attribution and the applicable license terms.
Do not introduce non-commercial, no-derivatives, share-alike or political-use restrictions.
Adopt the following licensing scheme:

* CC BY 4.0 International for original research content, documentation, prompts, semantic models, evidence registers, reports, articles, charts, infographics and original datasets, to the extent that we hold the relevant rights.
* MIT License for original software, analytical scripts and tooling.
* Existing licenses and copyright status for third-party materials, datasets, dependencies and archived sources.

The pinned `semantic-core/` tree retains its existing upstream license and must remain completely unmodified.
2. Inspect the repository
Before making changes:

* Read `AGENTS.md`, `README.md`, `semantic-core.pin.md` and relevant project documentation.
* Inspect the current repository structure and existing license notices.
* Verify the license of the pinned `semantic-core` version.
* Identify existing third-party materials and dependencies.
* Record the current Git state.
* Check the integrity of the semantic-core pin.

Do not assume that publicly accessible material is automatically in the public domain or freely redistributable.
3. Implement the licensing structure
Use a clear, conventional, machine-readable licensing structure, preferably compatible with REUSE/SPDX conventions where practical.
Suggested layout:

* `LICENSE` — concise explanation of the repository's licensing scheme and scope.
* `LICENSES/CC-BY-4.0.txt` — complete official license text.
* `LICENSES/MIT.txt` — complete official license text.
* `CITATION.cff` — machine-readable citation metadata.
* `docs/licensing-policy.md` — detailed licensing and attribution policy.

Use authoritative, unmodified license texts. Do not paraphrase legal license terms inside the license files.
Use SPDX identifiers:

* `CC-BY-4.0`
* `MIT`

Avoid unnecessary per-file boilerplate where directory-level declarations or other established mechanisms provide unambiguous coverage.
Ensure that mixed-content directories, particularly `sources/`, `data/` and `evidence/`, are handled correctly.
4. Attribution
Provide a recommended citation format for the research project:
Država ni development branch — Raziskava o ZIURS, razvojni politiki in upravljanju sprememb v kompleksnih družbenih sistemih.
Recommended attribution should include, where applicable:

* author or research project;
* title;
* repository URL;
* version, release or commit identifier;
* license;
* indication of modifications.

Distinguish legally required attribution from recommended scholarly citation practices.
Do not introduce additional mandatory attribution conditions beyond the adopted licenses.
Make clear that attribution does not imply endorsement of derivative works, interpretations, political positions or subsequent uses.
Do not invent author identifiers, ORCID identifiers, publication dates, repository URLs, release versions or DOI identifiers. Use verified information and record missing metadata as pending owner input.
5. Citation metadata
Create a valid `CITATION.cff` compatible with GitHub's citation functionality.
Include the verified project title, author information, research description and other appropriate metadata.
Account for the repository's mixed licensing scheme without incorrectly describing third-party materials or software as being covered by CC BY 4.0.
Prepare the repository for future versioned research releases and optional Zenodo integration.
The long-term intention is to make specific published research versions independently citable and reproducible through release identifiers, commit hashes and potentially DOI identifiers.
Do not register external services, publish releases or obtain a DOI at this stage.
6. Third-party source licensing audit
This is particularly important because the repository contains archived source material and is intended for public publication.
Review all currently captured sources and their manifest entries.
For each source, distinguish between:

* copyright status;
* license or applicable reuse terms;
* permission to access;
* permission to redistribute;
* permission to create derivative works;
* attribution requirements;
* database rights, where applicable;
* unresolved legal or licensing questions.

Pay particular attention to:

* legislation;
* parliamentary documents;
* court decisions;
* official statistics;
* government publications;
* OECD publications;
* European Union publications;
* academic papers;
* media articles;
* third-party datasets;
* externally produced charts and infographics.

Do not assume that all official publications have the same copyright status or reuse conditions.
Consult authoritative legal and licensing sources, including relevant Slovenian and EU rules where necessary.
Extend the source metadata or create a separate licensing register if needed. Preserve the immutability and provenance of existing source captures and manifests.
Classify materials by redistribution status:

* redistribution supported by documented rights;
* redistribution permitted subject to specified conditions;
* redistribution status uncertain;
* redistribution not permitted.

Record the supporting evidence and exact source for each classification.
Do not invent permissions or infer a license from the absence of a copyright notice.
For materials whose redistribution rights cannot be established, propose a safe public-repository representation using bibliographic metadata, URLs, hashes, lawful quotations and reproducible retrieval instructions.
Preserve research reproducibility as far as legally possible.
Do not silently delete, rewrite or relocate existing source captures. If remediation is required, document the issue and propose an explicit remediation plan for owner approval.
Remember that removing a file from the current working tree does not remove it from Git history. Identify any publication risks arising from historical commits.
7. AI-assisted research and authorship
The research is conducted using AI agents under human direction.
Preserve the existing transparent description of this working method.
Investigate and document the relevant implications for:

* authorship;
* copyright ownership;
* AI-generated content;
* human-authored contributions;
* licensing of AI-assisted research outputs;
* third-party material reproduced by AI systems.

Apply the selected licenses only to rights that the project owner or contributors are entitled to license.
Do not imply that applying a license creates copyright protection where none exists.
Do not list AI agents as legal authors or copyright holders without a valid basis.
8. Update project documentation
Update `README.md` with a concise bilingual licensing section consistent with the existing language policy.
Update `AGENTS.md`:

* resolve the outstanding licensing decision;
* document the adopted licensing scheme;
* require future agents to preserve third-party license notices;
* require verification of redistribution rights when capturing sources;
* require licensing checks before public publication;
* preserve all existing research integrity and reproducibility requirements.

Record the owner's licensing decision in a new dated file under `prompts/`, following the repository's append-only direction-change policy.
Do not modify the original research assignment.
Document the distinction between research transparency, source accessibility and redistribution rights.
9. Validation
Before declaring the work complete:

* Verify the official license texts.
* Validate `CITATION.cff`.
* Check consistency between licensing declarations and repository contents.
* Verify that the licensing scheme does not accidentally cover third-party materials.
* Verify that existing copyright and attribution notices remain intact.
* Check all new documentation links.
* Check the integrity of the semantic-core pin again.
* Review the Git diff for unintended changes.
* Identify unresolved licensing and publication risks.

Do not claim that the repository is legally cleared for public publication if the source audit is incomplete or material uncertainties remain.
10. Deliverables
Provide:

1. Implemented licensing files.
2. Updated README and AGENTS documentation.
3. Citation metadata.
4. A documented licensing and attribution policy.
5. A third-party source licensing register or audit report.
6. A list of unresolved questions requiring owner input.
7. A public-publication readiness assessment limited to licensing and copyright.
8. A concise record of validation results.

Keep the licensing implementation separate from any substantive research changes.
Create a focused local Git commit containing the completed licensing work and its audit evidence.
Do not push, publish, rewrite Git history or modify the pinned semantic-core tree.
If the audit reveals issues that require a broader remediation effort, stop at a documented decision point rather than expanding the scope without approval.
The guiding principle is maximum openness with appropriate attribution, respect for third-party rights, and preservation of research integrity.

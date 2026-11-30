Additional requirement: visitor-first documentation
The public repository must be welcoming and immediately understandable to ordinary visitors, including journalists, researchers, economists, policymakers and interested citizens without a software engineering background.
The README is a landing page, not a technical manual.
Root README.md
Keep it short, visually clean and accessible.
A visitor should understand within 30 seconds:

* What is State in Production?
* Why does this research matter?
* What are we currently investigating?
* Where can I read the research and its findings?
* How can I verify, reuse or contribute to the work?

Use plain language, short paragraphs and meaningful links.
Lead with the research question and its relevance to society, not the methodology, repository architecture or AI tooling.
Introduce the first case study prominently:
Država ni development branch — Slovenia, ZIURS 2026
Provide direct links to the case study, available findings, public article and research evidence.
Clearly distinguish completed research from work in progress.
Aim for approximately 300–500 words at most. Shorter is preferable if nothing important is lost.
Progressive disclosure
Move detailed material into dedicated Markdown documents, including:

* `docs/philosophy.md` — the project's philosophy, motivation and guiding principles.
* `docs/methodology.md` — research methodology and the application and limitations of engineering analogies.
* `docs/reproducibility.md` — how to independently verify and reproduce the research.
* `docs/repository-guide.md` — repository structure and technical navigation.
* `docs/licensing-policy.md` — licensing, attribution and third-party rights.
* `docs/publication-policy.md` — publication integrity and permanent Git history.
* `docs/tools.md` — technical prerequisites and tooling.
* `CONTRIBUTING.md` — how people can contribute, challenge findings or report errors.
* `AGENTS.md` — operational instructions for AI agents.

These are suggested destinations, not a requirement to create unnecessary documents. Consolidate related material where appropriate.
Do not duplicate content across documents. Link to its canonical location.
Case-study README
Apply the same visitor-first principle to each case study.
The case-study README should explain:

* the subject of the research;
* the central research questions;
* why the case matters;
* current research status;
* available findings and visualizations;
* where to read the full report;
* where to inspect the supporting evidence.

Move detailed hypotheses, technical procedures, source inventories, validation instructions and research governance into their appropriate documents.
The case-study README should be in Slovenian, with a concise English summary.
The project-level README should be in English.
Presentation principles

* Human readers first, agents second.
* Research first, implementation details second.
* Findings first, methodology available on demand.
* Clear navigation instead of exhaustive documentation on the landing page.
* No badge walls.
* No unnecessary directory trees.
* No long lists of internal rules.
* No commit hashes, validation logs or tooling requirements on the front page unless directly relevant to the visitor.
* No promotional exaggeration.
* No claims about findings that do not yet exist.

Use meaningful infographics when actual research results become available. Do not invent decorative charts or placeholder findings.
The repository should feel like an accessible public research publication backed by a transparent engineering process, not an engineering process looking for an audience.
Accessibility at the surface. Rigor underneath.
Cut the crap, including our own.

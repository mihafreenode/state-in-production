Discover reusable legislative review tools through actual research
Objective
State in Production is not only a research project. It is also an experiment in AI-assisted legislative review, inspired by the engineering practices used to review changes to critical production systems.
As you conduct the ZIURS case study, actively identify opportunities to extract reusable tools, validation rules, analytical methods and agent skills that could improve future legislative reviews.
The recently identified potentially stale article reference is a good example: a concrete research observation may reveal an opportunity for a reusable legislative linter.
Do not turn this into a speculative software development project.
Research drives tooling. Tooling does not drive research.
1. Look for recurring review problems
During substantive research, identify tasks that are:

* repetitive;
* error-prone;
* mechanically verifiable;
* expensive to perform manually;
* likely to recur in future legislative reviews;
* suitable for independent verification;
* currently dependent on an agent repeatedly reconstructing the same procedure.

Pay particular attention to problems that have established analogues in software engineering.
The following are discovery areas, not an implementation backlog.
2. Legislative linting and structural integrity
Investigate whether deterministic checks can identify:

* references to nonexistent articles;
* potentially stale references following renumbering;
* references to repealed provisions;
* incorrect internal cross-references;
* duplicate article numbering;
* missing definitions;
* inconsistent use of defined terminology;
* broken amendment references;
* inconsistencies between introductory scope declarations and actual provisions;
* inconsistent dates of entry into force;
* potentially incompatible transitional provisions;
* missing or inconsistent references to implementing regulations.

Distinguish mechanical defects from semantic anomalies and legal interpretations.
For example, a reference to an article that does not exist may be mechanically demonstrable. A reference to an existing but apparently unrelated article requires semantic examination.
A linter finding is not automatically a confirmed legal defect.
3. Legislative semantic diff
Investigate reusable methods for comparing different versions of legislation:

* article alignment despite renumbering;
* detection of inserted, removed, split and merged articles;
* identification of textual versus substantive changes;
* tracking changes to thresholds, dates, percentages and monetary amounts;
* detection of changes from mandatory to discretionary provisions;
* changes to eligibility conditions;
* changes to exceptions;
* changes to institutional responsibilities;
* changes to affected populations;
* changes to enforcement and sanctions;
* tracing adopted wording back to amendments.

Explore whether a structured legislative change representation can support both deterministic comparisons and agent-assisted semantic interpretation.
Do not assume textual similarity implies legal equivalence.
4. Legislative dependency analysis
Investigate whether legislation can be represented as a dependency graph.
Potential nodes include:

* laws;
* articles;
* legal definitions;
* institutions;
* obligations;
* rights;
* implementing regulations;
* funding mechanisms;
* effective dates;
* affected populations.

Potential relationships include:

* amends;
* repeals;
* references;
* defines;
* authorizes;
* requires;
* funds;
* depends on;
* creates an exception to;
* supersedes.

Distinguish explicit legal dependencies from inferred operational, economic or political relationships.
Explore whether such graphs can support:

* legislative impact analysis;
* detection of highly coupled changes;
* identification of independently reviewable reform clusters;
* detection of missing dependencies;
* estimation of institutional blast radius.

Do not invent dependencies merely to produce an impressive graph.
5. Legislative regression analysis
Investigate whether useful analogues of regression testing can be developed.
Potential approaches include:

* representative household scenarios;
* representative employee and employer scenarios;
* pension eligibility scenarios;
* tax calculations before and after a change;
* institutional funding scenarios;
* boundary-value analysis;
* identification of unintended eligibility gaps;
* identification of overlapping or contradictory obligations.

For example, a tax threshold change could be evaluated using deterministic test cases immediately below, at and above the threshold.
Where possible, express expected outcomes as executable tests with explicit legal and factual assumptions.
Distinguish:

* deterministic statutory calculations;
* assumptions about legal interpretation;
* assumptions about human behaviour;
* economic forecasts.

Do not present a simulation as proof of real-world policy outcomes.
6. Amendment provenance and review coverage
Investigate reusable mechanisms for tracing:

* each adopted change to its originating amendment;
* the amendment to its proposer and stated rationale;
* objections raised during parliamentary review;
* whether those objections were addressed;
* whether adopted wording matches the stated rationale;
* which provisions lack adequate supporting analysis.

Explore a legislative equivalent of review coverage.
For example:

* Which substantive changes have been examined?
* Which have a documented impact assessment?
* Which have unresolved objections?
* Which were introduced late in the process?
* Which lack identifiable supporting evidence?

Coverage is not a measure of correctness. A fully reviewed provision can still be flawed.
Avoid arbitrary quality scores or misleading numerical precision.
7. Fiscal consistency and quantitative verification
Identify reusable tools for checking:

* inconsistent numerical assumptions;
* arithmetic errors;
* double counting;
* inconsistent baseline years;
* mismatched time horizons;
* nominal versus real values;
* static versus dynamic fiscal estimates;
* inconsistencies between explanatory documents and adopted provisions;
* missing funding assumptions;
* reproducibility of published calculations.

Investigate whether competing fiscal analyses can be represented in a common structured format without erasing methodological differences.
Do not automate economic conclusions that depend on contested assumptions.
8. Evidence integrity and research reproducibility
Identify reusable checks for:

* claims without supporting evidence;
* missing source locators;
* invalid evidence references;
* unsupported numerical statements;
* inconsistent source versions;
* claims based on superseded legislative drafts;
* citations that do not support the associated claim;
* unresolved contradictions;
* missing uncertainty declarations;
* reproducibility of derived datasets and figures.

Inspect the existing semantic-core capabilities before proposing new mechanisms.
Where semantic-core already provides an adequate solution, use it.
Do not duplicate existing functionality.
9. Classify opportunities by implementation type
For every promising opportunity, determine which of the following is appropriate.
A. Deterministic software tool
Suitable when inputs, rules and expected outputs can be specified precisely.
Examples:

* article numbering validation;
* reference resolution;
* arithmetic checks;
* hash verification;
* threshold calculations.

B. Hybrid tool
Suitable when deterministic extraction or validation can be combined with semantic interpretation.
Examples:

* potentially stale but syntactically valid references;
* article alignment;
* amendment tracing;
* semantic change classification;
* dependency extraction.

C. Reusable agent skill
Suitable when the main value is a repeatable reasoning procedure rather than executable code.
Examples:

* assessing whether a change addresses its stated objective;
* examining competing legal interpretations;
* identifying unsupported causal claims;
* conducting a structured adversarial review.

D. Human expert review
Suitable when authoritative legal interpretation, professional accountability, ethical judgment or political value judgments are essential.
Do not force every research problem into software.
Prefer deterministic checks where possible, agent reasoning where useful, and explicit human judgment where necessary.
10. Evaluate opportunities using concrete evidence
Maintain a lightweight tooling opportunity register.
Create it only when there are actual observations worth recording.
For each opportunity, record:

* the concrete research problem that revealed it;
* the relevant source or evidence reference;
* the manual procedure currently used;
* expected recurrence;
* potential benefits;
* proposed inputs and outputs;
* whether the problem is deterministic, semantic or mixed;
* existing tools or semantic-core capabilities that may already address it;
* implementation complexity;
* expected limitations;
* false-positive and false-negative risks;
* how the proposed tool could be validated;
* potential applicability beyond ZIURS.

Distinguish demonstrated needs from speculative opportunities.
Do not assign artificial numerical priority scores.
Prefer opportunities that emerge repeatedly from actual research.
11. Build small prototypes when justified
You may implement a small reusable tool without additional owner approval when:

* it addresses a concrete problem encountered in the current research;
* it has immediate research value;
* its scope is narrow;
* its inputs and outputs are understandable;
* it can be independently tested;
* it does not introduce unnecessary dependencies;
* it does not delay substantive research disproportionately.

Start with the simplest useful implementation.
A small script with good tests is preferable to a generalized framework.
Keep reusable logic separate from ZIURS-specific data and assumptions.
Use the existing project tooling and language conventions unless a concrete need justifies a change.
Do not introduce services, databases, MCP servers, web interfaces, plugin systems or elaborate configuration mechanisms merely to support hypothetical future use.
12. Test tools against real defects and counterexamples
Every implemented tool must have meaningful tests.
Use:

* real examples from the current research;
* known correct examples;
* deliberately introduced defects;
* boundary cases;
* counterexamples;
* ambiguous cases where the tool should report uncertainty rather than a definitive finding.

For the legislative linter, for example, test:

* a valid reference;
* a reference to a nonexistent article;
* a reference affected by renumbering;
* a syntactically valid reference that may be semantically incorrect;
* a valid external reference to another law;
* a reference that cannot be resolved from the available corpus.

Document what the tool detects and what it does not detect.
Do not claim comprehensive legislative validation based on a narrow test suite.
Where practical, measure actual usefulness, including false positives and missed defects.
13. Reusability and portability
A tool is not reusable merely because its implementation is placed in a shared directory.
Before claiming general applicability, distinguish:

* assumptions specific to ZIURS;
* assumptions specific to Slovenian legislation;
* assumptions specific to a document format;
* assumptions specific to a particular source provider;
* genuinely general legislative review mechanisms.

Prefer explicit limitations over premature abstraction.
Where practical, validate promising tools against a small number of unrelated legislative documents.
Do not expand the substantive research scope merely to demonstrate portability.
14. Relationship with semantic-core
Treat semantic-core as the pinned, read-only methodological dependency.
Investigate which newly discovered capabilities belong to:

* the current ZIURS case study;
* shared State in Production tooling;
* a reusable legislative review skill;
* a potential future contribution to semantic-core.

Do not modify the pinned semantic-core tree.
If a genuinely domain-independent methodological improvement is discovered, record a concise upstream proposal containing:

* the concrete problem;
* supporting examples;
* why existing semantic-core capabilities are insufficient;
* the smallest useful improvement;
* proposed validation criteria.

Do not redesign semantic-core during this research.
Let actual usage reveal its strengths and weaknesses.
15. Maintain a lightweight public record
Keep useful tooling discoveries visible and independently inspectable in the public repository.
Use a concise document such as `docs/tooling-opportunities.md` if justified.
For implemented tools, provide:

* purpose;
* invocation;
* input and output formats;
* a real example;
* tests;
* known limitations.

Do not clutter the visitor-facing README with internal tooling details.
Link to technical material through progressive disclosure.
All original tools follow the existing MIT licensing policy. Research documentation follows CC BY 4.0.
16. Delivery discipline
Follow the established permanent publication policy.

* Small, coherent commits.
* Independent validation.
* Prompt publication of completed, publication-safe work.
* Clean working tree at completed milestones.
* No rewriting public history.
* No speculative development backlog.
* No unnecessary owner confirmation for routine research decisions.

Continue the original research assignment autonomously.
Do not stop substantive research to produce an exhaustive tooling survey.
Discover, record, validate and extract reusable capabilities incrementally as the research progresses.
Guiding principle
The goal is not to build an impressive legislative engineering platform.
The goal is to discover which parts of rigorous legislative review can become cheaper, more reliable, more transparent and more reproducible through a combination of deterministic tools, explicit methods and frontier AI agents.
If a useful tool emerges from the research, build the smallest version that solves the demonstrated problem.
If a reusable reasoning method emerges, document it.
If an existing tool already solves the problem, use it.
If a question requires human judgment, preserve that distinction.
Research first. Extract what works. Generalize only when justified.

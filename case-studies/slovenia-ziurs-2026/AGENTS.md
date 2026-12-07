# AGENTS.md — Slovenia, ZIURS 2026

Read [`../../AGENTS.md`](../../AGENTS.md) first; it holds the shared rules on integrity,
licensing, privacy and Git. This file adds what is specific to this case study. Run tools
from this directory.

## Scope and assignment

The subject is the Slovenian *Zakon o interventnih ukrepih za razvoj Slovenije* (ZIURS),
adopted on 11 May 2026, and what it shows about managing change in a system that cannot
be stopped. The assignment is `prompts/2026-11-30-initial-research-prompt.md`, verbatim.
It governs scope, hypotheses, required sources, deliverables A to I and integrity
requirements. Read it before any research task; never edit it.

Two rules from it that are easy to break:

- The original bill and the adopted text are different objects. A comment on one is not
  attributed to the other.
- Hypotheses H1 to H10 are to be tested, including for evidence that refutes them.

## Language

`../../docs/language-policy.md`. Deliverables are Slovenian, each with an English abstract
written from the finished Slovenian text. Established English technical terms stay in
English. File and directory names are ASCII English.

## Where things are

Create a directory when there is something to put in it.

| path | holds |
| --- | --- |
| `prompts/` | the assignment and case-specific owner decisions, verbatim |
| `sources/manifest.csv`, `sources/files/` | captured sources that may be redistributed |
| `sources/rights.csv` | redistribution class of every source |
| `sources/local/`, `data/local/` | private corpus, ignored by git |
| `evidence/` | the evidence register |
| `data/raw/`, `data/derived/` | datasets as downloaded; tables and recognised text produced by scripts |
| `model/` | semantic model, open questions, precedents (canonical language Slovenian) |
| `analysis/`, `figures/` | scripts and the charts they generate |
| `report/`, `article/` | deliverables A to I; the public article |

Case-specific scripts are in `tools/` here.

## Commands

```
node ../../tools/capture-source.mjs --verify          # hashes, public/private separation
node ../../tools/capture-source.mjs --fetch-missing   # obtain the private sources
node ../../tools/rights-register.mjs --apply          # reclassify after capturing
node ../../tools/check-articles.mjs sources/files/dz-15x-2839512cd88e-1.pdf evidence/ziurs-adopted-articles.csv data/derived/ziurs-adopted-article-pages.csv
node ../../tools/ocr.mjs --scans                      # recognise scanned sources
node tools/compare-bill.mjs                           # bill against adopted text, per article
node tools/check-references.mjs                       # the act's references to its own articles
node tools/amendments-index.mjs                       # committee amendments; proposed wording in the adopted text
node tools/check-amending-instructions.mjs            # instructions and references into other acts against the captured texts
node ../../tools/inquiry-provenance.mjs model/*-inquiry.json   # evidence capture times against the manifest

# from semantic-core/ (the pin resolves paths from its own root): check and render the inquiry
node tools/inquiry.mjs validate ../case-studies/slovenia-ziurs-2026/model/amendment-inquiry.json
node tools/inquiry.mjs render ../case-studies/slovenia-ziurs-2026/model/amendment-inquiry.json --as markdown > ../case-studies/slovenia-ziurs-2026/data/derived/amendment-inquiry.md
node tools/inquiry.mjs render ../case-studies/slovenia-ziurs-2026/model/government-inquiry.json --as markdown > ../case-studies/slovenia-ziurs-2026/data/derived/government-inquiry.md
node tools/inquiry.mjs render ../case-studies/slovenia-ziurs-2026/model/participants-inquiry.json --as markdown > ../case-studies/slovenia-ziurs-2026/data/derived/participants-inquiry.md
```

## Status (from 30 November 2026, last updated 7 December 2026)

- Current corpus: 1,946 captures and nine historical unavailable-source records (6 December 2026, including 1,317 local census texts; 543 captures on 5 December, 285 on 30 November), 282 public captures: the complete National Assembly file (EPA 15-X), Official Gazette
  items (including the official consolidated ZPIZ-2 and ZPIZ-2O), the Constitutional Court decision, Fiscal Council analyses. `sources/README.md`
  lists what is still missing.
- The adopted text is indexed article by article in `evidence/`. Its README lists five
  observations to verify.
- Scanned documents are recognised. `evidence/bill-vs-adopted.md` compares the bill with
  the adopted text structurally (59 articles became 63) and says where they differ.
  `evidence/ziurs-changes-in-procedure.csv` records what changed in each differing
  article (19 substantive changes; article 29 was found later, see `evidence/bill-vs-adopted.md`). `evidence/structural-integrity.md` holds the
  reference check. `evidence/amendment-provenance.md` is a first mechanical pass over the
  committee amendments.
- `model/amendment-inquiry.json` is the semantic-core inquiry tracing all 19 substantive
  changes to their amendments, decisions and stated reasons, with five Legislative
  Service objections followed to the adopted text; `evidence/amendment-tracing.md`
  summarises it. The inquiry declares `language: sl/sl`, so every answer sentence is a
  canonical proposition or a controlled qualification of one; paraphrases belong in
  `evidence/`, not in the answer. `model/government-inquiry.json` follows the Government's
  objections to the adopted text (`evidence/government-objections.md`); it records a
  potential defect in the new 145.a člen ZPIZ-2; the Gazette citation in article 45 was
  checked against the captured publication and is correct (the Government's is not).
  `model/participants-inquiry.json` does the same for ZZZS and the ZPIZ council
  (`evidence/participants-objections.md`); its sick-leave threshold question is settled
  from the Gazette (current 40.a člen ZPIZ-2: working days; ZIURS deletes it and sets
  calendar days). `evidence/timeline.md` reconstructs the procedure from filing to referendum
  (`tools/timeline.mjs`); the National Council materials are captured and in it.
  `evidence/fiscal-estimates.md` lines up the static estimates of the proposers, the
  Government and the Fiscal Council (`tools/fiscal-compare.mjs`) and the Council's
  dynamic results. `evidence/cap-study.md` places the 7,500 EUR cap in the SURS pay
  distribution by occupation (`analysis/cap-occupations.mjs`, `tools/px.mjs` reads SiStat
  tables). `evidence/constitutional-court.md` summarises U-I-106/26. `evidence/change-manifest.md` (+ `.csv`, checked by
  `tools/manifest.mjs`) records all 63 articles. `evidence/development-baseline.md` sets
  IMAD's diagnosis against the measures. An adversarial review was run and its corrections
  applied (`evidence/reviews/2026-11-30-adversarial-review.md`, with a response table). Next: the hypothesis review (E), the alternative architecture (G),
  the limits of the engineering analogy, the report (A), summary (B), critical review (H)
  and article (I). Then open: the four unreconciled index notes in the manifest, OECD/EC/IMF
  sources, the literature on high-skill mobility for the cap. Since done: OECD/EC/IMF
  (`evidence/international-assessments.md`), the mobility literature (`evidence/cap-study.md`), three
  of the four notes; the article 27 note stays open as a question of interpretation
  (`evidence/change-manifest.md`).
- Deliverables, version 1: `report/report.md` (A), `report/executive-summary.md` (B),
  `evidence/change-manifest.md` (C), the evidence register in `evidence/` (D),
  `report/hypothesis-review.md` (E), `evidence/dependencies.md` (F),
  `report/alternative-architecture.md` (G), `report/critical-review.md` (H, fresh-context
  review with a response table; all 20 items addressed), `article/essay.md` (I). Two agentic
  reviews were run (evidence and synthesis); none by a lawyer, an economist or the external
  reviewers (Codex, Gemini).
- Done since version 1: distributional reading (`evidence/distribution.md`); the cap lies below the point where contributions stop buying
  pension rights, in a simplified comparison (`analysis/cap-pension-base.mjs`); coalition agreement
  compared (`evidence/coalition-agreement.md`); the new government's support and the employer
  organisations' position recorded (`evidence/government-objections.md`,
  `evidence/stakeholder-positions.md`).
- Poslovnik DZ read (`evidence/timeline.md`): impact assessment and public-participation account are
  required only in Government bills (art. 115(4)).
- Independent review of candidate 54679d6 prepared in `docs/reviews/ziurs-research-v1/` (brief and
  identical prompt for Codex and Gemini; each writes only to its own subfolder). Both reviews are in;
  all 21 findings held and were corrected in commits 1605c94 to 815b764, with a response table in
  `docs/reviews/ziurs-research-v1/response.md` (including what was not done). Done since: OECD, EC/Council, IMF, Bank of
  Slovenia and the Ministry of Finance (`evidence/international-assessments.md`, a fourth column in
  the fiscal comparison); the supporters' campaign material with a claim-by-claim check
  (`evidence/supporters-material.md`); a second dependency review covering all cluster pairs (11
  clusters after ZZDej was captured on 1 December 2026); conditioning law 2a on 2b examined as an open legal question
  (`evidence/constitutional-court.md`). IMF, OECD and Council terms pages need a browser
  (`capture-source.mjs --from-file`). The opponents' claims are checked the same way
  (`evidence/opponents-material.md`, `evidence/campaign-claims.md`). Done on 1 December 2026: ZDDV-1, ZZDej and ZDOsk-1 consolidations captured (5 % food rate verified, no
  new rate; 28-47 legal link, 11 clusters, 3 open records; 58 ZDOsk-1 budget backstop up to EUR 190
  million); the RTV referendum chats (33 organisers, same questions, 880 claim rows checked by the
  campaign rules: `evidence/campaign-chats.md`); the Commission's opinion on the 2027 draft budgetary plan captured (ZIURS about 1.2 % of
  GDP, deficit 4.5 % in 2027, risk of material non-compliance); Levica's page captured. Later the same day: ZZVZZ,
  ZDavP-2, ZGos-1, ZDIUPZ, ZZDej-N, ZPZR, ZDR-1, ZDDV-1 annexes and the pre-2013 Constitution captured;
  prior wording of 13 change rows checked; art. 6 refers to a missing paragraph of ZPZR
  (`evidence/structural-integrity.md`); blind audit of 60 chat rows (51 agreed); ZSSS calculator and
  zakonzabogate.si checked (374 opponents' rows, 4 contradicted; 380 after Pergam was added later that day); Kaučič on the post-referendum bar
  (`evidence/constitutional-court.md`). Still open: 4za.si (certificate fails; the name resolves to
  what appears to be a network web-filter address, so it is likely blocked on this network; not bypassed),
  the three open dependency records (effect of art. 31 on ZZZS spending; no estimate found on 1 December
  2026, only ZZZS or the health ministry could give one), the outcome of the referendum on 6 December
  2026. Nothing else on the list can be advanced from public sources before the referendum.
- Independent review of version 2 (candidate 6e300b5) prepared in `docs/reviews/ziurs-research-v2/`
  (brief and identical prompt for Codex and Gemini; each writes only to its own subfolder). Both reviews
  are in (16 of 21 version-1 corrections hold, 5 partly; 13 new findings, no P1). All were corrected in
  commits e2cbfbe to 637e929, with a response table in `docs/reviews/ziurs-research-v2/response.md`
  (including what was not done). A third review is the owner's decision.
- Independent review of version 3 (candidate 873cc7f) prepared in `docs/reviews/ziurs-research-v3/`
  (brief and identical prompt for Codex and Gemini; each writes only to its own subfolder). Both reviews
  are in (no P1; Codex 4 and Gemini 4 new findings). All held, one only in part, and were corrected in
  commits 22591ec to a683ede, with a response table in `docs/reviews/ziurs-research-v3/response.md`
  (including what was not done). Found along the way: ZZDej references to deleted or renumbered
  provisions (`evidence/structural-integrity.md`). A fourth review is the owner's decision.
- Done after the v3 response (1 December 2026): a systematic check of ZIURS's amending instructions
  and of references to what it deletes or renumbers (`tools/check-amending-instructions.mjs`, shared
  reader `../../tools/pisrs-structure.mjs`). It found three more reference defects: ZPIZ-2 202(8),
  ZDOsk-1 56(10) and ZZDej 88(1) point 11. ZZDej 88(1) point 11 is confirmed against the ZZDej-N text the
  National Assembly sent to the Gazette (`dz-1917ix-zzdejn-ul`, found through DZ open data PZ9.XML);
  the Gazette page itself is not seen (PISRS served the wrong issue; uradni-list.si fails TLS here).
  A further search for an estimate of article 31 on ZZZS spending (1 December 2026) found none. Next place
  to look: the ZZZS financial plan for 2027 and its assembly materials, not yet adopted; press reports
  (not captured) say the assembly will take it up after the referendum. ZUJF (2012) is recorded as the domestic
  precedent for 119.a (`evidence/zujf-precedent.md`): U-I-146/12, severance expressly provided then and
  not now. Q-132 and the transfer of U-I-146/12 to the private sector remain legal questions for
  experts. ZUPPJS17 (2016) added to the precedent. A fresh-context adversarial review of these additions
  (`evidence/reviews/2026-12-01-adversarial-review.md`) corrected the 202 ZPIZ-2 item (115.a(3) carries
  the restriction), the origin of the 29.a/29.c defect (committee renumbering), and the account of
  U-I-146/12 (6:3 vote, two-month delay and special severance). Still open as before: 4za.si, three
  dependency records, the referendum result. The three U-I-146/12 dissents were captured and summarised
  later the same day; the decision does not assess ILO C158 or Article 24 of the revised Social Charter
  separately (`evidence/zujf-precedent.md`). Later on 1 December 2026 the deliverables (report,
  summary, hypothesis review, alternative architecture, essay) were consolidated with the day's evidence
  and given a fresh-context adversarial review (`evidence/reviews/2026-12-01-consolidation-review.md`;
  17 findings, all applied); no hypothesis verdict changed. Independent review of version 4 (candidate
  59ae89c) prepared in `docs/reviews/ziurs-research-v4/` (brief and identical prompt for Codex and Gemini;
  each writes only to its own subfolder). The owner chose one review: only Codex reviewed v4 (no P1, 8 new
  findings, all held, N7 in part), corrected in commits 214d71c to bd6cbef with a response table in
  `docs/reviews/ziurs-research-v4/response.md`. On 2 December 2026 all English abstracts of the 32 living
  documents were checked against their Slovenian text and corrected (`c2a880f`), and the independent
  review of version 5 (candidate c2a880f) was prepared in `docs/reviews/ziurs-research-v5/` (brief and
  identical prompt for Codex and Gemini). The owner first chose both, then one review on 2 December 2026
  (no Gemini quota): only Codex reviewed v5 (no P1, 9 new findings and the rest of v4 N7, all held), corrected in commits
  8711f6a to f4e11e3 with a response table in `docs/reviews/ziurs-research-v5/response.md`; no hypothesis
  verdict changed. Next: the referendum result (6 December). 4za.si became reachable later on 1 December 2026 and was
  captured (SDS named as sponsor; 12 claim rows from its section on the act, one contradicted after review v5; two rows
  from its consultative-referendum section were removed after review v4: `evidence/supporters-material.md`).
- Gaps from `report/hypothesis-review.md` ("Kaj manjka") worked on 2 December 2026: the ESS's own summary
  of 17 April (members agreed to withdraw the item; rules did not cover a members' bill filed before a new
  government); no public IMF assessment after ZIURS found (next mission January 2027); long-term care shortfall
  covered for now by a ZZZS surplus carried into 2027, no lasting source, a legal link to the 2028
  co-payment (150 ZDOsk-1); ZZZS reads the cap as reaching the DO contribution (13.2 million), against
  ZPS and the Government; GZS and Gospodarski krog material (21 claim rows, none contradicted) and one
  economist (Masten); the coalition agreement read in full (13 measure groups: 4 named, 4 as direction,
  5 absent); an energy VAT distribution scenario from Eurostat HBS 2020. The owner then approved adding the
  DZ open data for terms VI-IX (about 78 MB, public): `analysis/intervention-laws.mjs` compares ZIURS with
  28 intervention laws of terms VI-X (only members' bill adopted, only one under the regular procedure,
  only one with a referendum stage; `evidence/timeline.md`). Coalition parties' programmes captured the
  same day (SDS convention summary, NSi tax programme and bill ZDDV-1P, Demokrati economy page): they supply
  most ZIURS measures and their exact parameters; 119.a, the ZZZS recovery claims and the energy VAT option
  have no programme source (`evidence/coalition-agreement.md`). SLS has no 2026 programme on its site and the
  FOKUS programme page names no ZIURS measure. Not done: breadth (acts amended) is not in the open data,
  PISRS derivations would have to stay private and uradni-list.si fails TLS here; microdata for the other
  measures. What remains depends on outside events: the referendum (6 December), the ZZZS 2027 financial
  plan and the Government decision under 150 ZDOsk-1, the IMF mission (January 2027).
- RTV referendum archive reviewed on 2 December 2026 (73 articles besides the chats): nine captured (budget
  revision announced if the act stands; retailers' pass-through pledge, a draft price decree and the Croatian
  consumer centre's contrary view; Avbelj and Kukavica on what rejection means for tax provisions; doctors'
  organisations; a tax adviser on lump-sum filers; both sides on recovery claims). One article led to
  U-I-181/16 (2018, unanimous): the previous ZZVZZ and 191 ZPIZ-2 recovery rules are constitutional; ZIURS
  narrows ZZVZZ only, so ZZZS and ZPIZ would differ (`evidence/government-objections.md`, `Q-REGRES-USTAVA`,
  a legal question for experts). The rest repeat positions already registered from primary material.
  Later the same day: VAT pass-through evidence (Croatian Tax Administration survey of the 2022 food cut,
  via the Internet Archive; IMF WP 15/214, about 30 % for reduced rates; CESifo WP 12922 on Germany 2020,
  saved through the owner's browser) leaves full pass-through as the reference assumption, on mixed
  evidence (`evidence/distribution.md`; first written as an upper bound, corrected after review v6);
  the Fiscal Council president says its dynamic result is close to the ministry's 647 million but reached
  only after a year or two; economists Damijan and Mrak added (`evidence/stakeholder-positions.md`).
  Then all READMEs and English abstracts were checked again (three fresh-context agents; 37 abstract
  discrepancies corrected) and the independent review of version 6 (candidate b386bb4) was prepared in
  `docs/reviews/ziurs-research-v6/` (brief and identical prompt for any reviewer; the owner chose Codex
  only on 2 December 2026; it writes only to `docs/reviews/ziurs-research-v6/codex/`). Codex reviewed v6
  (no P1, 3 P2 and 4 P3 findings, all held; the v5 corrections held), corrected in commits fc150c8 to
  f2ce8fb with a response table in `docs/reviews/ziurs-research-v6/response.md`; no hypothesis verdict
  changed. U-I-181/16 and the ZZZS/ZPIZ comparison were then added to `model/government-inquiry.json`
  (60 answer claims, `P-REGRES-RAZLIKA` as an analyst inference, `Q-REGRES-USTAVA` open).
  On 3 December 2026 a consultant's LinkedIn analysis (Verbič) was captured as browser screenshots and its
  28 factual claims checked by the campaign rules in `evidence/commentary-claims.csv` (6 supported, 14
  partly, 4 contradicted, 4 not addressed after the ZPIZ figures; `evidence/stakeholder-positions.md`).
  The same day an MMC explainer brought ZPIZ's pension-fund estimates and led to U-I-16/21 (2021), which
  annulled dismissal without a valid reason of workers meeting pension conditions and distinguished
  termination by law (`evidence/zujf-precedent.md`); three campaign rows on earlier rulings were recoded.
  An MMC piece with economists Jaklič and Masten on the VAT cuts was added, with Eurostat's 2025 food price
  levels for Slovenia and its neighbours (`evidence/distribution.md`). Neighbours' food VAT rates were then
  captured from the Commission's TEDB (`analysis/neighbour-food-vat.mjs`): every neighbour has a lower rate
  for part of the ZIURS list, none for all of it; eight campaign rows on neighbours' rates were recoded (two
  supported, six partly).
  Campaign claims on Croatia's 2022 cut and foreign pass-through were then re-checked against the Croatian
  survey, the IMF and CESifo papers (both sides by the same rules; `evidence/campaign-claims.md`).
  A Delo column by Peter Glavič was added with Eurostat's tax-to-GDP data; its 6 claims are in
  `evidence/commentary-claims.csv`. OECD 2025 contribution schedules then settled how many EU members cap
  contributions (`analysis/eu-ssc-ceilings.mjs`: 14 of the 22 covered, 8 without, Slovenia among them); the five
  members outside the OECD were then classified from TEDB, the Croatian gazette and a Cyprus notice (2026): 18 of
  27 cap at least one contribution in some form, 9 do not (19 and 8 after the Belgian check of 5 December; a 'full ceiling' sub-count was withdrawn after review v7); claims about the count were recoded on both sides (`evidence/cap-study.md`).
  The Commission's MISSOC tables (January 2026, read with the new `../../tools/xlsx.mjs`) then gave the capped
  branches and each ceiling against Eurostat's 2025 average wage (`analysis/eu-ssc-branches.mjs`): six of the 18
  leave health uncapped; main ceilings 0.64 to 8.3 times Eurostat's average wage, median 1.84 for the 16 on that measure (corrected
  after review v7); the ZIURS cap 2.31 on that measure
  (about 3 against the SURS mean).
  An MMC report on the National Assembly's 32nd extraordinary session (2 December 2026: a recommendation on
  communication ethics, adopted 57 to 0, and a debate on ZIURS) led to the session transcript; its 309 factual
  claims were checked by the campaign rules (`evidence/dz-debate.md`, `evidence/dz-debate-claims.csv`: 129
  supported, 122 partly (after the Belgian correction of 5 December), 54 not addressed, 4 contradicted, 2 by the coalition and Government, 2 by the opposition (127/125/54/3, 2 and 1, after the partly/contradicted rule was sharpened in review v8),
  after review v7; a blind sample of 45 agreed on 41).
  The documents changed since the v6 candidate were then checked again by two fresh-context agents (25
  discrepancies corrected) and the independent review of version 7 (candidate 86e6ad5) was prepared in
  `docs/reviews/ziurs-research-v7/` (brief and identical prompt for any reviewer; the owner chose Codex only
  on 3 December 2026; it writes only to `docs/reviews/ziurs-research-v7/codex/`). Codex reviewed v7 (no P1,
  5 P2 and 4 P3 findings, all held; the v6 corrections held), corrected in commits 4fe1b3d to 512fcb2 with a
  response table in `docs/reviews/ziurs-research-v7/response.md`: all OECD schedules classified and the
  'full ceiling' count withdrawn, the Dutch pension ceiling used, the median kept to one wage measure, Spain's
  tax-funded health care recorded, one debate verdict back to partly, two commentary notes corrected, the xlsx
  reader fixed, the OECD sub-licence condition recorded; no hypothesis verdict changed.
  An STA report on 24ur.com (3 December 2026: the prime minister, Golob, Boštjančič, ZSSS and former union
  leaders) was captured and its 13 factual claims checked in `evidence/commentary-claims.csv` (2 supported,
  6 partly, 4 not addressed, 1 contradicted: no union invited to the committee session; the 4.5 % of GDP
  attributed to the Fiscal Council is the Commission's forecast).
  A Delo video debate (Vuk, KSJS; Smrekar, ZDS) was captured; only its lead and a caption are readable without a
  subscription, and their two claims are in `evidence/commentary-claims.csv` (1 supported, 1 not addressed).
  A Delo guest column by Jožko Čuk, former GZS president, on unprepared implementation and the lost practice of
  social dialogue, was captured; its one factual claim (ten acts) is supported (`evidence/stakeholder-positions.md`).
  MMC's live summary of the closing TV debate (3 December 2026, 20:00) was followed until it stopped changing
  (21:00) and captured; its 41 claims are in `evidence/tv-debate-claims.csv` (supporters 21, 2 contradicted;
  opponents 20, none contradicted; `evidence/campaign-claims.md`).
  An MMC explainer of 4 December 2026 on rents and short-term letting (Kerbler, Urban Planning Institute) was
  captured: the lower rental tax first raises landlords' net income, the act sets no minimum lease for the 5 %
  rate, and the short-term letting suspension can work the other way (`evidence/distribution.md`; 4 claim rows in
  `evidence/commentary-claims.csv`). The 2022 rate history was then verified from the captured amending acts
  (ZDoh-2Z, Uradni list RS 39/2022: 27.5 % to 15 % from 2022; ZDoh-2AA, 158/2022: 25 % from 2023; page images) and
  six claim rows on both sides were recoded or annotated; rent trends remain outside the register.
  A 24ur.com explainer (4 December 2026) with worked examples of the measures was captured; its 65 claims are in
  `evidence/commentary-claims.csv` (51 supported, 4 partly, 10 not addressed, none contradicted; the examples'
  arithmetic recomputed from the act's parameters). It reports ZZZS figures not in the register (4.6 million
  claimed and 1.6 million recovered from employers for work injuries last year; gross negligence not recorded),
  noted in `evidence/government-objections.md` as reported, not captured.
- semantic-core re-pinned to 655e82e (PR #3) on 1 December 2026. `P-PRAG-SPREMENJEN` in
  `model/participants-inquiry.json` is now an analyst conclusion (`analyses`, answer qualified
  `ANALYST_INFERENCE`), corrected to say the two thresholds govern different payments;
  `Q-PRAG-PRIMERJAVA` is open because an analyst conclusion cannot close a question. The same treatment
  was given to `P-145A-KMETJE-ODZIV` (government inquiry) on 1 December 2026. See `../../docs/semantic-core-findings.md`.
- The referendum on the act is called for 6 December 2026.
- Follow-up on 4 December: the ZZZS annual report's recovery section (printed pages 77–78,
  checked against page images) does not isolate the employer work-injury figures reported by 24ur;
  its prose and Table 46 give different totals, recorded without reconciliation in
  `evidence/government-objections.md`. The captured agenda schedules discussion of long-term-care
  insurance and preparation of the 2027 financial plan for 16 December; it is not an adopted plan
  (`evidence/participants-objections.md`). Next: the meeting materials and decisions, and the
  narrower recovery data from ZZZS. ZaZakon's HTML and application bundle are now captured locally,
  including its terms and its self-identification as Drustvo Nova smer. Its household chapter now
  adds 14 supported claim rows (198 supporters' rows total): government option and duration,
  eligible foods and full pass-through are explicit. Both static savings tables were recomputed
  (`analysis/zazakon-household-check.mjs`, source-derived output stays local). Other chapters,
  stories and interactive calculators remain unassessed. Private extraction candidates and
  review leads are in `data/local/zazakon-review-notes.md` and `zazakon-claims-draft.csv`;
  these are unjudged drafts, not evidence verdicts. The initial DNS errors were sandbox-related:
  captures succeeded outside it. No hypothesis verdict changed.
- Further on 4 December: captured Dnevnik's recovery report and reuse terms, and the 3 December
  ZZZS board agenda. The further recovery evidence is `ZZZS-REG-2025-COHORT` in the government
  objections register; preserve its source qualification and analytical limit.
  The detailed secondary-source note stays in `data/local/zzzs-recovery-cohorts-note.md`; the public
  entry is brief and attributed. The board agenda is not an adopted 2027 financial plan.
  ZaZakon's rental and pension chapters are now reviewed (24 further rows, 22 supported, one partly,
  one contradicted; total supporters 222). The title confuses percent and percentage points; one
  rental saving has a rounding error. Arithmetic is reproducible with the expanded
  `analysis/zazakon-household-check.mjs`. Remaining ZaZakon work: chapters 3, 5–8, stories, home cards
  and interactive calculators. Use the private extraction only as a draft, check all wording and
  conditions again. No hypothesis verdict changed. Next external sources: ZZZS primary recovery
  breakdown and 2027 plan, Delo calculator, SURS rents, national LT/PL contribution ceilings;
  DVK result only after the 6 December referendum.
- Further detail review on 4 December: ZaZakon chapters 7 and 8 add 11 supported records
  (49 ZaZakon, 233 supporters total). Thirteen numeric rows reproduce the stated assumptions;
  adopted-text page images confirm articles 23, 24 and 45, including the judicial deadline's
  written-response trigger. Gross tourism revenue is not profit or forecast bookings;
  the additional-income table uses contribution bases with the combined-payment condition.
  Employment continuation is conditional, with constitutionality and transitional cases outside
  the table's scope. See `evidence/supporters-material.md`. Remaining chapters: 3, 5 and 6,
  plus stories, home cards and interactive calculators. No hypothesis verdict changed.
- Healthcare detail review on 4 December: chapter 6 adds ten records, nine supported and one
  not addressed (59 ZaZakon, 243 supporters total). Five hypothetical examination-capacity rows
  reproduce their assumptions; shorter waiting times are a separately unestablished hypothesis.
  Consent deadlines and contract provisions were checked against adopted-text page images;
  the weekly limit expressly retains six-month averaging in the register. No hypothesis verdict
  changed. Remaining ZaZakon chapters: 3 and 5, plus stories, home cards and interactive calculators.
- Farming detail review on 4 December: chapter 5 adds 15 records (ten supported, three partly,
  two not addressed; 74 ZaZakon, 258 supporters total). Farm-specific expense/tax rules and the
  conditional tax example are checked. Contribution baselines remain unverified; Q-145A stays
  open, and the site's once-within-24-months wording differs from the statute's once-for-24-months.
  Thirteen arithmetic groups rerun without validating unknown inputs. Prior 24ur attribution notes
  now point to the direct review, with verdicts unchanged. Remaining: chapter 3, stories, home
  cards and interactive calculators; dated FURS/ZZZS contribution schedules. No hypothesis verdict changed.
- Remaining ZaZakon text review completed on 4 December: 89 new records (20 chapter 3,
  13 calculators, 56 home/story/source-note records); total 163 ZaZakon (130 supported,
  14 partly, 4 contradicted, 15 not addressed), 347 supporters overall (213/79/5/50); after review v8 (rule 4 sharpened) 130/17/1/15 and 212/83/2/50.
  All eight chapters, 15 home cards, six story texts, source notes and both calculator
  implementations reviewed statically. FURS establishes dated contribution inputs;
  one earlier side-occupation baseline recoded supported. Q-145A and combined-relief
  implementation stay open. ZPZR-A already replaced the five-year re-entry bar in March,
  subject to its article 5 saving clause; ZIURS late 2026 registration assessed separately.
  Fresh adversarial review narrowed two ambiguous rental headlines and aligned the
  long-term-rental verdict with GZS; see evidence/reviews/2026-12-04-zazakon-review.md.
  Offline checks cover chapter/story tables, calculator boundaries/input parsing,
  contribution components and ten statutory modals. No hypothesis verdict changed.
  Six separately captured MP4s remain unreviewed; story texts are not transcripts.
  Browser execution and privacy/network assurances not audited. Corpus now 384 (165 public,
  219 private); all available bytes verified. Next: audiovisual review where supported,
  Delo calculator, SURS rental evidence, national LT/PL ceiling sources, ZZZS primary recovery
  breakdown and 2027 plan. DVK result only after 6 December; later fiscal/IMF sources when issued.
  Validation: 31 shared tests passed; 163 ZaZakon quotations matched the captured bundle
  (at most 15 words each) and locators were unique; all arithmetic checks passed with the
  documented discrepancies retained. Pin unchanged; REUSE 1091/1091. Source verification:
  384 rows, 383 present matching, one pre-existing non-public file absent, zero problems.
  Privacy scan: 165 public sources, one known statutory-text false positive; no new public
  source bytes in this increment. Evidence commit c6b9d7b pushed; no publication blocker.
- Missing-source batch completed on 4 December: 13 new captures and two unavailable-source
  records; 397 captures (171 public), 399 manifest rows. National LT/PL nominal ceilings
  recorded without changing the harmonised wage comparison. Delo adds 30 commentary records
  (18 supported, 7 partly, 2 contradicted, 3 not addressed): eligibility and arithmetic separated.
  SURS rent series supports four historical temporal claims; no tax-causality inference.
  October/December FS records distinguish baseline, ZIURS scenarios and cash execution;
  reported attribution of the 4.5% forecast to FS remains unconfirmed. Fresh review recorded
  in evidence/reviews/2026-12-04-missing-sources-review.md; no hypothesis verdict changed.
  Validation: 31 shared tests, Delo 704 boundary/8 parser/9 fractional cases, rent derivation,
  pin and diff checks passed; public-export REUSE 1103/1103. Source verification: 396 present
  matching, one pre-existing private file absent, two unavailable records, zero problems.
  Privacy: 171 public captures, one known statutory-text false positive. Commits a240d6f,
  f095626 and 54e687f pushed. Still open: primary ZZZS recovery breakdown/2027 plan,
  unavailable Sodra HTML and Eurostat 2019 follow-up, ZaZakon audiovisual review, referendum
  outcome after 6 December and later fiscal/IMF releases. Next: owner's six RTV links;
  802022 and 801963 already captured and analysed, four others require review.
- Owner's six RTV links completed on 4 December: four new private captures, two existing
  reviews linked without duplication. Added 52 commentary records (15 supported, 7 partly,
  30 not addressed, none contradicted); commentary total 201. Full bodies and exact quotations
  checked; fresh review corrected conditional affordability, repeated ZPIZ attribution,
  interpretation of incidence and ambiguous capital taxation. Two legacy ZSSS exact-share
  rows narrowed to partly under the same evidence standard; campaign summary regenerated.
  New leads: original ministry price-monitoring proposal and implementing instrument,
  exact SURS/ministry beneficiary tables, Razvojnik model, ZPIZ calculation and OZS historical
  demands. These are reported leads, not verified primary data. No hypothesis verdict changed.
  Corpus: 403 records, 401 captures, 171 public/230 private; 400 present matching, one
  pre-existing private file absent, two unavailable rows. Privacy scan unchanged known false
  positive; all 52 new quotes exact and at most 15 words; diff and derivation checks pass.
  Earlier batch's 31 tests, pin check and public-export REUSE 1103/1103 passed. No tool or
  dependency changed in the RTV follow-up. Future-event and primary-source gaps above remain.
- Primary-source follow-up: 13 captures including terms; corpus 416 records, 414 captures
  (171 public, 243 private), two unavailable rows. Added 47 detail records: 22 ZPIZ,
  16 Razvojnik, five ministry, four OZS. Updated 11 commentary rows; four narrowly
  recoded. RTV subset: 17 supported, nine partly, 26 not addressed. No hypothesis changed.
  Model results reproduce, but VAT feedback uses an inconsistent spending base and
  revenue weights; diagnostic only, not a corrected forecast. Original-bill ZPIZ response
  does not validate adopted-law scenarios. Ministry monitoring remains a proposal;
  OZS 2019 is retrospective. Fresh adversarial review retained these limits.
  Validation: 31 shared tests, offline model assertions, pin and diff checks passed;
  public-only REUSE 1105/1105. Sources: 413 present matching, one pre-existing private
  file absent, zero problems. Privacy: 171 public captures, one known statutory-text
  false positive; all new captures private. Commits 6944003 and 3c05f1a pushed.
  Next: exact SURS/ministry beneficiary tables; subsequent ZPIZ analysis requested on
  7 May; ZZZS narrow recovery data and adopted 2027 plan; original OZS 2012/2014 demands;
  binding monitoring instrument and evaluation design. Targeted searches did not obtain
  these documents, which is not evidence of absence. Other ZPIZ archive attachments are
  inventoried, not all substantively reviewed. Six ZaZakon videos, Sodra HTML/Eurostat
  2019 retries, the referendum outcome after 6 December and later fiscal/IMF releases
  remain open. No publication blocker for completed work; this increment does not close
  every outstanding lead.


- 5 December continuation: 460 manifest rows, 457 captures (173 public / 284 private),
  three unavailable records; 456 files present and hash-matching, one pre-existing
  private file absent. New primary detail work: 16 historical DDPSV records (2019/2021,
  not 2026 endorsements), 15 pension-recipient records and 24 count reconciliations,
  two ZPIZ follow-up records, eight DVK/silence records. The June ZPIZ release does not
  close Q-ANALIZA. Historical OZS URL returned 404; not proof no copy exists elsewhere.
- RTV refresh: front and first two archive pages reach already-reviewed December 2
  material. Added 101 claim rows across 13 article versions: 28 supported, 24 partly,
  one contradicted, 48 not addressed. Prior six owner links remain covered. This is
  not a rescan of every older version. analysis/rtv-20261205-check.mjs verifies
  hashes, exact brief quotations, identifiers and selected arithmetic.
- Belgium's ONSS national guidance corrects broad any-cap EU count from 18 to 19,
  with 8 without. Preserve original OECD/MISSOC fields and dates; employer-only scope
  and source-internal formula discrepancies remain explicit. No Belgium value is
  inserted into the historical 16-country ratio calculation.
- Razvojnik selected 2026 articles: 14 pay/cap records, 24 fiscal/productivity records,
  30 housing/migration/income records. Fiscal checks identify a 2027 balance mismatch
  and 2030 prose/table difference, not a corrected forecast. Bounded fresh review
  recorded in evidence/reviews/2026-12-04-missing-sources-review.md.
- Requested LinkedIn article captured in full with terms; 16 records distinguish
  published positions, numerical claims, scenarios and forecasts. No reader comments
  used. Its approximate cap cost matches the previously reconstructed Razvojnik
  scenario, not an observed loss or proof of future revenue recovery.
- Next primary work: obtain the specific healthcare judgment cited by RTV; seek ZPIZ's
  separate cap analysis; align original productivity/cost series; trace housing,
  skilled-migration and FURS income tables; check IMD originals, the startup-share
  source and the expenditure-series denominator. Earlier Razvojnik simulator and
  household net-payer articles remain candidates. No full annual-archive or EU27
  payroll-formula validation claimed; December 6 outcomes remain future observations.


- Further primary follow-up on 5 December: original U-I-79/25 decision of 18 June captured, with 24 detail records in evidence/healthcare-surplus-judgment.md. RTV 802095 June holding now supported: current 101-row refresh totals 29 supported, 24 partly, one contradicted, 47 not addressed (earlier totals above are historical). Paragraph 37 preserves other justified arrangements; no finding that repeal is automatically unconstitutional. Metadata summary conflates subjects; use dated operative text. Refresh us-u-i-106-26-20261205 is the existing July referendum decision, not a separate surplus judgment; capture-title correction recorded in the evidence.
- Requested Delo Breznik/Panic article fully read from returned embedded article body: 25 commentary records, plus seven primary MVI records. 2025 figures 2534/3611 are reported total/extrapolation, not a confidence interval. New 2026 PDF table 4098 conflicts with prose 4362; both page images checked, clarification remains with MVI. No causal effect of ZIURS inferred. Original housing 2025 survey, ZZZS access figures and precarity-definition allegation remain open; teacher-source identification is closed but latest total is unresolved.
- Current corpus 465 records/462 captures, 175 public/287 private; 461 present matching, one pre-existing private file absent, three unavailable records. Other primary leads above remain open; this is a bounded increment, not closure of the complete research agenda.

- Primarne statistične vrzeli, 5. december: 56 novih atomskih zapisov v housing-needs-primary,
  migrant-education-primary, imd-primary-check, income-tax-primary in ahk-investment-primary.
  Potrjeni so pripis stanovanjskih potreb nad 20.000, skupni rang IMD, zaokrožitve FURS
  in objavljeni deleži AHK. CReAM meri državo rojstva, ne državljanstva; izbor držav ni EU27.
  AHK destinacije pripadajo drugemu filtriranemu vprašanju. Noben vzročni učinek ZIURS
  ni s tem potrjen. Eurostat 2019 je pridobljen; dva dodatna zapisa v distribution.md
  omejujeta sklep na stanje spremljanja 2018. Sveži pregled v
  evidence/reviews/2026-12-05-primary-gaps-review.md je pred objavo popravil predznake
  stanovanjskih stopenj in odstranil zasebne tabelne prepise iz javne kode. Skripta
  tabele zdaj pridobita brez omrežja iz hash-preverjenih PDF; ponovitvi identični.
  Zajemni commit dc085dc: 483 zapisov/480 zajemov, 179 javnih/301 zasebnih;
 479 datotek prisotnih in pravilnih, ena predhodna zasebna odsotna, tri zgodovinsko
  neuspešna pridobivanja. Preverba 31 testov in pin uspešna. Še odprto: posamični
  IMD 68, AHK primerljivost let, občinske metode, mikrodistribucije in vzroki;
  proračunski, računovodski in startup vir se pregledujejo v naslednjem koraku.

- Nadaljevanje 5. decembra: proračunski, računovodski in startup pregled so končani
  v omejenem obsegu svojih zapisov. Dodani so zzzs-budget-followup (tudi ločena
  realizacija OZZ/OZDO), healthcare-accounting-primary, zzzs-access-recovery-primary,
  startup-primary-scope, linkedin-primary-calculations in oecd-housing-primary.
  Ministrski predlog zapre izvor in datum zdravniških številk, ne imenovalca ali
  odsotnosti vsake oskrbe. U-I-79/25 računovodska pravila so pridobljena; dejanski
  stroški in presežki posameznih izvajalcev ostajajo neizmerjeni.
- Neposredni Eurostat ponovi slovensko izobrazbeno vrstico in odkrije napačno
  navedbo kode v CReAM. Širša primerjava zajame 26 članic; Malta manjka.
  OECD sodni časi so umeščeni v Slovenijo, ne mednarodno povprečje; leto in sodna
  populacija ostajata neznana. SURS potrdi zgornjo mejo registrske nenaseljenosti,
  Renerjev prvotni PDF pa izvor ocene in scenarija, ne aktivabilnosti fonda.
- Izračuni preverijo pogojni mejni neto, nominalne izdatke, salde blagajn,
  izobrazbene razlike in stanovanjski scenarij. Razvojnikova navedena dokončanja
  in fond ne dajo 1,5 %; standardni rentni konvenciji ne ponovita objavljenih
  naložbenih zneskov, vplačila pa presežejo opisano omejitev INR. To niso
  nadomestne napovedi ali celovita validacija modelov.
- Preostale ciljne vrzeli: ločena analiza scenarijev ZPIZ po zahtevi 7. maja;
  sprejeti finančni načrt ZZZS 2027, soglasje in konkretno nadomestilo izpada;
  delodajalska kohorta regresov; IMD vrstica 3.2.23; svetovni imenovalec startupov;
  prvotni knjižici OZS 2012/2014; AHK primerljivost let in imenovalci postavk;
  metode stanovanjskih ocen in mikropodatki; MVI notranji razkorak 2026;
  pravna razrešitev Q-145A in prihodnja realizacija. Iskanje po objavah in
  dostopnih indeksih teh vrzeli ni zaprlo; ponavljanje istih iskanj ni dokaz.
  Za številčne notranje razlike so potrebni izvorni podatki ali pojasnila
  izdajateljev, ne odločitev lastnika. Nihče ni bil kontaktiran.
- Širši letni arhiv Razvojnika, celotne državne formule EU27 in vsebinsko poslušanje
  šestih kampanjskih videov niso potrjeni kot opravljeni; niso podlaga novih sklepov.
  Referendumski izid 6. decembra je še prihodnja informacija. Končni raziskovalni
  izdelki ostajajo delovno gradivo, pripravljeno za nadaljnjo neodvisno presojo.
- Trenutni korpus: 500 zapisov, 497 zajemov, 184 javnih in 313 zasebnih;
  496 prisotnih hash-preverjenih datotek, ena stara zasebna odsotna, tri zgodovinsko
  neuspešna pridobivanja. Stari DS URL vrne spremenjeno vsebino; hash ni zamenjan.

- Nadaljevanje primarne preverbe 5. decembra: šest dodatnih zasebnih zajemov; 506 manifestnih vrstic, 503 zajemi (184 javnih / 319 zasebnih), 502 datoteki prisotni in hash-pravilni, ena predhodna zasebna odsotna, tri zgodovinsko neuspešna pridobivanja. IMD-10 zapre objavljeni rang 3.2.23; pokritost odgovorov ostane odprta. AHK-08–11 pridobijo vzorec, termin in besedilo vprašanja 2025, ne panela ali imenovalcev postavk. Šest novih atomskih zapisov. Poročilo, povzetek in pregled hipotez vključujejo primarne stanovanjske, fiskalne, zdravstvene in poslovne ugotovitve; kategorije hipotez nespremenjene. Stare navedbe o splošni TLS nedostopnosti Uradnega lista niso več trenutna ovira. Preostale ciljne vrzeli zgoraj ostanejo, razen pridobljenega ranga IMD.

- Nadaljnji pregled 5. decembra: 23 novih zajemov in štirje zapisi neuspešnih poizvedb; skupaj 533 vrstic, 526 zajemov, 193 javnih in 333 zasebnih, 525 prisotnih hash-pravilnih datotek ter ena predhodna zasebna odsotna. Sedem neuspešnih zapisov je zgodovinskih; nekateri imajo uspešen ločen ponovni zajem. Dodanih 60 podrobnih zapisov (TAXC/OECDPT, STF, ZLI, DDP, TRP). U-I-158/24, ločeno mnenje in OECD razmejijo stabilnost, prehode in dopustnost od učinkovitosti. ZZZS pojasni napovedane zamike OZZ, ne OZDO. Eurostat popravi digitalni rang na 25., potrdi nizko prikrajšanost in šibkejši relativni položaj starejših; IKT primerjava s prvotnim člankom ni ponovljena v trenutnem zajemu. OECD in Eurobarometer podpreta opis nezaupanja, ne vzročnosti. Poročilo, povzetek in hipoteze posodobljeni; kategorije nespremenjene.
- Odprto po tem pregledu: originalni odgovori FURS o uporabi spodbud, vizualna preverba ministrskega registra DOCX (manjka renderer), IMF priročnik (403), celotni indeks/korelacije zaupanja in prej navedeni institucionalni mikropodatki. Izid referenduma in decembrska realizacija plačil sta prihodnja. Noben naslovnik ni kontaktiran; ni pregleda vseh strani novih publikacij.

- Zaključek nadaljnje preverbe 5. decembra: Eurobarometrov indeks in EU korelacije so ponovljeni (TRP10–15). Belgija je v IMD; popravljen izbor je 26 članic in SI 20., opisne korelacije se skoraj ne spremenijo. OECD primerjava in povprečja trdih/anketnih rangov niso reproducirani. Poznejši RTV arhiv nima novih ID med dvajsetimi prikazanimi članki. Bibliografsko najdeni izvirni URL OZS 2014 vrne 404. Stanje: 535 manifestnih vrstic, 527 zajemov (193 javnih / 334 zasebnih), 526 prisotnih pravilnih datotek, ena stara zasebna odsotna, osem zgodovinsko neuspešnih poizvedb. Preostale odločilne vrzeli zahtevajo neobjavljene administrativne podatke, razlago prava, dostop do izvirnikov ali prihodnjo realizacijo; širši metodološki pregledi niso predstavljeni kot opravljeni.

- Širši pregled 5. decembra: 551 manifestnih vrstic, 543 zajemov (196 javnih / 347 zasebnih), 542 prisotnih pravilnih datotek, ena stara zasebna odsotna, osem zgodovinskih neuspešnih poizvedb. Popis javnega letnega endpointa Razvojnika zaključen: 91 objav, telesa zajeta, izbrane relevantne trditve podrobno preverjene; to ni pregled vseh trditev arhiva. OECD presek in povprečja rangov IMD so zdaj reproducirani, stare oznake nedokončanosti teh opisnih računov so presežene. Dodani MPH01–18, IR-ARC-01–26 in TRP16–21; SURS/Eurostat, ZZZS, SZ-1 ter EUROGRADUATE dopolnijo primarno osnovo. Poročilo, povzetek in hipoteze posodobljeni, kategorije nespremenjene.
- Meje širšega pregleda: objavljeni PDF plač ne vsebuje izvedbene kode za neodvisno reprodukcijo vseh državnih formul EU27; šest videov nima preverjenega vsebinskega prepisa; ministrski DOCX še brez vizualne potrditve; GLO izvirnik vrne zaščitno stran, ne dokumenta. Vzročni odzivi, mikropodatki in prihodnji uradni izidi ostanejo odprti. Popis arhiva in računi ne odpravijo teh omejitev.

- Omejena dodatna preverba širine: OMB01–04 primerjajo primarna uvodna seznama ZUJF in ZIURS (39 proti desetim aktom); to je protiprimer številčni neprecedenčnosti, ne celotni popis ali mera kompleksnosti. Revijalni izvirnik gospodinjske študije na Wiley vrne 403. Sedaj 552 vrstic, 543 zajemov, 542 prisotnih pravilnih datotek, ena stara zasebna odsotna, devet zgodovinsko neuspešnih poizvedb; razdelitev javno/zasebno nespremenjena.

- Celotna primerjava širine, 6. december: 22 sprejetih besedil interventnih zakonov mandatov VI–IX zajetih (javno, `dz-adopted-*`; commit 2c81f91), `analysis/omnibus-breadth.mjs` meri vseh 23 enako (členi, navedeni predpisi, novelirani in stalni novelirani akti, novelirni členi, »ne glede na«). Zaznava noveliranih aktov se ujema s seznami v 1. členu (ZUJF +1, preverjeno na sliki) in z ročnim štetjem sedmih zakonov. ZIURS: po dolžini v zgornji polovici (63 členov, 8.), po odstopih v sredini, po trajnem spreminjanju stalnih zakonov drugi (9, za ZUJF 38; 37 novelirnih členov). Svež nasprotni pregled (`evidence/reviews/2026-12-06-breadth-review.md`) brez napačnih številk, osem ugotovitev sprejetih; sklep popravljen iz »izenačen drugi« v »drugi za ZUJF po trajnih spremembah«. OMB05–OMB11 v `evidence/timeline.md`; poročilo, povzetek, pregled hipotez in esej posodobljeni; kategorije hipotez nespremenjene. Odprto: omnibus zakoni z drugačnim naslovom, mera heterogenosti in odvisnosti. Referendumski izid po 19. uri 6. decembra.

- Razširjena primerjava, raznorodnost in vezi, 6. december: izbor 83 zakonov (`analysis/omnibus-laws.mjs`: naslov z »ukrep/interventn/uravnote/izvrševanju proračun«, »določenih zakonov« in ročna trojica ZDeb, ZFRO, ZORZFS; povzetek tudi brez nje), 60 novih javnih zajemov (66b0a80 in ta commit). `analysis/omnibus-breadth.mjs` doda področja politik (ročna tabela `analysis/policy-fields.csv`), efektivno število področij novelirnih členov in besedilni delež veznih členov (lastno besedilo, z vstavljenim besedilom, nenovelirni členi). ZIURS: sedmi po trajno spremenjenih stalnih zakonih (9), četrti po razpršenosti (3,09), pod mediano po zapisanih vezeh (4/58, 7/58). OMB17 popravi OMB10–OMB11: nekrizni vladni zakoni po rednem postopku (ZdZPVHVVR, ZFRO, ZDeb) so bili podobno široki. Svež pregled v dveh krogih (`evidence/reviews/2026-12-06-heterogeneity-review.md`): osnutek »najnižji delež vezi« ni bil objavljen; natančnost vezi na vzorcu 9 pravih, 14 robnih, 2 lažni od 25. Kategorije hipotez nespremenjene. Odprto: popis vseh zakonov (odločitev lastnika o obsegu, nekaj sto PDF), mera enotnosti namena, skupni viri financiranja. Izid referenduma po 19. uri.

- Popis vseh sprejetih zakonov, 6. december (odločitev lastnika `prompts/2026-12-06-full-census-adopted-laws.md`): 1.395 zakonov mandatov VI–X, katerih besedilo je DZ poslal DS (brez 210 ratifikacij); 1.312 besedil v `sources/local/`, vrstice manifesta javne (commit 2576d61 in ta). `analysis/law-census.mjs`, `analysis/omnibus-breadth.mjs --census` (izhodi `data/derived/census-*`). Vsaj dva druga stalna zakona spremeni 66 zakonov, vsaj pet 22, vsaj devet 10 (devet vladnih in ZIURS; šest po rednem postopku). Poslanski z vsaj petimi le ZUPŠ, ZUPŠ-1 in ZIURS. ZIURS deseti po širini, šesti od 856 po razpršenosti. DVK: ZDPIDU, ZPPKŽ in ZPPre-B zavrnjeni na referendumu (OMB22); izid ZV-1G ni zajet. Svež pregled v dveh krogih (`evidence/reviews/2026-12-06-census-review.md`): popravljeni seznami »se:«, narekovaji, ključi, populacija; po popravkih 18/20 natančno. Kategorije hipotez nespremenjene. Odprto: delne razveljavitve, enotnost namena, izid ZV-1G (Uradni list RS 143/2021). Izid referenduma o ZIURS po 19. uri.
- Independent review of version 8 (candidate 5e63be5) prepared in `docs/reviews/ziurs-research-v8/` on
  6 December 2026 (brief and identical prompt for any reviewer; each writes only to its own subfolder). Before
  the candidate, two fresh-context agents checked the abstracts, READMEs and status lines changed since v7
  (35 discrepancies, 34 corrected) and the rights rows of the four DVK pages were added. Which reviewers run
  it is the owner's decision. The owner chose Claude Fable only on 6 December 2026 (quotas); it writes only to
  `docs/reviews/ziurs-research-v8/fable/`.
- Claude Fable reviewed v8 (no reviewer besides it; recommendation: require corrections; the v7 corrections held; one P1,
  four P2 and seven P3 findings, all held, two in part). Corrected in commits 1d17385, d7b14d7 and 2601ded with a response
  table in `docs/reviews/ziurs-research-v8/response.md`. The census missed four adopted laws whose files moved to the next
  term's export (1,399 now); ZZNSPP (2022, voters' initiative) amends 11 other standing acts, so ZIURS is 11th and the only
  members' bill, not the only non-Government law, among the eleven with nine or more. Rule 4 on partly/contradicted
  sharpened: contradicted on campaign pages 2 v 2, debate 2 v 1. No hypothesis verdict changed. Open: terms of several
  class 3 sources, a single vocabulary of record kinds, partial repeals (upper bound only), U-I-371/22 on ZZNSPP; the chat
  nicknames remain in earlier git history: the owner decided to leave history as is (`prompts/2026-12-06-chat-nicknames-history.md`).
- Referendum night, 6 December 2026: DVK's provisional results (začasni izidi) captured from its results application
  (`dvk-referendum-ziurs-results-2210`, refresh 22:10, 99.96 % of ballots counted, `is_final` false; the site is behind a
  Cloudflare browser check, bytes taken in a browser and checked by sha256). They had not changed by 00:00 on 7 December.
  On 7 December 2026 the owner decided that these provisional results are the result to record
  (`prompts/2026-12-07-referendum-provisional-result.md`; in the owner's words 100 % follows in a week or ten days; what the remainder consists of is not verified).
  `analysis/referendum-result.mjs` derives the figures (`data/derived/referendum-result.csv`); timeline VOTE-RES-01 to 03:
  343,544 for, 488,395 against (58.71 % of valid votes, 28.77 % of all voters, above the one-fifth quorum), turnout
  49.15 %, so ZIURS is rejected on these figures. README, report, summary, hypothesis review, essay and the evidence and
  sources READMEs updated; no hypothesis verdict changed. DVK's final report and the Gazette publication are not captured
  and need not be awaited.
- Referendum coverage, 7 December 2026 (owner's links): RTV's result report and its four related items, Delo's report and
  24ur's live coverage captured privately (corpus 1,963 rows, 1,954 captures, 283 public). 43 factual claims in
  `evidence/commentary-claims.csv` (11 supported, 19 partly, 1 contradicted, 12 not addressed; commentary total 345),
  checked by `analysis/referendum-coverage-check.mjs`; `analysis/referendum-result.mjs` now also writes results by
  electoral unit and district turnout extremes (`data/derived/referendum-units.csv`). Outlets' quorum thresholds differ
  (339,525 on the register alone; 339,750 unexplained); the outcome does not. Timeline: section after VOTE-RES. Not
  captured: DVK's organiser register (58), signature count, October 2026 turnout, the final result.

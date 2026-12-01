# Adversarial review: reference defects and the ZUJF precedent, state 1 December 2026

Scope: the findings added on 1 December 2026 after the response to independent review v3:
- the systematic check of amending instructions (`tools/check-amending-instructions.mjs`, its two
  derived tables, and `evidence/structural-integrity.md`);
- the ZUJF and ZUPPJS17 precedent for article 119.a ZDR-1 (`evidence/zujf-precedent.md`);
- the passages added to `report/report.md`.

Reviewer: an AI agent in a fresh context, instructed to look for contrary evidence, false positives,
misses and lost uncertainty, at commit `b8974ca`. It changed nothing and used no network. Below is a
summary of its report with the research's response. Every point was checked against the sources
before anything was changed.

Paths are relative to the case-study directory.

## Findings and response

| # | finding | check | response |
| --- | --- | --- | --- |
| A1 | The open question on 202(8) ZPIZ-2 is answered in the act: the new 115.a(3) excludes the 100 % payment while the conditions are met only with added service. "40 years without purchase" holds only for 27(4). | holds (adopted text, p. 8; `change-manifest.csv`, row 19) | Corrected in `structural-integrity.md` and change-manifest row 16. The defect stays, but its practical effect is small, and the report says so. |
| A2 | ZPS and the Government warned about the reference to the deleted point 7, not about renumbering. The renumbering was added by the committee. In 29.a it leaves only a dangling "11"; in 29.c it changes which conditions apply. | holds (ZPS p. 20; Government p. 40; bill p. 41 and amended bill p. 18, both checked on the page images) | Attribution, origin and effect per article corrected in `structural-integrity.md`. |
| A3 | The account of U-I-146/12 leaves out the 6 : 3 vote, the three dissents, and the reasoning on legitimate expectations: a two-month delay (pt 93) and the special severance (pt 94). Those are exactly where 119.a differs. | holds (pp. 34, 37) | Added to `zujf-precedent.md` and the report. The report no longer says the court found ZUJF "consistent"; it says the court found no inconsistency. The clarity point (pt 23) and the declaratory-decision point (pt 25) were not adopted, because their bearing on 119.a is a judgement call. The comparison table now shows that ZUJF also ended contracts by law, with a two-month delay and no immediate end. |
| A4 | "Public and private sectors are not comparable" answered an equal-treatment complaint and does not justify age discrimination. The accepted aims were age structure and avoiding disputes about fitness to work, not cutting the wage bill. Page locators were wrong. | holds (pts 51–55, pp. 22–23; pts 82–86, pp. 31–32) | Corrected in `zujf-precedent.md` (abstract and register) and in the report. |
| B5 | Calling the 202(8) defect "confirmed in official texts" rests on UPB18 and ZPIZ-2O; the amendments in between were seen only in the unofficial consolidation. | holds | The label now says exactly what was checked where. |
| B6 | The comparison omits that 119.a ends the contract on the day, lets the worker propose continuation (with the employer's silence counting as consent), and has a one-year transitional period in article 56 ZIURS. | holds | Added to the conclusions in `zujf-precedent.md`. |
| B7 | The Ombudsman also invoked ILO C158 and Article 24 of the European Social Charter (p. 3); whether the court ruled on them was not checked. | holds as a gap | Recorded in `zujf-precedent.md` as not checked; checked later the same day: the decision lists the revised Charter only among anti-discrimination instruments (pt 28, p. 13), does not mention C158 again, and assesses neither separately. |
| B8 | The report's list presents the 88 ZZDej item as a defect; the register calls it a possible defect. | holds | The report list now marks it as possible and notes the small effect of the 202 item. |
| C9–C12 | Gaps in the checker: whole replacements (53.b, 53.c), references to points of renumbered paragraphs, deleted indents, relative references. The reviewer searched each by hand and found no hidden defect. | accepted | Written into the script's header as limits. |

What the reviewer found to hold is listed in its report. It includes: the ZPZR, ZZDej 5, 51.a, 53.e, 83.a, 88
and ZDOsk-1 56 findings; all page locators tested; the counts in the derived tables; the ZUJF and
ZUPPJS17 texts; U-I-146/12's operative part; and the court quotations and their ECLIs. The checker
reproduced its outputs byte for byte.

## Not done

- The three dissenting opinions to U-I-146/12 were not captured at the time of the review. They were
  captured and summarised later the same day (`zujf-precedent.md`).
- The court's treatment of ILO C158 and the European Social Charter was checked later the same day (B7).
- The official text of ZZDej-N (Gazette 32/2025) was not checked at the time of the review. Later the same
  day the text the National Assembly sent to the Gazette was captured (`dz-1917ix-zzdejn-ul`); it
  confirms the 88 ZZDej item, which is now a confirmed defect.

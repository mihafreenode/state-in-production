# Adversarial review: slovenia-ziurs-2026 evidence, state 30 November 2026

Reviewer stance: sceptical economist, constitutional lawyer, and architect of production systems.
Scope: the evidence files the brief names, plus the sources they cite. Paths are relative to
`case-studies/slovenia-ziurs-2026/` (CS). Nothing in the repository was changed. No network was used.
Where this review relies on what the reviewer knows rather than on a captured source, it says
"lead" and names a source to verify against (root AGENTS.md, rule 6).

---

## (A) Consequential problems

### A1. The cap is assessed without the existing maximum pension base, which is already in a captured source (HIGH)

- **Claim and location.**
  - `evidence/cap-study.md:33-34`: "Učinek na pravice iz zavarovanj (pokojninska osnova) še ni analiziran."
  - The same question is left open at `cap-study.md:105` and as `Q-KAPICA` in `evidence/amendment-tracing.md` ("Kje nastane neskladje med omejeno osnovo za prispevke in osnovo za pravice?").
  - The framing that the cap weakens solidarity and is regressive, which the unions and the Government advance, enters through `stakeholder-positions.md:33-34` and `government-objections.md:48`. No counter-fact is recorded beside it.
- **Problem.** The Government's opinion, already captured, states the key legal fact. ZPIZ-2 has a **maximum pension base of EUR 5,159.12** (from 1 March 2026). Above it, contributions buy no further pension rights. The 7,500 EUR contribution cap sits above that ceiling. So for pensions:
  - The cap almost certainly does not reduce anyone's pension rights.
  - What it removes is the part of contributions that is, economically, a tax without any return.

  This is the core of the proposers' strongest argument: Slovenia levies uncapped contributions while benefits are capped. The Government makes the same point but calls it "visoka stopnja solidarnosti". Both readings rest on the same fact, and the case study records neither. The open question is therefore partly answered already.
- **Evidence.** `sources/files/dz-15x-59cf07104085-2.pdf`, p. 18 (checked on the page image): "Veljavni pokojninski sistem zavarovanja pozna najnižjo … in najvišjo (od 1. marca 2026 dalje 5.159,12 evrov) pokojninsko osnovo, pri čemer slednja pomeni omejena socialna upravičenja (nižje pokojnine), ki so nižja od zneska, ki ga posameznik z visoko plačo … vplača".
- **Suggested correction.**
  - Add a register entry for the maximum pension base. Kind: verified fact, citing the Government's opinion p. 18 and, better, the official consolidated ZPIZ-2 already captured (`pisrs-zpiz2-npb-400298307`).
  - Rewrite the "rights" paragraph of `cap-study.md`. For pensions, the cap does not reduce rights above the existing pension-base ceiling. Check whether health (sick-pay compensation ceiling), unemployment and parental benefits have their own maxima. That check is a lead: verify against ZZVZZ, ZUTD and ZSDP-1.
  - State both readings of the same fact: solidarity, as the Government reads it, and a pure tax wedge, as the proposers read it.

### A2. "Most of the direct benefit goes to managers and doctors" is not supported by the data used (HIGH)

- **Claim and location.** `evidence/cap-study.md:95-97`: "Večino neposredne koristi po številu oseb dobijo skupine, v katerih je nad pragom velik delež: vodstvo in zdravniki." It is labelled an own conclusion "to be verified", but it is stated as a result.
- **Problem.** The analysis uses only within-group percentiles. Which groups supply most beneficiaries depends on **group size × share above the threshold**. A small share of a large group can outnumber a large share of a small one. The numbers show why this matters:
  - "Strokovnjaki" (major group 2, the largest skilled group) has its 99th percentile at EUR 9,847 above the threshold (`data/derived/cap-occupations.csv`, code 2). Up to about 10 % of a very large group may be above.
  - Doctors (221) and chief executives (1120) are small groups.

  No headcounts were used, so the direction of the comparison cannot be established. Saying "by number of persons" is the step that fails.
- **Suggested correction.** Either remove the sentence, or bound the composition. SURS publishes employee counts by SKP-08; this is a lead, so the exact table must be found. With N_g and the bracket [l_g, u_g] of the share above the threshold, an interval for each group's count of beneficiaries follows, and it can be compared with the Fiscal Council's 13,000 and 22,000 and the 1.34 % overall. Until then, the conclusion is "unknown; the data give within-group shares only".

### A3. The dependency analysis reaches "no legal dependency between clusters" by construction and on partial coverage (HIGH)

- **Claim and location.**
  - `evidence/dependencies.md:15-19`: "Between clusters there is no legal dependency … Each cluster could, on this reading, have been a separate act".
  - The same claim is repeated as established in `evidence/engineering-principles.md:80-82`.
- **Problems.**
  1. **Tautology.** Clusters are defined as the connected components of the legal-dependency graph (`dependencies.md:50`). By definition, no legal edge can join two clusters. Any legal link found would simply have merged them. The substantive claim is therefore not the one in the abstract. It is that the reviewers did not find legal links that would merge clusters, which is a claim about how hard and how widely they looked.
  2. **Coverage.** The "independent review" examined 30 article pairs (`dependencies.md:42`, `evidence/dependency-review.csv`, 30 rows). Fourteen clusters give 91 cluster pairs, and several reviewed rows are within-cluster (for example 24–19, 53–56). The file does not say who chose the 30 pairs, or on what basis. The drafting judgments came from three agents, each covering only its own set of acts (`change-manifest.md:33`). The reviewer was another agent, not a lawyer. Lines 23-24 admit that a lawyer might see more, but the abstract's lead sentence does not carry that caveat.
  3. **External dependencies are excluded by design.** The graph has edges only between ZIURS articles. The strongest legal-dependency objections in the file are dependencies on statutes ZIURS did not amend:
     - The Legislative Service says the cap "zahteva usklajene spremembe vseh zakonov o socialnih zavarovanjih" (`amendment-tracing.md`, ZPS p. 9).
     - The Government says the cap "ni ustrezno povezan z ureditvijo … sistemov socialnih zavarovanj" (`dz-15x-59cf07104085-2`, p. 18).

     A cluster can be "separable from the other clusters" and still not be self-contained. That is the relevant engineering notion: an incomplete change set with dependencies on unchanged modules.
  4. **Narrow "confirm-absent" reasoning.** One example is `dependency-review.csv`, row 21→3 (the reduced base and the lump-sum regime). The link is rejected because both paragraphs give 80 % "for revenue up to the annual minimum wage". That holds only in that revenue band, and the pair is not re-examined for revenue above it.
- **Suggested correction.**
  - Restate the finding: "Within the 30 pairs examined, no legal link was found that would merge clusters. Clusters are legally separable from each other on this reading, but several, notably the cap, have unaddressed dependencies on social-insurance statutes outside the act."
  - Record how the 30 pairs were selected.
  - Add a column for external dependencies.
  - Get one human labour or social-security lawyer, or the ZPS opinion read article by article, to check the cross-cluster pairs that were not examined.

### A4. The timeline's "12 days" is the wrong metric, and the account leaves out facts that favour the proposers (MEDIUM)

- **Claim and location.**
  - The timeline abstract, `evidence/timeline.md:3-8`, leads with "Twelve days after it [the general debate], the committee stage and the second and third readings were over."
  - `engineering-principles.md:59-60` repeats "Pregled je trajal 12 dni".
  - `timeline.md:96-98` correctly says no yardstick exists, but the abstract and the engineering file use the number as if it signified shortness.
- **Problems.**
  1. **Compared with what?** No comparator exists: not the Poslovnik deadlines, and not other bills. The open-data export `sources/files/dz-opendata-pz-20261130.xml` (695 POSTOPEK entries, mandate 10) is already captured. It allows a filing-to-adoption comparison with the other regular-procedure bills of the same mandate, at least, and it has not been used.
  2. **The time for expert assessment of the bill was 31 days, not 12.** The bill was public from 10 April. Several stakeholder opinions predate the general debate:
     - ZD Ljubljana, 22 April;
     - KZO, 23 April;
     - ZOS, 28 April;
     - Slovenski razvojni svet, 13 April.

     These are in `stakeholder-positions.csv`. The real bottleneck the file does show is the amendments. They were filed on 6–7 May, six were changed on the morning of 7 May, and the committee met at 9:00 the same day. That leaves hours, not days, to assess the text that was actually adopted. This is a stronger and more precise finding than "12 days", and it is currently buried.
  3. **Omissions that favour the proposers.**
     - The committee report shows almost five hours of debate before the opposition groups announced obstruction (`dz-15x-e49ceb539fc7-1`, p. 4: "Po slabih petih urah razprave so Poslanske skupine Svoboda, SD in Levica Vesna napovedale obstrukcijo"). The timeline abstract reports only the time limits and the rejected hearing. `amendment-tracing.md` mentions the obstruction, but `timeline.md` does not.
     - The Government's opinion arrived on the day of the session. That lateness is the Government's own, since it had the bill from 10 April. The timeline presents it as a constraint on review but does not say whose.
- **Suggested correction.**
  - Lead with the measurable fact: time between the final amendment text and the committee vote.
  - Report the five hours of debate and the obstruction.
  - Keep "12/31 days" as descriptive only, until a comparator from the open data or the Poslovnik deadlines exists.

### A5. The Government is treated as a neutral institutional voice; it was the outgoing caretaker government of the parties opposing the bill (MEDIUM)

- **Claim and location.**
  - `evidence/government-objections.md` (whole file).
  - The "Vlada" column in `fiscal-estimates.md:38-48`.
  - `timeline.md:57` mentions "ministri, ki opravljajo tekoče posle" without drawing any consequence.
- **Problem.** The committee report (p. 2) lists the ministers as acting in a caretaker capacity. The opposition groups that obstructed the session (Svoboda, SD, Levica Vesna) are the parties of that outgoing government. The proposers are the new majority, and the Fiscal Council's June 2026 "Ocena koalicijske pogodbe" (captured, unused) dates the coalition.

  The assignment (§19) explicitly requires that the political bias of sources be identified. A reader of `government-objections.md` would take "Vlada" to be the executive's neutral expertise.

  The Government's numbers are partly corroborated. The Fiscal Council's cap estimate is higher, not lower. That corroboration should be stated as such, rather than left implicit.
- **Suggested correction.**
  - Add a source-context note: a caretaker government, of the parties opposing the bill, issuing an opinion on a bill from the new parliamentary majority.
  - Say which Government claims are independently corroborated (the cap: by the Fiscal Council, ZPIZ and ZZZS) and which are not (for example the regressivity claims, and "about a billion a year" at the committee, p. 3).

### A6. The Fiscal Council's dynamic results are summarised with uncertainty lost in both directions (MEDIUM)

- **Claim and location.** `evidence/fiscal-estimates.md:13-17` and `78-95`; `fiscal-estimates.csv`, the dynamic rows.
- **Problems.**
  - **Lost on the side favouring the act.** The Fiscal Council uses averages of 0.4 (short run) and 0.8 (long run) and notes that Slovenian estimates sit at the low end. In footnote 31, p. 8, it also reports:
    - a recent review (van der Wielen 2020) with tax multipliers of 1.3 and 1.6, or 0.6 and 1.3 for the EU only;
    - in footnote 26, p. 7, a Slovenian **long-run multiplier of −1.4 for permanent labour-income taxes** and −3.3 for capital taxes (Kilponen et al. 2015).

    The cap is a permanent cut to labour taxes. None of this reaches the case study, which gives only "0.4/0.8; for Slovenia 0.3/0.4". Under the higher literature values, self-financing still fails, since the threshold is above 2. But the share recovered would be well above "about half". This is exactly the "positive dynamic effects" the assignment (§5) says must not be excluded.
  - **Lost on the side against the act.** The Fiscal Council's averages exclude simulations with a negative effect on activity. The figure note on p. 11 reads: "Povprečje je enostavno povprečje vseh rezultatov simulacij, razen tistih, pri katerih bi bil vpliv na gospodarsko aktivnost negativen". Its SVAR model shows real GDP **falling** in both the short and the long run, and QUEST gives only +0.2 % after 10 years (p. 11). The case study reports "real GDP about 0.9 % higher (0.2–1.6 %)" (`fiscal-estimates.md:86`) without saying that this range comes from the multiplier method alone, after exclusions.
- **Suggested correction.**
  - Report the 0.9 % (0.2–1.6) as "multiplier method, excluding Neck et al. and negative-activity runs; SVAR negative, QUEST +0.2".
  - Add the higher-multiplier literature the Fiscal Council itself cites, and note that the recovered share depends on that choice.
  - Keep "model results, not facts".

### A7. The engineering file's "strongest transferable point" confuses bundling with simultaneity (MEDIUM)

- **Claim and location.** `evidence/engineering-principles.md:16-18`: changes with no real dependency "make review harder and corrupt later attribution of effects". The same file applies this to ZIURS at lines 73-75.
- **Problem.** Herzig and Zeller (2013) is about version-control history: bug-fix commits that tangle unrelated edits mislabel files. In a statute, the analogue of "attribution of effects" is econometric identification of macroeconomic or behavioural effects. That is corrupted by **simultaneous** entry into force and shared exposure, not by whether the provisions sit in one act or in ten acts. `dependencies.md:63-67` itself says separate acts could enter into force on the same day. Ten separate laws on the same day are just as tangled for causal attribution as one omnibus act. The file concedes the limit at lines 76-78, but the abstract still presents the point as the strongest transferable one.

  "Review harder" also needs care. The committee voted article by article, and amendments are filed per article (`amendment-tracing.md`, committee 9–0 on articles). What bundling clearly removes is granularity at the **final vote and the referendum**. The Constitutional Court's paragraph 59 supports that version.
- **Suggested correction.**
  - Split the claim in two:
    - bundling degrades decision granularity, at the final vote and the referendum (supported);
    - simultaneity degrades causal attribution (true, but independent of whether the provisions are in one act).
  - Drop "corrupt later attribution" as an argument against omnibus form specifically, or state the condition under which it holds: staggered dates or separable sunset and review clauses.

### A8. The Constitutional Court summary omits the Court's general standard on omnibus legislation, which cuts both ways (MEDIUM)

- **Claim and location.** `evidence/constitutional-court.md`, table rows 58-61 (lines 32-35) and lines 46-61.
- **Problem.** In paragraph 59 (decision pp. 21-22, text layer), the Court "ponovno opozarja" that amending many laws in one act "mora biti … izjema, ki mora biti v vsakem posameznem primeru posebej utemeljena (istovrstnost rešitev, neločljiva medsebojna povezanost itd.)", citing U-I-371/22. In the same paragraph it says the choice of amending technique "načeloma spada v polje proste presoje zakonodajalca" and becomes constitutionally relevant only if it breaches clarity and legal certainty (Article 2) or the right to a referendum.

  This is the doctrinal test that the dependency analysis actually operationalises ("neločljiva medsebojna povezanost"). It is also the strongest legal point for the proposers: the legislator has broad discretion. The summary records neither.

  Separately, `dependencies.md:18-19` and `71-73` use the Court's "nomotehnično relativno enostavno opravilo" as "potrditev od zunaj" of a 14-way separability. The Court said this about splitting **referendum-exempt from non-exempt** content, although it allows "drug(e) predlog(e)". That is not a judgment on the 14 clusters.

  Calling the unions' "keep only VAT" proposal "confirmation" (`dependencies.md:73-74`) is a category error: it is a party's political position, not evidence of legal separability.
- **Suggested correction.**
  - Add the paragraph 59 standard and the discretion sentence, as verified facts with locators.
  - Narrow the "confirmation" language to the exempt/non-exempt split.
  - Move the unions' proposal out of the "potrditev" bullet.

### A9. A script bug produces a false factual statement about which occupations have ≥25 % above the threshold (MEDIUM)

- **Claim and location.**
  - `evidence/cap-study.md:70`: "Skupine, v katerih je nad pragom četrtina ali več, so zdravniki, direktorji in člani uprav."
  - The counts at lines 60-62.
- **Problem.** In `analysis/cap-occupations.mjs`, the position rule returns "ni podatka" whenever the 99th percentile is missing, **even when the upper quartile or the 90th percentile already exceeds 7,500**. Seven groups are affected (`data/derived/cap-occupations.csv`):
  - **3154, air traffic controllers:** median EUR 7,770, so more than half are above;
  - **315, ship and aircraft officers and controllers:** upper quartile 7,943, so more than a quarter are above;
  - **1322, mining production managers:** upper quartile 7,624, so more than a quarter are above;
  - **1213, 1342, 1346 and 2351:** 90th percentile above 7,500, so 10–25 % are above.

  The statement at line 70 is therefore false. Separately:
  - "608 skupin" includes the all-employees row; there are 607 groups.
  - "med 90. in 99. v 74" includes that row; there are 73 groups.
- **Suggested correction.**
  - Fix the rule so it uses the highest available percentile below the threshold. Rerun and update lines 60-62 and 70.
  - Report 607 groups.

### A10. The October-2025 snapshot is presented as the cap's reach, although the threshold is nominal (MEDIUM)

- **Claim and location.** The `cap-study.md` abstract (lines 4-13) and the H4 conclusion (lines 93-97).
- **Problem.** The study notes the Fiscal Council's 2.6× figure (line 29) but evaluates H4 entirely on October 2025 pay. The Fiscal Council projects average pay of EUR 2,895 in 2027 (FS p. 5), against a mean of 2,519 in October 2025 (`cap-occupations.csv`, SKUPAJ). That is roughly 15 % growth in pay against a fixed threshold. Beneficiaries rise from about 13,000 to about 22,000.

  H4's conclusion ("typical engineers do not benefit") is therefore a statement about the date it was measured, and it erodes each year. The study should say how fast. This cuts both ways: it strengthens the proposers' targeting claim over time, and it raises the fiscal cost.

  The earnings concept is also unrecorded: full-time equivalent or actual pay, and whether irregular payments in October are included. SURS's methodological notes are linked in the PX metadata but are not captured. This is a lead. If part-time pay is converted to full-time equivalent, comparing it with a monthly cap on actual pay is biased.
- **Suggested correction.**
  - Add a sensitivity row: the same percentiles scaled by the projected pay growth. This is mechanical, so state it as an illustration, not a forecast.
  - Capture SURS's methodology for 0711359S and 0782584S and record the earnings concept.

### A11. Selection of interest-group sources makes "support is narrower" a sampling artefact (MEDIUM)

- **Claim and location.** `evidence/stakeholder-positions.md:14-18`: "Support is narrower and measure-specific."
- **Problem.**
  - **It contradicts the file's own data.** The National Council employers' group supports the act **as a whole** (`stakeholder-positions.csv`, stance "podpira", measure "celota").
  - **The sample is lopsided.** The register is restricted to documents in the National Assembly file and on the National Council's pages (lines 78-79). It holds 14 rows from the union confederations against 3 from the technology forum. None of the main employer organisations is represented: GZS, ZDS, OZS, AmCham, the Managers' Association. Proposers' campaign or referendum material is also absent.

  So "narrower" describes who filed documents with the Assembly, not the distribution of support.
- **Suggested correction.**
  - Reword: "Among documents filed in EPA 15-X, …"
  - Record the National Council employers' group as whole-act support.
  - Add employer-organisation positions and the proposers' referendum material, or record them as not captured.

### A12. The development baseline scores "manner of adoption" against standards that may not apply to MP-sponsored bills (MEDIUM)

- **Claim and location.** `evidence/development-baseline.md:78`, the row "način sprejemanja | … spoštovanje standardov sodelovanja javnosti | ne".
- **Problem.** IMAD's consultation standards (pp. 191, 205) refer to the government's normative practice: the Resolution on Legislative Regulation and the government's rules of procedure. ZIURS was a bill sponsored by a group of MPs while the government was in caretaker mode. Whether those standards bind or even apply to MP bills is a legal question the file does not ask. That they do not is a lead: verify against ReNDej and the Poslovnik DZ.

  Scoring "ne" on that basis mixes an institutional diagnosis with a finding of breach. A favourable reading is that the new majority used the only route available before a government was formed. The baseline should at least state that reading.
- **Suggested correction.** Mark the row "nejasno". Add the applicable-standard question to the open list, and to `timeline.md`'s criteria question.

### A13. Smaller issues (LOW)

1. **Government LTC figure entered as a fiscal cost the Government says is not one.** `fiscal-estimates.md:45` shows 76.3 in the "Vlada" column, but lines 50-53 say the Government describes 70 of it as a transfer to ZPIZ, not a shortfall. Within general government, the Government's static cost of the bill is about 6.3. Either show 6.3 with a note, or relabel the column.
2. **Rough consistency of the cap estimates not stated.** The Government's 146 (2023 data, about 1.2 % of payers) and the Fiscal Council's 265 (2027, about 22,000 beneficiaries) are not "three approaches" in disagreement (`fiscal-estimates.md:61-66`). Scaled to the Fiscal Council's 2026 beneficiary count of about 13,000, they are of the same order. The real outlier is the proposers' unexplained 55.7. Only a rough proportional check supports this, so it should be stated as such, or the Fiscal Council asked for its 2026 figure.
3. **Stale abstract in `amendment-tracing.md`.** The English abstract (line 5 onward) still says "All 18 substantive changes … 16 filed by PS NSi" under a correction header that says 19.
4. **Stale sentence in `change-manifest.md:64-66`.** It says the dependency analysis "še ni narejena". `dependencies.md` now exists.
5. **Judge's gender in the manifest.** The `sources/manifest.csv` title for `usrs-u-i-106-26-odklonilno-starman` says "sodnice mag. Starman". The decision (p. 23) says "sodnik Starman" (mag. Marko Starman). `constitutional-court.md` has it right. The manifest row title is wrong and should be corrected by a new row or note, per policy.
6. **Second-hand attribution where the primary source is captured.** `engineering-principles.md:121-122` attributes the Legislative Service's "no exceptional circumstances" view to the workers' group's veto proposal. The committee report (p. 3) records the Legislative Service directly ("kljub oznaki »interventni« Predlog zakona po vsebini tega ne odraža"), and the opinion itself is captured.
7. **Literature said to be uncollected is already captured.** `cap-study.md:90-91` says the mobility and tax-response evidence "še niso zbrani". Kleven–Landais–Saez (2010), Kleven et al. (2013, Denmark) and Akcigit–Baslandze–Stantcheva are captured in `sources/local/` but unread. These are exactly the studies most favourable to the proposers' argument (high migration elasticity of top earners and foreign experts to preferential schemes).
8. **Abstract merges two clusters.** `dependencies.md:10` lists "food VAT and the temporary energy VAT" as one item. They are separate clusters (5 and 13 in `data/derived/dependency-clusters.csv`). The count of 14 is still right.
9. **Unsourced statement about doctors.** `cap-study.md:71`: "Zdravniki so večinoma zaposleni v javnem sektorju" has no source or register entry. This is model knowledge, which breaks rule 6. Cite SURS by sector, or the Fiscal Council's "okoli 2 tisoč v sektorju država".
10. **Our own tool's miss used as evidence about the bill.** `engineering-principles.md:61-63` cites the case study's own machine comparison missing two changes as a fact about review difficulty. It is evidence about our tool, not about parliamentary review.

---

## (B) Missing perspectives and sources

1. **The proposers' own supporting analysis, unregistered.**
   - The bill (`dz-15x-232cf9f433bc-1`, OCR about p. 20; check the image) cites Austria's Höchstbeitragsgrundlage (EUR 6,930 from 1 January 2026) and Germany's Beitragsbemessungsgrenze as precedents.
   - Its p. 55 rationale cites OECD data: contributions at about 17 % of GDP, ranking first, and a top marginal wedge above 60 %.

   None of this is in any evidence file. Most EU social-insurance systems cap contribution bases. That is a lead; verify against MISSOC or the OECD Taxing Wages tables. That context changes whether the cap reads as an anomaly or as convergence. The steelman requested in §16 cannot be done without it.
2. **Economists favourable to cutting labour taxes.**
   - The Fiscal Council's own cited literature is a starting point: Kilponen et al. 2015 (Slovenian long-run labour-tax multiplier −1.4), van der Wielen 2020, and Coenen et al. 2010.
   - So are the captured but unread Kleven et al. and Akcigit et al. papers.
   - IMAD's register already records that Slovenia's marginal tax wedge at high pay is the highest of the countries shown (`umar-diagnosis.csv`, row 8). It is not carried into `cap-study.md`.
3. **International institutions.** OECD Economic Survey of Slovenia, the EC country report and CSRs, IMF Article IV, and Banka Slovenije are all required by the assignment (§5) and none is captured. Using IMAD as the sole baseline is defensible, since IMAD is independent and its register includes pro-cut evidence (rows 5 and 8). But all four other institutions tend to recommend shifting tax from labour to consumption and property. If they are added, they would probably reinforce IMAD's "direction yes, financing no" verdict on the cap. They should be captured so that this is shown, not assumed.
4. **Employer organisations and the proposers' referendum material.** GZS, ZDS, OZS, AmCham and the Managers' Association, and the referendum campaign documents of both sides. The DVK page is captured; the campaign material is not.
5. **Political context.** Mandate 10 had just begun. The bill came from the new majority while a caretaker government held office. A coalition agreement followed in June: `fs-2026-06-ocena-koalicijske-pogodbe` is captured but unused, and may show whether offsetting measures were planned. This context is needed to judge "objective vs political urgency" (§10) and the Government opinion's weight.
6. **Fiscal Council speeches to the Commission for Public Finance Control.** The 15 September and 12 November speeches are captured but unused. They may update or qualify the September numbers.
7. **Procedure rules.** Poslovnik DZ (regular-procedure time limits, and the rules for the third reading on the same day) and the rules on public consultation for MP bills. Without them, A4 and A12 cannot be settled.
8. **The Court's prior omnibus case law.** U-I-371/22, U-I-109/24 and U-I-106/25 are listed as open. Paragraph 59's general standard (A8) should be recorded from the decision now.
9. **Concurring opinions.** The three concurring opinions are captured and unread (`constitutional-court.md:44`). Concurrences often contain the broader omnibus doctrine.
10. **The Constitutional Court's paragraph 64.** The decision notes the one-year bar on contrary legislation after a referendum rejection (Article 25 ZRLI), and leaves its scope open. That is a legal "rollback lock", directly relevant to the engineering chapter on reversibility, and it is absent there.

---

## (C) Checks that found no problem

**Timeline arithmetic** (`timeline.md`):
- 10 April → 11 May is 31 days.
- 29 April → 11 May is 12 days.
- 11 May → 6 December is 209 days.
- 27 May → 24 July is 58 days.

All recomputed and correct.

**Committee report** (`dz-15x-e49ceb539fc7-1`, text layer pp. 1-3):
- session at 9:00 on 7 May;
- public-hearing proposal for 12 May rejected;
- speaking time limited 8 to 2;
- caretaker ministers attending;
- six NSi/SLS/FOKUS amendments changed on 7 May (articles 19, 24, 29, 31, 43.a and 53).

All match `timeline.md`.

**National Council vote** (`ds-2026-25izr-glasovanje`): quorum 35, 14 for, 21 against, 18 May at 17:17. Matches. The veto proposal's claim of a 13:00 joint commission session with 30 invitees is correctly attributed as one side's assertion.

**Constitutional Court** (`usrs-u-i-106-26-odlocba`): the 7–1 vote, Starman dissenting, and the three concurring judges (p. 23); paragraphs 36, 38, 58, 60 and 61; and the quotation "nomotehnično relativno enostavno opravilo" (p. 22). All match `constitutional-court.md`. The dissent is summarised fairly.

**Proposers' fiscal estimate** (OCR p. 18):
- 30, 55.7, 24 + 35, 65, 90, 100 and 172;
- "Letno … 571,7 … v letu 2026 pa 284 … 399,7";
- "nima drugih finančnih posledic".

All match `fiscal-estimates.csv`.

**Fiscal Council** (`fs-2026-09-analiza-ziurs`):
- Table 1.1 (p. 4): every figure and the 1,195 total (1.48 %);
- 13,000 → 22,000 beneficiaries and 2.6× (p. 5);
- about 2,000 public-sector employees above the threshold, and the public-employer saving not counted (p. 6);
- 257 for the full pension, "skoraj povsem enaka oceni ZPIZ" (p. 6);
- 26,000 vs ZZZS's 22,000 for the micro s.p. (p. 6);
- full pass-through for VAT (p. 7);
- quarter and half recovery, debt "dobrih 8 o. t.", "slabi 2 o. t.", 0.7–1.4, 0.3–1.0, 0.8–1.2 and 0.2–1.1, and a multiplier "nekaj nad 2" (pp. 3, 9-10).

All are quoted correctly. The arithmetic also holds: the two measures account for 466 of the 623.3 difference, about 75 %, consistent with the Fiscal Council's statement.

**Government cap estimate** (`dz-15x-59cf07104085-2`, p. 18, checked on the page image): 146 net; ZPIZ −106, ZZZS −67, budget +27; 1.2 % of payers; 2023 assessment data. Matches.

**Cap percentiles.** The figures for 2144, 2151, 2152, 2511, 2512, 211, 221, 1120, 12, 13 and 1330 in `cap-study.md` match `cap-occupations.csv`. The threshold-to-median ratio is 2.0–2.4 for the named engineering and software groups. "Between 1 % and 10 % above" for those groups is correct.

**Overall share above the threshold.** The 1.34 % from `cap-share-above.csv` is consistent with the Government's independent SURS citation that 1 % earned above EUR 7,502.37 in October 2024 (p. 17). The core H4 finding, that the typical engineer or developer is far below the threshold, holds.

**Change manifest counts.** Change types 29, 9, 9, 15 and 1; implementation 32, 24 and 7; reversibility 21, 34 and 8. All recomputed from `change-manifest.csv` and correct.

**IMAD numbers.** 86 % of the EU productivity average, 84.3 % vs 64.7 % of retirees leaving the labour market, age-related spending 22.1 % → 27.5 % of GDP, and the 2025 deficit of 2.5 % of GDP. All are found in `umar-development-report-2026`. The baseline register includes evidence favourable to tax cuts (rows 5 and 8), and the "towards IMAD" items are fairly stated.

**Engineering sources.**
- Herzig and Zeller: "up to 15%" of bug fixes tangled, and "at least 16.6%" of source files misassociated.
- Google's emergencies guidance: an emergency CL "would be a small change"; the hard-deadline wording.

Both are quoted correctly, and the evidence-strength table (practitioner guidance; DORA correlational) is appropriately modest.

**Fiscal register discipline.** Every fiscal figure is labelled a model result, and the object and year differences between the bill and the adopted text are stated (`fiscal-estimates.md:26-34`). The Fiscal Council's own statement that the total is not a permanent annual cost is carried through.

**Amendment tracing.** Post-vote editorial changes are described with an explicit caveat that they "lahko običajna in dovoljena praksa". No impropriety is claimed. The severance-pay discrepancy between rationale and text is correctly framed as an open legal question.

---

## Response (30 November 2026)

What the case study did with each finding; the commits are in the history of `main`.

| finding | response |
| --- | --- |
| A1 maximum pension base | added to `cap-study.md`, with the equivalence and solidarity readings; whether 7,500 EUR gross reaches the maximum base is recorded as open |
| A2 beneficiaries by occupation | the claim is withdrawn; head counts are listed as unknown |
| A3 dependencies by construction | restated as what the 30-pair review found; selection, coverage and dependencies on unamended statutes recorded; a separate column for external dependencies is not yet added |
| A4 timeline comparator | `analysis/procedure-durations.mjs` compares all 11 bills adopted in term X; the session length and the obstruction are added |
| A5 caretaker government | recorded as context and as an open question (composition not established from captured sources) |
| A6 multipliers | the higher multipliers the Fiscal Council cites, its exclusion of negative runs, SVAR and QUEST added to `fiscal-estimates.md` |
| A7 bundling vs simultaneity | the engineering claim is split accordingly |
| A8 court's general standard | paragraph 59 added; the dependency file no longer calls the court or the unions confirmation |
| A9 classification bug | fixed in `analysis/cap-occupations.mjs`; the corrected groups are in `cap-study.md` |
| A10 nominal threshold | noted in `cap-study.md` |
| A11 sampling of interest groups | reworded; missing employer organisations recorded |
| A12 consultation standards | the baseline row is now »nejasno«; the applicable-standard question is open in `timeline.md` |
| A13 smaller issues | items 1–10 corrected (the manifest title by an erratum in `sources/README.md`) |
| B missing perspectives | not yet done: the bill's own comparisons with other countries' caps, employer organisations' positions, OECD, EC, IMF and Bank of Slovenia material, Poslovnik DZ |

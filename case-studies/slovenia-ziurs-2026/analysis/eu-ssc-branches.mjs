/**
 * Which social security contributions are capped in each EU member, and where the cap sits relative to the
 * average wage, from the MISSOC comparative tables (situation on 1 January 2026).
 *
 *   node analysis/eu-ssc-branches.mjs     writes data/derived/eu-ssc-branches.csv and prints a summary
 *
 * Sources:
 *   - ec-missoc-2026-01-all-countries-en: MISSOC comparative tables, table I "Financing" (rows "Earnings base",
 *     "Minimum and maximum levels" and the general-scheme rows of each risk), read with ../../../tools/xlsx.mjs;
 *   - ec-tedb-ssc-mt-428-comments-2026: the Maltese weekly wage above which the contribution is fixed (MISSOC
 *     gives only the maximum contribution);
 *   - eurostat-earn-nt-net-grs-aw100-2025: annual gross earnings of a single person without children at 100 %
 *     of the average earning, EUR, 2025.
 * Method (ours): each country's entries below were read by hand from the MISSOC text. Every entry quotes the
 * cell it rests on (row number in the "Worksheet" sheet and exact text); the script checks each quote before
 * using it and reports the row's label. A ceiling is converted to a year (month x 12, week x 52, plus a stated
 * annual amount for special payments) and divided by the 2025 average wage; a ceiling stated only as a multiple
 * of the national average wage is converted from that multiple and marked as such.
 * Limits: 2026 ceilings against 2025 wages (the ratio is too high by about one year's wage growth); special
 * payments (13th, 14th salary) are counted only where MISSOC states them (Austria); MISSOC describes the
 * general scheme for employees, and a branch not mentioned is recorded as "not stated", not as uncapped; the
 * reading of the text is ours; the national average wage behind a statutory multiple is not Eurostat's.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { readXlsx } from "../../../tools/xlsx.mjs";

const MISSOC = "ec-missoc-2026-01-all-countries-en";
const sheet = readXlsx(readFileSync(`sources/files/${MISSOC}.xlsx`)).get("Worksheet");
const header = sheet[2];
const norm = (s) => (s ?? "").replace(/\s+/g, " ").trim();

// kind: "ceiling" (amount with unit month/week/year, optional extra per year), "multiple" (times the national
// monthly average wage, per year), "none" (stated as not capped). scope: which contributions. q: [row, quote].
// main: the ceiling used for the country's summary ratio (the pension ceiling where there are several).
// also: further [row, quote] pairs the entry rests on, checked the same way. kind "tax-funded": MISSOC says the
// branch is financed from general taxation, so there is no contribution to cap (not counted as uncapped).
const C = {
  Austria: [
    { kind: "ceiling", scope: "all branches, employee and employer", amount: 6930, unit: "month", extra: 13860, main: true,
      q: [10, "Generally, no contributions for monthly incomes over €6,930 gross and for the 13th and 14th pay for a total of more than €13,860 gross a year."] },
    { kind: "none", scope: "employer contribution to the family compensation fund", q: [10, "No ceiling for employer contributions for the family compensation fund"] }],
  Belgium: [{ kind: "none", scope: "all", q: [10, "There is no minimum or maximum level of earnings."] }],
  Bulgaria: [{ kind: "ceiling", scope: "all contributions", amount: 2111.64, unit: "month", main: true, q: [10, "The maximum contributory income is €2,111,64 per month."] }],
  Croatia: [
    { kind: "ceiling", scope: "pension insurance", amount: 11958, unit: "month", main: true,
      q: [10, "The maximum monthly base for contributions to pension insurance is calculated by multiplying the average salary by a coefficient of 6. For the year 2026, the amount is €11,958."] },
    { kind: "none", scope: "health insurance", q: [10, "There is no maximum monthly base for the calculation of contributions for health insurance."] }],
  Cyprus: [{ kind: "ceiling", scope: "Social Insurance Services contributions", amount: 5742, unit: "month", main: true, q: [10, "Ceiling of €1,325 per week or €5,742 per month."] }],
  "Czech Republic": [
    { kind: "ceiling", scope: "pension, sickness and unemployment", amount: 96904, unit: "year", main: true,
      q: [40, "Ceiling: 48 times the monthly average gross wage (CZK 2,350,416 (€96,904)) per annum."] },
    { kind: "none", scope: "health insurance", q: [16, "No ceiling."] }],
  Denmark: [{ kind: "none", scope: "no earnings ceiling stated; the supplementary pension (ATP) contribution is a flat amount",
    q: [40, "Contribution of DKK 297 (€40) per month: 1/3 employee, 2/3 employer."] }],
  Estonia: [{ kind: "none", scope: "all", q: [10, "No minimum or maximum levels."] }],
  Finland: [
    { kind: "none", scope: "earnings-related pension (employees)", q: [40, "In the private sector, the employees‘ minimum gross earning base is €71.71 per month (in 2026), while there is no maximum."] },
    { kind: "none", scope: "health insurance", q: [16, "There are no maximum and minimum levels"] }],
  France: [
    { kind: "ceiling", scope: "old-age, the capped part of the rate (15.45 %; a further 2.42 % has no ceiling)", amount: 48060, unit: "year", main: true,
      q: [40, "Ceiling 2026: €4,005 per month, €48,060 per year."] },
    { kind: "ceiling", scope: "unemployment", amount: 16020, unit: "month",
      q: [64, "with a maximum of 4 times the social security monthly ceiling, thus €16,020 in 2026."] },
    { kind: "none", scope: "health insurance", q: [16, "No ceiling."] }],
  Germany: [
    { kind: "ceiling", scope: "pension and unemployment", amount: 101400, unit: "year", main: true, q: [10, "Pension insurance/unemployment insurance: annual ceiling 2026: €101,400 gross."] },
    { kind: "ceiling", scope: "health and long-term care", amount: 69750, unit: "year", q: [10, "Health insurance/long-term care insurance: annual ceiling 2026: €69,750 gross."] }],
  Greece: [{ kind: "ceiling", scope: "all risks (the same maximum)", amount: 7761.94, unit: "month", main: true,
    q: [10, "Maximum level: €7,761.94 per month. Maximum levels do not differ for different risks."] }],
  Hungary: [{ kind: "none", scope: "all", q: [10, "No maximum level of earnings or hours of work for contributions to be payable."] }],
  Ireland: [{ kind: "none", scope: "all", q: [10, "There is no maximum level above which contributions are not payable or a maximum level of contribution which is payable."] }],
  Italy: [
    { kind: "ceiling", scope: "general maximum (the risk rows do not say which branches it reaches)", amount: 122295, unit: "year", main: true,
      q: [10, "There is a maximum level of earnings above which contributions are not payable, i.e. €122,295 for 2026."] },
    { kind: "none", scope: "sickness cash benefits", q: [22, "No ceiling."] },
    { kind: "none", scope: "unemployment", q: [64, "No ceiling in either case."] }],
  Latvia: [{ kind: "ceiling", scope: "all contributions; above it a solidarity tax is paid", amount: 105300, unit: "year", main: true,
    q: [10, "The maximum level of gross earnings for contributions to be payable is €105,300 a year in 2026. Above this level, a solidarity tax is paid."] }],
  Lithuania: [
    { kind: "multiple", scope: "social insurance (pension, sickness, maternity, invalidity, accidents, unemployment)", times: 60, main: true,
      q: [10, "the maximum level of earnings above which contributions are not payable is 60 times the average wage."] },
    { kind: "none", scope: "health insurance", q: [16, "No ceiling."] }],
  Luxembourg: [
    { kind: "ceiling", scope: "pension (invalidity, old-age, survivors)", amount: 13518.68, unit: "month", main: true, q: [34, "cannot exceed €13,518.68."] },
    { kind: "ceiling", scope: "health and maternity", amount: 13518.68, unit: "month", q: [16, "cannot exceed €13,518.68."] },
    { kind: "ceiling", scope: "accidents at work", amount: 13518.68, unit: "month", q: [52, "cannot exceed €13,518.68."] },
    { kind: "none", scope: "long-term care (dependency contribution)", q: [76, "No minimum or maximum level but the monthly contribution base is reduced by €675.93 for employees."] }],
  Malta: [
    { kind: "ceiling", scope: "all contributions (a fixed maximum contribution; earnings threshold from TEDB, born 1962 or later)", amount: 559.31, unit: "week", main: true,
      q: [10, "the maximum contribution rate is capped at €49.04 per week for both employers and employees if the employee was born before 31st December 1961 and €55.93 if they were born after 1st January 1962."],
      tedb: ["ec-tedb-ssc-mt-428-comments-2026", "559.31"] }],
  Poland: [
    { kind: "multiple", scope: "pension and invalidity (employer and employee combined)", times: 30, main: true,
      q: [40, "The maximum level of earnings base is 30 times the projected national average wage as set out in the budget law;"] },
    { kind: "none", scope: "health insurance", q: [16, "No minimum or maximum level of earnings."] },
    { kind: "none", scope: "sickness cash benefits", q: [22, "No minimum or maximum level of earnings."] },
    { kind: "none", scope: "accidents at work", q: [52, "No minimum or maximum level of earnings."] },
    { kind: "none", scope: "unemployment", q: [64, "there is no maximum level."] }],
  Portugal: [{ kind: "none", scope: "all", q: [10, "No minimum and maximum levels applicable."] }],
  Romania: [
    { kind: "none", scope: "all", q: [10, "No minimum or maximum levels."] },
    { kind: "none", scope: "employee health contribution", q: [16, "Employee: 10%. No ceiling."] },
    { kind: "none", scope: "employer contribution (2.25 %)", q: [22, "Employer: 2.25% of gross earnings; no ceiling."] }],
  Slovakia: [
    { kind: "ceiling", scope: "sickness, old-age, disability, guarantee insurance, solidarity reserve fund, short-time work and unemployment", amount: 16764, unit: "month", main: true,
      q: [10, "This is 11 times the average national monthly wage of two years before, i.e. €16,764."] },
    { kind: "none", scope: "health and accidents at work", q: [10, "For health and accidents at work and occupational diseases, there is no maximum level of earnings."] }],
  Slovenia: [{ kind: "none", scope: "all (law in force; ZIURS would add a cap)", q: [10, "No maximum level."] }],
  Spain: [
    { kind: "ceiling", scope: "general maximum contribution base (specific bases for unemployment and for accidents at work)", amount: 5101.2, unit: "month", main: true,
      q: [10, "For 2026, the maximum level (tope máximo de cotización) is €5,101.20 per month."],
      also: [[9, "No single earnings base (i.e. specific earnings bases for unemployment, and for accidents at work and occupational diseases)."]] },
    { kind: "tax-funded", scope: "health care (no health contribution)", q: [16, "Financed by the State through general taxation."] }],
  Sweden: [
    { kind: "ceiling", scope: "employee general pension contribution (7 %) only", amount: 62550, unit: "year", main: true,
      q: [40, "7% general pension contribution paid by employees and self-employed up to a ceiling of 7.5 times the income base amount (inkomstbasbelopp, 2026) = SEK 625,500 (€62,550)."] },
    { kind: "none", scope: "employer contributions", q: [10, "No maximum contribution."] }],
  "The Netherlands": [
    { kind: "ceiling", scope: "national insurance contributions: old-age, survivors, long-term care (levied with income tax)", amount: 38883, unit: "year", main: true,
      q: [9, "levied on all income included in the first two tax brackets (up to €38,883 annually)."],
      also: [[7, "The national insurance schemes (volksverzekeringen) that cover old-age, survivorship and long-term care are funded by social contributions"],
             [40, "Contribution base: see ‘Earnings base’."]] },
    { kind: "ceiling", scope: "employee insurance contributions paid by employers: unemployment, invalidity, sickness", amount: 79412, unit: "year",
      q: [9, "Employer contributions are levied on gross wages incl. supplements with a maximum of €79,412 annually."] }],
};
const ISO = { Austria: "AT", Belgium: "BE", Bulgaria: "BG", Croatia: "HR", Cyprus: "CY", "Czech Republic": "CZ", Denmark: "DK", Estonia: "EE", Finland: "FI", France: "FR", Germany: "DE", Greece: "EL", Hungary: "HU", Ireland: "IE", Italy: "IT", Latvia: "LV", Lithuania: "LT", Luxembourg: "LU", Malta: "MT", Poland: "PL", Portugal: "PT", Romania: "RO", Slovakia: "SK", Slovenia: "SI", Spain: "ES", Sweden: "SE", "The Netherlands": "NL" };
// ZIURS cap: EUR 7,500 gross a month (new article 6.a ZPSV; evidence/cap-study.md).
const ZIURS_MONTHLY = 7500;

if (Object.keys(C).length !== 27) throw new Error("expected 27 countries");
const label = (row) => norm(sheet[row][0]);
for (const [country, entries] of Object.entries(C)) {
  const col = header.indexOf(country);
  if (col < 0) throw new Error(`no MISSOC column for ${country}`);
  for (const e of entries) {
    const [row, quote] = e.q;
    for (const [r, qt] of [[row, quote], ...(e.also ?? [])]) if (!norm(sheet[r][col]).includes(norm(qt))) throw new Error(`${country}: quote not found in row ${r} (${label(r)}): ${qt}`);
    e.where = `MISSOC row ${row}: ${label(row)}${row >= 15 ? ` (${label([15, 21, 27, 33, 39, 45, 51, 57, 63, 69, 75].filter((r) => r <= row).at(-1))})` : ""}`;
    if (e.tedb && !readFileSync(`sources/files/${e.tedb[0]}.json`, "utf8").includes(e.tedb[1])) throw new Error(`${country}: TEDB quote not found`);
  }
}

const earn = JSON.parse(readFileSync("sources/files/eurostat-earn-nt-net-grs-aw100-2025.json", "utf8"));
const geoIndex = earn.dimension.geo.category.index;
const aw = (iso) => { const v = earn.value[String(geoIndex[iso])]; if (v === undefined) throw new Error(`no average wage for ${iso}`); return v; };
const yearly = (e) => e.unit === "month" ? e.amount * 12 + (e.extra ?? 0) : e.unit === "week" ? e.amount * 52 : e.amount;

const rows = [["country", "kind", "scope", "annual_ceiling_eur", "ratio_to_average_wage_2025", "ratio_basis", "main", "missoc_location"]];
const summary = [];
for (const [country, entries] of Object.entries(C)) {
  const iso = ISO[country], w = aw(iso);
  for (const e of entries) {
    let annual = "", ratio = "", basis = "";
    if (e.kind === "ceiling") { annual = yearly(e); ratio = annual / w; basis = "Eurostat average wage 2025"; }
    if (e.kind === "multiple") { ratio = e.times / 12; basis = `statutory: ${e.times} x national monthly average wage per year`; }
    rows.push([iso, e.kind, e.scope, annual === "" ? "" : annual.toFixed(0), ratio === "" ? "" : ratio.toFixed(2), basis, e.main ? "yes" : "", e.where]);
    if (e.main) summary.push({ iso, ratio, scope: e.scope, basis: e.kind === "ceiling" ? "eurostat" : "statutory" });
  }
}
const ziurs = ZIURS_MONTHLY * 12 / aw("SI");
rows.push(["SI", "ZIURS cap (not in force)", "all contributions under ZPSV", (ZIURS_MONTHLY * 12).toFixed(0), ziurs.toFixed(2), "Eurostat average wage 2025", "", "evidence/cap-study.md"]);

const capped = summary.map((s) => s.iso), none = Object.keys(C).map((c) => ISO[c]).filter((i) => !capped.includes(i));
// The median and the ranking use only ceilings divided by the same Eurostat wage; statutory multiples of a
// national average wage are listed apart (corrected after independent review v7, Codex N3).
const common = summary.filter((s) => s.basis === "eurostat"), statutory = summary.filter((s) => s.basis !== "eurostat");
const sorted = common.map((s) => s.ratio).sort((a, b) => a - b);
const median = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
const uncappedHealth = Object.entries(C).filter(([, es]) => es.some((e) => e.kind === "none" && /health/.test(e.scope)) && es.some((e) => e.kind !== "none")).map(([c]) => ISO[c]);
const below = common.filter((s) => s.ratio < ziurs).length;
const notes = [
  `# source: MISSOC comparative tables, 1 January 2026 (${MISSOC}); Eurostat earn_nt_net 2025 (eurostat-earn-nt-net-grs-aw100-2025); Malta threshold from TEDB (ec-tedb-ssc-mt-428-comments-2026)`,
  "# reading of the MISSOC text is ours; ratio = annual ceiling / annual gross average wage 2025 (2026 ceilings, so about one year's wage growth too high); statutory multiples use the national average wage",
  "# a branch not listed for a country is not stated in MISSOC, not uncapped",
  `# MISSOC source-table reading only: countries with a ceiling on some contributions ${capped.length} of 27; none ${none.length}: ${none.join(" ")}`,
  "# limitation discovered 2026-12-05: Belgium's national ONSS instructions establish a basic-employer high-pay exemption from Q3 2025 omitted by this MISSOC reading; corrected baseline19/27 in eu-ssc-ceilings.csv; raw MISSOC observations and16-country ratios retained",
  `# summary: countries with a ceiling that leave health insurance uncapped: ${uncappedHealth.length} (${uncappedHealth.join(" ")})`,
  `# summary: main ceiling as a multiple of Eurostat's average wage: min ${sorted[0].toFixed(2)}, median ${median.toFixed(2)}, max ${sorted.at(-1).toFixed(2)} (n=${sorted.length}); ZIURS cap ${ziurs.toFixed(2)}; main ceilings below the ZIURS cap: ${below} of ${sorted.length}`,
  `# summary: stated only as a statutory multiple of the national average wage (not on the common measure): ${statutory.map((s) => `${s.iso} ${s.ratio.toFixed(2)}`).join(", ")}`,
];
const csv = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : v);
writeFileSync("data/derived/eu-ssc-branches.csv", [...notes, ...rows.map((r) => r.map(csv).join(","))].join("\n") + "\n");
console.log(notes.join("\n"));
console.log(summary.sort((a, b) => a.ratio - b.ratio).map((s) => `${s.iso} ${s.ratio.toFixed(2)} ${s.scope}`).join("\n"));

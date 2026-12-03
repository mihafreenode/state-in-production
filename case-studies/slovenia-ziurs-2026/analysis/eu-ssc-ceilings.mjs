/**
 * Social security contribution ceilings and average rates in the EU members of the OECD, 2025.
 * Tests claims about how many EU countries cap contributions and how Slovenia's rates compare.
 *
 *   node analysis/eu-ssc-ceilings.mjs     writes data/derived/eu-ssc-ceilings.csv and prints a summary
 *
 * Sources (OECD Tax Database and Taxing Wages, 2025):
 *   - oecd-data-ssc-employee-rates-2025, oecd-data-ssc-employer-rates-2025: rate schedules by level, with
 *     lower and upper thresholds and maximum contributions;
 *   - oecd-data-pit-ssc-average-rates-2025: average employee and employer SSC rates, single person without
 *     children, at 100 % of the average wage, as a percentage of gross wage earnings (general government).
 * Classification of a schedule (schedule 1 only; our rule):
 *   - "ceiling": the top level has an upper threshold, or a maximum contribution is given, so contributions
 *     stop growing above some earnings level;
 *   - "partial": no such stop, but a higher level has a lower marginal rate than an earlier one;
 *   - "none": a single rate, or rates that do not fall;
 *   - "no schedule": the country has no rows in the table.
 * Limits: covers only the 22 EU members of the OECD (not BG, CY, HR, MT, RO); "ceiling" does not say which
 * branches are capped or at what level relative to wages; a ceiling on one branch can show as "partial";
 * schedules in national currency; 2025 rules (Slovenia's long-term care contribution started in July 2025).
 */

import { readFileSync, writeFileSync } from "node:fs";

const EU_OECD = ["AUT", "BEL", "CZE", "DEU", "DNK", "ESP", "EST", "FIN", "FRA", "GRC", "HUN", "IRL", "ITA", "LTU", "LUX", "LVA", "NLD", "POL", "PRT", "SVK", "SVN", "SWE"];

function parseCsv(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const [head, ...body] = rows.filter((r) => r.length > 1);
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
const read = (id) => parseCsv(readFileSync(`sources/files/${id}.csv`, "utf8"));

function classify(rows, country) {
  const s = rows.filter((r) => r.REF_AREA === country && r.SCHEDULE === "SCHED_01");
  if (!s.length) return { kind: "no schedule", top: "", rate: "" };
  const levels = {};
  for (const r of s) {
    if (!/^L\d+$/.test(r.LEVEL)) continue;
    const n = Number(r.LEVEL.slice(1));
    levels[n] ??= {};
    levels[n][r.TRANSACTION] = Number(r.OBS_VALUE);
  }
  const ns = Object.keys(levels).map(Number).sort((a, b) => a - b);
  const rates = ns.map((n) => levels[n].MR_R).filter((x) => x !== undefined);
  const maxC = s.some((r) => r.TRANSACTION === "MAX_C");
  const top = ns.length ? levels[ns.at(-1)] : {};
  const firstRate = rates[0] ?? "";
  if (maxC || top.U_TH !== undefined) {
    const stop = top.U_TH ?? "";
    return { kind: "ceiling", top: stop, rate: firstRate, base: s.find((r) => r.TAX_BASE !== "_Z")?.TAX_BASE ?? "" };
  }
  let falls = false;
  for (let i = 1; i < rates.length; i++) if (rates[i] < Math.max(...rates.slice(0, i))) falls = true;
  return { kind: falls ? "partial" : "none", top: "", rate: firstRate, base: s.find((r) => r.TAX_BASE !== "_Z")?.TAX_BASE ?? "" };
}

const ee = read("oecd-data-ssc-employee-rates-2025");
const er = read("oecd-data-ssc-employer-rates-2025");
const av = read("oecd-data-pit-ssc-average-rates-2025");
const avRate = (c, m) => {
  const r = av.find((x) => x.REF_AREA === c && x.MEASURE === m && x.INCOME_PRINCIPAL === "AW100" && x.SECTOR === "S13" && x.UNIT_MEASURE === "PT_WG_EARN_G");
  return r ? Number(r.OBS_VALUE) : null;
};

const out = [["country", "employee_schedule", "employee_stop_threshold", "employer_schedule", "employer_stop_threshold", "tax_base", "employee_ssc_avg_rate_at_aw", "employer_ssc_avg_rate_at_aw"]];
const recs = EU_OECD.map((c) => {
  const a = classify(ee, c), b = classify(er, c);
  return { c, a, b, eeAv: avRate(c, "EESSC"), erAv: avRate(c, "ERSSC") };
});
for (const r of recs) out.push([r.c, r.a.kind, r.a.top, r.b.kind, r.b.top, r.a.base || r.b.base || "", r.eeAv?.toFixed(1) ?? "", r.erAv?.toFixed(1) ?? ""]);

const count = (k, side) => recs.filter((r) => r[side].kind === k).map((r) => r.c);
const anyCeiling = recs.filter((r) => r.a.kind === "ceiling" || r.b.kind === "ceiling").map((r) => r.c);
const anyForm = recs.filter((r) => ["ceiling", "partial"].includes(r.a.kind) || ["ceiling", "partial"].includes(r.b.kind)).map((r) => r.c);
const noForm = EU_OECD.filter((c) => !anyForm.includes(c));
const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
const eeVals = recs.map((r) => r.eeAv).filter((x) => x !== null), erVals = recs.map((r) => r.erAv).filter((x) => x !== null);
const notes = [
  "# source: OECD Tax Database and Taxing Wages, 2025 (oecd-data-ssc-employee-rates-2025, oecd-data-ssc-employer-rates-2025, oecd-data-pit-ssc-average-rates-2025)",
  "# coverage: 22 EU members of the OECD; BG, CY, HR, MT, RO not covered",
  "# schedule classes (ours): ceiling = contributions stop above a threshold or a maximum contribution is given; partial = marginal rate falls; none = no fall",
  "# avg rates: % of gross wage earnings, single person without children, 100 % of average wage, general government",
  `# summary: countries with a ceiling on employee or employer contributions: ${anyCeiling.length} of ${EU_OECD.length} (${anyCeiling.join(" ")})`,
  `# summary: countries with a ceiling or a falling rate (cap in some form) on either side: ${anyForm.length} of ${EU_OECD.length}; neither: ${noForm.join(" ")}`,
  `# summary: employee ceiling ${count("ceiling", "a").length}, partial ${count("partial", "a").length}, none ${count("none", "a").length}, no schedule ${count("no schedule", "a").length}; employer ceiling ${count("ceiling", "b").length}, partial ${count("partial", "b").length}, none ${count("none", "b").length}, no schedule ${count("no schedule", "b").length}`,
  `# summary: unweighted mean employee SSC rate at AW ${mean(eeVals).toFixed(1)} % (n=${eeVals.length}), employer ${mean(erVals).toFixed(1)} % (n=${erVals.length})`,
];
writeFileSync("data/derived/eu-ssc-ceilings.csv", [...notes, ...out.map((r) => r.join(","))].join("\n") + "\n");
console.log(notes.join("\n"));
console.log(out.map((r) => r.join(" | ")).join("\n"));

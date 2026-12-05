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
 * Classification of each schedule (a country can have several, e.g. a second contribution; our rule):
 *   - "ceiling": the top level has an upper threshold, or a maximum contribution is given, so contributions
 *     stop growing above some earnings level;
 *   - "partial": no such stop, but a higher level has a lower marginal rate than an earlier one;
 *   - "none": a single rate, or rates that do not fall;
 *   - "no schedule": the country has no rows in the table.
 * A side (employee, employer) is "ceiling" if at least one of its schedules stops growing, "partial" if none
 * does but one has a falling rate, otherwise "none"; the schedule column lists every schedule's class. A
 * "ceiling" therefore means a ceiling on at least one contribution, not on all: in the 2025 tables Czechia
 * caps its second employee schedule only, and Luxembourg, Poland and Lithuania have an uncapped second
 * schedule next to a capped one (corrected after independent review v7, Codex N1; schedule 1 only before).
 * The five EU members outside the OECD (BG, CY, HR, MT, RO) are classified by hand from national or TEDB
 * sources (OTHER_EU below, 2026 rules); each entry names its source and the exact text it rests on, which the
 * script checks in the captured file before counting it (files kept private are checked where present).
 * Limits: "ceiling" does not say which branches are capped or at what level relative to wages; a ceiling on one
 * branch can show as "partial"; OECD schedules are 2025 rules in national currency, the five others 2026 rules;
 * TEDB data are provided by the Member States and are not legally binding; average rates exist only for the
 * OECD members (Slovenia's long-term care contribution started in July 2025).
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";

const EU_OECD = ["AUT", "BEL", "CZE", "DEU", "DNK", "ESP", "EST", "FIN", "FRA", "GRC", "HUN", "IRL", "ITA", "LTU", "LUX", "LVA", "NLD", "POL", "PRT", "SVK", "SVN", "SWE"];

// Hand classification of the EU members outside the OECD (2026 rules). quote: text that must occur in the
// source file (HTML tags and entities removed, whitespace collapsed).
const OTHER_EU = [
  { c: "BGR", employee: "ceiling", employer: "ceiling", stop: "2111.64 EUR a month",
    src: [["ec-tedb-ssc-bg-63-pension-2026", "The maximum insurance threshold on which SSCs are levied is EUR 2111.64 per month"],
          ["ec-tedb-ssc-bg-64-pension-2026", "The maximum insurance threshold on which SSCs are levied is EUR 2111.64 per month"]] },
  { c: "CYP", employee: "ceiling", employer: "ceiling", stop: "5742 EUR a month",
    src: [["cy-sis-2025-12-anotato-orio-2026", "Maximum limit – monthly paid employees : €5,742, as from 01/01/2026"]] },
  { c: "HRV", employee: "ceiling", employer: "not stated", stop: "11958 EUR a month (maximum monthly base)",
    src: [["hr-nn-2025-150-2237-osnovice-doprinosa-2026", "Najviša mjesečna osnovica, prema članku 205. Zakona, umnožak je iznosa prosječne plaće i koeficijenta 6,00 te iznosi 11.958,00 eura"]] },
  { c: "MLT", employee: "ceiling", employer: "ceiling", stop: "fixed weekly contribution from 559.31 EUR a week (born 1962 or later)",
    src: [["ec-tedb-ssc-mt-428-comments-2026", "All persons whose basic weekly wage is equal to or exceeds the amount indicated"],
          ["ec-tedb-ssc-mt-429-comments-2026", "All persons whose basic weekly wage is equal to or exceeds the amount indicated"],
          ["ec-tedb-ssc-mt-428-comments-2026", "559.31"], ["ec-tedb-ssc-mt-428-comments-2026", "55.93"]] },
  { c: "ROU", employee: "none", employer: "not stated", stop: "",
    src: [["ec-tedb-ssc-ro-880-pension-2026", '"isCrossed" : false, "value" : "No cap"'],
          ["ec-tedb-ssc-ro-880-healthcare-2026", '"isCrossed" : false, "value" : "No cap"']] },
];
const plain = (t) => t.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&#8217;|&rsquo;/g, "’").replace(/&#8211;|&ndash;/g, "–").replace(/&amp;/g, "&").replace(/\s+/g, " ");
for (const o of OTHER_EU) for (const [id, quote] of o.src) {
  const f = ["sources/files", "sources/local"].map((d) => `${d}/${id}`).flatMap((b) => ["json", "html"].map((e) => `${b}.${e}`)).find(existsSync);
  if (!f) { console.warn(`not checked (file not on this machine): ${id}`); continue; }
  const raw = readFileSync(f, "utf8");
  if (!raw.includes(quote) && !plain(raw).includes(plain(quote))) throw new Error(`${o.c}: quote not found in ${id}`);
}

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

function classifySchedule(s) {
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

function classify(rows, country) {
  const mine = rows.filter((r) => r.REF_AREA === country);
  const ids = [...new Set(mine.map((r) => r.SCHEDULE))].sort();
  if (!ids.length) return { kind: "no schedule", top: "", rate: "", detail: "" };
  const all = ids.map((id) => ({ id, ...classifySchedule(mine.filter((r) => r.SCHEDULE === id)) }));
  // a schedule with no rate and no stop (an empty second schedule) is dropped when another schedule has content
  const kept = all.filter((p) => p.rate !== "" || p.kind === "ceiling");
  const parts = kept.length ? kept : all;
  const kind = parts.some((p) => p.kind === "ceiling") ? "ceiling" : parts.some((p) => p.kind === "partial") ? "partial" : "none";
  const first = parts.find((p) => p.kind === kind);
  return { kind, top: first.top, rate: first.rate, base: parts.find((p) => p.base)?.base ?? "",
    detail: parts.map((p) => `${p.id.replace("SCHED_0", "S")}:${p.kind}`).join(" ") };
}

const ee = read("oecd-data-ssc-employee-rates-2025");
const er = read("oecd-data-ssc-employer-rates-2025");
const av = read("oecd-data-pit-ssc-average-rates-2025");
const avRate = (c, m) => {
  const r = av.find((x) => x.REF_AREA === c && x.MEASURE === m && x.INCOME_PRINCIPAL === "AW100" && x.SECTOR === "S13" && x.UNIT_MEASURE === "PT_WG_EARN_G");
  return r ? Number(r.OBS_VALUE) : null;
};

const out = [["country", "employee_schedule", "employee_stop_threshold", "employer_schedule", "employer_stop_threshold", "tax_base", "employee_ssc_avg_rate_at_aw", "employer_ssc_avg_rate_at_aw", "schedules"]];
const recs = EU_OECD.map((c) => {
  const a = classify(ee, c), b = classify(er, c);
  return { c, a, b, eeAv: avRate(c, "EESSC"), erAv: avRate(c, "ERSSC") };
});
for (const r of recs) out.push([r.c, r.a.kind, r.a.top, r.b.kind, r.b.top, r.a.base || r.b.base || "", r.eeAv?.toFixed(1) ?? "", r.erAv?.toFixed(1) ?? "", `employee ${r.a.detail}; employer ${r.b.detail}`]);
for (const o of OTHER_EU) out.push([o.c, o.employee, o.employee === "ceiling" ? o.stop : "", o.employer, o.employer === "ceiling" ? o.stop : "", o.src.map((s) => s[0]).join(" "), "", "", ""]);

const count = (k, side) => recs.filter((r) => r[side].kind === k).map((r) => r.c);
const anyCeiling = recs.filter((r) => r.a.kind === "ceiling" || r.b.kind === "ceiling").map((r) => r.c);
const anyForm = recs.filter((r) => ["ceiling", "partial"].includes(r.a.kind) || ["ceiling", "partial"].includes(r.b.kind)).map((r) => r.c);
const noForm = EU_OECD.filter((c) => !anyForm.includes(c));
const otherCap = OTHER_EU.filter((o) => o.employee === "ceiling" || o.employer === "ceiling").map((o) => o.c);
const otherNone = OTHER_EU.filter((o) => !otherCap.includes(o.c)).map((o) => o.c);
const allForm = [...anyForm, ...otherCap], allNone = [...noForm, ...otherNone];
// National-source correction discovered 5 December 2026. Preserve the OECD schedule observations;
// this is a supplement to the mixed-date baseline, not a new census of all countries at that date.
const BE_SOURCE = "be-onss-high-pay-cap-2026q4";
const bePath = `sources/local/${BE_SOURCE}.html`;
const beEvidence = ["88.434,00", "86.700,00", "85.000,00", "cotisations personnelles restent dues", "CR 1", "CR 61"];
if (existsSync(bePath)) {
  const body = plain(readFileSync(bePath, "utf8"));
  for (const anchor of beEvidence) if (!body.includes(anchor)) throw new Error(`Belgium: missing ONSS anchor ${anchor}`);
} else console.warn(`not checked (restricted source absent): ${BE_SOURCE}; see public manifest and cap-study.md`);
const correctedForm = [...new Set([...allForm, "BEL"])];
const correctedNone = allNone.filter((c) => c !== "BEL");
// Separate columns prevent the national update being mistaken for an OECD observation.
out[0].push("national_supplement_employer", "national_supplement_source", "national_supplement_scope");
for (const row of out.slice(1)) row.push(...(row[0] === "BEL"
  ? ["ceiling", BE_SOURCE, "basic employer plus wage moderation; CR1+CR61 per employer per quarter; effective Q3 2025; EUR88434 from July2026; employee and special contributions remain"]
  : ["", "", ""]));
const mean = (xs) => xs.reduce((s, x) => s + x, 0) / xs.length;
const eeVals = recs.map((r) => r.eeAv).filter((x) => x !== null), erVals = recs.map((r) => r.erAv).filter((x) => x !== null);
const notes = [
  "# source: OECD Tax Database and Taxing Wages, 2025 (oecd-data-ssc-employee-rates-2025, oecd-data-ssc-employer-rates-2025, oecd-data-pit-ssc-average-rates-2025)",
  "# coverage: 22 EU members of the OECD (OECD 2025); BGR CYP HRV MLT ROU classified by hand from TEDB and national sources (2026), tax_base column then lists the source ids",
  "# schedule classes (ours): ceiling = contributions stop above a threshold or a maximum contribution is given; partial = marginal rate falls; none = no fall; a side is ceiling if any of its schedules is (a ceiling on at least one contribution, not on all)",
  "# avg rates: % of gross wage earnings, single person without children, 100 % of average wage, general government",
  "# reuse: built from OECD Data; credit the OECD (OECD (2025), Tax Database, data.oecd.org) and include this acknowledgment requirement in any sub-licence, requiring further sub-licensees to do the same (OECD terms and conditions, section 3)",
  `# summary: countries where at least one schedule stops growing (a ceiling on at least one contribution): ${anyCeiling.length} of ${EU_OECD.length} (${anyCeiling.join(" ")})`,
  `# summary: countries with a ceiling or a falling rate (cap in some form) on either side: ${anyForm.length} of ${EU_OECD.length}; neither: ${noForm.join(" ")}`,
  `# summary: employee ceiling ${count("ceiling", "a").length}, partial ${count("partial", "a").length}, none ${count("none", "a").length}, no schedule ${count("no schedule", "a").length}; employer ceiling ${count("ceiling", "b").length}, partial ${count("partial", "b").length}, none ${count("none", "b").length}, no schedule ${count("no schedule", "b").length}`,
  `# historical source-table baseline, all 27 EU members: ceiling or falling rate on either side ${allForm.length} of 27; neither ${allNone.length}: ${allNone.join(" ")} (not a complete legal classification: Belgium national supplement below)`,
  `# corrected baseline after Belgium check 2026-12-05: ceiling or falling rate on either side ${correctedForm.length} of 27; neither identified ${correctedNone.length}: ${correctedNone.join(" ")}; only Belgium rechecked; ${BE_SOURCE}`,
  "# Belgium ONSS scope: basic employer and wage-moderation contributions above eligible quarterly wages per employer; employees and special contributions remain uncapped; not all remuneration qualifies",
  "# Belgium ONSS thresholds: EUR85000 from Q3 2025; EUR86700 January-June2026; EUR88434 from July2026. The current page formula/examples retain inconsistent older numbers; not used for a contribution calculation (Q-BE-ONSS-FORMULA in cap-study.md)",
  `# summary: unweighted mean employee SSC rate at AW ${mean(eeVals).toFixed(1)} % (n=${eeVals.length}), employer ${mean(erVals).toFixed(1)} % (n=${erVals.length}); OECD members only`,
];
writeFileSync("data/derived/eu-ssc-ceilings.csv", [...notes, ...out.map((r) => r.join(","))].join("\n") + "\n");
console.log(notes.join("\n"));
console.log(out.map((r) => r.join(" | ")).join("\n"));

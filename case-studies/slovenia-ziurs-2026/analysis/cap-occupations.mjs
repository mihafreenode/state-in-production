/**
 * Where the 7,500 EUR contribution cap (new 6.a člen ZPSV, ZIURS article 14) falls in the
 * gross pay distribution, overall and by occupation.
 *
 *   node analysis/cap-occupations.mjs
 *     writes data/derived/cap-occupations.csv (every SKP-08 group) and
 *            data/derived/cap-share-above.csv (share of employees above the threshold)
 *     and prints the groups the assignment names.
 *
 * Sources: SURS SiStat 0711359S (mean, quartiles, 10th, 90th and 99th percentile of gross
 * monthly pay by occupation, October) and 0782584S (distribution of gross monthly pay in
 * 50 EUR classes, October). Month: the latest in both tables. Source: SURS; the tables
 * below are our derivation.
 *
 * Limits written into the output: October pay of employees, not annual income; a monthly
 * cap compares to a monthly gross, so one-off payments above the cap in a single month are
 * not visible; percentiles are SURS's, nothing is interpolated except the share above the
 * threshold, which counts only whole 50 EUR classes whose lower bound is at or above it
 * (lower bound); adding the class the threshold cuts gives an upper bound.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { readPx } from "../../../tools/px.mjs";

const THRESHOLD = 7500;
const occ = readPx(readFileSync("sources/files/surs-0711359s.px"));
const dist = readPx(readFileSync("sources/files/surs-0782584s.px"));
const month = occ.dims.find((d) => d.name === "MESEC").values.at(-1);
const distMonth = dist.dims.find((d) => d.name === "MESEC").values.at(-1);
if (month !== distMonth) throw new Error(`months differ: ${month} / ${distMonth}`);

const MEASURES = ["Povprečje", "10. percentil", "Spodnji kvartil", "Mediana", "Zgornji kvartil", "90. percentil", "99. percentil"];
const csv = (v) => (v === null || v === undefined ? "" : /[",]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));
const rows = [["code", "level", "occupation", "mean", "p10", "q1", "median", "q3", "p90", "p99", "threshold_to_median", "position_of_threshold"].join(",")];
const byCode = new Map();
for (const group of occ.dims.find((d) => d.name === "SKUPINA POKLICEV").values) {
  const code = group.startsWith("Skupina poklicev") ? "SKUPAJ" : group.split(" ")[0];
  const name = code === "SKUPAJ" ? group : group.slice(code.length + 1);
  const v = MEASURES.map((m) => occ.get({ MESEC: month, "SKUPINA POKLICEV": group, SPOL: "Spol - SKUPAJ", "PLAČA": "Bruto", MERITVE: m }));
  const [, , , median, q3, p90, p99] = v;
  // Where the threshold falls, from the percentiles SURS publishes (a missing one is skipped, never assumed).
  const T = THRESHOLD, has = (x) => x !== null && x !== undefined;
  const position = has(median) && median >= T ? "pod mediano (nad pragom več kot 50 %)"
    : has(q3) && q3 >= T ? "med mediano in zgornjim kvartilom (25–50 %)"
    : has(p90) && p90 >= T ? "med zgornjim kvartilom in 90. percentilom (10–25 %)"
    : has(p99) && p99 >= T ? "med 90. in 99. percentilom (1–10 %)"
    : has(p99) ? "nad 99. percentilom (pod 1 %)"
    : has(p90) ? "nad 90. percentilom, 99. ni objavljen (pod 10 %)"
    : "ni podatka";
  byCode.set(code, { name, v, position });
  rows.push([code, code === "SKUPAJ" ? 0 : code.length, name, ...v, v[3] ? (THRESHOLD / v[3]).toFixed(2) : "", position].map(csv).join(","));
}
writeFileSync("data/derived/cap-occupations.csv", rows.join("\n") + "\n");

// Share of employees in whole 50 EUR classes at or above the threshold.
const mids = dist.dims[0].values;
let share = 0, straddling = null;
for (const m of mids) {
  const lower = Number(m) - 25;
  const p = dist.get({ [dist.dims[0].name]: m, MESEC: distMonth }) ?? 0;
  if (lower >= THRESHOLD) share += p;
  else if (lower + 50 > THRESHOLD) straddling = { m, p };
}
const upper = share + (straddling?.p ?? 0);
writeFileSync("data/derived/cap-share-above.csv", ["month,threshold,share_whole_classes_above_pct,straddling_class_midpoint,straddling_class_pct,share_upper_bound_pct", [distMonth, THRESHOLD, share.toFixed(2), straddling?.m ?? "", straddling?.p ?? "", upper.toFixed(2)].join(",")].join("\n") + "\n");

console.log(`${month}: delež zaposlenih v razredih nad ${THRESHOLD} EUR: ${share.toFixed(2)} % (razred ${straddling?.m} s ${straddling?.p} % prag seka)`);
const NAMED = ["SKUPAJ", "1120", "11", "12", "13", "1330", "2", "2144", "2151", "2152", "2511", "2512", "2514", "2519", "25", "2120", "211", "221", "2211", "2212", "2221", "24", "3"];
for (const c of NAMED) {
  const r = byCode.get(c);
  if (!r) { console.log(`${c}: ni v tabeli`); continue; }
  const [mean, , , median, , p90, p99] = r.v;
  console.log(`${c.padEnd(6)} povpr. ${mean} | mediana ${median} | P90 ${p90} | P99 ${p99} | prag: ${r.position} | ${r.name}`);
}

/**
 * Side-by-side comparison of the static fiscal estimates.
 *
 *   node tools/fiscal-compare.mjs    writes data/derived/fiscal-comparison.csv and prints it
 *
 * Reads evidence/fiscal-estimates.csv (every figure with its source and page). For each
 * measure and estimator, numeric components are summed; a range or bound ("60–100",
 * "do 100") is carried as text and not summed. The ratio column divides the Fiscal
 * Council's figure by the proposers' where both are single numbers. The estimates differ
 * in object (bill or adopted text), year and method; the table does not reconcile them, it
 * only lines them up. No network; same output every run.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const rows = parseCsv(readFileSync("evidence/fiscal-estimates.csv", "utf8")).filter((r) => r.basis === "statično" && r.unit === "mio EUR");
const ESTIMATORS = ["predlagatelji", "Vlada", "Fiskalni svet", "Ministrstvo za finance (nova vlada)"];
const measures = [...new Set(rows.map((r) => r.measure))];
const numeric = (v) => /^\d+(\.\d+)?$/.test(v);

const cell = (measure, estimator) => {
  const parts = rows.filter((r) => r.measure === measure && r.estimator === estimator);
  if (parts.length === 0) return "";
  if (parts.every((p) => numeric(p.value))) return String(Math.round(parts.reduce((s, p) => s + Number(p.value), 0) * 10) / 10);
  if (parts.length === 1) return parts[0].value;
  throw new Error(`${measure}/${estimator}: cannot sum ${parts.map((p) => p.value).join(" + ")}`);
};

const out = [["measure", ...ESTIMATORS, "fs_to_proposers"].join(",")];
for (const m of measures) {
  const values = ESTIMATORS.map((e) => cell(m, e));
  const [p, , f] = values;
  const ratio = numeric(p) && numeric(f) && Number(p) > 0 ? (Number(f) / Number(p)).toFixed(1) : "";
  out.push([m, ...values, ratio].map((v) => (/[",]/.test(v) ? `"${v}"` : v)).join(","));
}
// Sum of the single-number measure rows per estimator (the "skupaj" row is the estimator's own
// total and is left out); empty if any measure cell is a range or missing.
const sums = ESTIMATORS.map((e) => {
  const cells = measures.filter((m) => m !== "skupaj").map((m) => cell(m, e));
  return cells.every(numeric) ? String(Math.round(cells.reduce((acc, v) => acc + Number(v), 0) * 10) / 10) : "";
});
out.push(["vsota ukrepov", ...sums, ""].join(","));
writeFileSync("data/derived/fiscal-comparison.csv", out.join("\n") + "\n");
console.log(out.join("\n"));

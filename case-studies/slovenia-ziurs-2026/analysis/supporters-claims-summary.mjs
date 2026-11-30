/**
 * Count the checked claims of the act's supporters by source and verdict.
 *
 *   node analysis/supporters-claims-summary.mjs
 *     writes data/derived/supporters-claims-summary.csv
 *
 * Input: evidence/supporters-claims.csv (one row per factual claim, with the verdict against the
 * evidence register). The NSi FAQ repeats the campaign site's FAQ, so the same claim can appear
 * under two sources; the totals row counts rows, not distinct claims.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const rows = parseCsv(readFileSync("evidence/supporters-claims.csv", "utf8"));
const VERDICTS = ["supported", "partly", "contradicted", "not addressed"];
const sources = [...new Set(rows.map((r) => r.source_id))];
const count = (filter) => VERDICTS.map((v) => rows.filter((r) => filter(r) && r.verdict === v).length);
const out = [["source_id", ...VERDICTS.map((v) => v.replace(" ", "_")), "rows"].join(",")];
for (const s of sources) { const c = count((r) => r.source_id === s); out.push([s, ...c, c.reduce((a, b) => a + b, 0)].join(",")); }
const all = count(() => true);
out.push(["all", ...all, all.reduce((a, b) => a + b, 0)].join(","));
const other = rows.filter((r) => !VERDICTS.includes(r.verdict));
if (other.length) throw new Error("unknown verdicts: " + [...new Set(other.map((r) => r.verdict))].join(", "));
writeFileSync("data/derived/supporters-claims-summary.csv", out.join("\n") + "\n");
console.log(out.join("\n"));

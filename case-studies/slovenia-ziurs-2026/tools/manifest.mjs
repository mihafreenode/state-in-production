/**
 * Check the legislative change manifest and derive its dependency table.
 *
 *   node tools/manifest.mjs
 *     checks evidence/change-manifest.csv and writes data/derived/manifest-dependencies.csv
 *     (one row per dependency: from, to, type, symmetric flag) and prints counts.
 *
 * Checks: every adopted article 1–63 appears exactly once; controlled columns use their
 * scales; every dependency names an existing article and a known type; target_act agrees
 * with evidence/ziurs-adopted-articles.csv. A failed check exits non-zero. No network.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const rows = parseCsv(readFileSync("evidence/change-manifest.csv", "utf8"));
const index = new Map(parseCsv(readFileSync("evidence/ziurs-adopted-articles.csv", "utf8")).map((r) => [r.article, r]));
const problems = [];
const SCALES = {
  change_type: ["vsebinska", "tehnična", "prehodna", "končna", "začasni ukrep"],
  implementation: ["nizka", "srednja", "visoka"],
  reversibility: ["lahka", "srednja", "težka"],
  checked_on_image: ["da", "ne"],
};
const TYPES = ["pravna", "fiskalna", "cilj"];

const seen = new Map();
for (const r of rows) seen.set(r.article, (seen.get(r.article) ?? 0) + 1);
for (let a = 1; a <= 63; a++) {
  const n = seen.get(String(a)) ?? 0;
  if (n !== 1) problems.push(`article ${a}: ${n} rows`);
}
const edges = [];
for (const r of rows) {
  for (const [col, allowed] of Object.entries(SCALES)) if (!allowed.includes(r[col])) problems.push(`article ${r.article}: ${col}=${JSON.stringify(r[col])}`);
  if (!/^(trajno|enkratno|začasno)/.test(r.permanence)) problems.push(`article ${r.article}: permanence=${JSON.stringify(r.permanence)}`);
  const i = index.get(r.article);
  if (i && i.target_act && r.target_act && !r.target_act.includes(i.target_act)) problems.push(`article ${r.article}: target_act ${r.target_act} vs index ${i.target_act}`);
  for (const d of r.dependencies.split(";").map((s) => s.trim()).filter(Boolean)) {
    const m = d.match(/^(\d+):(\w+)$/);
    if (!m || !TYPES.includes(m[2]) || !index.has(m[1])) { problems.push(`article ${r.article}: dependency ${JSON.stringify(d)}`); continue; }
    if (m[1] !== r.article) edges.push({ from: r.article, to: m[1], type: m[2] });
  }
}
const key = (e) => `${e.from}>${e.to}>${e.type}`;
const set = new Set(edges.map(key));
const out = ["from,to,type,declared_both_ways", ...edges
  .sort((a, b) => +a.from - +b.from || +a.to - +b.to || a.type.localeCompare(b.type))
  .map((e) => [e.from, e.to, e.type, set.has(`${e.to}>${e.from}>${e.type}`) ? "da" : "ne"].join(","))];
writeFileSync("data/derived/manifest-dependencies.csv", out.join("\n") + "\n");

const count = (col) => Object.entries(rows.reduce((m, r) => ({ ...m, [r[col]]: (m[r[col]] ?? 0) + 1 }), {})).map(([k, v]) => `${k}: ${v}`).join(", ");
console.log(`${rows.length} rows; ${edges.length} dependencies (${TYPES.map((t) => `${t} ${edges.filter((e) => e.type === t).length}`).join(", ")})`);
for (const c of ["change_type", "implementation", "reversibility", "checked_on_image"]) console.log(`${c}: ${count(c)}`);
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

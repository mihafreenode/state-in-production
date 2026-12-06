/**
 * How much ZIURS's rank by the spread of its amending articles across policy fields (eff_fields_amending, OMB20)
 * depends on the hand-made field table (analysis/policy-fields.csv). Recomputes the effective number of fields
 * (sum n)^2 / sum n^2 for every law in the census from data/derived/census-fields.csv, first as the census does,
 * then with neighbouring fields merged. Added after independent review v8 (Fable N8). No network; deterministic.
 *
 *   node analysis/census-sensitivity.mjs   (run from the case-study directory, after omnibus-breadth.mjs --census)
 *
 * Writes data/derived/census-field-sensitivity.csv and data/derived/census-repeal-sensitivity.csv (see the second part). census-fields.csv is keyed by abbreviation, and nine abbreviations
 * are shared by two laws in the census, so the count is of abbreviations (849), not laws (857); ZIURS's rank is the same.
 */
import { readFileSync, writeFileSync } from "node:fs";

const lines = readFileSync("data/derived/census-fields.csv", "utf8").trim().split("\n");
const head = lines[0].split(",");
const col = Object.fromEntries(head.map((h, i) => [h, i]));
const SKIP = new Set(["", "neopredeljeno", "interventni_zakoni"]);
const VARIANTS = [
  ["as in the census", {}],
  ["taxes and social insurance as one field (public levies)", { socialno_zavarovanje: "davki" }],
  ["social insurance and health as one field", { zdravstvo: "socialno_zavarovanje" }],
  ["taxes, social insurance and health as one field", { socialno_zavarovanje: "davki", zdravstvo: "davki" }],
];

const out = [["variant", "abbreviations_with_value", "ziurs_value", "ziurs_rank", "laws_above_ziurs"].join(",")];
for (const [name, merge] of VARIANTS) {
  const counts = new Map();
  for (const l of lines.slice(1)) {
    const f = l.split(",");
    if (f[col.amending] !== "da" || SKIP.has(f[col.amended_field])) continue;
    const field = merge[f[col.amended_field]] ?? f[col.amended_field];
    const m = counts.get(f[col.kratica]) ?? new Map();
    m.set(field, (m.get(field) ?? 0) + 1);
    counts.set(f[col.kratica], m);
  }
  const eff = [...counts].map(([k, m]) => {
    const n = [...m.values()];
    const s = n.reduce((a, b) => a + b, 0);
    return [k, Math.round((s * s / n.reduce((a, b) => a + b * b, 0)) * 100) / 100];
  });
  const z = eff.find(([k]) => k === "ZIURS")[1];
  const above = eff.filter(([, v]) => v > z).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  out.push([`"${name}"`, eff.length, z, above.length + 1, `"${above.map(([k, v]) => `${k} ${v}`).join("; ")}"`].join(","));
}
writeFileSync("data/derived/census-field-sensitivity.csv", out.join("\n") + "\n");
console.log(out.join("\n"));

// Partial repeals (independent review v8, Fable N7). OMB18 counts an act only when the law amends it; an act the law
// only repeals in part ("preneha veljati tretji odstavek …", sometimes with replacement wording, as in ZIN-B) is not
// counted. census-breadth-acts.csv does not tell a partial repeal from the repeal of a whole act replaced by a new
// law, so adding every act with a repeal clause gives an upper bound, not a corrected count.
const parse = (l) => { const o = []; let f = "", q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"' && l[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; } else if (c === '"') q = true; else if (c === ",") { o.push(f); f = ""; } else f += c; } o.push(f); return o; };
const acts = readFileSync("data/derived/census-breadth-acts.csv", "utf8").trim().split("\n").slice(1).map(parse);
const blines = readFileSync("data/derived/census-breadth.csv", "utf8").trim().split("\n");
const bh = parse(blines[0]);
const laws = blines.slice(1).map(parse).map((r) => Object.fromEntries(bh.map((k, i) => [k, r[i]])));
const CRISIS = /novela:|interventn|nujnih ukrepih|začasnih ukrepih|ukrepih za odpravo posledic|covid/i;
const extra = new Map();
for (const [, source, , key, amended, , repealed] of acts) {
  if (repealed !== "true" || amended !== "false" || CRISIS.test(key)) continue;
  const s = extra.get(source) ?? new Set();
  s.add(key.replace(/^\S+\s/, "")); // a citation key carries the Gazette number first; compare by name
  extra.set(source, s);
}
const rep = [["threshold", "laws_counted", "laws_upper_bound", "not_government_upper_bound"].join(",")];
for (const k of [2, 5, 9]) {
  const counted = laws.filter((r) => +r.amended_standing_other >= k);
  const upper = laws.filter((r) => +r.amended_standing_other + (extra.get(r.source)?.size ?? 0) >= k);
  const ng = upper.filter((r) => r.proposer !== "Vlada").map((r) => `${r.kratica} ${+r.amended_standing_other + (extra.get(r.source)?.size ?? 0)}`);
  rep.push([k, counted.length, upper.length, `"${ng.join("; ")}"`].join(","));
}
const top = laws.map((r) => [r.kratica, +r.amended_standing_other + (extra.get(r.source)?.size ?? 0)]).filter(([, n]) => n >= 9).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
rep.push(`"upper bound, nine or more","","","${top.map(([k, n]) => `${k} ${n}`).join("; ")}"`);
writeFileSync("data/derived/census-repeal-sensitivity.csv", rep.join("\n") + "\n");
console.log(rep.join("\n"));

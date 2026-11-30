/**
 * Mechanical check of the adopted text's references to its own articles.
 *
 *   node tools/check-references.mjs          (run from the case-study directory)
 *
 * Reads the adopted text (sources/files/dz-15x-2839512cd88e-1.pdf) and the article
 * table (evidence/ziurs-adopted-articles.csv), and writes
 * data/derived/ziurs-internal-references.csv: one row per reference that an article
 * of ZIURS makes to another article of ZIURS.
 *
 * The recognition and the checks are in ../../tools/law-references.mjs, which says
 * what is and is not treated as a reference. This script supplies the ZIURS input:
 * the article texts, and as each article's subject the section it belongs to in the
 * article table. "other-subject" is a signal that a reference may be wrong, not a
 * finding that it is; evidence/structural-integrity.md has the reading.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv, requirePoppler } from "../../../tools/lib-env.mjs";
import { internalReferences } from "../../../tools/law-references.mjs";

const table = parseCsv(readFileSync("evidence/ziurs-adopted-articles.csv", "utf8"));
const row = (n) => table.find((r) => Number(r.article) === n);
const actOf = (n) => row(n)?.target_act.replace(/ \(.*\)$/, "") ?? "";

const text = execFileSync(requirePoppler("pdftotext"), ["-enc", "UTF-8", "sources/files/dz-15x-2839512cd88e-1.pdf", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "");
const lines = text.replaceAll("\f", "\n").split("\n").map((l) => l.trim()).filter((l) => l !== "" && !/^\d+$/.test(l));
const starts = []; let from = 0;
for (let a = 1; a <= table.length; a++) {
  const i = lines.findIndex((l, k) => k >= from && new RegExp(`^${a}\\. člen$`).test(l));
  if (i === -1) throw new Error(`heading ${a}. člen not found`);
  starts.push(i); from = i + 1;
}
const articles = starts.map((s, k) => ({ number: k + 1, subject: row(k + 1).section, text: lines.slice(s + 1, k + 1 < starts.length ? starts[k + 1] : lines.length).join(" ") }));

const csv = (v) => { const t = String(v ?? ""); return /[",\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };
const refs = internalReferences(articles);
writeFileSync("data/derived/ziurs-internal-references.csv", ["from_article,from_act,to_article,to_act,check,quote", ...refs.map((r) => [r.from, actOf(r.from), r.to, actOf(r.to), r.check, r.quote].map(csv).join(","))].join("\n") + "\n");
const count = {}; for (const r of refs) count[r.check] = (count[r.check] ?? 0) + 1;
console.log(`${refs.length} internal references: ` + Object.entries(count).map(([k, v]) => `${k} ${v}`).join(", "));

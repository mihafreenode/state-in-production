/**
 * Mechanical check of the adopted text's references to its own articles.
 *
 *   node tools/check-references.mjs          (run from the case-study directory)
 *
 * Reads the adopted text (sources/files/dz-15x-2839512cd88e-1.pdf) and the article
 * table (evidence/ziurs-adopted-articles.csv) and writes
 * data/derived/ziurs-internal-references.csv: one row per reference that an article
 * of ZIURS makes to another article of ZIURS.
 *
 * What counts as a reference to ZIURS itself: outside quoted text, "N. člen tega
 * zakona" and a bare "(N. člen)". Inside » « the words "tega zakona" mean the act
 * being amended, so quoted text is removed first.
 *
 * Checks, all mechanical:
 *   missing      the article referred to does not exist
 *   other-subject  the referring article and the article referred to are in differently
 *                named sections of the article table (for example a penalty in the VAT
 *                measure pointing at an article that amends the health insurance act)
 *   ok           neither of the above
 *
 * "other-subject" is a signal that a reference may be wrong, not a finding that it is:
 * whether a reference is a defect, and what follows legally, is for a reader to judge.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv, poppler } from "../../../tools/lib-env.mjs";

const table = parseCsv(readFileSync("evidence/ziurs-adopted-articles.csv", "utf8"));
const act = (n) => table.find((r) => Number(r.article) === n)?.target_act.replace(/ \(.*\)$/, "") ?? null;
const section = (n) => table.find((r) => Number(r.article) === n)?.section ?? "";

const text = execFileSync(poppler("pdftotext"), ["-enc", "UTF-8", "sources/files/dz-15x-2839512cd88e-1.pdf", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "");
const lines = text.replaceAll("\f", "\n").split("\n").map((l) => l.trim()).filter((l) => l !== "" && !/^\d+$/.test(l));

// split into articles on headings in order
const starts = []; let from = 0;
for (let a = 1; a <= table.length; a++) {
  const i = lines.findIndex((l, k) => k >= from && new RegExp(`^${a}\\. člen$`).test(l));
  if (i === -1) throw new Error(`heading ${a}. člen not found`);
  starts.push(i); from = i + 1;
}
const csv = (v) => { const t = String(v ?? ""); return /[",\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };
const rows = ["from_article,from_act,to_article,to_act,check,quote"];
const count = {};
starts.forEach((s, k) => {
  const n = k + 1;
  const body = lines.slice(s + 1, k + 1 < starts.length ? starts[k + 1] : lines.length).join(" ").replace(/»[^«]*«/g, " ");
  const refs = [];
  for (const m of body.matchAll(/((?:\d+\.,? (?:in )?)+)člen(?:a|u|om|i)? tega zakona/g)) for (const d of m[1].matchAll(/\d+/g)) refs.push([Number(d[0]), m[0]]);
  for (const m of body.matchAll(/\((\d+)\. člen\)/g)) refs.push([Number(m[1]), m[0]]);
  for (const [to, quote] of refs) {
    const check = act(to) === null ? "missing" : section(to) !== section(n) ? "other-subject" : "ok";
    count[check] = (count[check] ?? 0) + 1;
    rows.push([n, act(n), to, act(to) ?? "", check, quote.replace(/\s+/g, " ")].map(csv).join(","));
  }
});
writeFileSync("data/derived/ziurs-internal-references.csv", rows.join("\n") + "\n");
console.log(`${rows.length - 1} internal references: ` + Object.entries(count).map(([k, v]) => `${k} ${v}`).join(", "));

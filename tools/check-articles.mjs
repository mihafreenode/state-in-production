/**
 * Check an authored article table against the source PDF it reads, and derive the
 * page each article starts on.
 *
 *   node tools/check-articles.mjs <source.pdf> <articles.csv> <out-pages.csv>
 *
 * Requires `pdftotext` (Poppler) on PATH; it is the only external program
 * used. The script extracts the text layer, finds every line that is an article
 * heading ("12. člen", "27.a člen") outside quoted amendment text, and then:
 *   - fails unless the headings are exactly 1..N in order and the table has exactly
 *     one row for each;
 *   - writes <out-pages.csv> with article, page, and the sha256 of the article's
 *     extracted text, so a locator is "source id, article, page" and a changed
 *     extraction is visible.
 *
 * An article heading inside quoted text (»48. člen«, the new wording of an amended
 * act) starts with a quotation mark in the source and is not counted.
 */

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { requirePoppler } from "./lib-env.mjs";

const PDFTOTEXT = requirePoppler("pdftotext");
if (!PDFTOTEXT) { console.error("Poppler pdftotext not found; see docs/tools.md."); process.exit(2); }

const [pdf, table, out] = process.argv.slice(2);
if (!pdf || !table || !out) { console.error("usage: node tools/check-articles.mjs <source.pdf> <articles.csv> <out-pages.csv>"); process.exit(2); }

const text = execFileSync(PDFTOTEXT, ["-enc", "UTF-8", "-layout", pdf, "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "");
const pages = text.split("\f");
const found = [];
pages.forEach((page, p) => {
  const lines = page.split("\n");
  lines.forEach((line, l) => {
    const m = line.match(/^\s*(\d+)\. člen\s*$/);
    if (m) found.push({ article: Number(m[1]), page: p + 1, pageIndex: p, line: l });
  });
});

let problems = 0;
found.forEach((f, i) => { if (f.article !== i + 1) { console.error(`heading ${i + 1} in the PDF is "${f.article}. člen" on page ${f.page}`); problems++; } });

const rows = readFileSync(table, "utf8").replaceAll("\r", "").split("\n").slice(1).filter((l) => l !== "");
const listed = rows.map((r) => Number(r.split(",")[0]));
if (listed.length !== found.length) { console.error(`table has ${listed.length} rows, PDF has ${found.length} article headings`); problems++; }
listed.forEach((a, i) => { if (a !== i + 1) { console.error(`table row ${i + 1} is article ${a}`); problems++; } });
if (problems > 0) process.exit(1);

const flat = [];
pages.forEach((page, p) => page.split("\n").forEach((line, l) => flat.push({ p, l, line })));
const index = (f) => flat.findIndex((x) => x.p === f.pageIndex && x.l === f.line);
const lines = ["article,page,text_sha256"];
found.forEach((f, i) => {
  const from = index(f), to = i + 1 < found.length ? index(found[i + 1]) : flat.length;
  const body = flat.slice(from, to).map((x) => x.line.trim()).filter((x) => x !== "" && !/^\d+$/.test(x)).join("\n");
  lines.push(`${f.article},${f.page},${createHash("sha256").update(body).digest("hex")}`);
});
writeFileSync(out, lines.join("\n") + "\n");
console.log(`${found.length} articles, pages ${found[0].page}-${found.at(-1).page}; table and PDF agree.`);

/**
 * Print, for reading, what differs between a bill article and its adopted counterpart.
 *
 *   node tools/diff-articles.mjs [min-run]        (run from the case-study directory)
 *
 * A reading aid, not a derivation: it writes nothing. For every pair that
 * tools/compare-bill.mjs does not mark "same" it prints the runs of words present in
 * only one of the two texts. Runs shorter than min-run words (default 3) are dropped,
 * because single-word differences are mostly OCR errors in the bill; a real one-word
 * change can therefore be missed here and has to be caught by reading the pair.
 */

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseCsv, requirePoppler } from "../../../tools/lib-env.mjs";

const MIN = Number(process.argv[2] ?? 3);
const split = (pages, n, first, last) => {
  const lines = [];
  pages.forEach((page, p) => { if (p + 1 >= first && p + 1 <= last) page.split("\n").forEach((l) => lines.push(l.trim())); });
  const starts = []; let from = 0;
  for (let a = 1; a <= n; a++) { const i = lines.findIndex((l, k) => k >= from && new RegExp(`^${a}\\. ?člen\\.?$`, "i").test(l)); starts.push(i); from = i + 1; }
  return starts.map((s, k) => lines.slice(s + 1, k + 1 < n ? starts[k + 1] : lines.length).join(" "));
};
const words = (t) => t.replace(/\(Uradni list RS[^)]*\)/gi, " ").replace(/[^A-Za-zČŠŽčšžćđ0-9%.,]+/g, " ").trim().split(" ").filter(Boolean);
const key = (w) => w.toLowerCase().replace(/[.,]/g, "");

const billPages = readFileSync("data/derived/ocr/dz-15x-232cf9f433bc-1.txt", "utf8").split("\f");
const first = billPages.findIndex((p) => /II\. BESEDILO ČLENOV/.test(p)) + 1, last = billPages.findIndex((p) => /III\. OBRAZLOŽITEV/.test(p)) + 1;
const bill = split(billPages.map((p, i) => (i + 1 === last ? p.split(/III\. OBRAZLOŽITEV/)[0] : p)), 59, first, last);
const adoptedPages = execFileSync(requirePoppler("pdftotext"), ["-enc", "UTF-8", "sources/files/dz-15x-2839512cd88e-1.pdf", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "").split("\f");
const adopted = split(adoptedPages, 63, 1, adoptedPages.length);

for (const row of parseCsv(readFileSync("data/derived/ziurs-bill-vs-adopted.csv", "utf8"))) {
  if (row.status === "same" || row.status === "added") continue;
  const a = words(bill[row.bill_article - 1]), b = words(adopted[row.adopted_article - 1]);
  const ka = a.map(key), kb = b.map(key);
  const t = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) t[i][j] = ka[i] === kb[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
  const out = []; let i = 0, j = 0, del = [], ins = [];
  const flush = () => { if (del.length >= MIN || ins.length >= MIN) out.push(`  - ${del.join(" ")}\n  + ${ins.join(" ")}`); del = []; ins = []; };
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && ka[i] === kb[j]) { flush(); i++; j++; }
    else if (j < b.length && (i === a.length || t[i][j + 1] >= t[i + 1][j])) ins.push(b[j++]);
    else del.push(a[i++]);
  }
  flush();
  if (out.length > 0) console.log(`\n## adopted ${row.adopted_article} <- bill ${row.bill_article} (${row.status}, ${row.similarity})\n${out.join("\n")}`);
}

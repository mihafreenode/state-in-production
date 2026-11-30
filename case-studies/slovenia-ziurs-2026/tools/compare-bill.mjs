/**
 * Compare the original bill with the adopted text, article by article.
 *
 *   node tools/compare-bill.mjs          (run from the case-study directory)
 *
 * Inputs
 *   data/derived/ocr/dz-15x-232cf9f433bc-1.txt   recognised text of the bill of 10 April 2026 (a scan)
 *   sources/files/dz-15x-2839512cd88e-1.pdf      the text adopted on 11 May 2026 (text layer)
 * Output
 *   data/derived/ziurs-bill-vs-adopted.csv
 *
 * The bill has 59 articles and the adopted text 63. ADDED lists the adopted articles
 * that have no counterpart in the bill; every other adopted article is paired with
 * the bill article in the same position. The pairing is a claim, and the similarity
 * column is its check: a wrong pairing shows as two unrelated texts.
 *
 * similarity = 2 x (longest common subsequence of words) / (words in both), after
 * lower-casing and dropping punctuation and Official Gazette citation lists. The bill
 * text is OCR output, so a pair of identical articles scores a little under 1. The
 * score triages what to read; it does not say what changed. An article is "same" at
 * 0.97 or more, "edited" at 0.80 or more, otherwise "rewritten".
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { poppler } from "../../../tools/lib-env.mjs";

const ADDED = [28, 31, 36, 47];
const BILL = "data/derived/ocr/dz-15x-232cf9f433bc-1.txt";
const ADOPTED = "sources/files/dz-15x-2839512cd88e-1.pdf";

/** Split a text into articles 1..n by finding each next heading in order. */
function articles(pages, n, firstPage, lastPage) {
  const lines = [];
  pages.forEach((page, p) => { if (p + 1 >= firstPage && p + 1 <= lastPage) page.split("\n").forEach((line) => lines.push({ page: p + 1, text: line.trim() })); });
  const starts = [];
  let from = 0;
  for (let a = 1; a <= n; a++) {
    const i = lines.findIndex((l, k) => k >= from && new RegExp(`^${a}\\. ?člen\\.?$`, "i").test(l.text));
    if (i === -1) throw new Error(`heading "${a}. člen" not found after line ${from}`);
    starts.push(i); from = i + 1;
  }
  return starts.map((s, k) => ({ article: k + 1, page: lines[s].page, text: lines.slice(s + 1, k + 1 < n ? starts[k + 1] : lines.length).map((l) => l.text).join(" ") }));
}

const words = (text) => text.toLowerCase()
  .replace(/\(uradni list rs[^)]*\)/g, " ")          // citation lists differ only by OCR noise
  .replace(/[^a-zčšžćđ0-9]+/g, " ").trim().split(" ").filter((w) => w.length > 1 || /\d/.test(w));

function lcs(a, b) {
  let prev = new Uint16Array(b.length + 1), cur = new Uint16Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) cur[j] = a[i - 1] === b[j - 1] ? prev[j - 1] + 1 : Math.max(prev[j], cur[j - 1]);
    [prev, cur] = [cur, prev];
  }
  return prev[b.length];
}

const billPages = readFileSync(BILL, "utf8").split("\f");
const first = billPages.findIndex((p) => /II\. BESEDILO ČLENOV/.test(p)) + 1;
const last = billPages.findIndex((p) => /III\. OBRAZLOŽITEV/.test(p)) + 1;
if (first === 0 || last === 0) throw new Error("the bill's article section was not found in the recognised text");
const billText = billPages.map((p, i) => (i + 1 === last ? p.split(/III\. OBRAZLOŽITEV/)[0] : p));
const bill = articles(billText, 59, first, last);

const adoptedPages = execFileSync(poppler("pdftotext"), ["-enc", "UTF-8", ADOPTED, "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "").split("\f");
const adopted = articles(adoptedPages, 63, 1, adoptedPages.length);

const rows = ["adopted_article,adopted_page,bill_article,bill_page,adopted_words,bill_words,similarity,status"];
let b = 0;
for (const a of adopted) {
  if (ADDED.includes(a.article)) { rows.push([a.article, a.page, "", "", words(a.text).length, "", "", "added"].join(",")); continue; }
  const o = bill[b++];
  const wa = words(a.text), wo = words(o.text);
  const s = (2 * lcs(wa, wo)) / (wa.length + wo.length);
  rows.push([a.article, a.page, o.article, o.page, wa.length, wo.length, s.toFixed(3), s >= 0.97 ? "same" : s >= 0.8 ? "edited" : "rewritten"].join(","));
}
if (b !== bill.length) throw new Error(`pairing used ${b} of ${bill.length} bill articles`);
writeFileSync("data/derived/ziurs-bill-vs-adopted.csv", rows.join("\n") + "\n");
const count = {}; for (const r of rows.slice(1)) { const s = r.split(",").at(-1); count[s] = (count[s] ?? 0) + 1; }
console.log(`bill pages ${first}-${last}; ` + Object.entries(count).map(([k, v]) => `${k}: ${v}`).join(", "));

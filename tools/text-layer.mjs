/**
 * Report which captured PDFs have a text layer.
 *
 *   node tools/text-layer.mjs data/derived/source-text-layer.csv
 *
 * For every PDF in sources/manifest.csv: page count and the number of non-space
 * characters `pdftotext` extracts. A document with pages and almost no characters is
 * a scan and has to be read as images or OCRed; a claim about its content cannot be
 * checked by text search. Requires `pdftotext` on PATH.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { locate, requirePoppler } from "./lib-env.mjs";

const PDFTOTEXT = requirePoppler("pdftotext");
if (!PDFTOTEXT) { console.error("Poppler pdftotext not found; see docs/tools.md."); process.exit(2); }

const out = process.argv[2];
if (!out) { console.error("usage: node tools/text-layer.mjs <out.csv>"); process.exit(2); }

const lines = ["id,pages,characters,characters_per_page,text_layer"];
for (const row of readFileSync("sources/manifest.csv", "utf8").split("\n").slice(1)) {
  const id = row.split(",")[0];
  const m = row.match(/sources\/files\/[a-z0-9-]+\.pdf/);
  if (!m) continue;
  const file = locate(m[0]);
  if (file === null) { console.error("text-layer: " + id + " is not on this machine; run capture-source --fetch-missing first."); process.exit(1); }
  const text = execFileSync(PDFTOTEXT, ["-enc", "UTF-8", file, "-"], { encoding: "utf8", maxBuffer: 1 << 28 });
  const pages = text.split("\f").length - 1 || 1;
  const characters = text.replace(/\s/g, "").length;
  const perPage = Math.round(characters / pages);
  lines.push([id, pages, characters, perPage, perPage >= 200 ? "yes" : perPage >= 20 ? "partial" : "no"].join(","));
}
writeFileSync(out, lines.join("\n") + "\n");
console.log(`${lines.length - 1} PDFs.`);

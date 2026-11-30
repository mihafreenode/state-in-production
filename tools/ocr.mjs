/**
 * Recognise the text of scanned sources.
 *
 *   node tools/ocr.mjs <source-id> [<source-id> ...]
 *   node tools/ocr.mjs --scans        every PDF that data/derived/source-text-layer.csv marks "no"
 *
 * For each source: pdftoppm renders every page as a 300 dpi greyscale PNG in a
 * temporary directory, tesseract reads it with languages slv+eng, and the pages are
 * written to data/derived/ocr/<source-id>.txt separated by form feeds (page N of the
 * text is page N of the PDF). data/derived/ocr/index.csv records, per source, pages,
 * characters, settings and the sha256 of the output.
 *
 * The output is a derivation and contains recognition errors. It makes a scan
 * searchable; a quotation or a number taken from it is checked against the page
 * image before it is used. A source that already has an output is skipped; delete
 * the output to redo it. Text recognised from a source that is kept out of the public
 * repository (sources/rights.csv) goes to data/local/ocr/, which git ignores; the
 * index lists it by hash only.
 */

import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { locate, requirePoppler, privateIds, toolEnv } from "./lib-env.mjs";

const DPI = 300, LANG = "slv+eng", PSM = "3", WORKERS = 4;
const OUT = "data/derived/ocr", PRIVATE_OUT = "data/local/ocr";
const restricted = privateIds();
const outFor = (id) => (restricted.has(id) ? PRIVATE_OUT : OUT);
const env = toolEnv();

const manifest = new Map();
for (const row of readFileSync("sources/manifest.csv", "utf8").split("\n").slice(1)) {
  const m = row.match(/sources\/files\/([a-z0-9-]+)\.pdf/);
  if (m && locate(m[0])) manifest.set(m[1], locate(m[0]));
}

let ids = process.argv.slice(2);
if (ids[0] === "--scans") {
  ids = readFileSync("data/derived/source-text-layer.csv", "utf8").split("\n").slice(1).filter((l) => l.endsWith(",no")).map((l) => l.split(",")[0]);
}
if (ids.length === 0) { console.error("usage: node tools/ocr.mjs <source-id> ... | --scans"); process.exit(2); }

const recognise = (png) => new Promise((resolve, reject) => {
  const p = spawn("tesseract", [png, "stdout", "-l", LANG, "--psm", PSM, "--dpi", String(DPI)], { env });
  const chunks = [];
  p.stdout.on("data", (c) => chunks.push(c));
  p.on("error", reject);
  p.on("close", (code) => (code === 0 ? resolve(Buffer.concat(chunks).toString("utf8")) : reject(new Error(`tesseract exited ${code} on ${png}`))));
});

mkdirSync(OUT, { recursive: true });
for (const id of ids) {
  const pdf = manifest.get(id);
  if (!pdf) { console.error(`ocr: ${id} is not a PDF in the manifest, or its file is not on this machine (run capture-source.mjs --fetch-missing).`); process.exitCode = 1; continue; }
  const target = `${outFor(id)}/${id}.txt`;
  mkdirSync(outFor(id), { recursive: true });
  if (existsSync(target)) continue;
  const tmp = mkdtempSync(path.join(os.tmpdir(), "ocr-"));
  try {
    const r = spawnSync(requirePoppler("pdftoppm"), ["-r", String(DPI), "-gray", "-png", pdf, path.join(tmp, "p")], { encoding: "utf8", env });
    if (r.status !== 0) throw new Error(`pdftoppm failed: ${r.stderr}`);
    const pngs = readdirSync(tmp).filter((f) => f.endsWith(".png")).sort((a, b) => Number(a.match(/(\d+)\.png$/)[1]) - Number(b.match(/(\d+)\.png$/)[1]));
    const pages = new Array(pngs.length);
    let next = 0;
    await Promise.all(Array.from({ length: WORKERS }, async () => {
      while (next < pngs.length) { const i = next++; pages[i] = (await recognise(path.join(tmp, pngs[i]))).replaceAll("\r", "").replaceAll("\f", "").trimEnd(); }
    }));
    writeFileSync(target, pages.join("\n\f") + "\n");
    console.log(`${id}: ${pages.length} pages, ${pages.join("").replace(/\s/g, "").length} characters`);
  } catch (e) {
    console.error(`ocr: ${id}: ${e.message}`); process.exitCode = 1;
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

const version = (spawnSync("tesseract", ["--version"], { encoding: "utf8", env }).stdout ?? "").split("\n")[0].trim();
const texts = [OUT, PRIVATE_OUT].filter((d) => existsSync(d)).flatMap((d) => readdirSync(d).filter((f) => f.endsWith(".txt")).map((f) => [f, d]));
const rows = texts.sort((a, b) => a[0].localeCompare(b[0])).map(([f, d]) => {
  const text = readFileSync(`${d}/${f}`);
  const s = text.toString("utf8");
  return [f.replace(/\.txt$/, ""), s.split("\f").length, s.replace(/\s/g, "").length, LANG, DPI, PSM, createHash("sha256").update(text).digest("hex")].join(",");
});
writeFileSync(`${OUT}/index.csv`, ["source_id,pages,characters,languages,dpi,psm,text_sha256", ...rows].join("\n") + "\n");
console.log(`index: ${rows.length} sources; ${version}`);

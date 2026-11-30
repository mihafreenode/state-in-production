/**
 * Check that the external tools this repository relies on are installed, and
 * optionally record their versions.
 *
 *   node tools/check-tools.mjs                    report, exit 1 if a required tool is missing
 *   node tools/check-tools.mjs --record <file>    also write the report to <file>
 *
 * The list here and the list in docs/tools.md are the same list. Extracted text and
 * OCR output depend on the tool, its version and, for OCR, the language model files,
 * so what was used to produce data/derived/ is recorded there with --record,
 * including the sha256 of each language model.
 */

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { poppler, toolEnv } from "./lib-env.mjs";

const env = toolEnv();
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: "utf8", env });
  return r.error ? null : `${r.stdout ?? ""}\n${r.stderr ?? ""}`.replaceAll("\r", "").trim();
};
const firstLine = (s) => (s ?? "").split("\n").find((l) => l.trim() !== "")?.trim() ?? "";

const TOOLS = [
  { name: "node", need: ">= 24", probe: () => run(process.execPath, ["--version"]), ok: (o) => Number(o.match(/v(\d+)/)?.[1]) >= 24 },
  { name: "git", need: "any recent", probe: () => run("git", ["--version"]), ok: () => true },
  { name: "pdftotext", need: "Poppler", probe: () => (poppler("pdftotext") ? run(poppler("pdftotext"), ["-v"]) : null), ok: (o) => /poppler/i.test(o) },
  { name: "pdftoppm", need: "Poppler", probe: () => (poppler("pdftoppm") ? run(poppler("pdftoppm"), ["-v"]) : null), ok: (o) => /poppler/i.test(o) },
  { name: "tesseract", need: ">= 5", probe: () => run("tesseract", ["--version"]), ok: (o) => Number(o.match(/tesseract\s+v?(\d+)/i)?.[1]) >= 5 },
];
const LANGUAGES = ["slv", "eng"];

const report = [];
let missing = 0;
for (const t of TOOLS) {
  const out = t.probe();
  if (out === null || out === "") { report.push(`MISSING  ${t.name}  (need ${t.need})`); missing++; continue; }
  const good = t.ok(out);
  if (!good) missing++;
  report.push(`${good ? "ok     " : "WRONG  "}  ${t.name}  ${firstLine(out)}${good ? "" : `  (need ${t.need}${t.hint ? "; " + t.hint : ""})`}`);
}
const langs = run("tesseract", ["--list-langs"]) ?? "";
const dataDir = langs.match(/languages in "(.+?)"/)?.[1] ?? "";
for (const lang of LANGUAGES) {
  const have = langs.split("\n").map((l) => l.trim()).includes(lang);
  if (!have) { missing++; report.push(`MISSING  tesseract language ${lang}`); continue; }
  const file = path.join(dataDir, `${lang}.traineddata`);
  const hash = existsSync(file) ? createHash("sha256").update(readFileSync(file)).digest("hex") : "file not found";
  report.push(`ok       tesseract language ${lang}  ${lang}.traineddata sha256:${hash}`);
}

const text = report.join("\n") + "\n";
process.stdout.write(text);
const i = process.argv.indexOf("--record");
if (i !== -1 && missing === 0) writeFileSync(process.argv[i + 1], text);
if (i !== -1 && missing > 0) console.error("check-tools: not recorded, because something is missing.");
process.exit(missing === 0 ? 0 : 1);

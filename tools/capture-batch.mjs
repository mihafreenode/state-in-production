/**
 * Capture every attachment listed by tools/dz-file-index.mjs that is not yet in the manifest.
 *
 *   node tools/capture-batch.mjs data/derived/dz-epa-0015-x-attachments.csv "Državni zbor RS" parliamentary-material
 *
 * One request at a time with a pause between them. A failure is reported and the run
 * continues, so the list of what could not be obtained is part of the output.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const [list, publisher, kind] = process.argv.slice(2);
if (!list || !publisher || !kind) { console.error("usage: node tools/capture-batch.mjs <attachments.csv> <publisher> <kind>"); process.exit(2); }

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length > 0) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

const manifestPath = path.join(HERE, "..", "sources", "manifest.csv");
const have = new Set(existsSync(manifestPath) ? parseCsv(readFileSync(manifestPath, "utf8")).map((r) => r.id) : []);
const failed = [];
let captured = 0;
for (const a of parseCsv(readFileSync(list, "utf8"))) {
  if (have.has(a.source_id)) continue;
  const title = `${a.title.replace(/\s+/g, " ").trim()} [${a.type}; ${a.unid}; priloga ${a.n}]`;
  const args = [path.join(HERE, "capture-source.mjs"), "--id", a.source_id, "--url", a.url, "--title", title, "--publisher", publisher, "--kind", kind];
  if (a.date) args.push("--date", a.date);
  if (a.author) args.push("--note", `Author as recorded by the publisher: ${a.author.replace(/\s+/g, " ").trim()}`);
  const run = spawnSync(process.execPath, args, { encoding: "utf8" });
  if (run.status === 0) { captured++; process.stdout.write(run.stdout); }
  else { failed.push(a.source_id); process.stdout.write(`FAILED ${a.source_id}: ${(run.stderr || "").trim()}\n`); }
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 700);
}
console.log(`capture-batch: ${captured} captured, ${failed.length} failed${failed.length ? ": " + failed.join(", ") : ""}.`);

/**
 * Does every evidence record in a semantic-core inquiry point at a captured source, with the
 * capture time the manifest recorded?
 *
 *   node ../../tools/inquiry-provenance.mjs model/*-inquiry.json     (from a case-study directory)
 *
 * semantic-core validates an inquiry's structure, not that its provenance matches this
 * repository's manifest. A capture time typed by hand can be wrong and still validate; this
 * happened while writing the ZIURS participants inquiry (three of seven records). The source id
 * is the last segment of `provenance.source`. Sources outside the manifest (for example the
 * owner's own prompt) are reported as "not a captured source" and are not errors; a wrong time
 * is. Exits 1 if any time differs.
 *
 * Limits: it checks the id and the time only, not that the excerpt is in the source.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsv } from "./lib-env.mjs";

/** Compare each evidence record's provenance with the manifest rows. */
export function checkProvenance(inquiry, manifestRows) {
  const retrieved = new Map(manifestRows.map((r) => [r.id, r.retrieved_utc]));
  return (inquiry.model?.evidence ?? []).map((e) => {
    const source = String(e.provenance?.source ?? "");
    const id = source.split("/").pop();
    const recorded = e.provenance?.capturedAt;
    if (!retrieved.has(id)) return { evidence: e.id, source: id, check: "not-captured" };
    const expected = retrieved.get(id);
    return { evidence: e.id, source: id, check: recorded === expected ? "ok" : "time-differs", recorded, expected };
  });
}

const invoked = process.argv[1] !== undefined && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) {
  const files = process.argv.slice(2);
  if (files.length === 0) {
    console.error("usage: node ../../tools/inquiry-provenance.mjs <inquiry.json> ...   (from a case-study directory)");
    process.exit(2);
  }
  const rows = parseCsv(readFileSync(path.join(process.cwd(), "sources", "manifest.csv"), "utf8"));
  let differs = 0;
  for (const file of files) {
    const results = checkProvenance(JSON.parse(readFileSync(file, "utf8")), rows);
    for (const r of results) {
      if (r.check === "time-differs") { differs++; console.log(`${file}  ${r.evidence}  ${r.source}: capturedAt ${r.recorded}, manifest ${r.expected}`); }
      if (r.check === "not-captured") console.log(`${file}  ${r.evidence}  ${r.source}: not a captured source`);
    }
    const ok = results.filter((r) => r.check === "ok").length;
    console.log(`${file}: ${ok} of ${results.length} evidence records match the manifest`);
  }
  process.exit(differs > 0 ? 1 : 0);
}

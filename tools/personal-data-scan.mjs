/**
 * A proportionate screen for incidental personal data in the public corpus.
 *
 *   node tools/personal-data-scan.mjs
 *
 * Reads the text of every source kept in the public repository (text layer, or
 * recognised text for scans) and reports lines that look like a private e-mail
 * address, a mobile number, a personal identification number (EMŠO, 13 digits) or a
 * home address. Institutional addresses and switchboard numbers are expected in
 * official documents and are not reported. It is a screen, not a guarantee: it
 * cannot see handwritten signatures or text the OCR misread, and a hit still has to
 * be judged by a person.
 */

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { inHexId, locate, parseCsv, requirePoppler, privateIds } from "./lib-env.mjs";

const PDFTOTEXT = requirePoppler("pdftotext");
const restricted = privateIds();
const INSTITUTIONAL = /@(dz-rs|gov|ds-rs|us-rs|fs-rs|dvk-rs|zzzs|zpiz|sodisce|ajpes|pisrs|uradni-list|nsi|sds|svoboda|levica|socialnidemokrati|ks-ks|[a-z-]+\.gov)\.?[a-z.]*\b/i;
const CHECKS = [
  ["private e-mail", /[\w.+-]+@[\w-]+\.[\w.-]+/g, (m) => !INSTITUTIONAL.test(m) && /@(gmail|yahoo|hotmail|outlook|siol|t-2|amis|telemach|icloud|proton|live)\./i.test(m)],
  // Digits inside a long hexadecimal ID or hash are not a phone number (met in DZ open data, 2 December 2026).
  ["mobile number", /(?<!\d)(?:\+386\s?|0)(?:30|31|40|41|51|64|65|68|69|70|71)[\s/-]?\d{3}[\s-]?\d{3}(?!\d)/g, (m, text, i) => !inHexId(text, i, m.length)],
  ["EMŠO", /(?<!\d)[0-3]\d[01]\d[09]\d{2}50\d{6}(?!\d)/g, () => true],
  ["home address", /\b(stanujoč[a]?|stalno prebivališče:|naslov prebivališča)\b[^\n]{0,60}/gi, () => true],
];

let hits = 0, scanned = 0;
for (const s of parseCsv(readFileSync("sources/manifest.csv", "utf8"))) {
  const file = locate(s.path); // a public source may have been captured to sources/local/ and moved
  if (restricted.has(s.id) || file === null) continue;
  let text = "";
  const ocr = `data/derived/ocr/${s.id}.txt`;
  if (existsSync(ocr)) text = readFileSync(ocr, "utf8");
  else if (file.endsWith(".pdf")) text = execFileSync(PDFTOTEXT, ["-enc", "UTF-8", file, "-"], { encoding: "utf8", maxBuffer: 1 << 28 });
  else text = readFileSync(file, "utf8").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ");
  scanned++;
  for (const [label, pattern, keep] of CHECKS) {
    const found = [...new Set([...text.matchAll(pattern)].filter((m) => keep(m[0], text, m.index)).map((m) => m[0]))];
    if (found.length > 0) { hits += found.length; console.log(`${s.id}  ${label}: ${found.slice(0, 4).join(" | ")}${found.length > 4 ? ` (+${found.length - 4})` : ""}`); }
  }
}
console.log(`scanned ${scanned} public sources; ${hits} hits.`);

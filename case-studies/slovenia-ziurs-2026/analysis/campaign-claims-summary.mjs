/**
 * Count the checked campaign claims of both sides by source and verdict.
 *
 *   node analysis/campaign-claims-summary.mjs
 *     writes data/derived/campaign-claims-summary.csv
 *
 * Input: evidence/supporters-claims.csv and evidence/opponents-claims.csv (one row per factual
 * claim, with the verdict against the evidence register; both checked by the same method), and
 * evidence/campaign-chats-claims.csv (the organisers' answers to the same questions in the RTV
 * referendum chats; its column side is ZA or PROTI, read from each organiser's own answers). The
 * chats are counted per organiser and in a separate total, "klepeti", next to each side's "all". The
 * claims made in the National Assembly debate of 2 December 2026 (evidence/dz-debate-claims.csv, side ZA
 * for the coalition and the Government, PROTI for the opposition) are counted in a total "dz-2026-12-02", and
 * those reported from the closing TV debate of 3 December 2026 (evidence/tv-debate-claims.csv, MMC's live
 * summary, side as RTV seated the guests) in a total "soocenje-2026-12-03". Text
 * repeated on several pages is recorded under each source, so the rows count claim records, not
 * distinct claims; the side totals are therefore not a measure of how many distinct claims each side
 * made, and the shares depend on what each side chose to publish.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const VERDICTS = ["supported", "partly", "contradicted", "not addressed"];
const SIDES = [["zagovorniki", "evidence/supporters-claims.csv"], ["nasprotniki", "evidence/opponents-claims.csv"]];
const out = [["side", "source_id", ...VERDICTS.map((v) => v.replace(" ", "_")), "rows"].join(",")];
for (const [side, file] of SIDES) {
  const rows = parseCsv(readFileSync(file, "utf8"));
  const other = rows.filter((r) => !VERDICTS.includes(r.verdict));
  if (other.length) throw new Error(`${file}: unknown verdicts ${[...new Set(other.map((r) => r.verdict))].join(", ")}`);
  const line = (label, filter) => {
    const c = VERDICTS.map((v) => rows.filter((r) => filter(r) && r.verdict === v).length);
    out.push([side, label, ...c, c.reduce((a, b) => a + b, 0)].join(","));
  };
  for (const s of [...new Set(rows.map((r) => r.source_id))]) line(s, (r) => r.source_id === s);
  line("all", () => true);
}
for (const [file, total, perSource] of [["evidence/campaign-chats-claims.csv", "klepeti", true], ["evidence/dz-debate-claims.csv", "dz-2026-12-02", false], ["evidence/tv-debate-claims.csv", "soocenje-2026-12-03", false]]) {
  const sided = parseCsv(readFileSync(file, "utf8"));
  const unknown = sided.filter((r) => !VERDICTS.includes(r.verdict) || !["ZA", "PROTI"].includes(r.side));
  if (unknown.length) throw new Error(`${file}: ${unknown.length} rows with an unknown verdict or side`);
  for (const [code, side] of [["ZA", "zagovorniki"], ["PROTI", "nasprotniki"]]) {
    const rows = sided.filter((r) => r.side === code);
    const line = (label, filter) => {
      const c = VERDICTS.map((v) => rows.filter((r) => filter(r) && r.verdict === v).length);
      out.push([side, label, ...c, c.reduce((a, b) => a + b, 0)].join(","));
    };
    if (perSource) for (const s of [...new Set(rows.map((r) => r.source_id))]) line(s, (r) => r.source_id === s);
    line(total, () => true);
  }
}
writeFileSync("data/derived/campaign-claims-summary.csv", out.join("\n") + "\n");
console.log(out.join("\n"));

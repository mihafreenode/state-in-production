/**
 * Index the amendments filed in committee and test, mechanically, whether the wording
 * each one proposed is in the adopted text.
 *
 *   node tools/amendments-index.mjs          (run from the case-study directory)
 *
 * Input   sources/files/dz-15x-8537077bb6f4-2.pdf   "Pregled amandmajev", working material of
 *                                                   the committee, 7 May 2026 (text layer)
 *         sources/files/dz-15x-2839512cd88e-1.pdf   the adopted text
 * Output  data/derived/ziurs-committee-amendments.csv
 *
 * One row per amendment: the bill article it addresses, its number under that article,
 * who filed it and when, how many passages of new wording it quotes (» « passages of
 * at least 40 characters), and how many of those passages occur verbatim in the
 * adopted text after normalising case, spacing and punctuation.
 *
 * What the last two columns mean. "3 of 3" says the adopted text contains wording
 * identical to what this amendment proposed. It does not say this amendment is where
 * the wording came from: two amendments can propose the same words, and the overview
 * does not record which were adopted. "0 of n" says the proposed wording is not in
 * the adopted text. Amendments that only delete, or quote less than 40 characters,
 * have nothing to test and show 0 of 0.
 */

import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { requirePoppler } from "../../../tools/lib-env.mjs";

const read = (f) => execFileSync(requirePoppler("pdftotext"), ["-enc", "UTF-8", f, "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "").replaceAll("\f", "\n");
const norm = (s) => s.toLowerCase().replace(/[^a-zčšžćđ0-9%]+/g, " ").trim();
const csv = (v) => { const t = String(v ?? ""); return /[",\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };

const adopted = norm(read("sources/files/dz-15x-2839512cd88e-1.pdf").split("\n").filter((l) => !/^\s*\d+\s*$/.test(l)).join(" "));
const overview = read("sources/files/dz-15x-8537077bb6f4-2.pdf").split("\n").map((l) => l.trim()).filter((l) => l !== "" && !/^\d+$/.test(l));

const rows = [];
let target = null, current = null;
const close = () => { if (current) rows.push(current); current = null; };
for (const line of overview) {
  const head = line.match(/^(?:K|Za) (novemu )?(\d+\.[a-z]?) členu?(?: se doda)?/);
  if (head && line.length < 60) { close(); target = (head[1] ? "new " : "") + head[2].replace(/\.$/, ""); continue; }
  const number = line.match(/^(\d+)\.$/);
  if (number && target !== null) { close(); current = { target, n: Number(number[1]), text: "" }; continue; }
  if (current) current.text += " " + line;
}
close();

const out = ["bill_article,amendment,proposer,filed,quoted_passages,passages_in_adopted_text,opening"];
for (const r of rows) {
  const [body, tail = ""] = r.text.split(/Predlagatelj:\s*Vloženo:\s*Odločitev:/);
  const filed = tail.match(/(\d{2})\. (\d{2})\. (\d{4})/);
  const proposer = (filed ? tail.slice(0, filed.index) : tail).replace(/Poslanska skupina [^,]*/g, "").replace(/ - /g, " ").replace(/\s+/g, " ").replace(/ ,/g, ",").trim();
  const passages = [...body.matchAll(/»([^«]{40,})«/g)].map((m) => norm(m[1])).filter((p) => p.length >= 40);
  const present = passages.filter((p) => adopted.includes(p)).length;
  out.push([r.target, r.n, proposer, filed ? `${filed[3]}-${filed[2]}-${filed[1]}` : "", passages.length, present, body.replace(/\s+/g, " ").trim().slice(0, 110)].map(csv).join(","));
}
writeFileSync("data/derived/ziurs-committee-amendments.csv", out.join("\n") + "\n");

console.log(`${rows.length} amendments indexed.`);

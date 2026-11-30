/**
 * How long adopted bills of the 10th term took from filing to the final vote, by procedure.
 * A comparator for the ZIURS timeline (evidence/timeline.md).
 *
 *   node analysis/procedure-durations.mjs
 *     writes data/derived/procedure-durations.csv (one row per adopted bill) and prints a summary
 *
 * Source: the National Assembly's open data snapshot sources/files/dz-opendata-pz-20261130.xml
 * (all bills of term X as of 30 November 2026). A bill counts as adopted if it has a reading
 * record in phase "sprejet predlog". Filing date: the bill folder's KARTICA_DATUM. Adoption: the
 * latest vote time (GLASOVANJE_CAS) on the bill's other readings (not the "sprejet predlog" or
 * referendum records) or on its "Glasovanje o zakonu v celoti" documents; a bill with no such vote is
 * listed as undated, not guessed.
 * Days are calendar days. The snapshot is a regular line-oriented export, read with patterns as
 * in tools/dz-file-index.mjs; a folder or reading that cannot be read stops the script.
 *
 * Only term X bills (EPA ending in -X) are counted. Limits: one term, a few months; bills still in procedure are not counted, so long procedures
 * are under-represented (right censoring). Proposer type is read from the proposer field.
 */

import { readFileSync, writeFileSync } from "node:fs";

const xml = readFileSync("sources/files/dz-opendata-pz-20261130.xml", "utf8");
const first = (block, tag) => { const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`)); return m ? m[1].trim() : ""; };
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };

const folders = new Map();
for (const m of xml.matchAll(/<PREDPIS>([\s\S]*?)<\/PREDPIS>/g)) {
  const card = m[1].split("<PODDOKUMENTI>")[0];
  if (first(card, "KARTICA_VRSTA") !== "Predlog zakona-MAPA") continue;
  const epa = first(card, "KARTICA_EPA");
  if (!epa) throw new Error("folder without EPA");
  folders.set(epa, { epa, kratica: first(card, "KARTICA_KRATICA"), naziv: first(card, "KARTICA_NAZIV"), filed: first(card, "KARTICA_DATUM"), postopek: first(card, "KARTICA_POSTOPEK"), predlagatelj: first(card, "KARTICA_PREDLAGATELJ") });
}
// Final votes may sit on a separate "Glasovanje o zakonu v celoti" document of the same bill.
const finalVotes = new Map();
for (const m of xml.matchAll(/<DOKUMENT>([\s\S]*?)<\/DOKUMENT>/g)) {
  const card = m[1].split("<PODDOKUMENTI>")[0];
  if (first(card, "KARTICA_VRSTA") !== "Glasovanje o zakonu v celoti") continue;
  const epa = first(card, "KARTICA_EPA");
  for (const t of m[1].matchAll(/<GLASOVANJE_CAS>([^<]+)<\/GLASOVANJE_CAS>/g)) finalVotes.set(epa, [...(finalVotes.get(epa) ?? []), t[1]]);
}
// Votes on the readings that decide the bill. The "sprejet predlog" record and the referendum
// record are excluded: they can carry later votes (for ZIURS, the 27 May vote on referendum
// inadmissibility sits on the "sprejet predlog" record).
const readingVotes = new Map();
const adoptedEpas = new Set();
for (const m of xml.matchAll(/<OBRAVNAVA_PREDPISA>([\s\S]*?)<\/OBRAVNAVA_PREDPISA>/g)) {
  const card = m[1].split("<PODDOKUMENTI>")[0];
  const epa = first(card, "KARTICA_EPA");
  if (!epa.endsWith("-X")) continue; // bills of earlier terms also appear in the export
  const phase = first(card, "KARTICA_FAZA_POSTOPKA");
  if (phase === "sprejet predlog") { adoptedEpas.add(epa); continue; }
  if (/referendum/i.test(phase)) continue;
  for (const t of m[1].matchAll(/<GLASOVANJE_CAS>([^<]+)<\/GLASOVANJE_CAS>/g)) readingVotes.set(epa, [...(readingVotes.get(epa) ?? []), t[1]]);
}
const adopted = new Map();
const undated = [];
for (const epa of adoptedEpas) {
  const times = [...(readingVotes.get(epa) ?? []), ...(finalVotes.get(epa) ?? [])].sort();
  if (times.length === 0) { undated.push(epa); continue; }
  adopted.set(epa, times.at(-1).slice(0, 10));
}

const day = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 86400000;
const rows = [];
for (const [epa, when] of adopted) {
  const f = folders.get(epa);
  if (!f || !/^\d{4}-\d{2}-\d{2}$/.test(f.filed)) throw new Error(`${epa}: adopted reading without a readable folder`);
  const proposer = /^Vlada/.test(f.predlagatelj) ? "Vlada" : /poslan/i.test(f.predlagatelj) ? "poslanci" : "drugi";
  rows.push({ ...f, proposer, adopted: when, days: day(when) - day(f.filed) });
}
rows.sort((a, b) => a.epa.localeCompare(b.epa));
const cols = ["epa", "kratica", "naziv", "postopek", "proposer", "filed", "adopted", "days"];
writeFileSync("data/derived/procedure-durations.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");

const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const n = s.length; return n === 0 ? null : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const groups = new Map();
for (const r of rows) for (const k of [`postopek=${r.postopek}`, `predlagatelj=${r.proposer}`, `${r.postopek}/${r.proposer}`]) { if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r.days); }
console.log(`${folders.size} bills in the snapshot, ${rows.length} adopted with a date; undated: ${undated.join(", ") || "none"}`);
for (const [k, xs] of [...groups].sort()) console.log(`${k}: n=${xs.length}, mediana ${median(xs)}, min ${Math.min(...xs)}, max ${Math.max(...xs)}`);
const z = rows.find((r) => r.epa === "0015-X");
if (z) console.log(`ZIURS: ${z.postopek}, ${z.days} dni; rednih z manj ali enako dnevi: ${rows.filter((r) => r.postopek === "redni" && r.days <= z.days).length} od ${rows.filter((r) => r.postopek === "redni").length}`);

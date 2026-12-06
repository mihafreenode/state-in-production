/**
 * ZIURS against the other intervention laws of terms VI to X: procedure, proposer, filing to adoption,
 * and whether a referendum stage was recorded. A comparator for hypotheses H6 and H8.
 *
 *   node analysis/intervention-laws.mjs
 *     writes data/derived/intervention-laws.csv (one row per selected bill) and prints a summary
 *
 * Sources: the National Assembly's open data, one snapshot per term:
 *   sources/files/dz-opendata-pz6-20261202.xml ... pz9 (terms VI to IX, closed terms) and
 *   sources/files/dz-opendata-pz-20261130.xml (term X).
 * Selection, mechanical, by the bill folder's title (KARTICA_NAZIV):
 *   - a new law of several intervention measures: the title starts with "Zakon o interventnih
 *     ukrepih", "Zakon o dodatnih interventnih ukrepih" or "Interventni zakon" (single-measure laws,
 *     "o interventnem ukrepu ...", "o interventnem odvzemu ...", are left out); or
 *   - ZUJF, the 2012 omnibus act the research uses as a precedent ("Zakon za uravnoteženje javnih financ");
 *   - amending acts ("Zakon o spremembah ...", "o dopolnitvi ...") are excluded, and so is the
 *     municipal ZUUJFO, which is not an omnibus.
 * Adoption and its date are read as in analysis/procedure-durations.mjs: a reading record in phase
 * "sprejet predlog", dated by the latest vote on the bill's other readings or its final-vote documents.
 * A bill with a reading record whose phase mentions a referendum is marked referendum=da.
 * Limits: the title is a proxy. "Interventni" says how the proposer labelled the bill, not how many
 * acts it amends; the open data do not record that, so breadth is not compared. Days are calendar days.
 */

import { readFileSync, writeFileSync } from "node:fs";

const FILES = [
  ["VI", "sources/files/dz-opendata-pz6-20261202.xml"],
  ["VII", "sources/files/dz-opendata-pz7-20261202.xml"],
  ["VIII", "sources/files/dz-opendata-pz8-20261202.xml"],
  ["IX", "sources/files/dz-opendata-pz9-20261202.xml"],
  ["X", "sources/files/dz-opendata-pz-20261130.xml"],
];
const SELECT = /^(Zakon o (dodatnih )?interventnih ukrepih|Interventni zakon|Zakon za uravnoteženje javnih financ$)/;
const first = (block, tag) => { const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`)); return m ? m[1].trim() : ""; };
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };
const day = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) / 86400000;

const rows = [];
for (const [term, file] of FILES) {
  const xml = readFileSync(file, "utf8");
  const suffix = `-${term}`;
  const folders = new Map();
  for (const m of xml.matchAll(/<PREDPIS>([\s\S]*?)<\/PREDPIS>/g)) {
    const card = m[1].split("<PODDOKUMENTI>")[0];
    if (first(card, "KARTICA_VRSTA") !== "Predlog zakona-MAPA") continue;
    const epa = first(card, "KARTICA_EPA");
    const naziv = first(card, "KARTICA_NAZIV");
    // A bill carried over from the previous term keeps its EPA suffix. None of the selected titles is carried
    // over in these files; the check keeps it so (independent review v8, Fable N1).
    if (!epa.endsWith(suffix) && SELECT.test(naziv)) throw new Error(`${epa}: carried-over intervention law`);
    if (!epa.endsWith(suffix)) continue;
    if (!SELECT.test(naziv)) continue;
    folders.set(epa, { term, epa, kratica: first(card, "KARTICA_KRATICA"), naziv, filed: first(card, "KARTICA_DATUM"), postopek: first(card, "KARTICA_POSTOPEK"), predlagatelj: first(card, "KARTICA_PREDLAGATELJ") });
  }
  if (term === "X") folders.set("0015-X", folders.get("0015-X") ?? null); // ZIURS is always included
  const finalVotes = new Map();
  for (const m of xml.matchAll(/<DOKUMENT>([\s\S]*?)<\/DOKUMENT>/g)) {
    const card = m[1].split("<PODDOKUMENTI>")[0];
    if (first(card, "KARTICA_VRSTA") !== "Glasovanje o zakonu v celoti") continue;
    const epa = first(card, "KARTICA_EPA");
    if (!folders.has(epa)) continue;
    for (const t of m[1].matchAll(/<GLASOVANJE_CAS>([^<]+)<\/GLASOVANJE_CAS>/g)) finalVotes.set(epa, [...(finalVotes.get(epa) ?? []), t[1]]);
  }
  const readingVotes = new Map(), adopted = new Set(), referendum = new Set();
  for (const m of xml.matchAll(/<OBRAVNAVA_PREDPISA>([\s\S]*?)<\/OBRAVNAVA_PREDPISA>/g)) {
    const card = m[1].split("<PODDOKUMENTI>")[0];
    const epa = first(card, "KARTICA_EPA");
    if (!folders.has(epa)) continue;
    const phase = first(card, "KARTICA_FAZA_POSTOPKA");
    if (phase === "sprejet predlog") { adopted.add(epa); continue; }
    if (/referendum/i.test(phase)) { referendum.add(epa); continue; }
    for (const t of m[1].matchAll(/<GLASOVANJE_CAS>([^<]+)<\/GLASOVANJE_CAS>/g)) readingVotes.set(epa, [...(readingVotes.get(epa) ?? []), t[1]]);
  }
  for (const [epa, f] of folders) {
    if (!f) throw new Error(`${epa}: ZIURS folder not found in ${file}`);
    const times = [...(readingVotes.get(epa) ?? []), ...(finalVotes.get(epa) ?? [])].sort();
    const isAdopted = adopted.has(epa);
    const when = isAdopted && times.length ? times.at(-1).slice(0, 10) : "";
    const proposer = /^Vlada/.test(f.predlagatelj) ? "Vlada" : /poslan/i.test(f.predlagatelj) ? "poslanci" : "drugi";
    rows.push({ ...f, proposer, adopted: isAdopted ? "da" : "ne", adopted_on: when, days: when ? day(when) - day(f.filed) : "", referendum: referendum.has(epa) ? "da" : "ne" });
  }
}
rows.sort((a, b) => a.filed.localeCompare(b.filed) || a.epa.localeCompare(b.epa));
const cols = ["term", "epa", "kratica", "naziv", "postopek", "proposer", "filed", "adopted", "adopted_on", "days", "referendum"];
writeFileSync("data/derived/intervention-laws.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");

const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const n = s.length; return n === 0 ? null : n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const dated = rows.filter((r) => r.days !== "");
console.log(`${rows.length} selected bills, ${rows.filter((r) => r.adopted === "da").length} adopted, ${dated.length} with a date`);
for (const key of ["postopek", "proposer"]) {
  for (const v of [...new Set(rows.map((r) => r[key]))].sort()) {
    const g = rows.filter((r) => r[key] === v), d = dated.filter((r) => r[key] === v).map((r) => r.days);
    console.log(`${key}=${v}: ${g.length} bills, ${g.filter((r) => r.adopted === "da").length} adopted, median days ${median(d)}, range ${d.length ? `${Math.min(...d)}-${Math.max(...d)}` : "-"}`);
  }
}
console.log(`members' bills adopted: ${rows.filter((r) => r.proposer === "poslanci" && r.adopted === "da").map((r) => `${r.kratica} (${r.epa})`).join(", ") || "none"}`);
console.log(`referendum stage recorded: ${rows.filter((r) => r.referendum === "da").map((r) => `${r.kratica} (${r.epa})`).join(", ") || "none"}`);

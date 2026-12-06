/**
 * Census of adopted laws of terms VI to X (owner decision prompts/2026-12-06-full-census-adopted-laws.md),
 * for the breadth, heterogeneity and cross-field-tie measures of analysis/omnibus-breadth.mjs (H6, H8).
 *
 *   node analysis/law-census.mjs
 *     writes data/derived/law-census.csv (one row per adopted law; its source id and adopted-text url)
 *
 * Source: the National Assembly's open data, sources/files/dz-opendata-pz{6..9}-20261202.xml and
 * dz-opendata-pz-20261130.xml. No network.
 * Population: every bill folder ("Predlog zakona-MAPA") of the term whose adopted text ("Besedilo zakona poslano
 * Državnemu svetu") is in the file, whatever its later phase (adopted; ended after a failed re-vote on a veto or a
 * referendum rejection; at the referendum stage), except ratifications of treaties (procedure "ratifikacija"):
 * they enact a treaty and do not amend Slovenian acts. Amending acts ("Zakon o spremembah …") are included.
 * The adopted text is "Besedilo zakona poslano Državnemu svetu" (its "- NOVO" version when there is one).
 * Source ids: the 83 laws already captured keep their ids (dz-adopted-*, ZIURS dz-15x-2839512cd88e-1); the
 * others are dz-census-<epa>-<abbreviation>, kept in sources/local/ by the owner's storage decision.
 * Limits: the open data's phase field is taken as given; a law adopted after the snapshot dates is not in
 * it; a law without the document is listed with an empty url and is not measured.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const FILES = [["VI", "pz6-20261202"], ["VII", "pz7-20261202"], ["VIII", "pz8-20261202"], ["IX", "pz9-20261202"], ["X", "pz-20261130"]];
const g = (b, t) => (b.match(new RegExp(`<${t}>([^<]*)</${t}>`)) ?? [])[1] ?? "";
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };
const ascii = (s) => s.toLowerCase().replace(/č/g, "c").replace(/š/g, "s").replace(/ž/g, "z").replace(/ć/g, "c").replace(/đ/g, "d").replace(/[^a-z0-9-]/g, "");
const manifestIds = new Set(parseCsv(readFileSync("sources/manifest.csv", "utf8")).map((r) => r.id));
const omnibus = new Map(parseCsv(readFileSync("data/derived/omnibus-laws.csv", "utf8")).map((r) => [r.epa, r.group]));

const rows = [];
for (const [term, f] of FILES) {
  const xml = readFileSync(`sources/files/dz-opendata-${f}.xml`, "utf8");
  const laws = new Map();
  for (const m of xml.matchAll(/<PREDPIS>([\s\S]*?)<\/PREDPIS>/g)) {
    const c = m[1].split("<PODDOKUMENTI>")[0];
    const epa = g(c, "KARTICA_EPA");
    // A bill carried over from the previous term keeps its EPA suffix (e.g. 2707-VIII in the IX file); it is
    // included where its adopted text was sent (corrected after independent review v8, Fable N1).
    if (g(c, "KARTICA_VRSTA") !== "Predlog zakona-MAPA") continue;
    const postopek = g(c, "KARTICA_POSTOPEK");
    if (postopek === "ratifikacija") continue;
    const kratica = g(c, "KARTICA_KRATICA");
    laws.set(epa, { term, epa, kratica, postopek, faza: g(c, "KARTICA_FAZA_POSTOPKA"), predlagatelj: g(c, "KARTICA_PREDLAGATELJ"), naziv: g(c, "KARTICA_NAZIV"),
      omnibus_group: omnibus.get(epa) ?? "", document: "", date: "", url: "", vrsta: "" });
  }
  for (const m of xml.matchAll(/<DOKUMENT>([\s\S]*?)<\/DOKUMENT>/g)) {
    const c = m[1].split("<PODDOKUMENTI>")[0];
    const law = laws.get(g(c, "KARTICA_EPA"));
    const v = g(c, "KARTICA_VRSTA");
    if (!law || !v.startsWith("Besedilo zakona poslano Državnemu svetu")) continue;
    if (law.document && !v.includes("NOVO")) continue;
    const url = (c.match(/<PRIPONKA_KLIC>([^<]*)/) ?? [])[1] ?? "";
    Object.assign(law, { document: g(c, "UNID"), date: g(c, "KARTICA_DATUM"), vrsta: v, url: url.replace(/&amp;/g, "&").replace(/^http:/, "https:") });
  }
  // Population: every law the National Assembly adopted, i.e. whose adopted text it sent to the National
  // Council, whatever happened next (phase "sprejet predlog"; "konec postopka" after a failed re-vote on a veto
  // or a rejection at referendum; a referendum stage, like ZIURS and ZPPre-B).
  // A carried-over folder whose text was sent before the first text of this term's own bills was adopted in the
  // previous term (its file moved on because of a veto or a referendum): it is assigned to that term, or left
  // out if that term is before VI (the Family Code, 0817-V, sent in June 2011).
  const own = [...laws.values()].filter((l) => l.url && l.epa.endsWith(`-${term}`)).map((l) => l.date).sort()[0];
  const prev = FILES[FILES.findIndex(([t]) => t === term) - 1]?.[0];
  for (const l of laws.values()) {
    if (!l.url) continue;
    if (!l.epa.endsWith(`-${term}`) && l.date < own) {
      if (!prev) { console.log(`outside terms VI-X: ${l.epa} ${l.kratica}, text sent ${l.date}`); continue; }
      l.term = prev;
    }
    if (rows.some((r) => r.epa === l.epa)) throw new Error(`${l.epa}: adopted text in two terms`);
    rows.push(l);
  }
}
for (const r of rows) {
  const old = `dz-adopted-${r.epa.toLowerCase()}-${ascii(r.kratica)}`;
  r.source = r.epa === "0015-X" ? "dz-15x-2839512cd88e-1" : manifestIds.has(old) ? old : `dz-census-${r.epa.toLowerCase()}-${ascii(r.kratica) || "x"}`;
}
const cols = ["term", "epa", "kratica", "postopek", "faza", "predlagatelj", "naziv", "omnibus_group", "source", "document", "date", "url"];
writeFileSync("data/derived/law-census.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");
const missing = rows.filter((r) => !r.url);
console.log(`${rows.length} adopted laws (ratifications excluded); ${rows.filter((r) => r.omnibus_group).length} in the 83-law set; ${missing.length} without an adopted text`);
for (const r of missing) console.log("no text:", r.epa, r.kratica, r.naziv.slice(0, 80));
const dup = rows.map((r) => r.source).filter((s, i, a) => a.indexOf(s) !== i);
if (dup.length) console.log("duplicate ids:", dup.join(" "));

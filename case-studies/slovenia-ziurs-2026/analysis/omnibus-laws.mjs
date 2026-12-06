/**
 * The extended comparison set for the breadth and heterogeneity analysis (H6, H8): adopted new laws of
 * terms VI to X that are candidates for omnibus legislation, and for each the National Assembly document
 * holding its adopted text.
 *
 *   node analysis/omnibus-laws.mjs
 *     writes data/derived/omnibus-laws.csv
 *
 * Source: the National Assembly's open data (sources/files/dz-opendata-pz{6..9}-20261202.xml and
 * dz-opendata-pz-20261130.xml). No network.
 * Selection, mechanical, by the bill folder's title (KARTICA_NAZIV) and phase "sprejet predlog":
 *   group "title":   a new law (not "Zakon o spremembah/spremembi/dopolnitvi/dopolnitvah …", not a
 *                    ratification) whose title starts with "Zakon o" or "Zakon za" or "Interventni zakon"
 *                    and contains "ukrep", "interventn", "uravnote" or "izvrševanju proračun";
 *   group "keyword": three laws that amend several acts but carry none of those words, found by a search
 *                    of titles for "debirokrat|razbremen|obnov… razvoj": ZDeb (1759-VIII), ZFRO (0953-VIII),
 *                    ZORZFS (1188-IX). This group is a recorded hand addition, chosen knowing they
 *                    amend several acts; the analysis reports ranks with and without it.
 *   group "multi":   an amending law whose title says it amends several acts ("določenih zakonov",
 *                    "nekaterih zakonov"): ZdZPVHVVR, ZdZPZD, ZdZEETD (added 6 December after review).
 * The adopted text is the document "Besedilo zakona poslano Državnemu svetu" (its "- NOVO" version when
 * there is one); a law without one is listed with an empty url.
 * Limits: a title search, not a census of all adopted laws. A multi-act law titled otherwise (other than
 * the three and the "multi" titles) is missed, e.g. energy and COVID-19 aid laws without the title words
 * (ZDLGPE, ZPGVCEP, ZNPOVCE, ZPGOPEK, ZSKREP), ZPZR, and amending acts of intervention laws (ZIUZEOP-A, ZIUOPZP-A/B); many selected laws are single-subject, which the measures then show.
 */

import { readFileSync, writeFileSync } from "node:fs";

const FILES = [["VI", "pz6-20261202"], ["VII", "pz7-20261202"], ["VIII", "pz8-20261202"], ["IX", "pz9-20261202"], ["X", "pz-20261130"]];
const TITLE = /^(?:(?:Zakon (?:o|za) )(?!spremembah|spremembi|dopolnitvi|dopolnitvah|ratifikaciji)|Interventni zakon)/;
const WORDS = /ukrep|interventn|uravnote|izvrševanju proračun/i;
const KEYWORD = new Set(["1759-VIII", "0953-VIII", "1188-IX"]);
const MULTI = /določenih zakonov|nekaterih zakonov/;
const g = (b, t) => (b.match(new RegExp(`<${t}>([^<]*)</${t}>`)) ?? [])[1] ?? "";
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };

const rows = [];
for (const [term, f] of FILES) {
  const xml = readFileSync(`sources/files/dz-opendata-${f}.xml`, "utf8");
  const laws = new Map();
  for (const m of xml.matchAll(/<PREDPIS>([\s\S]*?)<\/PREDPIS>/g)) {
    const c = m[1].split("<PODDOKUMENTI>")[0];
    const epa = g(c, "KARTICA_EPA"), naziv = g(c, "KARTICA_NAZIV");
    // ZIURS is always included: its phase in the open data records the referendum stage.
    if (g(c, "KARTICA_VRSTA") !== "Predlog zakona-MAPA" || (g(c, "KARTICA_FAZA_POSTOPKA") !== "sprejet predlog" && epa !== "0015-X")) continue;
    // A bill carried over from the previous term keeps its EPA suffix; it is counted in the term that adopted it
    // (corrected after independent review v8, Fable N1).
    const group = KEYWORD.has(epa) ? "keyword" : TITLE.test(naziv) && WORDS.test(naziv) ? "title" : MULTI.test(naziv) ? "multi" : null;
    if (!group) continue;
    laws.set(epa, { term, epa, kratica: g(c, "KARTICA_KRATICA"), group, postopek: g(c, "KARTICA_POSTOPEK"), predlagatelj: g(c, "KARTICA_PREDLAGATELJ"), naziv, document: "", date: "", url: "" });
  }
  for (const m of xml.matchAll(/<DOKUMENT>([\s\S]*?)<\/DOKUMENT>/g)) {
    const c = m[1].split("<PODDOKUMENTI>")[0];
    const law = laws.get(g(c, "KARTICA_EPA"));
    const v = g(c, "KARTICA_VRSTA");
    if (!law || !v.startsWith("Besedilo zakona poslano Državnemu svetu")) continue;
    if (law.document && !v.includes("NOVO")) continue;
    const url = (c.match(/<PRIPONKA_KLIC>([^<]*)/) ?? [])[1] ?? "";
    Object.assign(law, { document: g(c, "UNID"), date: g(c, "KARTICA_DATUM"), url: url.replace(/&amp;/g, "&").replace(/^http:/, "https:") });
  }
  for (const l of laws.values()) {
    if (rows.some((r) => r.epa === l.epa)) throw new Error(`${l.epa}: adopted in two terms`);
    rows.push(l);
  }
}
const cols = ["term", "epa", "kratica", "group", "postopek", "predlagatelj", "naziv", "document", "date", "url"];
writeFileSync("data/derived/omnibus-laws.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");
console.log(`${rows.length} laws (${rows.filter((r) => r.group === "keyword").length} keyword), ${rows.filter((r) => !r.url).length} without an adopted text`);
for (const r of rows.filter((r) => !r.url)) console.log("no text:", r.epa, r.kratica);

/**
 * Breadth of the adopted intervention laws of terms VI to X, measured the same way on each text.
 * Completes the narrow ZUJF/ZIURS comparison (analysis/omnibus-scope-check.mjs) for H6 and H8.
 *
 *   node analysis/omnibus-breadth.mjs
 *     writes data/derived/omnibus-breadth.csv       (one row per law)
 *            data/derived/omnibus-breadth-summary.json (medians, ZIURS's position, top of each list)
 *            data/derived/omnibus-breadth-acts.csv  (one row per law and act: kind citation or amending-clause, for audit)
 *
 * Sources: the text each act had when the National Assembly sent it to the National Council
 * ("Besedilo zakona poslano Državnemu svetu"), one document type for all 23 adopted laws in
 * data/derived/intervention-laws.csv: sources/files/dz-adopted-*.pdf and, for ZIURS,
 * dz-15x-2839512cd88e-1.pdf. Hashes are checked against sources/manifest.csv. No network.
 * Node 24.19.0, Poppler pdftotext 26.09.0-0 (-layout).
 *
 * Measures, all on text outside quotation marks (» «), so that wording a law inserts into
 * another act is not counted as the law's own:
 *   articles            article headings ("12. člen"); the numbers must run 1..N, otherwise the
 *                       script stops. quote_recoveries counts quotation spans closed at the law's
 *                       next heading because the source omits a closing « (ZUJF, ZIUOPDVE).
 *   listed_in_article1  items in the law's own article-1 list of acts it "spreminja in dopolnjuje",
 *                       where it has one (up to a derogation sub-list); blank otherwise.
 *   cited               distinct acts cited with a full Gazette citation "(Uradni list RS, št. …";
 *                       drafting gives the full citation at first mention, so this approximates the
 *                       national acts the law names. Keyed by first Gazette number and name.
 *   generic_refs        distinct generic references ("zakon, ki ureja gozdove"), keyed by the first
 *                       three words after "ureja"; some laws (ZIUPKGP, IZOOPIZG) cite nothing by name.
 *   amended             distinct acts amended in place: an amending clause "V [N. členu] Zakonu o X
 *                       [(Uradni list …)] se … spremeni/črta/doda/nadomesti/glasi", united with cited
 *                       acts whose citation is directly followed by such a "se" clause. Keyed by name;
 *                       an amending act ("Zakon o spremembah … Zakona o X") is kept apart from X.
 *                       Checked: equals listed_in_article1 for every law with a list, ZUJF +1 (below).
 *   amended_standing    amended acts that are not themselves intervention, urgent or temporary measures
 *                       laws nor amending acts (name test): standing legislation changed in place.
 *   amending_articles   the law's own articles that open with an amending instruction ("V Zakonu o X
 *                       se …", "V 5. členu se …", "Prvi odstavek 60. člena se črta", "Črta se …"); checked:
 *                       ZIURS 2-38 (37), ZIUPOPDVE 2-22 (21). How much of the law amends other acts.
 *   amended_by_citation the citation-only part of 'amended', kept for comparison (ZUJF amends by name).
 *   derogated           distinct cited acts whose citation stands in a clause with "ne glede na" or
 *                       "odstop… od". A lower bound, uneven between laws (most derogations name an act
 *                       by its short name): not comparable across laws; use 'notwithstanding'.
 *   notwithstanding     occurrences of "ne glede na" outside quotes: how much the law works by
 *                       derogation, comparable across citation styles (also counts derogations from
 *                       the law's own articles).
 *   repealed            distinct cited acts with "preneha(jo) veljati" in the same clause, before or
 *                       after the citation. Not used in the conclusions; a whole act suspended without
 *                       those words (ZIURS art. 42, ZGos-1) is not counted here or as amended.
 * Selection: the 23 adopted laws of data/derived/intervention-laws.csv, chosen by title ("interventn…")
 * plus ZUJF; omnibus laws titled otherwise (ZUPPJS17, "nujni"/"začasni ukrepi" laws, budget execution acts)
 * are not in it, so ranks hold for this set only.
 * Limits: acts referred to only by a short name, or only inside quoted text, are missed; one act cited
 * under two first numbers may count twice; an article count and an act count say nothing of how deep a
 * change is or how hard it is to carry out. EU acts (UL L …) are not counted. The texts are those sent
 * to the National Council, not the Gazette publication; ZUJF's figures match its Gazette text (OMB01).
 */

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { requirePoppler, parseCsv } from "../../../tools/lib-env.mjs";

const pdftotext = requirePoppler("pdftotext");
const manifest = new Map(parseCsv(readFileSync("sources/manifest.csv", "utf8")).map((r) => [r.id, r]));
const laws = parseCsv(readFileSync("data/derived/intervention-laws.csv", "utf8")).filter((r) => r.adopted === "da");

const sourceFor = (law) => law.epa === "0015-X" ? "dz-15x-2839512cd88e-1"
  : `dz-adopted-${law.epa.toLowerCase()}-${law.kratica.toLowerCase()}`;

const CITATION = /\((?:Uradni list (?:RS|Republike Slovenije|SRS)|Ur\. l\. RS),?\s*št\.\s*(\d+\/\d+)/g;
// A clause ends at ";", ":" or a full stop followed by a capital ("59. člen" does not end it).
const END = /[;:]|\.\s+(?=[A-ZČŠŽ(])/;
// JavaScript's \b is ASCII-only ("črta" would never match), so word edges are written as \p{L} lookarounds.
// After a citation the amending clause starts with "se" (") se v 5. členu …"); a later "ko se spremenijo"
// in the same sentence is not an instruction.
const AMEND = /^\s*se(?!\p{L})[^;]*?(?<!\p{L})(spremeni(?:ta|jo)?|črta(?:ta|jo)?|doda(?:ta|jo)?|nadomesti(?:ta|jo)?|glasi(?:ta|jo)?)(?!\p{L})/u;
const REPEAL = /(?<!\p{L})preneha(?:ta|jo)? veljati(?!\p{L})/u;
const DEROGATE = /(?<!\p{L})(?:ne glede na|odstop\p{L}* od)(?!\p{L})/iu;
// Several acts can be consolidated in one Gazette issue (13/11: ZDoh-2, ZDDV-1, ZDavP-2), so an act is
// also keyed by its name: the words after its type word, which do not decline ("Zakon/Zakona/Zakonu o
// dohodnini"), or, for a name such as "Stanovanjski zakon", the adjective's stem. An amending act's
// name ("Zakon o spremembah in dopolnitvah Zakona o X") is kept apart from X as "novela:X".
function stem(before) {
  const t = before.match(/(?:(\p{L}+)\s+)?(?<!\p{L})(zakon|uredb|pravilnik|odlok|sklep|navodil|resolucij|kolektivn|statut|pogodb)\p{L}*((?:\s+(?!Zakon)[^\s(]+){0,30})\s*$/iu);
  if (!t) return "?";
  const novela = /(?:spremembah|dopolnitvah|spremembi|dopolnitvi)\s+$/iu.test(before.slice(0, t.index + (t[1] ? t[1].length + 1 : 0))) ? "novela:" : "";
  return novela + (t[3].trim() ? t[3].trim().toLowerCase() : `${t[2].toLowerCase()}:${(t[1] ?? "").toLowerCase().slice(0, 6)}`);
}
// "V [N. členu | Prilogi X] <name> [(citation)] se … <amending verb>", at the start of a clause.
const AMEND_CLAUSE = /(?:^|[.:;)]\s|člen\s)V\s+(?:\d+\.\p{L}?\s+člen\p{L}*\s+(?:\p{L}+\s+odstavk\p{L}*\s+)?|prilog\p{L}*\s+\S+\s+)?((?:\p{L}+\s+)?zakon\p{L}*(?:\s+(?!se\s)[^\s()]+){0,30}?)\s*(?:\([^)]*\)\s*)?se\s[^;]*?(?<!\p{L})(?:spremeni(?:ta|jo)?|črta(?:ta|jo)?|doda(?:ta|jo)?|nadomesti(?:ta|jo)?|glasi(?:ta|jo)?)(?!\p{L})/giu;
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };

function text(id) {
  const row = manifest.get(id);
  assert.ok(row, `${id} not in manifest`);
  const bytes = readFileSync(row.path);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), row.sha256, `${id} hash`);
  const raw = execFileSync(pdftotext, ["-layout", row.path, "-"], { encoding: "utf8", maxBuffer: 64 << 20 });
  // Page breaks become line breaks (a heading can follow one directly); page-number lines are dropped.
  return raw.replace(/\f/g, "\n").split(/\r?\n/).filter((l) => !/^\s*\d{1,3}\s*$/.test(l)).join("\n");
}

// Text outside » « only; quoted passages are replaced by a placeholder of the same kind.
// Spans do not nest: a » closes at the next «. Several texts have an unmatched mark (ZUJF, ZIURKOE,
// ZIUOPDVE, ZIUZDS); with nesting one stray » would hide the rest of the law, without it the damage
// stays within one span, and the 1..N article check below catches a span that swallowed headings.
// Where the source omits a closing « (ZUJF after the inserted 63.a člen), a span still open when a
// line holds exactly the law's next article heading ("17. člen" after 16) is closed there; such
// recoveries are counted in the output column quote_recoveries.
function unquoted(t) {
  let inside = false, next = 1, recoveries = 0;
  const out = [];
  for (const line of t.split("\n")) {
    const h = line.match(/^\s*(\d+)\.\s*člen\s*$/);
    if (inside && h && Number(h[1]) === next) { inside = false; recoveries++; out.push("«"); }
    let kept = "";
    for (const c of line) {
      if (c === "»") { if (!inside) kept += "»Q"; inside = true; continue; }
      if (c === "«") { if (inside) kept += "«"; inside = false; continue; }
      if (!inside) kept += c;
    }
    const own = kept.match(/^\s*(\d+)\.\s*člen\s*$/);
    if (own && Number(own[1]) === next) next++;
    out.push(kept);
  }
  return { body: out.join("\n"), recoveries };
}

const rows = [], acts = [];
for (const law of laws) {
  const id = sourceFor(law);
  const { body, recoveries } = unquoted(text(id));
  const headings = [...body.matchAll(/^\s*(\d+)\.([a-zčšž]?)\s*člen\s*$/gm)];
  const plain = headings.filter((h) => !h[2]).map((h) => Number(h[1]));
  assert.deepEqual(plain, plain.map((_, i) => i + 1), `${law.kratica}: article numbers not 1..N`);
  const flat = body.replace(/\s+/g, " ");
  const found = new Map();
  const matches = [...flat.matchAll(CITATION)];
  matches.forEach((m, i) => {
    const start = m.index, close = flat.indexOf(")", start);
    const nextCite = matches[i + 1]?.index ?? flat.length;
    const after = flat.slice(close + 1, Math.min(nextCite, close + 600)).split(END)[0];
    const prevClose = matches[i - 1] ? flat.indexOf(")", matches[i - 1].index) + 1 : 0;
    const before = flat.slice(Math.max(prevClose, start - 600), start).split(END).at(-1);
    const name = before.slice(-90).trim();
    // Several acts can be consolidated in one Gazette issue (13/11: ZDoh-2, ZDDV-1, ZDavP-2), so the
    // key adds the act's name: the words after its type word, which do not decline ("Zakon/Zakona/
    // Zakonu o dohodnini"), or, for a name such as "Stanovanjski zakon", the adjective's stem.
    const key = `${m[1]} ${stem(before)}`;
    const a = found.get(key) ?? { key, name, amended: false, derogated: false, repealed: false };
    if (AMEND.test(after)) a.amended = true;
    if (REPEAL.test(after) || REPEAL.test(before)) a.repealed = true;
    if (DEROGATE.test(before)) a.derogated = true;
    found.set(key, a);
  });
  const list = [...found.values()];
  for (const a of list) acts.push({ kratica: law.kratica, source: id, kind: "citation", ...a });
  // Amending clauses by name, with or without a citation: "V Zakonu o X se …", "V 5. členu Zakona o X
  // (Uradni list …) se …". ZUJF gives citations only in its article 1 and amends by name.
  const amendedNames = new Map();
  for (const m of flat.matchAll(AMEND_CLAUSE)) {
    const s = stem(m[1]);
    if (!amendedNames.has(s)) amendedNames.set(s, m[1].trim());
  }
  // Union with acts whose own citation stands in an amending clause (same name key).
  for (const a of list) if (a.amended) { const s = a.key.slice(a.key.indexOf(" ") + 1); if (!amendedNames.has(s)) amendedNames.set(s, a.name); }
  for (const [s, name] of amendedNames) acts.push({ kratica: law.kratica, source: id, kind: "amending-clause", key: s, amended: true, derogated: false, repealed: false, name });
  // The law's own list in article 1 of acts it "spreminja in dopolnjuje", where it has one: items up
  // to the derogation sub-list ("odstopa od"), the next paragraph or the first division. A cross-check.
  const article1 = body.split(/^\s*2\.\s*člen\s*$/m)[0];
  const listed = article1.match(/spreminja\p{L}*\s+in\s+dopolnjuj\p{L}*[^:]*:([\s\S]*?)(?=odstopa|\(\d\)\s|\n\s*\d+\.\s+določa|$)/u);
  const listedCount = listed ? [...listed[1].matchAll(/(?:^|\n)\s*(?:\d+\.|[−–-])\s+(?:\p{L}+\s+)?zakon/giu)].length : "";
  // Generic references ("zakonom, ki ureja gozdove"): distinct by the first three words after "ureja".
  const generic = new Set([...flat.matchAll(/(?<!\p{L})zakon\p{L}*,? ki urejaj?o? ((?:\p{L}+\s*){1,3})/giu)].map((m) => m[1].trim().toLowerCase()));
  // Raw "ne glede na" clauses outside quotes: comparable across laws whatever their citation style
  // (the 'derogated' column needs the citation in the clause and so undercounts unevenly).
  const notwithstanding = [...flat.matchAll(/(?<!\p{L})ne glede na(?!\p{L})/giu)].length;
  // The law's own articles that carry an amending instruction ("V Zakonu o X se …", "V 5. členu se …",
  // "12. člen se črta", "Za 6. členom se doda …"): a measure of how much of the law amends other acts.
  const parts = body.split(/^\s*\d+\.\s*člen\s*$/m).slice(1);
  // Read from the article's start (after its title and "(1)"): within its first sentence-span a reference
  // to another act's article, annex, title or the act itself ("tega zakona" excluded), then "se" and an
  // amending verb; or "Črta se …"; or "Za N. členom (se) doda" (ZIURS art. 21 omits "se"). Articles that
  // open with "Ne glede na" are derogations, not amendments.
  const INSTR = /^(?:Črta se|Za\s+\d+\.\p{L}?\s+členom\s+(?:se\s+)?doda|(?!Ne glede)[^;]{0,250}?(?<!\p{L})(?:\d+\.\p{L}?(?:,\s*\d+\.\p{L}?)*(?:\s+in\s+\d+\.\p{L}?)?\s+člen\p{L}*(?!\p{L})(?!\s+tega zakona)|[Pp]rilog\p{L}*|(?<!(?:tem|tega|ta)\s)[Zz]akon\p{L}*(?!\p{L})(?!,? ki ureja)|[Nn]aslov\p{L}*|poglavj\p{L}*)(?:\([^)]*\)|(?!, ki )[^;()]){0,600}?(?<!\p{L})se(?!\p{L})[^;]{0,200}?(?<!\p{L})(?:spremeni|črta|doda|nadomesti)(?:ta|jo)?(?!\p{L}))/u;
  const opening = (p) => p.replace(/\s+/g, " ").trim().replace(/^\([^)]*\)\s*/, "").replace(/^\(1\)\s*/, "");
  const amendingArticles = parts.filter((p) => INSTR.test(opening(p))).length;
  rows.push({
    term: law.term, epa: law.epa, kratica: law.kratica, source: id, adopted_on: law.adopted_on,
    articles: plain.length, lettered_articles: headings.length - plain.length, quote_recoveries: recoveries,
    listed_in_article1: listedCount, cited: list.length, generic_refs: generic.size, amended: amendedNames.size, amended_by_citation: list.filter((a) => a.amended).length,
    derogated: list.filter((a) => a.derogated).length, notwithstanding, amending_articles: amendingArticles,
    // Amended acts that are not themselves intervention, urgent or temporary measures laws (nor amending
    // acts): a rough line between amending standing legislation and adjusting earlier crisis laws.
    amended_standing: [...amendedNames.keys()].filter((k) => !/novela:|interventn|nujnih ukrepih|začasnih ukrepih|covid/i.test(k)).length, repealed: list.filter((a) => a.repealed).length,
  });
}

// Checks against counts established by reading the texts (OMB01, OMB02 in evidence/timeline.md).
const by = (k) => rows.find((r) => r.kratica === k);
assert.equal(by("ZIURS").articles, 63, "ZIURS has 63 articles");
assert.equal(by("ZIURS").amended, 10, "ZIURS amends the ten acts of its article 1(1)");
// Where a law lists the acts it amends, the detected count must equal the list. ZUJF also amends, in
// article 80 under its heading for the Kindergartens Act, the 2008 act amending that act (Uradni list RS,
// 25/08), which its list of 39 does not name separately (checked on the page image, PDF page 29).
// Amending articles checked by reading the texts: ZIURS's part II is articles 2 to 38, ZIUPOPDVE's
// amending part articles 2 to 22.
assert.equal(by("ZIURS").amending_articles, 37, "ZIURS amending articles 2-38");
assert.equal(by("ZIUPOPDVE").amending_articles, 21, "ZIUPOPDVE amending articles 2-22");
for (const r of rows) if (r.listed_in_article1 !== "") assert.equal(r.amended, r.listed_in_article1 + (r.kratica === "ZUJF" ? 1 : 0), `${r.kratica}: detected vs listed`);

const cols = ["term", "epa", "kratica", "source", "adopted_on", "articles", "lettered_articles", "quote_recoveries", "listed_in_article1", "cited", "generic_refs", "amended", "amended_standing", "amended_by_citation", "derogated", "notwithstanding", "amending_articles", "repealed"];
writeFileSync("data/derived/omnibus-breadth.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");
const acols = ["kratica", "source", "kind", "key", "amended", "derogated", "repealed", "name"];
writeFileSync("data/derived/omnibus-breadth-acts.csv", [acols.join(","), ...acts.map((r) => acols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");

// Summary for the evidence register: per measure the median of the 23 laws, how many laws score
// strictly higher than ZIURS, and the ordered top of the list.
const ziurs = by("ZIURS");
const median = (xs) => { const a = [...xs].sort((x, y) => x - y), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
const summary = { laws: rows.length, measures: {} };
for (const k of ["articles", "cited", "generic_refs", "amended", "amended_standing", "amending_articles", "derogated", "notwithstanding"]) {
  const sorted = [...rows].sort((a, b) => b[k] - a[k] || a.kratica.localeCompare(b.kratica));
  summary.measures[k] = {
    median: median(rows.map((r) => r[k])), ziurs: ziurs[k],
    laws_higher_than_ziurs: rows.filter((r) => r[k] > ziurs[k]).map((r) => r.kratica),
    laws_equal_to_ziurs: rows.filter((r) => r[k] === ziurs[k] && r.kratica !== "ZIURS").map((r) => r.kratica),
    top: sorted.slice(0, 8).map((r) => [r.kratica, r[k]]),
  };
}
summary.laws_amending_at_least_one_act = rows.filter((r) => r.amended > 0).map((r) => r.kratica);
writeFileSync("data/derived/omnibus-breadth-summary.json", JSON.stringify(summary, null, 2) + "\n");
console.log(cols.filter((c) => !["term", "epa", "source", "adopted_on"].includes(c)).join("\t"));
for (const r of rows) console.log(cols.filter((c) => !["term", "epa", "source", "adopted_on"].includes(c)).map((c) => r[c]).join("\t"));
console.log(JSON.stringify(summary, null, 1));

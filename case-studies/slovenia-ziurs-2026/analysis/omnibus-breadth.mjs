/**
 * Breadth, heterogeneity and cross-field ties of adopted intervention, measures and budget laws of terms
 * VI to X, measured the same way on each text (H6, H8). Extends analysis/omnibus-scope-check.mjs.
 *
 *   node analysis/omnibus-breadth.mjs
 *     writes data/derived/omnibus-breadth.csv       (one row per law)
 *            data/derived/omnibus-breadth-summary.json (medians, ZIURS's position, top of each list)
 *            data/derived/omnibus-breadth-acts.csv  (one row per law and act: kind citation or amending-clause, for audit)
 *            data/derived/omnibus-fields.csv        (one row per law and article: the policy fields it names)
 *            data/derived/omnibus-abbreviations.csv (abbreviations each law defines for cited acts, with field)
 *            data/derived/omnibus-unassigned-names.csv (act names no field keyword matched, for audit)
 *
 * Sources: the text each act had when the National Assembly sent it to the National Council
 * ("Besedilo zakona poslano Državnemu svetu"), one document type for all 83 laws in
 * data/derived/omnibus-laws.csv: sources/files/dz-adopted-*.pdf and, for ZIURS,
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
 *   fields_named        policy fields (analysis/policy-fields.csv, a hand-made keyword table) of the acts
 *                       the law's articles name: full names ("Zakon o X", "Stanovanjski zakon"), generic
 *                       references ("zakon, ki ureja X") and defined abbreviations; citation histories,
 *                       the law's references to itself, bare "zakon" and division headings (upper-case
 *                       or "17. Zakon o …") are excluded. Earlier intervention and crisis laws are
 *                       their own category, outside every field count (amended_crisis_laws).
 *   fields_amended      distinct fields of the amended acts.
 *   eff_fields_amending effective number of fields over the amending articles (1 / sum of squared
 *                       shares); each amending article takes the field of the act it amends (its
 *                       opening, else the section heading, else the previous amending article).
 *   bridge_articles     articles naming acts of two or more fields; field_pairs the distinct pairs so
 *                       tied; bridge_share bridge_articles over the articles naming any field. Article 1
 *                       (the content list) and articles repealing acts ("prenehajo veljati", enumerations)
 *                       are left out of both. bridge_share_full does the same on the article together
 *                       with the wording it inserts into other acts (ties written into amended acts);
 *                       bridge_share_non_amending only over articles that do not amend another act.
 *                       A textual proxy for dependency between parts, with keyword false positives
 *                       (evidence/reviews/2026-12-06-heterogeneity-review.md): it sees only ties written
 *                       into one provision, not shared funds, payers or administrations.
 * Selection: data/derived/omnibus-laws.csv, 83 adopted laws: by title ("ukrep", "interventn", "uravnote",
 * "izvrševanju proračun"; "določenih/nekaterih zakonov"), plus three found by keyword (ZDeb, ZFRO, ZORZFS).
 * The summary reports the whole set, the title-only set (without the keyword three, which were chosen
 * knowing they amend several acts) and set23, the 23 of the first comparison. Not a census: a multi-act law
 * titled otherwise is missed, and ranks hold for these sets only.
 * Limits: field assignment is by name and assigns a mixed act to one field (ZPZR as tax); about a quarter
 * of name occurrences (generic, EU or unlisted acts) get no field. Acts referred to only by a short name, or only inside quoted text, are missed; one act cited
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
// The extended set (analysis/omnibus-laws.mjs, 80 laws); set23 marks the 23 adopted laws of the first,
// narrower comparison (data/derived/intervention-laws.csv), whose results are kept separately.
const first = new Set(parseCsv(readFileSync("data/derived/intervention-laws.csv", "utf8")).filter((r) => r.adopted === "da").map((r) => r.epa));
const laws = parseCsv(readFileSync("data/derived/omnibus-laws.csv", "utf8")).map((r) => ({ ...r, set23: first.has(r.epa) ? "da" : "ne" }));
assert.equal(laws.filter((l) => l.set23 === "da").length, 23, "all 23 of the first set are in the extended set");

const sourceFor = (law) => law.epa === "0015-X" ? "dz-15x-2839512cd88e-1"
  : `dz-adopted-${law.epa.toLowerCase()}-${law.kratica.toLowerCase().replace(/č/g, "c").replace(/š/g, "s").replace(/ž/g, "z").replace(/[^a-z0-9-]/g, "")}`;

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
function stem(text) {
  // "Zakon o izvajanju Uredbe (EU) 2019/2088 …" names an act after an EU regulation: the regulation is
  // part of the name, not the act's type word.
  const before = text.replace(/\((EU|ES|EGS)\)/g, "$1");
  const t = before.match(/(?:(\p{L}+)\s+)?(?<!\p{L})(zakon|(?<!izvajanju\s)uredb|pravilnik|odlok|sklep|navodil|resolucij|kolektivn|statut|pogodb)\p{L}*((?:\s+(?!Zakon)[^\s(]+){0,30})\s*$/iu);
  if (!t) return "?";
  const novela = /(?:spremembah|dopolnitvah|spremembi|dopolnitvi)\s+$/iu.test(before.slice(0, t.index + (t[1] ? t[1].length + 1 : 0))) ? "novela:" : "";
  return novela + (t[3].trim() ? t[3].trim().toLowerCase() : `${t[2].toLowerCase()}:${(t[1] ?? "").toLowerCase().slice(0, 6)}`);
}
// "V [N. členu | Prilogi X] <name> [(citation)] se … <amending verb>", at the start of a clause.
const AMEND_CLAUSE = /(?:^|[.:;)]\s|člen\s)V\s+(?:\d+\.\p{L}?\s+člen\p{L}*\s+(?:\p{L}+\s+odstavk\p{L}*\s+)?|prilog\p{L}*\s+\S+\s+)?((?:\p{L}+\s+)?zakon\p{L}*(?:\s+(?!se\s)[^\s()]+){0,30}?)\s*(?:\([^)]*\)\s*)?se\s[^;]*?(?<!\p{L})(?:spremeni(?:ta|jo)?|črta(?:ta|jo)?|doda(?:ta|jo)?|nadomesti(?:ta|jo)?|glasi(?:ta|jo)?)(?!\p{L})/giu;
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };

const headingRepairs = new Map();
function text(id) {
  const row = manifest.get(id);
  assert.ok(row, `${id} not in manifest`);
  const bytes = readFileSync(row.path);
  assert.equal(createHash("sha256").update(bytes).digest("hex"), row.sha256, `${id} hash`);
  const raw = execFileSync(pdftotext, ["-layout", row.path, "-"], { encoding: "utf8", maxBuffer: 64 << 20 });
  // Page breaks become line breaks (a heading can follow one directly); page-number lines are dropped.
  const lines = raw.replace(/\f/g, "\n").split(/\r?\n/).filter((l) => !/^\s*\d{1,3}\s*$/.test(l));
  // A heading misspelt "N. člena" (ZZUOOP 130) is read as a heading only when N is the next article
  // number; the 1..N check below still guards the result. Such repairs are counted per law.
  let next = 1;
  headingRepairs.set(id, 0);
  return lines.map((l) => {
    const h = l.match(/^(\s*)(\d+)\.\s*(člena?)\s*$/);
    if (!h) return l;
    if (Number(h[2]) !== next) return l;
    next++;
    if (h[3] === "člena") { headingRepairs.set(id, headingRepairs.get(id) + 1); return `${h[1]}${h[2]}. člen`; }
    return l;
  }).join("\n");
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
  const out = [], spans = [];
  for (const line of t.split("\n")) {
    const h = line.match(/^\s*(\d+)\.\s*člen\s*$/);
    if (inside && h && Number(h[1]) === next) { inside = false; recoveries++; out.push("«"); }
    if (inside) spans[spans.length - 1] += "\n";
    let kept = "";
    for (const c of line) {
      if (c === "»") { if (!inside) { kept += `»Q${spans.length}«`; spans.push(""); } inside = true; continue; }
      if (c === "«") { inside = false; continue; }
      if (!inside) kept += c; else spans[spans.length - 1] += c;
    }
    const own = kept.match(/^\s*(\d+)\.\s*člen\s*$/);
    if (own && Number(own[1]) === next) next++;
    out.push(kept);
  }
  return { body: out.join("\n"), recoveries, spans };
}

// Policy fields: analysis/policy-fields.csv, a hand-made keyword table (an analytical choice). An act name
// is assigned the field whose keyword occurs earliest in it; none matching leaves it unassigned.
const FIELDS = parseCsv(readFileSync("analysis/policy-fields.csv", "utf8")).map((r) => ({ field: r.field, re: new RegExp(String.raw`(?<!\p{L})(?:` + r.keywords + ")", "iu") }));
const CRISIS = "interventni_zakoni";
function fieldOf(t) { let best = null, pos = Infinity; for (const f of FIELDS) { const m = t.match(f.re); if (m && m.index < pos) { pos = m.index; best = f.field; } } return best; }
const rows = [], acts = [], fieldRows = [], abbrevRows = [], unassignedRows = [];
for (const law of laws) {
  const id = sourceFor(law);
  const { body, recoveries, spans } = unquoted(text(id));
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
  // The law's own articles that carry an amending instruction ("V Zakonu o X se …", "V 5. členu se …",
  // "12. člen se črta", "Za 6. členom se doda …"): a measure of how much of the law amends other acts.
  const parts = body.split(/^\s*\d+\.\s*člen\s*$/m).slice(1);
  // Read from the article's start (after its title and "(1)"): within its first sentence-span a reference
  // to another act's article, annex, title or the act itself ("tega zakona" excluded), then "se" and an
  // amending verb; or "Črta se …"; or "Za N. členom (se) doda" (ZIURS art. 21 omits "se"). Articles that
  // open with "Ne glede na" are derogations, not amendments.
  const INSTR = /^(?:Črta se|Za\s+\d+\.\p{L}?\s+členom\s+(?:se\s+)?doda|(?!Ne glede)[^;]{0,250}?(?<!\p{L})(?:\d+\.\p{L}?(?:,\s*\d+\.\p{L}?)*(?:\s+in\s+\d+\.\p{L}?)?\s+člen\p{L}*(?!\p{L})(?!\s+tega zakona)|[Pp]rilog\p{L}*|(?<!(?:tem|tega|ta)\s)[Zz]akon\p{L}*(?!\p{L})(?!,? ki ureja)|[Nn]aslov\p{L}*|poglavj\p{L}*)(?:\([^)]*\)|(?!, ki )[^;()]){0,600}?(?<!\p{L})se(?!\p{L})[^;]{0,200}?(?<!\p{L})(?:spremeni|črta|doda|nadomesti)(?:ta|jo)?(?!\p{L}))/u;
  const opening = (p) => p.replace(/\s+/g, " ").trim().replace(/^\([^)]*\)\s*/, "").replace(/^\(1\)\s*/, "");
  const amendedNames = new Map();
  // A captured name ends before a position ("… trga dela v 137. členu: …") or a colon.
  const trimName = (n) => n.replace(/\s+v\s+(?:\d|\p{Ll}+\s+(?:odstavk|točk|alinej|stavk))[\s\S]*$/u, "").replace(/:[\s\S]*$/, "").trim();
  for (const m of flat.matchAll(AMEND_CLAUSE)) {
    const name = trimName(m[1]), s = stem(name);
    if (s !== "?" && !amendedNames.has(s)) amendedNames.set(s, name);
  }
  // Union with acts whose own citation stands in an amending clause (same name key).
  for (const a of list) if (a.amended) { const s = a.key.slice(a.key.indexOf(" ") + 1); if (s !== "?" && !amendedNames.has(s)) amendedNames.set(s, a.name); }
  // Union with the act named at the opening of each amending article ("Tretji odstavek 105. člena Zakona
  // o prostorskem načrtovanju se spremeni …", ZUUJFO), when the opening names one.
  const NAMED = /(?<!(?:tem|tega|ta)\s)((?:\p{L}+\s+)?[Zz]akon\p{L}*(?!\p{L})(?!,? ki ureja)(?:\s+(?!se\s)[^\s()]+){0,30}?)\s*(?:\([^)]*\)\s*)?se\s/u;
  for (const p of parts) {
    const op = opening(p);
    if (!INSTR.test(op)) continue;
    const m = op.match(NAMED);
    if (!m) continue;
    const name = trimName(m[1]), k = stem(name);
    if (k !== "?" && !amendedNames.has(k)) amendedNames.set(k, name);
  }
  for (const [s, name] of amendedNames) acts.push({ kratica: law.kratica, source: id, kind: "amending-clause", key: s, amended: true, derogated: false, repealed: false, name });
  // The law's own list in article 1 of acts it "spreminja in dopolnjuje", where it has one: items up
  // to the derogation sub-list ("odstopa od"), the next paragraph or the first division. A cross-check.
  const article1 = body.split(/^\s*2\.\s*člen\s*$/m)[0];
  // Items are numbered ("1."), lettered ("a)") or dashed, and start with the act's name in sentence case
  // (a following section heading "1. ZAKON O …" is not an item). A single act named without a colon
  // ("spreminja in dopolnjuje določbe Zakona o X", ZUOPCSD) counts as one.
  const single = /spreminja\p{L}*\s+in\s+dopolnjuj\p{L}*\s+(?:določbe\s+)?(?:\p{Lu}\p{Ll}+\s+)?Zakon/u.test(article1);
  const listed = single ? null : article1.match(/spreminja\p{L}*(?:\s+in\s+dopolnjuj\p{L}*|(?=\s+določbe))[^:]*:([\s\S]*?)(?=odstopa|\(\d\)\s|\n\s*\d+\.\s+določa|\n\s*[IVX]+\.\s+DEL|\n\s*\p{Lu}+\s+DEL|$)/u);
  // Numbered items stop where the numbering starts again (a section heading "1. Zakon o kmetijstvu"
  // directly after the list, ZdZPVHVVR).
  let listedCount = "";
  if (single) listedCount = 1;
  else if (listed) {
    let last = 0; listedCount = 0;
    for (const m of listed[1].matchAll(/(?:^|\n)\s*(?:(\d+)\.|\p{Ll}\)|[−–-])\s+(?:\p{Lu}\p{Ll}+\s+)?(?:Zakon|zakon)\p{Ll}*/gu)) {
      if (m[1]) { if (Number(m[1]) <= last) break; last = Number(m[1]); }
      listedCount++;
    }
  }
  // Generic references ("zakonom, ki ureja gozdove"): distinct by the first three words after "ureja".
  const generic = new Set([...flat.matchAll(/(?<!\p{L})zakon\p{L}*,? ki urejaj?o? ((?:\p{L}+\s*){1,3})/giu)].map((m) => m[1].trim().toLowerCase()));
  // Raw "ne glede na" clauses outside quotes: comparable across laws whatever their citation style
  // (the 'derogated' column needs the citation in the clause and so undercounts unevenly).
  const notwithstanding = [...flat.matchAll(/(?<!\p{L})ne glede na(?!\p{L})/giu)].length;
  const amendingArticles = parts.filter((p) => INSTR.test(opening(p))).length;
  // ---- Policy fields and cross-field ties (heterogeneity, dependency) ----
  // Abbreviations the law defines for cited acts ("…; v nadaljnjem besedilu: ZDoh-2)") map to the field of
  // the act's name.
  const abbrevField = new Map();
  for (const m of flat.matchAll(/\((?:Uradni list|Ur\. l\.)[^)]*?v nadaljnjem besedilu:?\s*([A-ZČŠŽ][A-Za-zČŠŽčšž0-9-]*[A-Za-zČŠŽčšž0-9])\s*\)/gu)) {
    const before = flat.slice(Math.max(0, m.index - 300), m.index).split(END).at(-1);
    const f = fieldOf(before.slice(-160));
    if (f && m[1].length >= 2 && !abbrevField.has(m[1])) abbrevField.set(m[1], f);
  }
  // Fields an article names: full act names ("Zakon o X", "Stanovanjski zakon", "Uredba o …"), generic
  // references ("zakon, ki ureja gozdove") and the abbreviations above. References to the law itself
  // ("tega zakona", "s tem zakonom") are not names of another act.
  const NAME = /(?:(?!(?:tem|tega|ta|teh|ti|ta)\s)(\p{L}+)\s+)?(?<!(?:tem|tega|ta|teh|ti)\s)(?<!\p{L})(zakon\p{L}*|uredb\p{L}*|pravilnik\p{L}*|odlok\p{L}*)(?!\p{L})(?!\s+(?:tega|teh)\s)/giu;
  let namesSeen = 0, namesUnassigned = 0;
  const fieldsIn = (text, count = true) => {
    // Citation histories ("(Uradni list RS, št. … 84/23 – ZDOsk-1 …)") name the acts that amended the
    // cited act, not acts this provision deals with; they are removed before looking for names.
    const t = text.replace(/\((?:Uradni list|Ur\. l\.)[^)]*\)/g, "()");
    const fs = new Set();
    for (const m of t.matchAll(NAME)) {
      const rest = t.slice(m.index + m[0].length, m.index + m[0].length + 20);
      if (!/^\s+(?:o|za)\s|^,?\s*ki\s+urej/u.test(rest) && !(m[1] && /^\p{Lu}\p{Ll}+(?:sk|šk|n|j)\p{Ll}*$/u.test(m[1]))) continue;
      let w = t.slice(m.index, m.index + m[0].length + 140);
      const generic = w.match(/,?\s*ki\s+urejaj?o?\s+(.*)$/u);
      if (generic) w = generic[1];
      w = w.split(/\(|;|\.\s|\sse\s/u)[0];
      const f = fieldOf(w);
      if (count) { namesSeen++; if (!f && w.trim().length > 8) { namesUnassigned++; unassignedRows.push({ kratica: law.kratica, window: w.trim().slice(0, 100) }); } }
      if (f) fs.add(f);
    }
    for (const [ab, f] of abbrevField) if (new RegExp(`(?<![\\p{L}\\d-])${ab}(?![\\p{L}\\d-])`, "u").test(t)) fs.add(f);
    return fs;
  };
  // Each article: the fields it names; for an amending article, also the field of the act it amends,
  // taken from its opening, else the section heading before it ("1. ZAKON O DOHODNINI"), else the
  // previous amending article's.
  let sectionField = null, lastAmendField = null;
  const articleFields = [], amendingFields = [];
  const preamble = body.split(/^\s*1\.\s*člen\s*$/m)[0];
  const headingField = (t) => { let f = null; for (const m of t.matchAll(/^\s*(?:\d+\.\s+)?([A-ZČŠŽ][A-ZČŠŽ ,–-]*\s(?:ZAKON|ZAKONA|ZAKONIK)[A-ZČŠŽ ,–-]*|ZAKON[A-ZČŠŽ ,–-]+)\s*$/gmu)) f = fieldOf(m[1].toLowerCase()) ?? f; return f; };
  sectionField = headingField(preamble.split(/ZAKON\s*\n/)[1] ?? "");
  parts.forEach((p, i) => {
    const op = opening(p);
    // Division headings after the article ("6. ZAKON O DELOVNIH RAZMERJIH", lines without lower-case
    // letters) belong to the next part of the law, not to this article.
    const isHeading = (l) => !/\p{Ll}/u.test(l) && !/»Q\d/.test(l) || /^\s*(?:\d+|[IVX]+)\.\s+\p{Lu}[^().;:,»«]*$/u.test(l) && /akon/u.test(l);
    const own = p.split("\n").filter((l) => !isHeading(l)).join(" ").replace(/\s+/g, " ");
    // The same article with the wording it inserts into other acts.
    const full = own.replace(/»Q(\d+)«/g, (_, n) => " " + spans[Number(n)].replace(/\s+/g, " ") + " ");
    const named = fieldsIn(own);
    const namedFull = fieldsIn(full, false);
    let amendField = "";
    if (INSTR.test(op)) {
      const m = op.match(NAMED);
      const f = m ? (fieldOf(trimName(m[1])) ?? "neopredeljeno") : (sectionField ?? lastAmendField ?? "neopredeljeno");
      amendingFields.push(f); amendField = f;
      if (f !== "neopredeljeno") { named.add(f); namedFull.add(f); lastAmendField = f; }
    }
    // Earlier intervention and crisis laws are their own category ("interventni_zakoni"), outside the
    // policy-field counts: they span fields by nature.
    // E. an article that repeals acts ("prenehajo veljati") enumerates them; it does not tie fields.
    const repealing = /(?<!\p{L})prenehaj?o? veljati(?!\p{L})/u.test(own);
    articleFields.push({ article: i + 1, amending: INSTR.test(op), amendField, repealing, fields: [...named].filter((f) => f !== CRISIS).sort(), fieldsFull: [...namedFull].filter((f) => f !== CRISIS).sort(), crisis: named.has(CRISIS) });
    const h = headingField(p);
    if (h) sectionField = h;
  });
  const fieldsNamed = new Set(articleFields.flatMap((a) => a.fields));
  const fieldsAmended = new Set([...amendedNames.values()].map((n) => fieldOf(n)).filter((f) => f && f !== CRISIS));
  const amendedCrisis = [...amendedNames.values()].filter((n) => fieldOf(n) === CRISIS).length;
  const policyAmending = amendingFields.filter((f) => f !== CRISIS && f !== "neopredeljeno");
  const share = new Map(); for (const f of policyAmending) share.set(f, (share.get(f) ?? 0) + 1);
  const effAmending = policyAmending.length ? 1 / [...share.values()].reduce((s, n) => s + (n / policyAmending.length) ** 2, 0) : 0;
  // Article 1, which lists the law's content and names every act by construction, is not a tie.
  const counted = articleFields.filter((a) => a.article !== 1 && !a.repealing);
  const bridges = counted.filter((a) => a.fields.length >= 2);
  const bridgesFull = counted.filter((a) => a.fieldsFull.length >= 2);
  const nonAmending = counted.filter((a) => !a.amending && a.fields.length);
  const share3 = (n, d) => d ? Math.round(n / d * 1000) / 1000 : "";
  const pairs = new Set(bridges.flatMap((a) => a.fields.flatMap((x, k) => a.fields.slice(k + 1).map((y) => `${x}|${y}`))));
  const possible = fieldsNamed.size * (fieldsNamed.size - 1) / 2;
  for (const a of articleFields) fieldRows.push({ kratica: law.kratica, article: a.article, amending: a.amending ? "da" : "ne", amended_field: a.amendField, repealing: a.repealing ? "da" : "ne", fields: a.fields.join(" "), fields_full: a.fieldsFull.join(" ") });
  for (const [ab, f] of abbrevField) abbrevRows.push({ kratica: law.kratica, abbreviation: ab, field: f });
  const fieldColumns = {
    names_seen: namesSeen, names_unassigned: namesUnassigned,
    fields_named: fieldsNamed.size, fields_amended: fieldsAmended.size, amended_crisis_laws: amendedCrisis,
    amending_articles_unassigned: amendingFields.filter((f) => f === "neopredeljeno").length,
    eff_fields_amending: Math.round(effAmending * 100) / 100,
    articles_naming_fields: counted.filter((a) => a.fields.length).length,
    bridge_articles: bridges.length, field_pairs: pairs.size,
    bridge_articles_full: bridgesFull.length,
    bridge_share_full: share3(bridgesFull.length, counted.filter((a) => a.fieldsFull.length).length),
    non_amending_naming: nonAmending.length,
    bridge_share_non_amending: share3(nonAmending.filter((a) => a.fields.length >= 2).length, nonAmending.length),
    pair_density: possible ? Math.round(pairs.size / possible * 100) / 100 : "",
    field_list: [...fieldsNamed].sort().join(" "), amended_field_list: [...fieldsAmended].sort().join(" "),
  };
  rows.push({
    term: law.term, epa: law.epa, kratica: law.kratica, group: law.group, set23: law.set23, postopek: law.postopek, proposer: law.predlagatelj.startsWith("Vlada") ? "Vlada" : law.predlagatelj.startsWith("Skupina") ? "poslanci" : law.predlagatelj, source: id, adopted_on: law.date,
    articles: plain.length, lettered_articles: headings.length - plain.length, quote_recoveries: recoveries, heading_repairs: headingRepairs.get(id),
    listed_in_article1: listedCount, cited: list.length, generic_refs: generic.size, amended: amendedNames.size, amended_by_citation: list.filter((a) => a.amended).length,
    ...fieldColumns,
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
// Amending articles checked by reading the texts: ZIURS's part II is articles 2 to 38, ZIUPOPDVE's
// amending part articles 2 to 22.
assert.equal(by("ZIURS").amending_articles, 37, "ZIURS amending articles 2-38");
assert.equal(by("ZIUPOPDVE").amending_articles, 21, "ZIUPOPDVE amending articles 2-22");
// Where a law lists the acts it amends, the detected count must equal the list, except where the law
// amends an act its list does not name; each exception was checked on the page image:
//   ZUJF art. 80 (PDF p. 29) and ZFRO art. 27 (p. 8) amend an amending act under the heading of the act
//   it amends (Kindergartens Act 25/08; Municipal Finance Act 71/17); ZZUOOP art. 131 (p. 60) amends
//   ZDLGPE (61/20) among its final provisions.
const LIST_EXCEPTIONS = { ZUJF: 1, ZFRO: 1, ZZUOOP: 1 };
for (const r of rows) if (r.listed_in_article1 !== "") assert.equal(r.amended, r.listed_in_article1 + (LIST_EXCEPTIONS[r.kratica] ?? 0), `${r.kratica}: detected vs listed`);

// Share of the articles naming another act that tie two or more policy fields.
for (const r of rows) r.bridge_share = r.articles_naming_fields ? Math.round(r.bridge_articles / r.articles_naming_fields * 1000) / 1000 : "";
const cols = ["term", "epa", "kratica", "group", "set23", "postopek", "proposer", "source", "adopted_on", "articles", "lettered_articles", "quote_recoveries", "heading_repairs", "listed_in_article1", "cited", "generic_refs", "amended", "amended_standing", "amended_by_citation", "derogated", "notwithstanding", "amending_articles", "repealed", "names_seen", "names_unassigned", "fields_named", "fields_amended", "amended_crisis_laws", "amending_articles_unassigned", "eff_fields_amending", "articles_naming_fields", "bridge_articles", "field_pairs", "pair_density", "bridge_share", "bridge_articles_full", "bridge_share_full", "non_amending_naming", "bridge_share_non_amending", "field_list", "amended_field_list"];
writeFileSync("data/derived/omnibus-breadth.csv", [cols.join(","), ...rows.map((r) => cols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");
const acols = ["kratica", "source", "kind", "key", "amended", "derogated", "repealed", "name"];
writeFileSync("data/derived/omnibus-breadth-acts.csv", [acols.join(","), ...acts.map((r) => acols.map((c) => csv(r[c])).join(","))].join("\n") + "\n");

// Summary for the evidence register: per measure the median of the 23 laws, how many laws score
// strictly higher than ZIURS, and the ordered top of the list.
writeFileSync("data/derived/omnibus-fields.csv", ["kratica,article,amending,amended_field,repealing,fields,fields_full", ...fieldRows.map((r) => [r.kratica, r.article, r.amending, r.amended_field, r.repealing, r.fields, r.fields_full].map(csv).join(","))].join("\n") + "\n");
writeFileSync("data/derived/omnibus-unassigned-names.csv", ["kratica,window", ...unassignedRows.map((r) => [r.kratica, r.window].map(csv).join(","))].join("\n") + "\n");
writeFileSync("data/derived/omnibus-abbreviations.csv", ["kratica,abbreviation,field", ...abbrevRows.map((r) => [r.kratica, r.abbreviation, r.field].map(csv).join(","))].join("\n") + "\n");
const ziurs = by("ZIURS");
const median = (xs) => { const a = [...xs].sort((x, y) => x - y), n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
// Two sets: all 80 laws of analysis/omnibus-laws.mjs, and the 23 of the first comparison (set23).
// For the cross-field tie share, laws with fewer than 10 articles naming another act are left out.
const MEASURES = ["articles", "cited", "generic_refs", "amended", "amended_standing", "amending_articles", "derogated", "notwithstanding",
  "fields_named", "fields_amended", "eff_fields_amending", "bridge_articles", "field_pairs", "bridge_share", "bridge_share_full", "bridge_share_non_amending"];
const describe = (set) => {
  const out = { laws: set.length, measures: {} };
  for (const k of MEASURES) {
    const pool = k === "bridge_share_non_amending" ? set.filter((r) => r.non_amending_naming >= 10)
      : k.startsWith("bridge_share") ? set.filter((r) => r.articles_naming_fields >= 10) : set;
    const sorted = [...pool].sort((a, b) => b[k] - a[k] || a.kratica.localeCompare(b.kratica));
    out.measures[k] = {
      laws: pool.length, median: median(pool.map((r) => r[k])), ziurs: ziurs[k],
      laws_higher_than_ziurs: pool.filter((r) => r[k] > ziurs[k]).map((r) => r.kratica),
      laws_equal_to_ziurs: pool.filter((r) => r[k] === ziurs[k] && r.kratica !== "ZIURS").map((r) => r.kratica),
      laws_lower_than_ziurs: pool.filter((r) => r[k] < ziurs[k]).length,
      top: sorted.slice(0, 8).map((r) => [r.kratica, r[k]]),
    };
  }
  out.laws_amending_at_least_one_act = set.filter((r) => r.amended > 0).map((r) => r.kratica);
  return out;
};
const totalNames = rows.reduce((s, r) => s + r.names_seen, 0), unassignedNames = rows.reduce((s, r) => s + r.names_unassigned, 0);
const summary = { all: describe(rows), title_only: describe(rows.filter((r) => r.group === "title" || r.kratica === "ZIURS")), set23: describe(rows.filter((r) => r.set23 === "da")), names: { seen: totalNames, unassigned: unassignedNames } };
writeFileSync("data/derived/omnibus-breadth-summary.json", JSON.stringify(summary, null, 2) + "\n");
console.log(cols.filter((c) => !["term", "epa", "source", "adopted_on"].includes(c)).join("\t"));
for (const r of rows) console.log(cols.filter((c) => !["term", "epa", "source", "adopted_on"].includes(c)).map((c) => r[c]).join("\t"));
console.log(JSON.stringify(summary, null, 1));

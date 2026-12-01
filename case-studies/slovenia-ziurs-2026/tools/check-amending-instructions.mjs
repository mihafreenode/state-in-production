/**
 * Check ZIURS's amending instructions, and its references to other acts, against the captured
 * texts of those acts as they stood before ZIURS; then list the provisions of those acts that
 * refer to what ZIURS deletes or renumbers.
 *
 *   node tools/check-amending-instructions.mjs     (run from the case-study directory)
 *
 * Writes
 *   data/derived/ziurs-amending-checks.csv     one row per check of an instruction or reference:
 *       ziurs_article, act, target (article, paragraph, point or indent), check, result, detail
 *   data/derived/ziurs-affected-references.csv one row per reference, in the same act, to a unit
 *       that ZIURS deletes or renumbers: act, from (article and paragraph), to, effect, amended_by_ziurs, quote
 *
 * Inputs: the adopted text (sources/files/dz-15x-2839512cd88e-1.pdf, via pdftotext), the
 * article table (evidence/ziurs-adopted-articles.csv) and the PISRS consolidations listed in
 * LAWS below (sources/local/, private corpus; tools/pisrs-structure.mjs reads them).
 *
 * What is checked, and how:
 *   - instruction sentences of articles that amend another act ("V 29. členu se v drugem odstavku
 *     7. točka črta."): that the article, paragraph, point or indent named exists; that an inserted
 *     article ("nov 115.a člen") does not; that a renumbering ("Dosedanje 8. do 20. točka postanejo
 *     ...") reaches the last unit, so no unit is left with its old number; that wording to be
 *     replaced or deleted (the first quotation in »...«, or "pred besedo X") occurs in the
 *     paragraph or article named;
 *   - references outside quotation marks, in any article, to "N. člen ZXX" with a paragraph,
 *     point or indent, for the acts in LAWS: that the unit exists;
 *   - affected references: in each amended act, every reference by number to an article,
 *     paragraph or point that ZIURS deletes or renumbers, from a provision ZIURS does not delete.
 *     "tega zakona", a bare "N. člena" and "tega člena" count as references within the act; a
 *     reference followed by another act's name does not.
 *
 * Results: "ok" (nothing found), "inserted" (a reference to an article ZIURS itself adds), "missing", "count" (a renumbering stops before the last unit),
 * "wording-not-found", "not-checked" (an annex or a chapter heading, which the structure does
 * not hold). A non-"ok" row is a lead to read against the Official Gazette, not a finding:
 * the consolidations are unofficial, and the recognition is mechanical.
 *
 * Not recognised: relative references ("prejšnjega odstavka"), references by description
 * ("zakon, ki ureja ..."), references in other acts than the one amended, and instructions
 * phrased differently from those in ZIURS. Nothing here judges what a reference means.
 * Also not covered (found by the adversarial review of 1 December 2026; each was then searched by
 * hand, and none hides a defect in ZIURS): references to paragraphs of an article ZIURS replaces
 * whole (ZZDej 83.a, 89 and 91.a cite 53.c, whose new text still has those paragraphs); a reference
 * that names points of a renumbered paragraph; and references to a deleted indent.
 * Lists and ranges of articles ("4., 5., 6. in 7. člena", "5. do 13. člena") are read since review
 * v4 (Codex N1), which found the list in 8(1) ZPZR missed; a paragraph or point qualifier is read
 * only when a single article is named. The output is the references recognised, not a proof that
 * no other reference exists.
 */

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv, requirePoppler } from "../../../tools/lib-env.mjs";
import { lawStructure, ORDINAL_WORD, ordinalValue, ARTICLE_LIST, articleList } from "../../../tools/pisrs-structure.mjs";

const LAWS = {
  "ZDoh-2": "pisrs-zdoh2-npb-282819572", ZPZR: "pisrs-zpzr-npb-486187352", ZPSV: "pisrs-zpsv-npb-10621331",
  "ZPIZ-2": "pisrs-zpiz2-npb-400298307", "ZDOsk-1": "pisrs-zdosk1-npb-296817353", "ZDR-1": "pisrs-zdr1-npb-347057165",
  "ZDDV-1": "pisrs-zddv1-npb-184270641", ZZDej: "pisrs-zzdej-npb-427581289", ZDIUPZ: "pisrs-zdiupz-npb-486207407",
  ZZVZZ: "pisrs-zzvzz-npb-267051998", "ZDavP-2": "pisrs-zdavp2-npb-593757414", "ZGos-1": "pisrs-zgos1-osnovni-365836188",
  "ZZDej-N": "pisrs-zzdejn-osnovni-270002954",
};
const law = Object.fromEntries(Object.entries(LAWS).map(([k, id]) => [k, lawStructure(JSON.parse(readFileSync(`sources/local/${id}.json`, "utf8")))]));

// ZIURS article texts, as in tools/check-references.mjs.
const table = parseCsv(readFileSync("evidence/ziurs-adopted-articles.csv", "utf8"));
const text = execFileSync(requirePoppler("pdftotext"), ["-enc", "UTF-8", "sources/files/dz-15x-2839512cd88e-1.pdf", "-"], { encoding: "utf8", maxBuffer: 1 << 28 }).replaceAll("\r", "");
const lines = text.replaceAll("\f", "\n").split("\n").map((l) => l.trim()).filter((l) => l !== "" && !/^\d+$/.test(l));
const starts = []; let from = 0;
for (let a = 1; a <= table.length; a++) {
  const i = lines.findIndex((l, k) => k >= from && new RegExp(`^${a}\\. člen$`).test(l));
  if (i === -1) throw new Error(`heading ${a}. člen not found`);
  starts.push(i); from = i + 1;
}
const ziurs = starts.map((s, k) => lines.slice(s + 1, k + 1 < starts.length ? starts[k + 1] : lines.length).join(" ").replace(/\s+/g, " "));

const norm = (s) => s.replace(/[ \s]+/g, " ").replace(/[„“”"]/g, "\"").trim();
// Split a text into outer quotations and the text outside them (quotations may nest).
function quotes(t) {
  const out = []; let depth = 0, start = -1, openAt = -1, outside = "";
  for (let i = 0; i < t.length; i++) {
    if (t[i] === "»") { if (depth++ === 0) { start = i; openAt = outside.length; outside += "»…"; } continue; }
    if (t[i] === "«" && depth > 0) { if (--depth === 0) { out.push({ at: openAt, text: t.slice(start + 1, i) }); outside += "«"; } continue; }
    if (depth === 0) outside += t[i];
  }
  return { outside, quoted: out };
}
const ORD = ORDINAL_WORD;
const ORDLIST = `(?:${ORD})(?:(?:, | in | ali | oziroma | do )(?:${ORD}))*`;
const ords = (s) => { const r = []; const list = [...s.matchAll(new RegExp(ORD, "g"))].map((m) => ordinalValue(m[0])); const ranges = s.split(/ do /); if (ranges.length === 2 && list.length === 2) { for (let k = list[0]; k <= list[1]; k++) r.push(k); return r; } return list; };
const nums = (s) => { const r = [...s.matchAll(/\d+/g)].map((m) => Number(m[0])); return / do /.test(s) && r.length === 2 ? Array.from({ length: r[1] - r[0] + 1 }, (_, k) => r[0] + k) : r; };
const cl = (a) => (/[a-zčšž]$/.test(a) ? `${a} člen` : `${a}. člen`);
const label = (a) => a.replace(/\.\s*$/, "").replace(/^(\d+)\.([a-zčšž])$/, "$1.$2");

const checks = [];
const add = (ziursArticle, act, target, check, result, detail = "") => checks.push({ ziursArticle, act, target, check, result, detail });
const deleted = []; // { act, article, paragraph?, point?, indent?, effect }
const insertedArticles = new Set(); // "act|article" that ZIURS adds

// 1. Instructions of amending articles.
for (const row of table) {
  const n = Number(row.article), act = row.target_act;
  if (!["replace", "amend", "delete", "insert"].includes(row.operation) || !law[act]) continue;
  const L = law[act];
  const body = ziurs[n - 1].replace(/\(Uradni list RS[^)]*\)/g, "").replace(/\s\d+\. [A-ZČŠŽ][A-ZČŠŽ ,]+$/, "");
  const { outside, quoted } = quotes(body);
  if (/Prilog/.test(outside)) { add(n, act, row.target_provision, "annex", "not-checked", "annexes are separate documents"); continue; }
  if (/Naslov [IVX]+\. [Pp]oglavja/.test(outside)) { add(n, act, row.target_provision, "chapter heading", "not-checked", "chapter headings are not in the structure"); continue; }
  // Sentences of the text outside quotations, keeping their position to find their quotations.
  const sentences = []; let s0 = 0;
  for (const m of outside.matchAll(/\.\s+(?=[A-ZČŠŽ])/g)) { sentences.push([s0, m.index + 1]); s0 = m.index + m[0].length; }
  sentences.push([s0, outside.length]);
  let article = null, paraCtx = [], renumbered = {};
  for (const [a, b] of sentences) {
    const s = outside.slice(a, b);
    const qs = quoted.filter((q) => q.at >= a && q.at < b);
    const art = s.match(/(\d+\.[a-zčšž]?) ?člen(?:u|om)?\b/);
    const inserted = s.match(/doda nov (\d+\.[a-zčšž]) člen/);
    if (inserted) {
      const anchor = s.match(/[Zz]a (\d+\.[a-zčšž]?) členom/)?.[1];
      add(n, act, `${cl(label(inserted[1]))}`, "inserted article is new", L.has(label(inserted[1])) ? "missing" : "ok", L.has(label(inserted[1])) ? "an article with this number already exists" : "");
      insertedArticles.add(`${act}|${label(inserted[1])}`);
      if (anchor) add(n, act, `${cl(label(anchor))}`, "article exists", L.has(label(anchor)) ? "ok" : "missing");
      continue;
    }
    if (art) { article = label(art[1]); paraCtx = []; add(n, act, `${cl(article)}`, "article exists", L.has(article) ? "ok" : "missing"); }
    const A = L.get(article);
    if (!A) continue;
    if (new RegExp(`^${cl(article).replace(".", "[.]")} se črta`).test(s.trim())) deleted.push({ act, article, effect: "deleted" });
    // Old numbering: the part before "postane/postaneta/postanejo"; new units ("nov drugi odstavek") are skipped.
    const left = s.split(/\bpostan(?:e|eta|ejo)\b/)[0].toLowerCase().replace(new RegExp(`nov(?:a|i|o)? (?:${ORDLIST}) (?:odstav\\w*|alinej\\w*)`, "g"), "").replace(/označi kot (?:\S+) odstavek/, "").replace(/[Zz]a (\S+) odstavkom/, (m) => m);
    const paras = [...left.matchAll(new RegExp(`(${ORDLIST}) odstav\\w*`, "g"))].flatMap((m) => ords(m[1]));
    const renum = /\bpostan(?:e|eta|ejo)\b/.test(s) && /[Dd]osedanj/.test(s);
    const isPointSentence = /točk|alinej/.test(left);
    if (paras.length && !isPointSentence) paraCtx = paras;
    else if (paras.length) paraCtx = [paras[0]];
    for (const k of paras) add(n, act, `${cl(article)}, ${k}. odstavek`, "paragraph exists", k <= A.paragraphs.length ? "ok" : "missing", `the article has ${A.paragraphs.length} paragraphs`);
    if (/odstav(?:ek|ka|ki)\s+(?:se\s+)?črta(?:jo|ta)?(?![a-zčšž])/.test(s)) for (const k of paras) deleted.push({ act, article, paragraph: k, effect: "deleted" });
    if (renum && !isPointSentence) { renumbered.paragraph = Math.max(renumbered.paragraph ?? 0, ...paras); for (const k of paras) deleted.push({ act, article, paragraph: k, effect: "renumbered" }); }
    const P = A.paragraphs[(paraCtx[0] ?? 1) - 1];
    for (const m of left.matchAll(/((?:\d+\.,? (?:in |do )?)+)točk\w*/g)) {
      const pts = nums(m[1]);
      for (const p of pts) add(n, act, `${cl(article)}, ${paraCtx[0] ?? 1}. odstavek, ${p}. točka`, "point exists", P && p <= P.points.length ? "ok" : "missing", `the paragraph has ${P?.points.length ?? 0} points`);
      if (/točk(?:a|i|e)\s+(?:se\s+)?črta/.test(s) && !renum) for (const p of pts) deleted.push({ act, article, paragraph: paraCtx[0] ?? 1, point: p, effect: "deleted" });
      if (renum) { renumbered.point = Math.max(renumbered.point ?? 0, ...pts); renumbered.pointPara = paraCtx[0] ?? 1; for (const p of pts) deleted.push({ act, article, paragraph: paraCtx[0] ?? 1, point: p, effect: "renumbered" }); }
    }
    for (const m of left.matchAll(new RegExp(`(${ORDLIST}) alinej\\w*`, "g"))) for (const i of ords(m[1])) {
      add(n, act, `${cl(article)}, ${paraCtx[0] ?? 1}. odstavek, ${i}. alineja`, "indent exists", P && i <= P.indents ? "ok" : "missing", `the paragraph has ${P?.indents ?? 0} indents`);
      if (/alinej(?:a|i|e)\s+(?:se\s+)?črta/.test(s)) deleted.push({ act, article, paragraph: paraCtx[0] ?? 1, indent: i, effect: "deleted" });
    }
    // Wording to be replaced or deleted: the quotations not introduced as new wording.
    const where = /naslovu člena/.test(s) ? A.title : paraCtx.length ? paraCtx.map((k) => A.paragraphs[k - 1]?.text ?? "").join(" ") : [A.title, ...A.paragraphs.map((p) => p.text)].join(" ");
    for (const q of qs) {
      const before = outside.slice(Math.max(a, q.at - 40), q.at);
      const isNew = /(glasi(?:ta)?:|z besedilom|s številom|s stopnjo|z besedo|nadomesti z)\s*$/.test(before) || /doda(?:ta)?(?: vejica in)? (?:beseda|besedilo|besedi)\s*$/.test(before);
      if (isNew) continue;
      // Without a paragraph named, the wording is looked for in the whole article and the paragraph holding it recorded.
      const at = paraCtx.length ? paraCtx : (() => { const i = A.paragraphs.findIndex((p) => norm(p.text).includes(norm(q.text))); return i >= 0 ? [i + 1] : []; })();
      add(n, act, `${cl(article)}${at.length ? `, ${at.join(" in ")}. odstavek` : ""}`, "wording to change occurs", norm(where).includes(norm(q.text)) ? "ok" : "wording-not-found", `»${q.text.slice(0, 80)}«`);
    }
    const before = s.match(/pred besedo (\S+)/);
    if (before) add(n, act, `${cl(article)}, ${paraCtx.join(" in ")}. odstavek`, "wording to change occurs", norm(where).includes(before[1]) ? "ok" : "wording-not-found", before[1]);
  }
  if (article && renumbered.paragraph) { const A = L.get(article); add(n, act, `${cl(article)}`, "renumbering reaches the last paragraph", renumbered.paragraph === A.paragraphs.length ? "ok" : "count", `renumbered up to ${renumbered.paragraph}; the article has ${A.paragraphs.length}`); }
  if (article && renumbered.point) { const P = L.get(article).paragraphs[renumbered.pointPara - 1]; add(n, act, `${cl(article)}, ${renumbered.pointPara}. odstavek`, "renumbering reaches the last point", renumbered.point === P.points.length ? "ok" : "count", `renumbered up to ${renumbered.point}; the paragraph has ${P.points.length}`); }
}

// 2. References to other acts by abbreviation, outside quotations, in every article.
const ABBR = Object.keys(LAWS).sort((a, b) => b.length - a.length).map((k) => k.replace("-", "\\-")).join("|");
const REF = new RegExp(`(?:((?:\\d+\\.,? (?:in |do )?)+)točk\\w* )?(?:(${ORDLIST}) alinej\\w* )?(?:(?:v )?(${ORDLIST}) odstav\\w* )?(\\d+\\.[a-zčšž]?) ?člen\\w* (${ABBR})\\b(?!-)`, "g");
ziurs.forEach((t, k) => {
  const { outside } = quotes(t.replace(/\(Uradni list RS[^)]*\)/g, ""));
  for (const m of outside.matchAll(REF)) {
    const [quote, pts, inds, paras, art, act] = m; const A = law[act].get(label(art));
    const target = `${cl(label(art))}`;
    if (!A) { const ins = insertedArticles.has(`${act}|${label(art)}`); add(k + 1, act, target, "referenced unit exists", ins ? "inserted" : "missing", ins ? `${quote} (inserted by ZIURS)` : quote); continue; }
    const pl = paras ? ords(paras) : [];
    for (const p of pl) add(k + 1, act, `${target}, ${p}. odstavek`, "referenced unit exists", p <= A.paragraphs.length ? "ok" : "missing", quote);
    if (!pl.length) add(k + 1, act, target, "referenced unit exists", "ok", quote);
    const P = A.paragraphs[(pl[0] ?? 1) - 1];
    if (pts) for (const p of nums(pts)) add(k + 1, act, `${target}, ${pl[0] ?? 1}. odstavek, ${p}. točka`, "referenced unit exists", P && p <= P.points.length ? "ok" : "missing", quote);
    if (inds) for (const i of ords(inds)) add(k + 1, act, `${target}, ${pl[0] ?? 1}. odstavek, ${i}. alineja`, "referenced unit exists", P && i <= P.indents ? "ok" : "missing", quote);
  }
});

// 3. References within each amended act to what ZIURS deletes or renumbers.
const amendedParas = new Set(); // "act|article|paragraph" that a ZIURS instruction touches
for (const c of checks) { const m = c.target.match(/^(\S+?)\.? člen, (\d+)\. odstavek/); if (m && c.check === "wording to change occurs") amendedParas.add(`${c.act}|${m[1]}|${m[2]}`); }
// Articles ZIURS replaces whole ("se spremeni tako, da se glasi") count as amended in every paragraph.
for (const r of table) if (r.operation === "replace" && law[r.target_act]) amendedParas.add(`${r.target_act}|${label(r.target_provision.replace(/ člen$/, ""))}|*`);
const affected = [];
// An article reference may be a list or a range ("4., 5., 6. in 7. člena"); see pisrs-structure.mjs.
const ARTLIST = ARTICLE_LIST;
const articlesIn = articleList;
const INREF = new RegExp(`(?:((?:\\d+\\.,? (?:in |do )?)+)točk\\w* )?(?:(${ORDLIST}) alinej\\w* )?(?:(${ORDLIST}) odstav\\w* )?(?:${ARTLIST} ?člen\\w*|(tega člena))(?! (?:zakona|${ABBR.toLowerCase()}|ustave|uredbe|pravilnika|direktive)(?![a-zčšž]))`, "g");
// How another act names an amended one: abbreviation, title, or "zakon, ki ureja ..." (lower case).
const NAMES = {
  "ZDoh-2": ["zakona o dohodnini", "zakona, ki ureja dohodnino"], ZPZR: ["zakona o pravici do zimskega regresa"],
  "ZPIZ-2": ["zakona o pokojninskem in invalidskem zavarovanju", "zakona, ki ureja pokojninsko in invalidsko zavarovanje"],
  "ZDOsk-1": ["zakona o dolgotrajni oskrbi", "zakona, ki ureja dolgotrajno oskrbo"], "ZDR-1": ["zakona o delovnih razmerjih", "zakona, ki ureja delovna razmerja"],
  ZZDej: ["zakona o zdravstveni dejavnosti", "zakona, ki ureja zdravstveno dejavnost"], ZDIUPZ: ["zakona o dodatnih interventnih ukrepih na področju zdravstva"],
  ZZVZZ: ["zakona o zdravstvenem varstvu in zdravstvenem zavarovanju", "zakona, ki ureja zdravstveno varstvo in zdravstveno zavarovanje", "zakona, ki ureja obvezno zdravstveno zavarovanje"],
};
for (const act of new Set(deleted.map((d) => d.act))) {
  const units = deleted.filter((d) => d.act === act);
  for (const [number, A] of law[act]) {
    if (units.some((d) => d.article === number && d.paragraph === undefined)) continue; // the whole article is deleted
    A.paragraphs.forEach((P, pi) => {
      if (units.some((d) => d.article === number && d.paragraph === pi + 1 && d.point === undefined && d.indent === undefined && d.effect === "deleted")) return;
      for (const m of P.text.toLowerCase().matchAll(INREF)) {
        const [quote, pts, , paras, art, self] = m;
        const targets = self ? [number] : art ? articlesIn(art) : []; if (!targets.length) continue;
        // Paragraph and point qualifiers are read only when a single article is named.
        const single = targets.length === 1;
        const pl = paras && single ? ords(paras) : [];
        const pp = pts && single ? nums(pts) : [];
        for (const to of targets) for (const d of units.filter((u) => u.article === to)) {
          const hit = d.paragraph === undefined ? true
            : d.point !== undefined ? pl.includes(d.paragraph) && pp.includes(d.point)
            : d.indent !== undefined ? false
            : pl.includes(d.paragraph) && (!pp.length || d.effect === "deleted");
          if (!hit) continue;
          affected.push({ act, from: `${cl(number)}, ${pi + 1}. odstavek`, to: `${cl(to)}${d.paragraph ? `, ${d.paragraph}. odstavek` : ""}${d.point ? `, ${d.point}. točka` : ""}`, effect: d.effect, amended: amendedParas.has(`${act}|${number}|${pi + 1}`) || amendedParas.has(`${act}|${number}|*`) ? "yes" : "no", quote: quote.trim() });
        }
      }
    });
  }
}

// References in the other captured acts that name an amended act.
for (const act of new Set(deleted.map((d) => d.act))) {
  const units = deleted.filter((d) => d.act === act);
  const names = [act.toLowerCase().replace("-", "\\-"), ...(NAMES[act] ?? [])].join("|");
  const XREF = new RegExp(`(?:((?:\\d+\\.,? (?:in |do )?)+)točk\\w* )?(?:(${ORDLIST}) odstav\\w* )?${ARTLIST} ?člen\\w* (?:${names})(?![a-zčšž-])`, "g");
  for (const [other, B] of Object.entries(law)) {
    if (other === act) continue;
    for (const [number, A] of B) A.paragraphs.forEach((P, pi) => {
      // A paragraph that ZIURS itself deletes in the other act does not count.
      if (deleted.some((d) => d.act === other && d.article === number && d.effect === "deleted" && (d.paragraph === undefined || (d.paragraph === pi + 1 && d.point === undefined && d.indent === undefined)))) return;
      for (const m of P.text.toLowerCase().matchAll(XREF)) {
        const [quote, pts, paras, art] = m; const targets = articlesIn(art); const single = targets.length === 1;
        const pl = paras && single ? ords(paras) : []; const pp = pts && single ? nums(pts) : [];
        for (const to of targets) for (const d of units.filter((u) => u.article === to)) {
          const hit = d.paragraph === undefined ? true : d.point !== undefined ? pl.includes(d.paragraph) && pp.includes(d.point) : d.indent !== undefined ? false : pl.includes(d.paragraph);
          if (hit) affected.push({ act, from: `${other} ${cl(number)}, ${pi + 1}. odstavek`, to: `${cl(to)}${d.paragraph ? `, ${d.paragraph}. odstavek` : ""}${d.point ? `, ${d.point}. točka` : ""}`, effect: d.effect, amended: "no", quote: quote.trim() });
        }
      }
    });
  }
}

const csv = (v) => { const t = String(v ?? ""); return /[",\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };
const uniq = (rows) => [...new Map(rows.map((r) => [JSON.stringify(r), r])).values()];
writeFileSync("data/derived/ziurs-amending-checks.csv", ["ziurs_article,act,target,check,result,detail", ...uniq(checks).map((c) => [c.ziursArticle, c.act, c.target, c.check, c.result, c.detail].map(csv).join(","))].join("\n") + "\n");
writeFileSync("data/derived/ziurs-affected-references.csv", ["act,from,to,effect,amended_by_ziurs,quote", ...uniq(affected).map((r) => [r.act, r.from, r.to, r.effect, r.amended, r.quote].map(csv).join(","))].join("\n") + "\n");
const count = {}; for (const c of uniq(checks)) count[c.result] = (count[c.result] ?? 0) + 1;
console.log(`${uniq(checks).length} checks: ` + Object.entries(count).map(([k, v]) => `${k} ${v}`).join(", "));
console.log(`${uniq(affected).length} references to deleted or renumbered units (${uniq(affected).filter((r) => r.amended === "no").length} in provisions ZIURS does not amend)`);

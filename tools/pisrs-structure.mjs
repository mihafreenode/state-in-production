/**
 * Read a consolidated text captured from PISRS (the JSON of
 * api/rezultat/neuradno-precisceno-besedilo/{id}/details) into articles, paragraphs,
 * points and indents, so that a reference such as "the seventh point of the second
 * paragraph of article 29" can be checked against the text.
 *
 *   import { lawStructure } from "./pisrs-structure.mjs";
 *   const law = lawStructure(json);          // json: the parsed capture
 *   law.get("29")                           // { title, paragraphs: [{ text, points, indents }] }
 *
 * PISRS marks every element with its kind (`struktura`): "clen" for an article heading
 * and, as a second "clen" element, its title in parentheses; "odstavek" for a paragraph;
 * "stevilcna_tocka", "crkovna_tocka*" for points; "alinea*" for indents. Points and
 * indents belong to the paragraph before them; indents under a point ("alinea_za_stevilcno_tocko",
 * "*_za_stevilcno_tocko") belong to that point and are not counted as the paragraph's indents.
 * An article's text runs to the next article heading or the next higher division.
 *
 * Limits:
 *   - Only the first occurrence of an article number is kept. A consolidated text appends the
 *     transitional provisions of amending acts, whose articles repeat numbers of the main text;
 *     they come after the main text and are ignored.
 *   - Paragraphs are PISRS's elements. Where an article numbers its paragraphs "(1)", "(2)",
 *     an element without such a marker is joined to the paragraph before it, because PISRS
 *     sometimes splits one paragraph in two. Unnumbered paragraphs cannot be checked that way:
 *     where PISRS splits or joins them differently from the Official Gazette, the count follows
 *     PISRS. The
 *     consolidation is unofficial; a discrepancy found with this module is a lead to check
 *     against the Gazette, not a finding.
 *   - Point labels are read from the start of the element ("7.", "a)"); a point without a
 *     label is counted but has no label.
 */

const plain = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const DIVISIONS = new Set(["del", "poglavje", "oddelek", "pododdelek", "odsek", "priloga"]);

export function lawStructure(json) {
  const items = json?.data?.besedilo;
  if (!Array.isArray(items)) throw new Error("not a PISRS consolidated text: no data.besedilo");
  const articles = new Map();
  let article = null; // the article being filled, or null when outside one (or a repeated number)
  for (const item of items) {
    const kind = item.struktura ?? "";
    const text = plain(item.vsebina ?? "");
    if (kind === "clen") {
      const heading = text.match(/^(\d+\.[a-zčšž]?)\s*člen\b/);
      if (heading) {
        const number = heading[1].replace(".", "").replace(/^(\d+)([a-zčšž])$/, "$1.$2");
        article = articles.has(number) ? null : { title: "", paragraphs: [] };
        if (article) articles.set(number, article);
      } else if (article && /^\(.*\)$/.test(text) && article.paragraphs.length === 0) article.title = text.slice(1, -1);
      continue;
    }
    if (DIVISIONS.has(kind)) { if (kind !== "priloga") continue; article = null; continue; }
    if (!article) continue;
    const paragraph = () => article.paragraphs.at(-1) ?? (article.paragraphs.push({ text: "", points: [], indents: 0 }), article.paragraphs.at(-1));
    if (kind === "odstavek") {
      // Where the article numbers its paragraphs "(1)", "(2)", an element without a marker
      // continues the previous paragraph (PISRS sometimes splits one paragraph in two).
      const numbered = /^\(1\)/.test(article.paragraphs[0]?.text ?? "");
      if (numbered && !/^\(\d+\)/.test(text)) paragraph().text += " " + text;
      else article.paragraphs.push({ text, points: [], indents: 0 });
    }
    else if (kind === "stevilcna_tocka" || /^crkovna_tocka(_za_odstavkom)?$/.test(kind)) {
      const p = paragraph();
      p.points.push({ label: text.match(/^(\d+\.|[a-zčšž]\))/)?.[1] ?? "", text });
      p.text += " " + text;
    } else if (kind === "alinea" || kind === "alinea_za_odstavkom") { const p = paragraph(); p.indents += 1; p.text += " " + text; }
    else if (/_za_(stevilcno|crkovno)_tocko$/.test(kind)) { const p = paragraph(); const pt = p.points.at(-1); if (pt) pt.text += " " + text; p.text += " " + text; }
    else if (kind === "tabela") { const p = paragraph(); p.text += " " + text; }
  }
  return articles;
}

// Slovenian ordinal numerals as they appear in references ("drugi odstavek", "v sedmem odstavku").
const ORDINALS = ["prv", "drug", "tretj", "četrt", "pet", "šest", "sedm", "osm", "devet", "deset", "enajst", "dvanajst", "trinajst", "štirinajst", "petnajst", "šestnajst", "sedemnajst", "osemnajst", "devetnajst", "dvajset"];
const STEMS = [...ORDINALS.entries()].sort((a, b) => b[1].length - a[1].length);
const ENDINGS = "(?:i|ega|em|emu|im|a|e|o|ih|ima)";
const LETTER = "A-Za-zčšžČŠŽ"; //  does not work next to č, š, ž, so letters are bounded explicitly
// A non-capturing pattern for one lower-case ordinal word, to build larger expressions from.
export const ORDINAL_WORD = `(?<![${LETTER}])(?:${STEMS.map(([, s]) => s).join("|")})${ENDINGS}(?![${LETTER}])`;
export const ORDINAL = new RegExp(ORDINAL_WORD, "g");
export const ordinalValue = (word) => { const w = word.toLowerCase(); for (const [i, s] of STEMS) if (new RegExp(`^${s}${ENDINGS}$`).test(w)) return i + 1; return null; };

// Article references may name a list or a range: "4., 5., 6. in 7. člena", "5. do 13. člena".
// ARTICLE_LIST is a capturing pattern for such a list; articleList expands it to article labels
// ("6", "29.a"). A range is expanded only between plain numbers.
export const ARTICLE_LIST = String.raw`((?:\d+\.[a-zčšž]?,? (?:in |do |ali )?)*\d+\.[a-zčšž]?)`;
export const articleList = (list) => {
  const parts = list.match(/\d+\.[a-zčšž]?|\bdo\b/g) ?? [];
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === "do") {
      const from = out.at(-1), to = parts[i + 1];
      if (from && /^\d+$/.test(from) && to && /^\d+\.$/.test(to)) for (let n = Number(from) + 1; n < parseInt(to); n++) out.push(String(n));
      continue;
    }
    out.push(parts[i].replace(/\.$/, ""));
  }
  return out;
};

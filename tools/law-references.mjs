/**
 * Find the references an act makes to its own articles, and check them mechanically.
 *
 *   import { internalReferences } from "./law-references.mjs";
 *   internalReferences(articles)   // articles: [{ number, subject, text }]
 *
 * Returns one item per reference: { from, to, quote, check }, where check is
 *   "missing"        the article referred to does not exist in the act
 *   "other-subject"  it exists, but its subject label differs from the referring
 *                    article's (a signal worth reading, not a finding)
 *   "ok"             neither
 *
 * What is recognised, and only this: outside quoted text, "N. člen tega zakona"
 * (also lists such as "5., 6. in 7. člen tega zakona") and a bare "(N. člen)".
 *
 * What is deliberately not treated as an internal reference:
 *   - anything inside » «: in an amending act that is the new wording of another act,
 *     where "tega zakona" means that other act;
 *   - a reference that names another act ("41. člen ZDDV-1", "53. člena Zakona o ...");
 *   - a reference by description ("zakon, ki ureja davčni postopek"), which cannot be
 *     resolved without the corpus of other acts;
 *   - "tega člena", "prejšnjega odstavka" and other references within an article.
 *
 * Assumptions: Slovenian legislative drafting conventions and guillemet quotation
 * marks. The subject labels are supplied by the caller; the check is only as good as
 * they are. "ok" means no mechanical problem was found, not that the reference is right.
 */

const stripQuoted = (text) => text.replace(/»[^«]*«/g, " ");

export function internalReferences(articles) {
  const byNumber = new Map(articles.map((a) => [a.number, a]));
  const found = [];
  for (const a of articles) {
    const body = stripQuoted(a.text);
    const refs = [];
    for (const m of body.matchAll(/((?:\d+\.,? (?:in )?)+)člen(?:a|u|om|i)? tega zakona/g)) for (const d of m[1].matchAll(/\d+/g)) refs.push([Number(d[0]), m[0]]);
    for (const m of body.matchAll(/\((\d+)\. člen\)/g)) refs.push([Number(m[1]), m[0]]);
    for (const [to, quote] of refs) {
      const target = byNumber.get(to);
      const check = target === undefined ? "missing" : target.subject !== a.subject ? "other-subject" : "ok";
      found.push({ from: a.number, to, quote: quote.replace(/\s+/g, " "), check });
    }
  }
  return found;
}

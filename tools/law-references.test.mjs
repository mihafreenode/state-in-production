// node --test "tools/*.test.mjs"   (from the repository root)
import assert from "node:assert/strict";
import { test } from "node:test";
import { internalReferences } from "./law-references.mjs";

const act = (...articles) => articles.map(([number, subject, text]) => ({ number, subject, text }));

test("a valid reference within the same subject is ok", () => {
  const r = internalReferences(act([5, "ZPZR", "V 1. členu se besedilo črta."], [51, "ZPZR", "5. člen tega zakona se uporablja za davčna leta od 1. januarja 2026."]));
  assert.deepEqual(r, [{ from: 51, to: 5, quote: "5. člen tega zakona", check: "ok" }]);
});

test("a list of articles yields one reference per article", () => {
  const r = internalReferences(act([5, "A", ""], [6, "A", ""], [7, "A", ""], [9, "A", "5., 6. in 7. člen tega zakona se uporabljajo pozneje."]));
  assert.deepEqual(r.map((x) => [x.to, x.check]), [[5, "ok"], [6, "ok"], [7, "ok"]]);
});

test("a reference to an article that does not exist is missing", () => {
  const r = internalReferences(act([1, "A", "Uporablja se 99. člen tega zakona."]));
  assert.equal(r[0].check, "missing");
});

test("ZIURS article 41: a reference left behind by renumbering is flagged, not judged", () => {
  // The real case. In the bill the reduced rate was article 37 and the penalty 38.
  const bill = act([37, "VAT on energy", "DDV se obračunava po nižji stopnji 9,5 %."], [38, "VAT on energy", "Z globo se kaznuje, če DDV obračuna po nepravilni stopnji (37. člen)."]);
  assert.equal(internalReferences(bill)[0].check, "ok");
  // Adopted text: three articles were inserted before it; the citation was not updated.
  const adopted = act([37, "ZZVZZ", "V 86. členu se doda beseda »hude«."], [40, "VAT on energy", "DDV se obračunava po nižji stopnji 9,5 %."], [41, "VAT on energy", "Z globo se kaznuje, če DDV obračuna po nepravilni stopnji (37. člen)."]);
  assert.deepEqual(internalReferences(adopted), [{ from: 41, to: 37, quote: "(37. člen)", check: "other-subject" }]);
});

test("the check cannot see a wrong reference that stays within one subject", () => {
  // A known limit: both articles are about VAT on energy, so nothing is flagged
  // although the penalty should point at 40.
  const r = internalReferences(act([39, "VAT on energy", "Prenos direktive."], [40, "VAT on energy", "Nižja stopnja."], [41, "VAT on energy", "Globa za nepravilno stopnjo (39. člen)."]));
  assert.equal(r[0].check, "ok");
});

test("text inside quotation marks belongs to the amended act and is ignored", () => {
  const r = internalReferences(act([2, "ZDoh-2", "48. člen se spremeni tako, da se glasi: »(3) Zavezanec upošteva odhodke iz 59. člena tega zakona.«."]));
  assert.deepEqual(r, []);
});

test("a reference that names another act is not an internal reference", () => {
  const r = internalReferences(act([40, "VAT", "Ne glede na 41. člen ZDDV-1 lahko Vlada določi nižjo stopnjo."], [49, "ZDoh-2", "Ne glede na prvi odstavek 53. člena Zakona o davčnem postopku lahko zavezanec priglasi."]));
  assert.deepEqual(r, []);
});

test("a reference by description cannot be resolved and is not reported", () => {
  const r = internalReferences(act([2, "ZDoh-2", "Priglasitev v skladu z zakonom, ki ureja davčni postopek."]));
  assert.deepEqual(r, []);
});

test("references within an article are not reported", () => {
  const r = internalReferences(act([41, "VAT", "Za prekršek iz prvega odstavka tega člena se kaznuje odgovorna oseba."]));
  assert.deepEqual(r, []);
});

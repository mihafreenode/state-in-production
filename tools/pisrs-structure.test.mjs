// node --test "tools/*.test.mjs"   (from the repository root)
import assert from "node:assert/strict";
import { test } from "node:test";
import { lawStructure, ORDINAL, ordinalValue, ARTICLE_LIST, articleList } from "./pisrs-structure.mjs";

const capture = (...items) => ({ data: { besedilo: items.map(([struktura, vsebina]) => ({ struktura, vsebina: `<p>${vsebina}</p>` })) } });

test("articles, paragraphs, points and indents are read from PISRS kinds", () => {
  const law = lawStructure(capture(
    ["clen", "29. člen"], ["clen", "(direktor)"],
    ["odstavek", "Direktorja imenuje svet zavoda."],
    ["odstavek", "Direktor mora izpolnjevati naslednje pogoje:"],
    ["stevilcna_tocka", "1. ima znanje jezika,"], ["stevilcna_tocka", "2. ima izkušnje,"],
    ["alinea_za_stevilcno_tocko", "– ki niso indent paragrafa,"],
    ["odstavek", "Strokovni direktor:"], ["alinea", "– je zdravnik,"],
    ["clen", "29.a člen"], ["odstavek", "Sanacijska uprava."],
  ));
  const a = law.get("29");
  assert.equal(a.title, "direktor");
  assert.deepEqual(a.paragraphs.map((p) => [p.points.length, p.indents]), [[0, 0], [2, 0], [0, 1]]);
  assert.deepEqual(a.paragraphs[1].points.map((p) => p.label), ["1.", "2."]);
  assert.equal(law.get("29.a").paragraphs.length, 1);
});

test("an element without a (n) marker continues a numbered paragraph (ZDOsk-1, 56. člen)", () => {
  // PISRS splits paragraph (6) of 56. člen ZDOsk-1 in two; the Gazette has twelve paragraphs.
  const law = lawStructure(capture(["clen", "56. člen"], ["odstavek", "(1) Prvi."], ["odstavek", "(2) Drugi."], ["odstavek", "Nadaljevanje drugega."], ["odstavek", "(3) Tretji."]));
  assert.equal(law.get("56").paragraphs.length, 3);
  assert.match(law.get("56").paragraphs[1].text, /Nadaljevanje/);
});

test("a repeated article number (an amending act's transitional provisions) is ignored", () => {
  const law = lawStructure(capture(["clen", "5. člen"], ["odstavek", "Glavno besedilo."], ["poglavje", "Prehodne določbe ZX-A"], ["clen", "5. člen"], ["odstavek", "Prehodna določba."]));
  assert.equal(law.get("5").paragraphs.length, 1);
  assert.equal(law.get("5").paragraphs[0].text, "Glavno besedilo.");
});

test("ordinal words, including those starting with č and š, are recognised", () => {
  assert.deepEqual("v četrtem odstavku, šesti in dvanajsti odstavek, drugače".match(ORDINAL), ["četrtem", "šesti", "dvanajsti"]);
  assert.deepEqual(["prvega", "Tretji", "petnajsti", "osmem"].map(ordinalValue), [1, 3, 15, 8]);
  assert.equal(ordinalValue("pet"), null);
});

test("not a PISRS capture is refused", () => {
  assert.throws(() => lawStructure({ data: {} }), /not a PISRS consolidated text/);
});

test("article lists and ranges are expanded (ZPZR, 8. člen: »4., 5., 6. in 7. člena«)", () => {
  assert.deepEqual(articleList("4., 5., 6. in 7."), ["4", "5", "6", "7"]);
  assert.deepEqual(articleList("5. do 8."), ["5", "6", "7", "8"]);
  assert.deepEqual(articleList("29.a"), ["29.a"]);
  assert.deepEqual(articleList("27.a do 29."), ["27.a", "29"]); // no range from a lettered article
  const m = "nadzor nad izvajanjem 4., 5., 6. in 7. člena tega zakona".match(new RegExp(`${ARTICLE_LIST} ?člen`));
  assert.deepEqual(articleList(m[1]), ["4", "5", "6", "7"]);
});

/**
 * VAT rates in Slovenia and its four neighbours for the foods that ZIURS (article 25, change-manifest row
 * 25) would move to 5 %, read from the European Commission's Taxes in Europe Database (TEDB).
 *
 *   node analysis/neighbour-food-vat.mjs     writes data/derived/neighbour-food-vat.csv
 *
 * Source: sources/files/ec-tedb-vat-rates-si-it-at-hr-hu-2026-12-03.xml (situation on 3 December 2026).
 * Method: each ZIURS food is mapped to one or more CN codes (our choice, listed in FOODS below). A TEDB
 * result applies to a food when one of its CN codes is a prefix of the food's code or the food's code is a
 * prefix of it. All rates of the applicable results are listed; where none applies, the country's
 * standard rate is reported, as TEDB itself does when codes are missing.
 * Limits, stated in the output:
 *   - the CN mapping is ours and coarse: "fresh fruit" and "fresh vegetables" are represented by apples,
 *     citrus, tomatoes and potatoes; gluten-free foods have no CN heading and are left out;
 *   - TEDB results carry exceptions in free-text comments (for example Slovenia's single foodstuffs entry),
 *     which this script does not parse; a listed rate means "applies to at least part of the code";
 *   - TEDB data are provided by the Member States and are not legally binding; TEDB itself warns that AT,
 *     HR, IT and SI have not filled all CN codes, so for them "(standard)" may reflect a missing code;
 *   - Slovenia's rates are the law in force; the ZIURS rate of 5 % is not in force before the referendum.
 */

import { readFileSync, writeFileSync } from "node:fs";

const SRC = "sources/files/ec-tedb-vat-rates-si-it-at-hr-hu-2026-12-03.xml";
const COUNTRIES = ["SI", "IT", "AT", "HR", "HU"];
const FOODS = [
  ["pšenična moka", ["110100"]],
  ["kruh", ["190590"]],
  ["testenine", ["190211", "190219"]],
  ["goveje meso", ["0201"]],
  ["svinjsko meso", ["0203"]],
  ["piščančje meso", ["020711", "020712", "020713", "020714"]],
  ["mleko", ["0401"]],
  ["jogurt", ["040320"]],
  ["poltrdi polmastni sir", ["040690"]],
  ["maslo", ["040510"]],
  ["jajca", ["040721"]],
  ["sveže sadje (jabolka, agrumi)", ["0808", "0805"]],
  ["sveža zelenjava (paradižnik, krompir)", ["0702", "0701"]],
  ["sončnično olje", ["1512"]],
  ["beli sladkor", ["170199"]],
];

const xml = readFileSync(SRC, "utf8");
const tag = (s, t) => { const m = s.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`)); return m ? m[1] : ""; };
const results = [...xml.matchAll(/<vatRateResults>([\s\S]*?)<\/vatRateResults>/g)].map((m) => {
  const r = m[1];
  const rate = tag(r, "rate");
  return {
    ms: tag(r, "memberState"),
    type: tag(r, "type"),
    rateType: tag(rate, "type"),
    value: tag(rate, "value"),
    codes: [...tag(r, "cnCodes").matchAll(/<value>([^<]+)<\/value>/g)].map((c) => c[1].replace(/\s+/g, "")),
  };
});
const standard = Object.fromEntries(COUNTRIES.map((c) => [c, results.find((r) => r.ms === c && r.type === "STANDARD")?.value]));

const rows = [["food", "cn_codes", ...COUNTRIES.map((c) => `${c}_rate`)]];
for (const [food, cns] of FOODS) {
  const cells = COUNTRIES.map((c) => {
    const rates = new Set();
    for (const r of results) {
      if (r.ms !== c || r.type === "STANDARD") continue;
      if (r.codes.some((code) => cns.some((cn) => cn.startsWith(code) || code.startsWith(cn)))) {
        rates.add(r.rateType === "EXEMPTED" ? "exempt" : `${Number(r.value)}`);
      }
    }
    const list = [...rates].filter((x) => x !== "exempt").sort((a, b) => a - b);
    return list.length ? list.join("/") : `${Number(standard[c])} (standard)`;
  });
  rows.push([food, cns.join(" "), ...cells]);
}
const notes = [
  "# source: European Commission TEDB, situation on 2026-12-03 (ec-tedb-vat-rates-si-it-at-hr-hu-2026-12-03)",
  "# rates in %; several values = TEDB lists more than one rate for codes in the group; (standard) = no specific entry",
  "# limits: CN mapping is ours; exceptions in TEDB comments not parsed; TEDB data are non-binding; SI shows law in force, not ZIURS",
  "# TEDB warns that AT, HR, IT and SI have not filled all CN codes; there (standard) may mean a missing code rather than the standard rate",
];
const csv = (v) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
writeFileSync("data/derived/neighbour-food-vat.csv", [...notes, ...rows.map((r) => r.map(csv).join(","))].join("\n") + "\n");
console.log(rows.map((r) => r.join(" | ")).join("\n"));

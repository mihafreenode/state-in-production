/**
 * Who would gain from lower VAT on energy, by household income quintile (indicative).
 *
 *   node analysis/energy-vat-distribution.mjs     writes data/derived/energy-vat-distribution.csv
 *
 * Sources (Eurostat household budget survey, latest wave for Slovenia, 2020):
 *   - eurostat-hbs-str-t223-si-cp045: share of COICOP CP045 (electricity, gas and other fuels) in
 *     consumption expenditure, per mille, by income quintile;
 *   - eurostat-hbs-exp-t133-si-2020: mean consumption expenditure per household (PPS), by quintile.
 * Assumptions, all stated in the output:
 *   - relief is proportional to CP045 spending. ZIURS (article 40) lets the Government lower VAT on
 *     electricity, natural gas, district heating and firewood; CP045 also holds heating oil and other
 *     solid fuels, which are not covered, and the covered share is assumed equal across quintiles;
 *   - the Government uses the option, and the lower rate passes fully into prices;
 *   - 2020 spending patterns hold.
 * PPS cancel out within one country, so the output is an index of relative gain, not euro amounts:
 * absolute relief per household relative to the mean of the quintiles, and relief as a share of
 * spending relative to that mean.
 */

import { readFileSync, writeFileSync } from "node:fs";

const read = (id) => JSON.parse(readFileSync(`sources/files/${id}.json`, "utf8"));
// JSON-stat 2.0: the flat index runs over the dimensions in d.id order, last dimension fastest.
const cell = (d, want) => {
  let idx = 0;
  for (let i = 0; i < d.id.length; i++) {
    const dim = d.id[i];
    const cat = d.dimension[dim].category.index;
    const key = want[dim] ?? Object.keys(cat)[0];
    if (!(key in cat)) throw new Error(`${dim}=${key} not in ${d.label}`);
    idx = idx * d.size[i] + cat[key];
  }
  const v = d.value[idx];
  if (v === undefined) throw new Error(`no value for ${JSON.stringify(want)} in ${d.label}`);
  return v;
};

const share = read("eurostat-hbs-str-t223-si-cp045");
const spend = read("eurostat-hbs-exp-t133-si-2020");
const YEAR = "2020";
const Q = ["QU1", "QU2", "QU3", "QU4", "QU5"];
const data = Q.map((q) => {
  const permille = cell(share, { quant_inc: q, coicop: "CP045", unit: "PM", geo: "SI", time: YEAR });
  const hh = cell(spend, { quant_inc: q, unit: "PPS_HH", geo: "SI", time: YEAR });
  return { q, permille, hh, energy: (permille / 1000) * hh };
});
const meanEnergy = data.reduce((a, r) => a + r.energy, 0) / Q.length;
const meanShare = data.reduce((a, r) => a + r.permille, 0) / Q.length;
const rows = [["quintile", "cp045_share_permille", "spending_pps_per_household", "cp045_pps_per_household", "absolute_gain_index", "relative_gain_index"]];
for (const r of data) rows.push([r.q, r.permille, r.hh, r.energy.toFixed(0), (r.energy / meanEnergy).toFixed(2), (r.permille / meanShare).toFixed(2)]);
const notes = [
  `# year ${YEAR}; Eurostat HBS; indices relative to the unweighted mean of the five quintiles`,
  "# assumptions: relief proportional to CP045 spending (covered items an equal share in every quintile); option used; full pass-through; 2020 patterns",
];
writeFileSync("data/derived/energy-vat-distribution.csv", [...notes, ...rows.map((r) => r.join(","))].join("\n") + "\n");
console.log(notes.join("\n")); console.log(rows.map((r) => r.join(" | ")).join("\n"));

/**
 * Who gains from lower VAT on food, by household income quintile (indicative).
 *
 *   node analysis/food-vat-distribution.mjs     writes data/derived/food-vat-distribution.csv
 *
 * Source: SURS SiStat 0878715S (household budget survey, 2022): average expenditure per household on
 * COICOP 01 (food and non-alcoholic beverages) and its share of total expenditure, by income quintile.
 * Assumptions, all stated in the output:
 *   - relief is proportional to COICOP 01 spending (the ZIURS list is a subset of COICOP 01; the share
 *     of listed goods is assumed equal across quintiles);
 *   - full pass-through of the lower rate to prices (as the Fiscal Council assumes);
 *   - 2022 spending patterns hold.
 * So the output is an index of relative gain, not euro amounts: absolute relief relative to the average
 * household, and relief as a share of total spending relative to the average household.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { readPx } from "../../../tools/px.mjs";

const t = readPx(readFileSync("sources/files/surs-0878715s.px"));
const year = t.dims.find((d) => d.name === "LETO").values.at(-1);
const get = (m, coicop, q) => t.get({ MERITVE: m, COICOP: coicop, LETO: year, KVINTIL: q });
const EUR = "Povprečna poraba na gospodinjstvo (EUR)", SHARE = "Struktura (%)", FOOD = "01 HRANA IN BREZALKOHOLNE PIJAČE";
const quintiles = t.dims.find((d) => d.name === "KVINTIL").values;
const avgFood = get(EUR, FOOD, "Kvintil - SKUPAJ"), avgShare = get(SHARE, FOOD, "Kvintil - SKUPAJ");
const rows = [["quintile", "food_eur_per_household", "food_share_of_spending_pct", "absolute_gain_index", "relative_gain_index"]];
for (const q of quintiles) {
  const eur = get(EUR, FOOD, q), share = get(SHARE, FOOD, q);
  rows.push([q, eur, share, (eur / avgFood).toFixed(2), (share / avgShare).toFixed(2)]);
}
writeFileSync("data/derived/food-vat-distribution.csv", rows.map((r) => r.map((v) => (/[",]/.test(String(v)) ? `"${v}"` : v)).join(",")).join("\n") + "\n");
console.log(`year ${year}`); console.log(rows.map((r) => r.join(" | ")).join("\n"));

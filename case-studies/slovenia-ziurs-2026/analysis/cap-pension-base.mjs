/**
 * Does the 7,500 EUR contribution cap lower pension rights? A simplified monthly comparison.
 *
 *   node analysis/cap-pension-base.mjs     prints the comparison and writes data/derived/cap-pension-base.csv
 *
 * Inputs, each with its source and page: evidence/cap-pension-inputs.csv. By art. 30 ZPIZ-2 (as
 * amended by ZPIZ-2O) the pension base is built from contribution bases reduced by taxes and
 * contributions at the average rate the minister publishes, and is limited by the maximum
 * pension base. So the capped contribution base, converted the same way, is compared with the
 * maximum pension base.
 *
 * Simplifications, stated in the output: one month, not the multi-year average of art. 30 ZPIZ-2
 * (the best consecutive 24 years in 2026 and 2027, rising to 40, with excluded years); the 2025
 * average rate with the maximum base valid from March 2026; no valorisation. It answers whether the
 * cap binds below the point where rights stop growing in a single month, not whether or by how much
 * a given person's pension base falls.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const inputs = Object.fromEntries(parseCsv(readFileSync("evidence/cap-pension-inputs.csv", "utf8")).map((r) => [r.name, Number(r.value)]));
const { cap_gross: cap, max_pension_base: max, average_tax_rate: rate } = inputs;
const net = (gross) => gross * (1 - rate / 100);
const capNet = net(cap);
const grossAtMax = max / (1 - rate / 100);
const rows = [
  ["quantity", "value_eur"],
  ["cap converted at the average rate", capNet.toFixed(2)],
  ["maximum pension base", max.toFixed(2)],
  ["gross wage at which the maximum pension base is reached", grossAtMax.toFixed(2)],
  ["shortfall of the capped base below the maximum base", (max - capNet).toFixed(2)],
];
writeFileSync("data/derived/cap-pension-base.csv", rows.map((r) => r.join(",")).join("\n") + "\n");
console.log(rows.map((r) => r.join(": ")).join("\n"));
console.log(capNet < max
  ? "In a single month the converted cap lies below the maximum pension base. Whether a capped contributor's pension base is lower depends on the multi-year average, transitional rules and excluded years, which this comparison does not model."
  : "In a single month the converted cap lies at or above the maximum pension base.");

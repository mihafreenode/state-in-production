/**
 * How much of the cluster graph the targeted dependency review covered.
 *
 *   node analysis/dependency-review-coverage.mjs
 *     writes data/derived/dependency-review-coverage.csv
 *
 * Input: evidence/dependency-review.csv (directed article pairs that were reviewed) and
 * data/derived/dependency-clusters.csv (from analysis/dependency-clusters.mjs). Each reviewed
 * record is classed as within one cluster, touching an article outside the clusters (1 or 63),
 * or between two clusters; the last are also counted as distinct unordered cluster pairs.
 * Reviewing one article pair is not a review of every link between the two clusters. The
 * records are also counted by verdict (add, change, confirm-absent, open).
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const review = parseCsv(readFileSync("evidence/dependency-review.csv", "utf8"));
const clusterOf = new Map(parseCsv(readFileSync("data/derived/dependency-clusters.csv", "utf8")).map((r) => [r.article, r.cluster]));
const n = new Set(clusterOf.values()).size;

let within = 0, outside = 0, between = 0;
const pairs = new Set();
for (const r of review) {
  const a = clusterOf.get(r.from), b = clusterOf.get(r.to);
  if (a === undefined || b === undefined) outside++;
  else if (a === b) within++;
  else { between++; pairs.add([a, b].sort((x, y) => x - y).join("-")); }
}

const rows = [
  "measure,value",
  `reviewed_records,${review.length}`,
  `within_cluster,${within}`,
  `outside_clusters,${outside}`,
  `between_clusters,${between}`,
  `clusters,${n}`,
  `cluster_pairs_possible,${(n * (n - 1)) / 2}`,
  `cluster_pairs_touched,${pairs.size}`,
  ...["add", "change", "confirm-absent", "open"].map((v) => `verdict_${v},${review.filter((r) => r.verdict === v).length}`),
];
writeFileSync("data/derived/dependency-review-coverage.csv", rows.join("\n") + "\n");
console.log(rows.join("\n"));

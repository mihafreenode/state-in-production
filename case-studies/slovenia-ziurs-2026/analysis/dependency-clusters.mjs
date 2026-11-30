/**
 * Which ZIURS articles depend on each other legally, and which are tied only by money or goal.
 *
 *   node analysis/dependency-clusters.mjs
 *     writes data/derived/dependency-clusters.csv (cluster per article) and
 *            data/derived/dependency-cluster-links.csv (links between clusters by type)
 *
 * Input: data/derived/manifest-dependencies.csv (from tools/manifest.mjs) and
 * evidence/change-manifest.csv. A cluster is a connected component of the graph whose edges
 * are the "pravna" (legal or operational) dependencies, read as undirected. Links between
 * clusters are the remaining "fiskalna" and "cilj" edges. Article 1 (scope) and article 63
 * (entry into force) are left out of the edges: every article "depends" on them, which says
 * nothing about separability. The dependencies themselves are analytical judgments recorded
 * in the manifest; this script only counts them.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const SKIP = new Set(["1", "63"]);
const manifest = parseCsv(readFileSync("evidence/change-manifest.csv", "utf8"));
const edges = parseCsv(readFileSync("data/derived/manifest-dependencies.csv", "utf8")).filter((e) => !SKIP.has(e.from) && !SKIP.has(e.to));
const articles = manifest.map((r) => r.article).filter((a) => !SKIP.has(a));

const parent = new Map(articles.map((a) => [a, a]));
const find = (a) => (parent.get(a) === a ? a : (parent.set(a, find(parent.get(a))), parent.get(a)));
for (const e of edges.filter((e) => e.type === "pravna")) parent.set(find(e.from), find(e.to));

const groups = new Map();
for (const a of articles) { const root = find(a); if (!groups.has(root)) groups.set(root, []); groups.get(root).push(a); }
const clusters = [...groups.values()].map((m) => m.sort((x, y) => x - y)).sort((x, y) => x[0] - y[0]);
const clusterOf = new Map(clusters.flatMap((m, i) => m.map((a) => [a, i + 1])));
const act = new Map(manifest.map((r) => [r.article, r.target_act]));

const rows = ["cluster,article,target_act,change_type"];
for (const [i, m] of clusters.entries()) for (const a of m) rows.push([i + 1, a, `"${act.get(a)}"`, manifest.find((r) => r.article === a).change_type].join(","));
writeFileSync("data/derived/dependency-clusters.csv", rows.join("\n") + "\n");

const links = new Map();
for (const e of edges.filter((e) => e.type !== "pravna")) {
  const a = clusterOf.get(e.from), b = clusterOf.get(e.to);
  if (a === b) continue;
  const k = `${Math.min(a, b)},${Math.max(a, b)},${e.type}`;
  links.set(k, (links.get(k) ?? 0) + 1);
}
writeFileSync("data/derived/dependency-cluster-links.csv", ["cluster_a,cluster_b,type,edges", ...[...links].sort().map(([k, n]) => `${k},${n}`)].join("\n") + "\n");

for (const [i, m] of clusters.entries()) console.log(`${i + 1}: ${[...new Set(m.map((a) => act.get(a)))].join(" / ")} — členi ${m.join(", ")}`);
console.log(`${clusters.length} clusters; ${links.size} cross-cluster links:`, [...links].map(([k, n]) => `${k}(${n})`).join(" "));

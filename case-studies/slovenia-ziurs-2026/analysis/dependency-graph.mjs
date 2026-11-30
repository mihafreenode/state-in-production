/**
 * Draw the dependency graph between the legal clusters of ZIURS (deliverable F).
 *
 *   node analysis/dependency-graph.mjs     writes figures/dependency-graph.svg
 *
 * Input: data/derived/dependency-clusters.csv and dependency-cluster-links.csv (from
 * analysis/dependency-clusters.mjs). Boxes are clusters of articles joined by legal or
 * operational dependencies; lines between boxes are the only remaining ties: a shared fund
 * (fiskalna, solid) or a shared stated goal (cilj, dashed). Layout is a fixed grid in cluster
 * order (ORDER below places linked clusters next to each other; a link that would cross a box in
 * its row is drawn as an arc above the row), so the drawing is the same every run. Colours carry no meaning beyond line type,
 * and both themes are readable (dark strokes on a white canvas).
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { parseCsv } from "../../../tools/lib-env.mjs";

const members = parseCsv(readFileSync("data/derived/dependency-clusters.csv", "utf8"));
const links = parseCsv(readFileSync("data/derived/dependency-cluster-links.csv", "utf8"));
const clusters = [...new Set(members.map((m) => m.cluster))].map((c) => {
  const ms = members.filter((m) => m.cluster === c);
  const acts = [...new Set(ms.flatMap((m) => m.target_act.split(" / ")))].filter((a) => !a.startsWith("ZIURS")).join(", ") || "začasni ukrep (DDV)";
  return { id: c, acts, articles: ms.map((m) => m.article) };
});

const COLS = 4, W = 250, H = 100, GX = 40, GY = 70, M = 30;
// Fixed placement: tax, self-employed and long-term care, cap, pensions and labour; VAT, energy VAT,
// health insurance claims, catering; then the health clusters. Clusters are named by their first
// article, because cluster numbers change when dependencies are added. Unknown clusters go at the end.
const ORDER = ["2", "21", "14", "15", "25", "39", "37", "42", "27", "31", "29", "28"];
const first = new Map(clusters.map((c) => [c.articles[0], c.id]));
const known = ORDER.filter((a) => first.has(a)).map((a) => first.get(a));
const ordered = [...known, ...clusters.map((c) => c.id).filter((id) => !known.includes(id))];
const pos = new Map(ordered.map((id, i) => [id, { x: M + (i % COLS) * (W + GX), y: M + 75 + Math.floor(i / COLS) * (H + GY), col: i % COLS, row: Math.floor(i / COLS) }]));
const width = M * 2 + COLS * W + (COLS - 1) * GX;
const height = M * 2 + 75 + Math.ceil(clusters.length / COLS) * (H + GY) + 40;
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const centre = (id) => ({ x: pos.get(id).x + W / 2, y: pos.get(id).y + H / 2 });

const parts = [];
parts.push(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" font-family="Helvetica, Arial, sans-serif" role="img" aria-labelledby="t d">`);
parts.push(`<title id="t">ZIURS: odvisnosti med sklopi členov</title>`);
parts.push(`<desc id="d">${clusters.length} sklopov členov, povezanih s pravnimi odvisnostmi; med sklopi le skupni javnofinančni viri (polna črta) in skupni cilji (črtkano).</desc>`);
parts.push(`<rect width="100%" height="100%" fill="#ffffff"/>`);
parts.push(`<text x="${M}" y="${M + 10}" font-size="16" font-weight="bold" fill="#111">ZIURS: sklopi členov s pravnimi odvisnostmi in vezi med njimi</text>`);
for (const l of links) {
  const a = centre(l.cluster_a), b = centre(l.cluster_b);
  const dash = l.type === "cilj" ? ` stroke-dasharray="6 5"` : "";
  const pa = pos.get(l.cluster_a), pb = pos.get(l.cluster_b);
  const stroke = `stroke="${l.type === "fiskalna" ? "#1f4e9a" : "#8a5a00"}" stroke-width="${1 + Number(l.edges)}"${dash} fill="none" opacity="0.85"`;
  if (pa.row === pb.row && Math.abs(pa.col - pb.col) > 1) {
    const top = pa.y - 22;
    parts.push(`<path d="M ${a.x} ${pa.y} C ${a.x} ${top - 20}, ${b.x} ${top - 20}, ${b.x} ${pb.y}" ${stroke}/>`);
  } else parts.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" ${stroke}/>`);
}
for (const c of clusters) {
  const { x, y } = pos.get(c.id);
  parts.push(`<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="8" fill="#f4f4f4" stroke="#333" stroke-width="1.2"/>`);
  const wrap = (s, n) => s.match(new RegExp(`.{1,${n}}(,|$)`, "g"))?.map((p) => p.trim()).filter(Boolean) ?? [s];
  const head = wrap(`${c.id}. ${c.acts}`, 30);
  head.slice(0, 2).forEach((ln, k) => parts.push(`<text x="${x + 10}" y="${y + 20 + k * 16}" font-size="13" font-weight="bold" fill="#111">${esc(ln)}</text>`));
  const body = wrap(`členi ${c.articles.join(", ")}`, 36);
  body.slice(0, 3).forEach((ln, k) => parts.push(`<text x="${x + 10}" y="${y + 22 + Math.min(head.length, 2) * 16 + k * 16}" font-size="12" fill="#333">${esc(ln)}</text>`));
}
const ly = height - M;
parts.push(`<line x1="${M}" y1="${ly}" x2="${M + 40}" y2="${ly}" stroke="#1f4e9a" stroke-width="2"/><text x="${M + 48}" y="${ly + 4}" font-size="12" fill="#111">skupni javnofinančni vir (fiskalna)</text>`);
parts.push(`<line x1="${M + 300}" y1="${ly}" x2="${M + 340}" y2="${ly}" stroke="#8a5a00" stroke-width="2" stroke-dasharray="6 5"/><text x="${M + 348}" y="${ly + 4}" font-size="12" fill="#111">le skupni cilj (cilj)</text>`);
parts.push(`</svg>`);
mkdirSync("figures", { recursive: true });
writeFileSync("figures/dependency-graph.svg", parts.join("\n") + "\n");
console.log(`figures/dependency-graph.svg: ${clusters.length} clusters, ${links.length} links`);

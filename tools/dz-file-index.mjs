/**
 * Index one legislative file from a captured snapshot of the National Assembly's
 * open data (PZ.XML), and print the capture commands for its attachments.
 *
 *   node tools/dz-file-index.mjs <path-to-PZ.XML> <EPA> <out-prefix>
 *   node tools/dz-file-index.mjs sources/files/dz-opendata-pz-20261130.xml 0015-X data/derived/dz-epa-0015-x
 *
 * Writes, deterministically (same input, same bytes):
 *   <out-prefix>-documents.csv     one row per record of the file (folder, readings, documents)
 *   <out-prefix>-attachments.csv   one row per attachment, with the source id it is captured under
 *   <out-prefix>-votes.csv         one row per recorded vote
 *
 * It reads a local file only; it never touches the network. The snapshot is a regular
 * line-oriented export, so it is read with patterns rather than an XML parser, and the
 * script refuses a record it cannot read rather than skipping it.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const [input, epa, prefix] = process.argv.slice(2);
if (!input || !epa || !prefix) { console.error("usage: node tools/dz-file-index.mjs <PZ.XML> <EPA> <out-prefix>"); process.exit(2); }

const xml = readFileSync(input, "utf8");
const unescape = (s) => s.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&apos;", "'").replaceAll("&amp;", "&");
const first = (block, tag) => { const m = block.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`)); return m ? unescape(m[1].trim()) : ""; };
const all = (block, tag) => [...block.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g"))].map((m) => unescape(m[1].trim()));
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };
const table = (columns, rows) => [columns.join(","), ...rows.map((r) => columns.map((c) => csv(r[c])).join(","))].join("\n") + "\n";

const KINDS = { PREDPIS: "folder", OBRAVNAVA_PREDPISA: "reading", DOKUMENT: "document" };
const records = [];
for (const m of xml.matchAll(/<(PREDPIS|OBRAVNAVA_PREDPISA|DOKUMENT)>([\s\S]*?)<\/\1>/g)) {
  const block = m[2];
  if (first(block, "KARTICA_EPA") !== epa) continue;
  const card = block.split("<PODDOKUMENTI>")[0];
  const unid = first(card, "UNID");
  if (unid === "") { console.error("dz-file-index: a record without UNID; refusing to continue."); process.exit(1); }
  records.push({
    unid, record: KINDS[m[1]],
    date: first(card, "KARTICA_DATUM"), type: first(card, "KARTICA_VRSTA"), title: first(card, "KARTICA_NAZIV"),
    author: first(card, "KARTICA_AVTOR") || first(card, "KARTICA_PREDLAGATELJ"),
    procedure: first(card, "KARTICA_POSTOPEK"), phase: first(card, "KARTICA_FAZA_POSTOPKA"),
    body: first(card, "KARTICA_DELOVNA_TELESA"), session: first(card, "KARTICA_SEJA"),
    children: all(block.split("<PODDOKUMENTI>")[1] ?? "", "UNID"),
    attachments: all(card, "PRIPONKA_KLIC"),
    votes: [...block.matchAll(/<GLASOVANJE>([\s\S]*?)<\/GLASOVANJE>/g)].map((v) => v[1]),
  });
}
if (records.length === 0) { console.error(`dz-file-index: no record for EPA ${epa} in ${input}.`); process.exit(1); }

const parentOf = new Map();
for (const r of records) for (const child of r.children) if (!parentOf.has(child)) parentOf.set(child, r.unid);
const order = (a, b) => (a.date || "9999").localeCompare(b.date || "9999") || a.unid.localeCompare(b.unid);
records.sort(order);

const shortId = (unid) => unid.split("|")[1].slice(0, 12).toLowerCase();
const epaSlug = epa.replace(/^0+/, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const attachments = [];
for (const r of records) r.attachments.forEach((url, i) => attachments.push({
  source_id: `dz-${epaSlug}-${shortId(r.unid)}-${i + 1}`, unid: r.unid, n: i + 1, date: r.date, type: r.type, title: r.title, author: r.author,
  url: url.replace(/^http:/, "https:"),
}));

const votes = [];
for (const r of records) for (const v of r.votes) votes.push({
  unid: r.unid, title: r.title, time: first(v, "GLASOVANJE_CAS"), quorum: first(v, "GLASOVANJE_KVORUM"),
  for: first(v, "GLASOVANJE_ZA"), against: first(v, "GLASOVANJE_PROTI"),
});

mkdirSync(path.dirname(prefix), { recursive: true });
writeFileSync(`${prefix}-documents.csv`, table(
  ["unid", "record", "parent_unid", "date", "type", "title", "author", "procedure", "phase", "body", "session", "attachments"],
  records.map((r) => ({ ...r, parent_unid: parentOf.get(r.unid) ?? "", attachments: r.attachments.length }))));
writeFileSync(`${prefix}-attachments.csv`, table(["source_id", "unid", "n", "date", "type", "title", "author", "url"], attachments));
writeFileSync(`${prefix}-votes.csv`, table(["unid", "title", "time", "quorum", "for", "against"], votes));
console.log(`EPA ${epa}: ${records.length} records, ${attachments.length} attachments, ${votes.length} votes.`);

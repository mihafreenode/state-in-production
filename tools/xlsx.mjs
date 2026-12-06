/**
 * Minimal reader for Office Open XML workbooks (.xlsx), for datasets published only as Excel files
 * (first met: the MISSOC comparative tables of the European Commission). No dependencies.
 *
 *   import { readXlsx } from "../../tools/xlsx.mjs";
 *   const sheets = readXlsx(readFileSync("sources/files/ec-missoc-2026-01-01-all-countries-en.xlsx"));
 *   sheets.get("Worksheet")   // array of rows, each an array of cell strings or null
 *
 * Reads the ZIP central directory (stored or deflated entries), the shared strings, the workbook
 * and every worksheet. A cell's value is its shared or inline string, or the raw text of <v> for
 * numbers, booleans and formulas' cached results; no number formats, dates or styles are applied.
 * Rich text runs are joined. Rows are placed by their r attribute, so a row the file omits (an empty row)
 * comes back as an empty array at its position (fixed after independent review v7, Codex N8).
 * Not supported: ZIP64, encrypted workbooks, .xls (BIFF).
 *
 * unzip(buffer) is exported too: a Map from entry name to a function returning the entry's bytes, for reading a
 * workbook that is itself a member of a captured archive (first met: the ZPIZ council bundle; independent review v8,
 * Fable N11). Entry names are read as UTF-8.
 */

import { inflateRawSync } from "node:zlib";

export function unzip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error("not a ZIP file (no end of central directory)");
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = new Map();
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("corrupt central directory");
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28), elen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.subarray(p + 46, p + 46 + nlen).toString("utf8");
    const data = buf.subarray(local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28)).subarray(0, csize);
    if (method !== 0 && method !== 8) throw new Error(`unsupported compression method ${method} for ${name}`);
    files.set(name, () => (method === 8 ? inflateRawSync(data) : data));
    p += 46 + nlen + elen + clen;
  }
  return files;
}

const unescape = (s) => s.replace(/&(lt|gt|quot|apos|amp|#x[0-9a-fA-F]+|#\d+);/g, (_, e) =>
  e === "lt" ? "<" : e === "gt" ? ">" : e === "quot" ? '"' : e === "apos" ? "'" : e === "amp" ? "&"
    : String.fromCodePoint(e[1] === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1))));
const texts = (xml) => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>|<t(?:\s[^>]*)?\/>/g)].map((m) => unescape(m[1] ?? "")).join("");
const colIndex = (ref) => [...ref.match(/^[A-Z]+/)[0]].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;

export function readXlsx(buffer) {
  const files = unzip(buffer);
  const get = (name) => { const f = files.get(name); if (!f) throw new Error(`missing ${name}`); return f().toString("utf8"); };
  const shared = files.has("xl/sharedStrings.xml")
    ? [...get("xl/sharedStrings.xml").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => texts(m[1])) : [];
  const rels = new Map([...get("xl/_rels/workbook.xml.rels").matchAll(/<Relationship\b[^>]*>/g)].map((m) => [
    m[0].match(/\bId="([^"]+)"/)[1], m[0].match(/\bTarget="([^"]+)"/)[1]]));
  const sheets = new Map();
  for (const m of get("xl/workbook.xml").matchAll(/<sheet\b[^>]*>/g)) {
    const name = unescape(m[0].match(/\bname="([^"]*)"/)[1]);
    let target = rels.get(m[0].match(/\br:id="([^"]+)"/)[1]).replace(/^\//, "");
    if (!target.startsWith("xl/")) target = "xl/" + target;
    const rows = [];
    for (const r of get(target).matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
      const row = [];
      const n = Number(r[1].match(/\br="(\d+)"/)?.[1] ?? rows.length + 1);
      while (rows.length < n - 1) rows.push([]);
      for (const c of (r[2] ?? "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const attrs = c[1], body = c[2] ?? "";
        const ref = attrs.match(/\br="([A-Z]+\d+)"/)?.[1];
        const type = attrs.match(/\bt="([^"]+)"/)?.[1];
        const v = body.match(/<v>([\s\S]*?)<\/v>/)?.[1];
        const value = type === "s" ? shared[Number(v)] : type === "inlineStr" ? texts(body) : v !== undefined ? unescape(v) : null;
        row[ref ? colIndex(ref) : row.length] = value;
      }
      rows.push(Array.from(row, (x) => x ?? null));
    }
    sheets.set(name, rows);
  }
  return sheets;
}

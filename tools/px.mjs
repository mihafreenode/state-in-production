/**
 * Reader for PC-Axis (.px) files, the raw table format SiStat (SURS) serves at
 * https://pxweb.stat.si/SiStatData/Resources/PX/Databases/Data/<table>.px.
 *
 *   import { readPx } from "../../tools/px.mjs";
 *   const table = readPx(readFileSync("sources/files/surs-0711359s.px"));
 *   table.get({ MESEC: "2025M10", ... })   // number, or null for a missing value
 *
 * Supports what the SURS tables use: CODEPAGE (windows-1250 or UTF-8), VALUES, STUB,
 * HEADING and DATA. DATA is read in the order the format defines: stub variables
 * outermost, heading variables innermost, each in the order of its VALUES. Missing-value
 * symbols (quoted strings such as "-" or "..") read as null. Language variants
 * (KEYWORD[en]) are ignored. Not supported: KEYS (sparse) tables and time-series
 * TIMEVAL syntax; the reader stops with an error on KEYS.
 */

export function readPx(buffer) {
  const head = buffer.subarray(0, 4000).toString("latin1");
  const codepage = (head.match(/CODEPAGE="([^"]+)"/) ?? [])[1] ?? "windows-1250";
  const text = new TextDecoder(codepage.toLowerCase()).decode(buffer);

  const entries = new Map();
  let i = 0;
  while (i < text.length) {
    const eq = text.indexOf("=", i);
    if (eq < 0) break;
    const key = text.slice(i, eq).trim();
    let j = eq + 1, quoted = false;
    while (j < text.length && (quoted || text[j] !== ";")) { if (text[j] === '"') quoted = !quoted; j++; }
    const raw = text.slice(eq + 1, j);
    if (!/\[[a-z]{2}\]/.test(key)) entries.set(key, raw);
    i = j + 1;
  }
  if ([...entries.keys()].some((k) => k.startsWith("KEYS"))) throw new Error("px: KEYS tables are not supported");

  const strings = (raw) => [...raw.matchAll(/"((?:[^"]|"")*)"/g)].map((m) => m[1].replace(/\r?\n/g, ""));
  const joined = (raw) => strings(raw).join("");
  const stub = entries.has("STUB") ? strings(entries.get("STUB")) : [];
  const heading = entries.has("HEADING") ? strings(entries.get("HEADING")) : [];
  const names = [...stub, ...heading];
  const dims = names.map((name) => {
    const raw = entries.get(`VALUES("${name}")`);
    if (raw === undefined) throw new Error(`px: no VALUES for ${name}`);
    return { name, values: strings(raw) };
  });

  const tokens = entries.get("DATA").match(/"[^"]*"|[^\s"]+/g) ?? [];
  const data = tokens.map((t) => (t.startsWith('"') ? null : Number(t)));
  const expected = dims.reduce((n, d) => n * d.values.length, 1);
  if (data.length !== expected) throw new Error(`px: ${data.length} data values, expected ${expected}`);

  const position = new Map(dims.map((d) => [d.name, new Map(d.values.map((v, k) => [v, k]))]));
  return {
    title: entries.has("TITLE") ? joined(entries.get("TITLE")) : "",
    matrix: entries.has("MATRIX") ? joined(entries.get("MATRIX")) : "",
    dims,
    get(selection) {
      let index = 0;
      for (const d of dims) {
        const k = position.get(d.name).get(selection[d.name]);
        if (k === undefined) throw new Error(`px: ${d.name}=${JSON.stringify(selection[d.name])} not in table`);
        index = index * d.values.length + k;
      }
      return data[index];
    },
  };
}

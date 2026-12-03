import assert from "node:assert/strict";
import { test } from "node:test";
import { deflateRawSync } from "node:zlib";
import { readXlsx } from "./xlsx.mjs";

// Builds a ZIP with the given entries (deflated, or stored when store is true); no CRC check is made by the reader.
function zip(entries, store = false) {
  const locals = [], centrals = [];
  let offset = 0;
  for (const [name, text] of Object.entries(entries)) {
    const raw = Buffer.from(text, "utf8"), data = store ? raw : deflateRawSync(raw), n = Buffer.from(name);
    const local = Buffer.alloc(30); local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(store ? 0 : 8, 8);
    local.writeUInt32LE(data.length, 18); local.writeUInt32LE(raw.length, 22); local.writeUInt16LE(n.length, 26);
    const central = Buffer.alloc(46); central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(store ? 0 : 8, 10);
    central.writeUInt32LE(data.length, 20); central.writeUInt32LE(raw.length, 24); central.writeUInt16LE(n.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, n, data); centrals.push(central, n);
    offset += 30 + n.length + data.length;
  }
  const cd = Buffer.concat(centrals), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(Object.keys(entries).length, 8); end.writeUInt16LE(Object.keys(entries).length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}

const WORKBOOK = {
  "xl/workbook.xml": `<workbook xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Tab &amp; 1" sheetId="1" r:id="rId1"/></sheets></workbook>`,
  "xl/_rels/workbook.xml.rels": `<Relationships><Relationship Id="rId1" Type="x" Target="/xl/worksheets/sheet1.xml"/></Relationships>`,
  "xl/sharedStrings.xml": `<sst><si><t>Country</t></si><si><r><t>Max </t></r><r><t xml:space="preserve">€5,742 &lt;month&gt;</t></r></si></sst>`,
  "xl/worksheets/sheet1.xml": `<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="C1" t="inlineStr"><is><t>inline</t></is></c></row><row r="2"/><row r="3"><c r="B3" t="s"><v>1</v></c><c r="C3"><v>12.5</v></c></row></sheetData></worksheet>`,
};

test("reads shared, rich and inline strings and numbers into positioned cells", () => {
  const rows = readXlsx(zip(WORKBOOK)).get("Tab & 1");
  assert.deepEqual(rows, [["Country", null, "inline"], [], [null, "Max €5,742 <month>", "12.5"]]);
});

test("reads stored (uncompressed) entries too", () => {
  assert.equal(readXlsx(zip(WORKBOOK, true)).get("Tab & 1")[0][0], "Country");
});

test("rejects a file that is not a ZIP", () => {
  assert.throws(() => readXlsx(Buffer.from("not a zip file at all, just some text here")), /not a ZIP/);
});

test("keeps row positions when the file omits an empty row", () => {
  const sheet = WORKBOOK["xl/worksheets/sheet1.xml"].replace('<row r="2"/>', "");
  const rows = readXlsx(zip({ ...WORKBOOK, "xl/worksheets/sheet1.xml": sheet })).get("Tab & 1");
  assert.equal(rows.length, 3);
  assert.deepEqual(rows[1], []);
  assert.equal(rows[2][1], "Max €5,742 <month>");
});

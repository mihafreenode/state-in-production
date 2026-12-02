import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { inHexId, poppler, requirePoppler } from "./lib-env.mjs";

test("without Poppler on PATH, poppler() is null and requirePoppler() says what is missing", () => {
  const saved = process.env.PATH;
  process.env.PATH = mkdtempSync(path.join(tmpdir(), "no-poppler-"));
  try {
    assert.equal(poppler("pdftotext"), null);
    assert.throws(() => requirePoppler("pdftotext"), /Poppler's pdftotext is not on PATH/);
  } finally {
    process.env.PATH = saved;
  }
});

test("inHexId separates digits inside record IDs and hashes from a written phone number", () => {
  const id = "<UNID>PZ9|C1257A70003EE6A1C1258A040034011B</UNID>";
  assert.equal(inHexId(id, id.indexOf("040034011"), 9), true);
  const hash = "DZ-MSS-01/438ccc5ca41ad000c91a5bdcce2057117b7673d041305427e5dcb0bf41eb87c2";
  assert.equal(inHexId(hash, hash.indexOf("041305427"), 9), true);
  const phone = "Kontakt: tel. 041305427, e-pošta";
  assert.equal(inHexId(phone, phone.indexOf("041305427"), 9), false);
  const digitsOnly = "številka 12345678041305427123"; // a long digit run without letters is not an ID
  assert.equal(inHexId(digitsOnly, digitsOnly.indexOf("041305427"), 9), false);
  const formatted = "Tel. +386 41 000 000Fax:"; // synthetic; a formatted number touching hex letters
  const number = "+386 41 000 000";
  assert.equal(inHexId(formatted, formatted.indexOf(number), number.length), false);
});


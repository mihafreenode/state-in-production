import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { poppler, requirePoppler } from "./lib-env.mjs";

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

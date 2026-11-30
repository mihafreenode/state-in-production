// Tests for capture-source.mjs --from-file (no network).
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TOOL = path.join(path.dirname(fileURLToPath(import.meta.url)), "capture-source.mjs");

function run(cwd, args) {
  return execFileSync(process.execPath, [TOOL, ...args], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}

test("--from-file stores the bytes unchanged and records the browser limitation", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "capture-"));
  const saved = path.join(dir, "saved.pdf");
  const bytes = Buffer.from("%PDF-1.7\nnot a real pdf\n");
  writeFileSync(saved, bytes);
  run(dir, ["--id", "test-doc", "--url", "https://example.org/doc.pdf", "--title", "T", "--publisher", "P", "--from-file", saved, "--no-git"]);
  const stored = readFileSync(path.join(dir, "sources", "local", "test-doc.pdf"));
  assert.deepEqual(stored, bytes);
  const manifest = readFileSync(path.join(dir, "sources", "manifest.csv"), "utf8");
  assert.match(manifest, new RegExp(createHash("sha256").update(bytes).digest("hex")));
  assert.match(manifest, /application\/pdf/);
  assert.match(manifest, /Saved through a web browser/);
});

test("an id already in the manifest is refused", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "capture-"));
  const saved = path.join(dir, "saved.html");
  writeFileSync(saved, "<p>x</p>");
  const args = ["--id", "dup", "--url", "https://example.org/", "--title", "T", "--publisher", "P", "--from-file", saved];
  run(dir, args);
  assert.throws(() => run(dir, args), /already in the manifest/);
});

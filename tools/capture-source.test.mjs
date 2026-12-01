// Tests for capture-source.mjs --from-file (no network).
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from "node:fs";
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

// Tests for --fetch-missing and --verify (no outside network: the URLs point at a closed local port).
function verifyIn(dir, args) {
  const r = spawnSync(process.execPath, [TOOL, ...args], { cwd: dir, encoding: "utf8" });
  return { code: r.status, out: r.stdout + r.stderr };
}

function manifestWith(dir, rows) {
  mkdirSync(path.join(dir, "sources"), { recursive: true });
  const header = "id,title,publisher,document_date,kind,url,final_url,retrieved_utc,http_status,content_type,bytes,sha256,path,in_git,limitations";
  writeFileSync(path.join(dir, "sources", "manifest.csv"), [header, ...rows].join("\n") + "\n");
}

test("--fetch-missing reports a failed download and goes on to the next row", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "capture-"));
  const browser = "Saved through a web browser because the publisher refused automated download; the HTTP response was not observed by this tool and retrieved_utc is the time of recording.";
  manifestWith(dir, [
    `a,T,P,,,http://127.0.0.1:9/a.pdf,,,,,,${"0".repeat(64)},sources/local/a.pdf,no,`,
    `b,T,P,,,http://127.0.0.1:9/b.pdf,,,,,,${"0".repeat(64)},sources/local/b.pdf,no,"${browser}"`,
    `c,T,P,,,http://127.0.0.1:9/c.pdf,,,,,,${"0".repeat(64)},sources/local/c.pdf,no,`,
  ]);
  const { out } = verifyIn(dir, ["--fetch-missing"]);
  assert.match(out, /NOT RETRIEVED a:/);
  assert.match(out, /NOT RETRIEVED b: saved through a browser/);
  assert.match(out, /NOT RETRIEVED c:/);
  assert.match(out, /3 non-public files not on this machine/);
});

test("--verify takes publicness from rights.csv, not from the directory recorded at capture", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "capture-"));
  const bytes = Buffer.from("public after capture");
  const hash = createHash("sha256").update(bytes).digest("hex");
  manifestWith(dir, [`d,T,P,,,https://example.org/d,,,,,,${hash},sources/local/d.txt,no,`]);
  writeFileSync(path.join(dir, "sources", "rights.csv"), "id,public\nd,yes\n");
  mkdirSync(path.join(dir, "sources", "local"), { recursive: true });
  writeFileSync(path.join(dir, "sources", "local", "d.txt"), bytes);
  assert.match(verifyIn(dir, ["--verify"]).out, /MISPLACED d/);
  mkdirSync(path.join(dir, "sources", "files"), { recursive: true });
  renameSync(path.join(dir, "sources", "local", "d.txt"), path.join(dir, "sources", "files", "d.txt"));
  const ok = verifyIn(dir, ["--verify"]);
  assert.equal(ok.code, 0);
  assert.match(ok.out, /1 files present and matching/);
  writeFileSync(path.join(dir, "sources", "rights.csv"), "id,public\nd,no\n");
  assert.match(verifyIn(dir, ["--verify"]).out, /EXPOSED d/);
});

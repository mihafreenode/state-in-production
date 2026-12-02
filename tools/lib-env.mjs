/**
 * Environment for the external tools.
 *
 * Scoop's `tesseract-languages` package puts the language data in its own directory
 * and points Tesseract at it with the user environment variable TESSDATA_PREFIX. A
 * shell started before the installation does not have that variable yet, so on
 * Windows it is read from the user environment when the process does not have it.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * The Poppler build of a PDF tool, wherever it is on PATH.
 *
 * Git for Windows ships an xpdf `pdftotext` that can come first on PATH in Git Bash.
 * The two builds lay text out differently, so the first one found is not good enough:
 * every candidate on PATH is asked for its version and the first Poppler one is used.
 * Returns null when there is none.
 */
export function poppler(name) {
  const exts = process.platform === "win32" ? [".exe", ".cmd", ""] : [""];
  for (const dir of (process.env.PATH ?? "").split(path.delimiter)) {
    for (const ext of exts) {
      const candidate = path.join(dir, name + ext);
      if (!existsSync(candidate)) continue;
      const r = spawnSync(candidate, ["-v"], { encoding: "utf8", shell: ext === ".cmd" });
      if (/poppler/i.test(`${r.stdout ?? ""}${r.stderr ?? ""}`)) return candidate;
    }
  }
  return null;
}

/**
 * The Poppler build of a PDF tool, or a clear error when there is none. For tools that
 * run it; check-tools uses poppler() so that it can report what is missing.
 */
export function requirePoppler(name) {
  const found = poppler(name);
  if (found) return found;
  throw new Error(`Poppler's ${name} is not on PATH (an xpdf build, such as Git's, is not used). Install Poppler (docs/tools.md); a shell opened before the installation needs restarting.`);
}

export function toolEnv() {
  const env = { ...process.env };
  if (!env.TESSDATA_PREFIX && process.platform === "win32") {
    const r = spawnSync("reg", ["query", "HKCU\\Environment", "/v", "TESSDATA_PREFIX"], { encoding: "utf8" });
    const m = (r.stdout ?? "").match(/TESSDATA_PREFIX\s+REG_\w+\s+(.+)/);
    if (m) env.TESSDATA_PREFIX = m[1].trim();
  }
  return env;
}

/** Minimal CSV reader for the repository's own tables (quoted fields, doubled quotes). */
export function parseCsv(text) {
  const rows = []; let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '"' && text[i + 1] === '"') { field += '"'; i++; } else if (c === '"') quoted = false; else field += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length > 0) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

/**
 * Where a captured file is. The manifest records the path a file was captured to
 * (sources/files/, or sources/local/ when captured with --no-git). A source whose
 * redistribution right is not established is kept in sources/local/, which git ignores;
 * one whose right is established is kept in sources/files/; sources/rights.csv says which,
 * so a file may sit in the other directory than the one it was captured to.
 * Returns the existing path, or null when the file is not on this machine.
 */
export const inFiles = (p) => p.replace(/^sources\/local\//, "sources/files/");
export const inLocal = (p) => p.replace(/^sources\/files\//, "sources/local/");
export function locate(manifestPath) {
  for (const candidate of [manifestPath, inLocal(manifestPath), inFiles(manifestPath)]) if (existsSync(candidate)) return candidate;
  return null;
}

/** Source ids that sources/rights.csv keeps out of the public repository. */
export function privateIds() {
  if (!existsSync("sources/rights.csv")) return new Set();
  return new Set(parseCsv(readFileSync("sources/rights.csv", "utf8")).filter((r) => r.public === "no").map((r) => r.id));
}

// True when text[index, index + length) lies inside a run of at least 16 hexadecimal characters that
// contains a letter: a record ID or a hash, as in the National Assembly's open data, not a number a
// person would write. Used by personal-data-scan.mjs to drop phone-number matches inside such IDs.
// The match itself must be hexadecimal: a formatted number ("+386 41 000 000") next to hex letters
// ("...000Fax") is never treated as part of an ID.
export function inHexId(text, index, length) {
  const hex = /[0-9A-Fa-f]/;
  if (!/^[0-9A-Fa-f]+$/.test(text.slice(index, index + length))) return false;
  let a = index, b = index + length;
  while (a > 0 && hex.test(text[a - 1])) a--;
  while (b < text.length && hex.test(text[b])) b++;
  return b - a >= 16 && /[A-Fa-f]/.test(text.slice(a, b));
}

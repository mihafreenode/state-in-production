/**
 * Environment for the external tools.
 *
 * Scoop's `tesseract-languages` package puts the language data in its own directory
 * and points Tesseract at it with the user environment variable TESSDATA_PREFIX. A
 * shell started before the installation does not have that variable yet, so on
 * Windows it is read from the user environment when the process does not have it.
 */

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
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

export function toolEnv() {
  const env = { ...process.env };
  if (!env.TESSDATA_PREFIX && process.platform === "win32") {
    const r = spawnSync("reg", ["query", "HKCU\\Environment", "/v", "TESSDATA_PREFIX"], { encoding: "utf8" });
    const m = (r.stdout ?? "").match(/TESSDATA_PREFIX\s+REG_\w+\s+(.+)/);
    if (m) env.TESSDATA_PREFIX = m[1].trim();
  }
  return env;
}

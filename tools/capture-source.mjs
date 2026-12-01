/**
 * Capture one source: download it, hash it, store it, and append a manifest row.
 *
 *   node tools/capture-source.mjs --id <id> --url <url> --title <t> --publisher <p>
 *        [--date <document date>] [--kind <kind>] [--ext <ext>] [--note <limitations>]
 *        [--no-git]     keep the captured file out of git (copyrighted material)
 *        [--from-file <path>]  record bytes saved from a web browser instead of downloading;
 *                              for publishers that refuse automated download. --fetch-missing
 *                              cannot restore such a file for the same reason.
 *
 *   node tools/capture-source.mjs --verify      re-hash every captured file against the manifest
 *   node tools/capture-source.mjs --fetch-missing   download every file that is in the manifest but
 *                                                   not on this machine, and keep it only if its
 *                                                   sha256 equals the recorded one; a failed
 *                                                   download is reported and the run goes on, and
 *                                                   rows saved through a browser are only listed
 *
 * Whether a source is public is read from sources/rights.csv; a row not yet in it is public
 * unless it was captured with --no-git. A public file belongs in sources/files/, any other in
 * sources/local/, whichever directory the manifest row recorded at capture.
 *
 * The captured bytes are written unchanged to sources/files/<id>.<ext> (or
 * sources/local/ with --no-git, which is gitignored). A source id is never reused:
 * capturing an existing id is refused, so a manifest row always describes the bytes
 * that were retrieved at the time it names. A later version of the same document is a
 * new id.
 *
 * Dependency-free. The only network access in this repository happens here.
 */

import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { inFiles, inLocal, locate, parseCsv as parseTable } from "./lib-env.mjs";

const ROOT = process.cwd(); // run from a case-study directory
const MANIFEST = path.join(ROOT, "sources", "manifest.csv");
const COLUMNS = ["id", "title", "publisher", "document_date", "kind", "url", "final_url", "retrieved_utc", "http_status", "content_type", "bytes", "sha256", "path", "in_git", "limitations"];

const csv = (value) => {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};

function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length > 0) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, i) => [h, r[i] ?? ""])));
}

const readManifest = () => (existsSync(MANIFEST) ? parseCsv(readFileSync(MANIFEST, "utf8")) : []);
const sha256 = (buffer) => createHash("sha256").update(buffer).digest("hex");

function options(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (!argv[i].startsWith("--")) continue;
    const key = argv[i].slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith("--")) out[key] = true;
    else { out[key] = next; i++; }
  }
  return out;
}

const EXTENSIONS = { "application/pdf": "pdf", "text/html": "html", "application/json": "json", "text/csv": "csv", "text/plain": "txt", "application/xml": "xml", "text/xml": "xml", "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx", "application/msword": "doc", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx", "application/zip": "zip" };

const opt = options(process.argv.slice(2));

const BROWSER_NOTE = "Saved through a web browser because the publisher refused automated download; the HTTP response was not observed by this tool and retrieved_utc is the time of recording.";

const UA = { "user-agent": "Mozilla/5.0 (research source archiver)", accept: "*/*" };

if (opt.verify || opt["fetch-missing"]) {
  process.chdir(ROOT);
  const rows = readManifest();
  const rights = existsSync("sources/rights.csv") ? new Map(parseTable(readFileSync("sources/rights.csv", "utf8")).map((r) => [r.id, r.public])) : new Map();
  let bad = 0, present = 0, absent = 0, fetched = 0;
  for (const row of rows) {
    if (row.path === "") continue;
    const priv = rights.has(row.id) ? rights.get(row.id) !== "yes" : row.in_git === "no";
    const home = priv ? inLocal(row.path) : inFiles(row.path);
    let file = locate(row.path);
    if (file === null && opt["fetch-missing"]) {
      if (row.limitations.includes(BROWSER_NOTE)) console.error("NOT RETRIEVED " + row.id + ": saved through a browser at capture; save it again from " + row.url + " and compare its sha256");
      else {
        try {
          const response = await fetch(row.url, { redirect: "follow", headers: UA });
          const body = Buffer.from(await response.arrayBuffer());
          if (response.ok && sha256(body) === row.sha256) {
            file = home;
            mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, body); fetched++;
          } else console.error("NOT RETRIEVED " + row.id + ": " + (response.ok ? "the publisher now serves different bytes" : "HTTP " + response.status));
        } catch (error) {
          console.error("NOT RETRIEVED " + row.id + ": " + (error.cause?.code ?? error.message));
        }
        await new Promise((r) => setTimeout(r, 700));
      }
    }
    if (file === null) { if (priv) absent++; else { console.error("MISSING " + row.id + ": " + row.path); bad++; } continue; }
    present++;
    if (file !== home) { console.error(priv ? "EXPOSED " + row.id + ": non-public source is in sources/files/" : "MISPLACED " + row.id + ": public source found in " + file); bad++; }
    const actual = sha256(readFileSync(file));
    if (actual !== row.sha256) { console.error("CHANGED " + row.id + ": recorded " + row.sha256 + ", actual " + actual); bad++; }
  }
  console.log("verify: " + rows.length + " rows, " + present + " files present and matching, " + absent + " non-public files not on this machine" + (opt["fetch-missing"] ? ", " + fetched + " fetched" : "") + ", " + bad + " problems.");
  process.exit(bad === 0 ? 0 : 1);
}

for (const required of ["id", "url", "title", "publisher"]) {
  if (typeof opt[required] !== "string") { console.error(`capture-source: --${required} is required.`); process.exit(2); }
}
if (!/^[a-z0-9][a-z0-9-]*$/.test(opt.id)) { console.error("capture-source: id must be lowercase ASCII letters, digits and hyphens."); process.exit(2); }
if (readManifest().some((row) => row.id === opt.id)) { console.error(`capture-source: id ${opt.id} is already in the manifest. Ids are never reused.`); process.exit(2); }

// --from-file records bytes a person saved from a web browser, for publishers that refuse
// automated download. The tool then never sees the HTTP response: status and final URL stay
// empty, the content type comes from the extension, and the limitation is written into the row.
const fromFile = typeof opt["from-file"] === "string";
let response, body, contentType;
if (fromFile) {
  body = readFileSync(opt["from-file"]);
  const ext = typeof opt.ext === "string" ? opt.ext : path.extname(opt["from-file"]).slice(1).toLowerCase();
  contentType = Object.keys(EXTENSIONS).find((type) => EXTENSIONS[type] === ext) ?? "";
  response = { url: opt.url, status: "" };
} else {
  response = await fetch(opt.url, { redirect: "follow", headers: UA });
  body = Buffer.from(await response.arrayBuffer());
  contentType = (response.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  if (!response.ok) { console.error(`capture-source: ${opt.url} answered HTTP ${response.status}; nothing recorded.`); process.exit(1); }
}

const ext = typeof opt.ext === "string" ? opt.ext : EXTENSIONS[contentType] ?? (body.subarray(0, 5).toString("latin1") === "%PDF-" ? "pdf" : "bin");
const inGit = opt["no-git"] !== true;
const relative = `sources/${inGit ? "files" : "local"}/${opt.id}.${ext}`;
mkdirSync(path.dirname(path.join(ROOT, relative)), { recursive: true });
writeFileSync(path.join(ROOT, relative), body);

const row = {
  id: opt.id, title: opt.title, publisher: opt.publisher, document_date: opt.date ?? "", kind: opt.kind ?? "",
  url: opt.url, final_url: response.url === opt.url ? "" : response.url,
  retrieved_utc: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"), http_status: response.status,
  content_type: contentType, bytes: body.length, sha256: sha256(body), path: relative, in_git: inGit ? "yes" : "no",
  limitations: [fromFile ? BROWSER_NOTE : "", opt.note ?? ""].filter(Boolean).join(" "),
};
if (!existsSync(MANIFEST)) writeFileSync(MANIFEST, COLUMNS.join(",") + "\n");
appendFileSync(MANIFEST, COLUMNS.map((c) => csv(row[c])).join(",") + "\n");
console.log(`${row.id}  ${row.bytes} bytes  ${contentType}  sha256:${row.sha256}  -> ${relative}`);

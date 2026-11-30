/**
 * Classify every captured source by redistribution status.
 *
 *   node tools/rights-register.mjs            writes sources/rights.csv
 *
 * The manifest is never edited; this register sits beside it, keyed by source id.
 * Classes (docs/licensing-policy.md explains each and its evidence):
 *   1  redistribution supported by documented rights
 *   2  redistribution permitted subject to stated conditions
 *   3  redistribution status uncertain
 *   4  redistribution not permitted
 *
 * The rules below are the classification. A source no rule recognises is class 3,
 * "not reviewed", so a newly captured source can never be silently treated as
 * cleared. For the parliamentary file the rules read the publisher's own author
 * and title metadata, which is known to be unreliable (sources/README.md); every
 * class 1 there is provisional until the document itself has been read.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";

function parseCsv(text) {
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
const csv = (v) => { const t = String(v ?? ""); return /[",\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t; };

const ZASP = "ZASP, 9. člen, prvi odstavek, 2. točka (pisrs-zasp-npb-36623472)";
const OFFICIAL = { status: 1, category: "official text", basis: `Official text of the legislative, administrative or judicial field: not protected by copyright. ${ZASP}. Legal interpretation.`, conditions: "" };

const THIRD_PARTY = /sindikal|sindikat|združenje|skupnost|koordinacija|zbornic|forum|zdravstveni dom|prof\.\s?dr|ksjs|predlagatelj referenduma|reprezentativne/i;
const PUBLIC_INSTITUTE = /zavod za zdravstveno|zavod za pokojninsko/i;

const attachments = new Map();
const index = "data/derived/dz-epa-0015-x-attachments.csv";
if (existsSync(index)) for (const a of parseCsv(readFileSync(index, "utf8"))) attachments.set(a.source_id, a);

function classify(s) {
  const id = s.id;
  if (id.startsWith("ul-")) return OFFICIAL;
  if (id === "pisrs-zasp-npb-36623472") return { ...OFFICIAL, basis: OFFICIAL.basis + " The unofficial consolidation is compiled by PISRS; its reuse terms were not checked." , status: 2, conditions: "Consolidation by PISRS: terms not checked; the statute text itself is an official text." };
  if (id.startsWith("dz-15x-")) {
    const a = attachments.get(id) ?? { author: "", title: s.title };
    const who = `${a.author} ${a.title}`;
    if (THIRD_PARTY.test(who)) return { status: 3, category: "third-party submission in a parliamentary file", basis: "Written by a non-state author and published by the National Assembly in the legislative file. No licence found. Public accessibility is not a redistribution right; the author's copyright presumably subsists. May contain personal data.", conditions: "" };
    if (PUBLIC_INSTITUTE.test(who)) return { status: 3, category: "opinion of a public institute", basis: `Opinion of a public institute sent to the National Assembly. Probably an official text under ${ZASP}, but whether an institute's opinion on a bill is one has not been established.`, conditions: "" };
    return { ...OFFICIAL, category: "parliamentary document", basis: OFFICIAL.basis + " Provisional: classified from the publisher's metadata, not from the document." };
  }
  if (id === "dz-opendata-pz-20261130") return { status: 3, category: "official dataset", basis: "Published by the National Assembly as open data. No licence statement found on the captured page (terms-dz-opendata). Facts are not protected; a database right is possible. ZDIJZ reuse rules probably apply but were not read.", conditions: "" };
  if (id === "ozs-interventni-zakon-2026" || id.startsWith("iusinfo-")) return { ...OFFICIAL, category: "copy of a parliamentary document", basis: OFFICIAL.basis + " Byte-identical to a National Assembly original (sources/README.md); the host adds nothing." };
  if (id.startsWith("usrs-") || id === "terms-usrs-pogoji-uporabe") return { status: 2, category: "court website", basis: `Court decisions are official texts (${ZASP}). The court's terms state that content on its pages is free of special copyright protection and free to use (terms-usrs-pogoji-uporabe).`, conditions: "Cite source and authorship on every use (court's terms)." };
  if (id.startsWith("dvk-") || id === "terms-dvk-pravno-obvestilo") return { status: 1, category: "election commission website", basis: "The commission's legal notice states that documents published on its website may be reproduced, communicated to the public, distributed and adapted (terms-dvk-pravno-obvestilo).", conditions: "" };
  if (id.startsWith("fs-") || id === "terms-fs-pravno-obvestilo") return { status: 2, category: "fiscal council publication", basis: "The council's legal notice states that published content is public information, freely accessible, and that its reuse is permitted in full for commercial or non-commercial purposes (terms-fs-pravno-obvestilo, section 2).", conditions: "Reuse of public information under ZDIJZ; the statutory conditions (such as naming the source) were not read." };
  if (id.startsWith("ds-") || id === "terms-ds-splosni-pogoji") return { status: 3, category: "national council website", basis: "The council's general terms prohibit reproducing images and using graphic elements without written permission (terms-ds-splosni-pogoji); text is not addressed in the passages read. The capture is HTML without images.", conditions: "" };
  if (id.startsWith("terms-dz-")) return { status: 3, category: "national assembly website", basis: "The Assembly's legal notice protects the design elements, photographs and images of the site (terms-dz-pravno-obvestilo). The capture is an HTML page including site markup.", conditions: "" };
  return { status: 3, category: "not reviewed", basis: "No rule covers this source. Not reviewed.", conditions: "" };
}

const LABEL = { 1: "supported by documented rights", 2: "permitted subject to conditions", 3: "uncertain", 4: "not permitted" };
const manifest = parseCsv(readFileSync("sources/manifest.csv", "utf8"));
const columns = ["id", "publisher", "category", "status", "status_label", "conditions", "basis"];
const rows = manifest.map((s) => { const c = classify(s); return { id: s.id, publisher: s.publisher, ...c, status_label: LABEL[c.status] }; });
writeFileSync("sources/rights.csv", [columns.join(","), ...rows.map((r) => columns.map((c) => csv(r[c])).join(","))].join("\n") + "\n");

const count = {}; for (const r of rows) count[r.status] = (count[r.status] ?? 0) + 1;
console.log(`${rows.length} sources: ` + Object.entries(count).map(([k, v]) => `class ${k} (${LABEL[k]}): ${v}`).join("; "));
const by = {}; for (const r of rows.filter((r) => r.status === 3)) by[r.category] = (by[r.category] ?? 0) + 1;
console.log("class 3 by category: " + JSON.stringify(by));

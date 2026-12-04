/**
 * Classify every captured source by redistribution status.
 *
 *   node tools/rights-register.mjs            writes sources/rights.csv
 *   node tools/rights-register.mjs --apply    also moves every non-public file from
 *                                             sources/files/ to sources/local/ and its
 *                                             recognised text to data/local/ocr/, and every
 *                                             public file kept in sources/local/ (captured
 *                                             with --no-git) the other way
 *
 * Classes 1 and 2 are kept in the public repository (column public = yes). Class 3
 * and 4 files stay on the machine that captured them, in directories git ignores;
 * the public repository keeps their manifest row, so anyone can refetch them with
 * "node tools/capture-source.mjs --fetch-missing" and check the hash.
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

import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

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

const ZDIJZ = "ZDIJZ, 1., 4.(3) in 10.b člen (pisrs-zdijz-npb-282644811)";
const THIRD_PARTY = /sindikal|sindikat|združenje|skupnost|koordinacija|zbornic|forum|zdravstveni dom|prof\.\s?dr|ksjs|predlagatelj referenduma|reprezentativne/i;
const PUBLIC_INSTITUTE = /zavod za zdravstveno|zavod za pokojninsko/i;

const attachments = new Map();
const index = "data/derived/dz-epa-0015-x-attachments.csv";
if (existsSync(index)) for (const a of parseCsv(readFileSync(index, "utf8"))) attachments.set(a.source_id, a);

function classify(s) {
  const id = s.id;
  if (s.kind === "unavailable-source") return { status: 3, category: "unavailable source", basis: "No source bytes obtained; the manifest records the failed retrieval and its limits. No redistribution clearance assigned to an absent capture.", conditions: "Do not use a search lead as captured evidence." };
  if (id.startsWith("lt-sodra-")) return { status: 3, category: "national social insurance guidance", basis: "The linked official PDF is captured; no redistribution licence appears in it. The HTML landing page could be read in a normal browser but automated capture returned 403 and browser HTML download timed out; its rights notice is not independently captured. No permission inferred from public availability.", conditions: "Brief attributed evidence entries only; full capture and derivatives stay local." };
  if (id.startsWith("pl-zus-") || id === "terms-zus-reuse") return { status: 3, category: "national social insurance guidance", basis: "terms-zus-reuse describes reuse of public-sector information, especially BIP/repository/request procedures. Whether it authorises redistribution of the complete non-BIP guidance HTML and site markup has not been established; retained locally.", conditions: "Attribute ZUS; full captures stay local." };
  if (id.startsWith("delo-") || id.startsWith("news-delo-") || id === "terms-delo-website-use") return { status: 4, category: "publisher content with restricted reuse", basis: "terms-delo-website-use, Zascita avtorskega dela, reserves rights and prohibits copying, republication and derivative reuse without consent. Full captures and derivatives stay local; public evidence entries use brief attributed citations under repository policy, not a publisher licence.", conditions: "Name Delo and link the original when citing; do not republish full source material." };
  if (id.startsWith("spot-") || id === "terms-spot-use") return { status: 3, category: "government business guidance", basis: "terms-spot-use: public-information disclaimer, but procedural terms article 1(3) reserve rights in the portal and its parts. No explicit redistribution licence for complete HTML captures established; kept local.", conditions: "Attribute SPOT in brief evidence entries; preserve notices." };
  if (id.startsWith("furs-") || id === "terms-furs-colophon") return { status: 3, category: "tax authority guidance or data", basis: "terms-furs-colophon identifies information as public information unless stated otherwise but gives no explicit licence for the complete captures. furs-beginners-2026-03 credits Bigstockphoto.com images and contains illustrative account screens. Complete captures and derivatives retained locally; no wider rights conclusion made.", conditions: "Attribute FURS in brief evidence entries; preserve notices and do not republish complete captures." };
  if (id.startsWith("news-dnevnik-") || id === "terms-dnevnik-use") return { status: 4, category: "publisher content with restricted reuse", basis: "terms-dnevnik-use, Na kaj morate paziti?: longer quotation or summary requires prior written permission; the complete capture is not authorised for redistribution. Kept local with derivatives. Brief citation and summary are expressly allowed subject to attribution and a link.", conditions: "For brief use name the journalist and Dnevnik and link to the original; publisher defines brief as at most three sentences and no more than half the content. No full-source redistribution." };
  if (id.startsWith("zzzs-") || id === "terms-zzzs-legal") return { status: 3, category: "public institute publication or website", basis: "terms-zzzs-legal, Avtorske pravice, distinguishes public information from protected site content and reserves rights in the latter. The complete HTML includes site material; zzzs-annual-report-2025 also credits third-party photographs (PDF page 4). Redistribution of these complete captures is not established; kept local. This does not reclassify ZZZS opinions published in the parliamentary file.", conditions: "Name ZZZS when quoting; preserve notices." };
  if (id.startsWith("zazakon-")) return { status: 3, category: "referendum campaign application", basis: "zazakon-app-20261204, terms.sections, Dovoljena uporaba in avtorske pravice: rights belong to the association or individual rightsholders; attribution does not replace permission. The bundle identifies the operator as Drustvo Nova smer and contains the terms for /pogoji-uporabe. No redistribution permission established; HTML, application code and linked story videos stay local.", conditions: "Brief quotations with attribution; preserve third-party notices." };
  if (["sc-pr1-review-candidate", "sc-pr1-review-baseline", "sc-pr1-review-license"].includes(id)) return { status: 2, category: "semantic-core review snapshot", basis: "Upstream Apache-2.0 LICENSE captured as sc-pr1-review-license; same licensing basis as the existing semantic-core pin. Snapshots retained locally; no relicensing of upstream material.", conditions: "Preserve upstream licence and notices; identify modifications under Apache-2.0 section 4." };
  if (id === "sc-pr1-review-metadata") return { status: 3, category: "GitHub PR metadata", basis: "PR metadata captured for revision verification. No redistribution right assessed for the full PR body; capture stays local.", conditions: "" };
  if (id.startsWith("ul-")) return OFFICIAL;
  if (["pisrs-zpiz2-npb-400298307", "pisrs-podz1-npb-67965328", "pisrs-zrli-npb-53134528", "pisrs-urs-npb-408999900", "pisrs-zddv1-npb-184270641", "pisrs-zzdej-npb-427581289", "pisrs-zdosk1-npb-296817353", "pisrs-zdoh2-npb-282819572", "pisrs-zzvzz-npb-267051998", "pisrs-zdavp2-npb-593757414", "pisrs-zgos1-osnovni-365836188", "pisrs-zdiupz-npb-486207407", "pisrs-zzdejn-osnovni-270002954", "pisrs-zpzr-npb-486187352", "pisrs-zdr1-npb-347057165", "pisrs-zddv1-npb20-priloga-i", "pisrs-zddv1-npb20-priloga-iv", "pisrs-urs-npb7-9085553", "pisrs-zpsv-npb-10621331"].includes(id)) return { status: 3, category: "unofficial consolidation", basis: "Captured after the PISRS terms were read (terms-pisrs-pogoji-uporabe, section 8: no reproducing or republishing PISRS as a computer program, information solution or database). Whether that reaches one consolidated text is undecided (owner); kept local until then. The official text is the Gazette (ul-2022-48-zpiz2-upb18 and later amendments).", conditions: "" };
  if (id.startsWith("pisrs-z")) return { ...OFFICIAL, basis: OFFICIAL.basis + " The unofficial consolidation is compiled by PISRS; its reuse terms were not checked when it was classified. The terms captured later (terms-pisrs-pogoji-uporabe, section 8) forbid reproducing or republishing PISRS as a computer program, information solution or database; whether that reaches one consolidated text is undecided (owner)." , status: 2, conditions: "Consolidation by PISRS: see the basis; the statute text itself is an official text." };
  if (id === "terms-pisrs-pogoji-uporabe") return { status: 3, category: "legal information system website", basis: "The terms state that the PISRS site and all its integral parts are protected by copyright and the rights of the owners of registers and databases, and forbid reproducing or republishing it as a computer program, information solution or database (terms-pisrs-pogoji-uporabe, section 8). The capture is site content, not an official text.", conditions: "" };
  if (id.startsWith("dz-15x-")) {
    const a = attachments.get(id) ?? { author: "", title: s.title };
    const who = `${a.author} ${a.title}`;
    if (THIRD_PARTY.test(who)) return { status: 3, category: "third-party submission in a parliamentary file", basis: "Written by a non-state author and published by the National Assembly in the legislative file. No licence found. Public accessibility is not a redistribution right; the author's copyright presumably subsists, and ZDIJZ excludes from reuse information protected by third parties' intellectual property rights (6. člen, šesti odstavek, 2. točka; pisrs-zdijz-npb-282644811). May contain personal data.", conditions: "" };
    if (PUBLIC_INSTITUTE.test(who)) return { status: 2, category: "opinion of a public institute", basis: `Document made by a body governed by public law in its field and published by the National Assembly: public information whose reuse the law provides for (${ZDIJZ}); no third-party rights apparent. Possibly also an official text under ${ZASP}. Legal interpretation.`, conditions: "Name the source; comply with personal-data law." };
    return { ...OFFICIAL, category: "parliamentary document", basis: OFFICIAL.basis + " Provisional: classified from the publisher's metadata, not from the document." };
  }
  if (id === "dz-1917ix-zzdejn-ul") return { ...OFFICIAL, category: "parliamentary document", basis: OFFICIAL.basis + " The text of ZZDej-N that the National Assembly sent to the Official Gazette (EPA 1917-IX), a statute text." };
  if (id === "dz-2412ix-osnovno-besedilo") return { ...OFFICIAL, category: "parliamentary document", basis: OFFICIAL.basis + " The text of a bill (ZDDV-1P, EPA 2412-IX) filed by members of the National Assembly and published in its legislative file; a draft of a statute." };
  if (id === "dz-sz-2026-05-11-is6") return { ...OFFICIAL, category: "parliamentary record", basis: OFFICIAL.basis + " The National Assembly's published verbatim record (sejni zapis) of its 6th extraordinary session, 11 May 2026." };
  if (id === "dz-glas-2026-12-02-is32-443x") return { ...OFFICIAL, category: "parliamentary record", basis: OFFICIAL.basis + " The National Assembly's published record of a roll-call vote (EPA 443-X, 2 December 2026), as shown on its website." };
  if (id === "dz-mag-2026-12-02-is32") return { ...OFFICIAL, category: "parliamentary record", basis: OFFICIAL.basis + " The National Assembly's verbatim transcript (dobesedni zapis) of its 32nd extraordinary session, 2 December 2026, as published on its website." };
  if (id === "dz-mag-2026-05-07-skupni-odbor-3") return { ...OFFICIAL, category: "parliamentary record", basis: OFFICIAL.basis + " The National Assembly's verbatim transcript (dobesedni zapis) of the Joint Committee's 3rd urgent session, 7 May 2026, as published on its website." };
  if (id === "dz-opendata-pz-20261130" || /^dz-opendata-pz[6-9]-/.test(id)) return { status: 2, category: "official dataset", basis: `Published by a state body on the web in a machine-readable format for reuse (${ZDIJZ}); a body may not refuse reuse on the ground of its own database right (6.d člen). No separate licence statement on the page (terms-dz-opendata). Legal interpretation.`, conditions: "Name the source; comply with personal-data law (conditions the law states for the national open-data portal, applied here by analogy)." };
  if (id === "ozs-interventni-zakon-2026" || id.startsWith("iusinfo-")) return { ...OFFICIAL, category: "copy of a parliamentary document", basis: OFFICIAL.basis + " Byte-identical to a National Assembly original (sources/README.md); the host adds nothing." };
  if (id.startsWith("sodnapraksa-")) return { status: 3, category: "court decision database", basis: `The decision itself is an official text (${ZASP}), but it is captured as the JSON record of the courts' case-law database (sodnapraksa.si), with its metadata and editing. No terms of reuse were found on sodnapraksa.si or sodisce.si on 1 December 2026 (only a privacy policy); database rights in the portal were not assessed. Kept local until the owner decides; the decision can be cited by its ECLI.`, conditions: "" };
  if (id.startsWith("usrs-") || id === "terms-usrs-pogoji-uporabe") return { status: 2, category: "court website", basis: `Court decisions are official texts (${ZASP}). The court's terms state that content on its pages is free of special copyright protection and free to use (terms-usrs-pogoji-uporabe).`, conditions: "Cite source and authorship on every use (court's terms)." };
  if (id.startsWith("dvk-") || id === "terms-dvk-pravno-obvestilo") return { status: 1, category: "election commission website", basis: "The commission's legal notice states that documents published on its website may be reproduced, communicated to the public, distributed and adapted (terms-dvk-pravno-obvestilo).", conditions: "" };
  if (id.startsWith("lit-google-eng-") || id === "terms-google-eng-practices-license") return { status: 1, category: "openly licensed literature", basis: "google/eng-practices is licensed under Creative Commons Attribution 3.0 Unported (terms-google-eng-practices-license).", conditions: "Attribute Google; keep the licence notice." };
  if (id.startsWith("lit-dora-")) return { status: 1, category: "openly licensed literature", basis: "Each captured page states: all content on this site is licensed by Google LLC under CC BY 4.0, unless otherwise specified (the page itself).", conditions: "Attribute DORA / Google LLC." };
  if (id.startsWith("lit-sre-")) return { status: 2, category: "openly licensed literature", basis: "Each captured page states: Copyright Google, Inc., published by O'Reilly Media, licensed under CC BY-NC-ND 4.0 (the page itself). Verbatim non-commercial redistribution with attribution is permitted; no adaptations.", conditions: "Attribution; non-commercial; no derivatives of the page itself (quotation and analysis are ours)." };
  if (id.startsWith("umar-")) return { status: 2, category: "government analysis", basis: "The publication's imprint states that its contents may be reproduced in whole or in part provided that the source is acknowledged (the publication itself, imprint page).", conditions: "Acknowledge IMAD/UMAR as the source." };
  if (id.startsWith("surs-") || id === "terms-surs-avtorske-pravice") return { status: 2, category: "official statistics", basis: "SURS states that its statistical data and the information on www.stat.si are free of special copyright protection and given for free use, including reproduction, distribution and derived works, for any purpose (terms-surs-avtorske-pravice).", conditions: "Name SURS as the source on every use; mark changes and derived work as the user's." };
  if (id.startsWith("eurostat-") || id === "terms-eurostat-copyright") return { status: 2, category: "Eurostat statistics", basis: "Eurostat's copyright notice licenses its editorial content under CC BY 4.0 and authorises reuse of statistical data for commercial or non-commercial purposes provided the source is acknowledged (terms-eurostat-copyright).", conditions: "Acknowledge Eurostat as the source and indicate changes." };
  if (id.startsWith("fs-") || id === "terms-fs-pravno-obvestilo") return { status: 2, category: "fiscal council publication", basis: "The council's legal notice states that published content is public information, freely accessible, and that its reuse is permitted in full for commercial or non-commercial purposes (terms-fs-pravno-obvestilo, section 2).", conditions: "Reuse of public information under ZDIJZ; the statutory conditions (such as naming the source) were not read." };
  if (id.startsWith("ds-") || id === "terms-ds-splosni-pogoji") return { status: 3, category: "national council website", basis: "The council's general terms prohibit reproducing images and using graphic elements without written permission (terms-ds-splosni-pogoji); text is not addressed in the passages read. The capture is HTML without images.", conditions: "" };
  if (id.startsWith("terms-dz-")) return { status: 3, category: "national assembly website", basis: "The Assembly's legal notice protects the design elements, photographs and images of the site (terms-dz-pravno-obvestilo). The capture is an HTML page including site markup.", conditions: "" };
  if (id.startsWith("eu-com-") || id.startsWith("eu-swd-") || id === "terms-commission-legal-notice") return { status: 2, category: "EU institution document", basis: "The Commission's legal notice states that its reuse policy is implemented by the Commission Decision of 12 December 2011 on the reuse of Commission documents and that EU-owned content is licensed under CC BY 4.0 unless otherwise indicated (terms-commission-legal-notice). Some documents were obtained from the Council register or the Publications Office rather than the Commission website; that the policy covers them there is a legal interpretation.", conditions: "Credit the European Commission and indicate changes; third-party material excluded." };
  if (id.startsWith("ec-missoc-")) return { status: 2, category: "EU institution dataset", basis: "The MISSOC comparative tables, published by the Commission's Directorate-General for Employment in its CIRCABC library. The Commission's legal notice states that EU-owned content is licensed under CC BY 4.0 unless otherwise indicated (terms-commission-legal-notice); the tables are compiled from information provided by national correspondents and describe legislation, which is fact.", conditions: "Acknowledge the source (European Commission, MISSOC)." };
  if (id.startsWith("ec-tedb-")) return { status: 2, category: "EU institution dataset", basis: "A response of the Commission's Taxes in Europe Database web service. The Commission's legal notice states that EU-owned content is licensed under CC BY 4.0 unless otherwise indicated (terms-commission-legal-notice); TEDB states that the information is provided by the Member States and is non-binding. The content is VAT rates and product classifications, or social security contribution rates and thresholds, which are facts.", conditions: "Acknowledge the source (European Commission, TEDB)." };
  if (id.startsWith("eurostat-")) return { status: 2, category: "EU institution dataset", basis: "Eurostat is a directorate-general of the European Commission. The Commission's legal notice states that EU-owned content is licensed under CC BY 4.0 unless otherwise indicated (terms-commission-legal-notice); that it covers datasets served by the Eurostat dissemination API is a legal interpretation.", conditions: "Credit Eurostat (European Commission) as the source and indicate changes." };
  if (id.startsWith("eu-council-") || id === "terms-consilium-copyright") return { status: 2, category: "EU institution document", basis: "The Council's copyright notice authorises reproduction provided the source is acknowledged, the original meaning is not distorted and changes are indicated (terms-consilium-copyright). That the notice covers documents in the Council register (data.consilium.europa.eu) as well as the website is a legal interpretation.", conditions: "Acknowledge the Council of the EU as the source; do not distort the meaning; indicate changes." };
  if (id.startsWith("oecd-data-")) return { status: 2, category: "international organisation dataset", basis: "The OECD's terms and conditions, section 3 (terms-oecd-terms-conditions), permit extracting, downloading, copying, distributing and sharing Data for any purpose, with credit to the OECD, except where third-party restrictions are stated in the metadata; none are stated for these tax policy tables.", conditions: "Cite: OECD (year), dataset name, source URL, accessed on date. When sharing or licensing work created using the Data, include the same acknowledgment requirement in any sub-licence, with the requirement that further sub-licensees do the same (terms-oecd-terms-conditions, section 3, Permitted Use)." };
  if (id.startsWith("oecd-")) return { status: 1, category: "openly licensed report", basis: "The report's imprint states that the work is made available under CC BY 4.0; the licence does not apply to third-party material (the report itself, PDF page 4).", conditions: "Cite the work; adaptations must carry the OECD's adaptation notice; no OECD logo or cover image." };
  if (id === "terms-oecd-terms-conditions") return { status: 3, category: "international organisation website", basis: "A full web page of the OECD site including design elements; kept private as the other terms pages of websites are.", conditions: "" };
  if (id.startsWith("imf-")) return { status: 3, category: "international organisation report", basis: "The IMF's copyright and usage page (read in a browser on 30 November 2026; not captured, because the site refused automated and page-initiated downloads) states that content is published 'All Rights Reserved', asks not to republish it on non-IMF websites, and permits quotation for research up to 1000 words or a quarter of a source with citation.", conditions: "Quote at most 1000 words, with citation." };
  if (id.startsWith("bs-")) return { status: 3, category: "central bank publication", basis: "The publication's imprint states that use and publication of data and parts of the text are allowed only with the source acknowledged (the publication itself, page 2). Republishing the whole file is not clearly covered.", conditions: "Quote parts with the source acknowledged." };
  if (id.startsWith("ess-")) return { status: 3, category: "government body website", basis: "A page of the Economic and Social Council's website (ess.si), a tripartite body served by the Government; no reuse terms found on the site, and the page includes site markup. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("news-rtv-")) return { status: 3, category: "news report", basis: "A news page of RTV Slovenija (MMC); its reuse terms were not reviewed and the page includes site markup. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("news-24ur-")) return { status: 3, category: "news report", basis: "A page of the news site 24ur.com carrying an STA report; its reuse terms were not reviewed and the page includes site markup and reader comments. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("news-siol-")) return { status: 3, category: "news report", basis: "A news page of Siol.net; its reuse terms were not reviewed and the page includes site markup. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("sta-")) return { status: 3, category: "news agency report", basis: "A report of the Slovenian Press Agency (STA) as republished on a third-party portal; the agency's and the portal's reuse terms were not reviewed. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("camp-")) return { status: 3, category: "referendum campaign material", basis: "Web pages of parties, a campaign site and organisations; their reuse terms were not reviewed. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("gov-")) return { status: 3, category: "government document", basis: "Published on gov.si; the gov.si 'about the website' page (read 30 November 2026) states no reuse terms, and the document carries none.", conditions: "" };
  if (id.startsWith("party-")) return { status: 3, category: "party document", basis: "A political party's document on its own website; reuse terms not reviewed. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("mf-")) return { status: 3, category: "government document", basis: "The gov.si 'about the website' page (read 30 November 2026) states no reuse terms, and the document carries none.", conditions: "" };
  if (id.startsWith("cesifo-")) return { status: 3, category: "working paper", basis: "A CESifo working paper; the authors hold copyright and CESifo's reuse terms were not reviewed. Saved through a browser because the site refused automated download. Kept private; quoted briefly with citation.", conditions: "" };
  if (id.startsWith("hr-nn-")) return { status: 3, category: "official gazette", basis: "An item of the Croatian Official Gazette (Narodne novine) as served on narodne-novine.nn.hr; the reuse terms of the site were not reviewed. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("cy-sis-")) return { status: 3, category: "government notice", basis: "A notice of the Cyprus Social Insurance Services on sisweb.mlsi.gov.cy; the site's terms of use were not reviewed. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("hr-porezna-")) return { status: 3, category: "government document", basis: "A document of the Croatian Tax Administration, retrieved from an Internet Archive snapshot because the original URL no longer serves it; reuse terms of porezna-uprava.gov.hr were not reviewed. Kept private; quoted briefly with attribution.", conditions: "" };
  if (id.startsWith("li-")) return { status: 3, category: "commentary", basis: "A post and document published on LinkedIn by an individual; the author holds copyright, and LinkedIn's terms were not reviewed. Saved as screenshots through a browser because the document is not offered for download. Kept private; quoted briefly with attribution.", conditions: "" };
  return { status: 3, category: "not reviewed", basis: "No rule covers this source. Not reviewed.", conditions: "" };
}

const LABEL = { 1: "supported by documented rights", 2: "permitted subject to conditions", 3: "uncertain", 4: "not permitted" };
const manifest = parseCsv(readFileSync("sources/manifest.csv", "utf8"));
const columns = ["id", "publisher", "category", "status", "status_label", "public", "conditions", "basis"];
const rows = manifest.map((s) => { const c = classify(s); return { id: s.id, publisher: s.publisher, ...c, status_label: LABEL[c.status], public: c.status <= 2 ? "yes" : "no", path: s.path }; });
writeFileSync("sources/rights.csv", [columns.join(","), ...rows.map((r) => columns.map((c) => csv(r[c])).join(","))].join("\n") + "\n");

const count = {}; for (const r of rows) count[r.status] = (count[r.status] ?? 0) + 1;
console.log(`${rows.length} sources: ` + Object.entries(count).map(([k, v]) => `class ${k} (${LABEL[k]}): ${v}`).join("; "));
const by = {}; for (const r of rows.filter((r) => r.status === 3)) by[r.category] = (by[r.category] ?? 0) + 1;
console.log("class 3 by category: " + JSON.stringify(by));

if (process.argv.includes("--apply")) {
  // Each file goes where its class puts it, in both directions: a source captured with --no-git
  // whose right is later established moves into the public tree, as a reclassified one moves out.
  // The bytes are not changed, so the manifest's sha256 still holds.
  let out = 0, into = 0;
  const move = (from, to) => { if (existsSync(from) && !existsSync(to)) { mkdirSync(to.slice(0, to.lastIndexOf("/")), { recursive: true }); renameSync(from, to); return 1; } return 0; };
  for (const r of rows) {
    const files = r.path.replace(/^sources\/local\//, "sources/files/"), local = r.path.replace(/^sources\/files\//, "sources/local/");
    const publicText = "data/derived/ocr/" + r.id + ".txt", localText = "data/local/ocr/" + r.id + ".txt";
    if (r.public === "no") out += move(files, local) + move(publicText, localText);
    else into += move(local, files) + move(localText, publicText);
  }
  console.log("applied: " + out + " files moved out of the public tree, " + into + " into it.");
}

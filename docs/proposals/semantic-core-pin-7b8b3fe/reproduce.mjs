// Reproduce the semantic-core pin proposal for 7b8b3fe against the ZIURS amendment inquiry.
//
//   node docs/proposals/semantic-core-pin-7b8b3fe/reproduce.mjs <candidate-tree> <output-dir>
//
// <candidate-tree> is the merged revision's tree, extracted with
// `git archive 7b8b3fe32c0873d894887b82f3eb363dc9f16d9c | tar -x -C <candidate-tree>`.
// Nothing is written to the pin, the case study or the candidate. No network. Deterministic.
//
// It (1) hashes the candidate tree the way semantic-core/tools/check-pin.mjs does;
// (2) builds and renders the original inquiry unchanged (legacy mode, no language policy);
// (3) probes every authored answer claim under the explicit Slovenian policy;
// (4) derives the strict migration candidate from the original by the mapping below,
//     validates it and renders Markdown and HTML.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { register } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const [candidateArg, outArg] = process.argv.slice(2);
if (!candidateArg || !outArg) {
  console.error("usage: node reproduce.mjs <candidate-tree> <output-dir>");
  process.exit(2);
}
const candidate = path.resolve(candidateArg);
const out = path.resolve(outArg);
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const inquiryFile = path.join(repo, "case-studies", "slovenia-ziurs-2026", "model", "amendment-inquiry.json");
const renderedFile = path.join(repo, "case-studies", "slovenia-ziurs-2026", "data", "derived", "amendment-inquiry.md");

register(pathToFileURL(path.join(candidate, "tools", "ts-resolve-hook.mjs")).href);
const inquiry = await import(pathToFileURL(path.join(candidate, "src", "inquiry", "index.ts")).href);
const presentation = await import(pathToFileURL(path.join(candidate, "src", "presentation", "index.ts")).href);
const { treeHash } = await import(pathToFileURL(path.join(candidate, "tools", "check-pin.mjs")).href);

const sha = (s) => createHash("sha256").update(s).digest("hex");
const originalText = readFileSync(inquiryFile, "utf8");
const original = JSON.parse(originalText);
const STRICT = { canonical: "sl", presentation: "sl" };

function attempt(input) {
  try {
    return { ok: true, built: inquiry.buildInquiry(input) };
  } catch (e) {
    return { ok: false, error: String(e?.message ?? e) };
  }
}

// (2) legacy: the original, unchanged
const legacy = attempt(structuredClone(original));
if (!legacy.ok) throw new Error(`original inquiry no longer builds in legacy mode: ${legacy.error}`);
const legacyMd = presentation.deliverMarkdown(inquiry.inquiryDocument(legacy.built));
const committedMd = readFileSync(renderedFile, "utf8");

// (3) every authored claim alone, strict
const statements = Object.fromEntries(original.model.propositions.map((p) => [p.id, p.statement]));
const probe = original.answer.map((claim) => {
  const one = (answer) => attempt({ ...structuredClone(original), language: STRICT, answer });
  const asWritten = one([claim]);
  const exact = one([{ proposition: claim.proposition }]);
  return {
    proposition: claim.proposition,
    authoredText: claim.text,
    canonical: statements[claim.proposition],
    authoredAccepted: asWritten.ok,
    authoredRefusal: asWritten.ok ? null : asWritten.error,
    canonicalAccepted: exact.ok,
    qualificationsAccepted: inquiry.QUALIFICATIONS.filter((q) => one([{ proposition: claim.proposition, qualification: q }]).ok),
  };
});

// (4) the migration: for each authored claim, the canonical propositions that replace it.
// A paraphrase is never kept as equivalent text. Where a paraphrase folded in content
// from another proposition, that proposition is cited in its own right.
const MIGRATION = [
  ["P-IZVOR-18", ["P-IZVOR-18"]],
  ["P-ODBOR-SPREJEL", ["P-ODBOR-SPREJEL"]],
  ["P-ODBOR-GLASOVANJE", ["P-ODBOR-GLASOVANJE"]],
  ["P-ROKI", ["P-ROKI"]],
  ["P-SEJA-DZ", ["P-SEJA-DZ"]],
  ["P-OBRAZLOZITVE-ZPS", ["P-OBRAZLOZITVE-ZPS"]],
  ["P-ZPS-NA-ODBORU", ["P-ZPS-NA-ODBORU"]],
  ["P-96-CRTANO", ["P-ZPS-96", "P-96-CRTANO"]],
  ["P-ZIVILA-RAZSIRJENO", ["P-ZPS-ENAKOST", "P-ZIVILA-RAZSIRJENO"]],
  ["P-108-CRTANO", ["P-ZPS-108", "P-108-CRTANO"]],
  // The authored text said the rationale claims this and that it is open. The canonical
  // proposition states the legal claim flatly and is supported only by DOCUMENTATION, so
  // it is cited with REPORTED, next to the two observations of who said what.
  ["P-132-VELJA", ["P-NSI-132-NAVEDBA", "P-ZPS-132-NEJASNO", { proposition: "P-132-VELJA", qualification: "REPORTED" }]],
  ["P-ZGOS-AMANDMA", ["P-ZPS-ZGOS", "P-ZGOS-AMANDMA"]],
  ["P-ZGOS-JEDRO", ["P-ZGOS-JEDRO"]],
  ["P-KAPICA-NESPREMENJENA", ["P-ZPS-KAPICA", "P-KAPICA-NESPREMENJENA"]],
  ["P-ENERGENTI-LAHKO", ["P-ENERGENTI-RAZLOG", "P-ENERGENTI-LAHKO"]],
  // Supported only by a SEARCH; cited as an inference from that search.
  ["P-NI-GLASOVANO", ["P-PO-GLASOVANJU", { proposition: "P-NI-GLASOVANO", qualification: "INFERRED_FROM_SEARCH" }, "P-41-PRESTEVILCENJE"]],
];
const authored = original.answer.map((c) => c.proposition);
const mapped = MIGRATION.map(([from]) => from);
if (JSON.stringify(authored) !== JSON.stringify(mapped)) throw new Error("migration table does not cover the authored answer in order");
const strictInput = {
  ...structuredClone(original),
  language: STRICT,
  answer: MIGRATION.flatMap(([, to]) => to.map((t) => (typeof t === "string" ? { proposition: t } : t))),
};
const strict = attempt(structuredClone(strictInput));
if (!strict.ok) throw new Error(`strict migration candidate refused: ${strict.error}`);
const strictDoc = inquiry.inquiryDocument(strict.built);
const strictMd = presentation.deliverMarkdown(strictDoc);
const strictHtml = presentation.deliverHtml(strictDoc);
const strictJson = JSON.stringify(strictInput, null, 2) + "\n";

mkdirSync(out, { recursive: true });
const files = {
  "amendment-inquiry.strict.json": strictJson,
  "amendment-inquiry.strict.md": strictMd,
  "amendment-inquiry.strict.html": strictHtml,
  "probe.json": JSON.stringify(probe, null, 2) + "\n",
};
for (const [name, content] of Object.entries(files)) writeFileSync(path.join(out, name), content);

const results = {
  candidateTreeHash: treeHash(candidate),
  originalInquirySha256: sha(originalText),
  legacy: {
    builds: true,
    renderIdenticalToCommitted: legacyMd === committedMd,
  },
  strictProbe: {
    claims: probe.length,
    authoredAccepted: probe.filter((p) => p.authoredAccepted).length,
    canonicalAccepted: probe.filter((p) => p.canonicalAccepted).length,
  },
  strictCandidate: {
    answerClaims: strictInput.answer.length,
    qualified: strictInput.answer.filter((a) => a.qualification).map((a) => `${a.proposition}:${a.qualification}`),
  },
  outputs: Object.fromEntries(Object.entries(files).map(([n, c]) => [n, sha(c)])),
};
writeFileSync(path.join(out, "results.json"), JSON.stringify(results, null, 2) + "\n");
console.log(JSON.stringify(results, null, 2));

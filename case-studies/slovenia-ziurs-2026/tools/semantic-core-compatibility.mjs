/**
 * Isolated integration test, not a research derivation or a pin upgrade.
 * node tools/semantic-core-compatibility.mjs <baseline-checkout> <candidate-checkout> <ignored-output-directory>
 * Run from this case-study directory. Outputs contain the original inquiry and
 * must stay under data/local/. No original input or pinned byte is written.
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(CASE, '../..');
const [baselineArg, candidateArg, outputArg] = process.argv.slice(2);
assert(baselineArg && candidateArg && outputArg, 'Supply baseline checkout, candidate checkout and ignored output directory');
const baseline = path.resolve(baselineArg), candidate = path.resolve(candidateArg), output = path.resolve(outputArg);
const local = path.join(CASE, 'data', 'local');
assert(output.startsWith(local + path.sep), 'Integration artifacts must remain under this case study’s data/local/');
const sha = value => createHash('sha256').update(value).digest('hex');
const git = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' }).trim();
const baselineCommit = git(baseline, 'rev-parse', 'HEAD');
const candidateCommit = git(candidate, 'rev-parse', 'HEAD');
assert.equal(baselineCommit, 'e9f9881b75b4b66f02143c8c47d7c2001bc1322c');
assert.equal(git(candidate, 'status', '--porcelain'), '', 'Candidate checkout must be clean');
const source = path.join(CASE, 'model', 'amendment-inquiry.json');
const originalBytes = readFileSync(source), original = JSON.parse(originalBytes);
const originalHash = sha(originalBytes);
const pinBefore = execFileSync(process.execPath, [path.join(ROOT, 'semantic-core/tools/check-pin.mjs')], { encoding: 'utf8' });
mkdirSync(output, { recursive: true });
writeFileSync(path.join(output, 'original.json'), originalBytes);
const probeId = 'P-INTEGRATION-UNSUPPORTED';
assert(!original.scopes[probeId]);
const statement = 'Pristojnost za vse redakcijske spremembe po glasovanju je ugotovljena.';
const controlled = `Za trditev »${statement}« ni ugotovljeno, da drži.`;
const configuredAuthored = { ...original, language: { canonical: 'sl', presentation: 'sl' } };
// Strict mode does not certify the original free paraphrases. Keep the source
// untouched and explicitly project each answer from its canonical proposition.
const configured = { ...configuredAuthored, answer: original.answer.map(({ proposition }) => {
  const canonical = original.model.propositions.find(p => p.id === proposition);
  assert.equal(canonical?.kind, 'STATEMENT', 'This integration projection expects the actual inquiry’s statement propositions');
  return { proposition, text: canonical.statement };
}) };
const probe = {
  ...configured,
  model: { ...original.model, propositions: [...original.model.propositions, {
    id: probeId, kind: 'STATEMENT', statement, about: ['PripravaBesedila'],
    note: 'Sintetična nepodprta trditev izključno za integracijski preizkus validatorja; ni raziskovalna ugotovitev.',
  }] },
  scopes: { ...original.scopes, [probeId]: 'TARGET' },
  questions: [...original.questions, {
    id: 'Q-INTEGRATION', text: 'Kdo lahko izkaže pristojnost za redakcijske spremembe?', about: [probeId],
    settledBy: 'pristojna služba DZ z veljavno postopkovno podlago; vprašanje je dodano izključno za preizkus',
  }],
};
const qualified = { ...probe, answer: [...configured.answer, { proposition: probeId, text: controlled }] };
const variants = {
  'configured-authored': configuredAuthored,
  configured,
  qualified,
  structured: { ...probe, answer: [...configured.answer, { proposition: probeId, qualification: 'NOT_ESTABLISHED' }] },
  unqualified: { ...probe, answer: [...configured.answer, { proposition: probeId, text: statement }] },
  negated: { ...probe, answer: [...configured.answer, { proposition: probeId, text: `Ni res, da ${controlled}` }] },
  strengthened: { ...configured, answer: [{ proposition: original.answer[0].proposition, text: original.answer[0].text + ' Vsi nadaljnji postopki so zato dokazano pravilni.' }] },
  mixed: { ...qualified, language: { canonical: 'sl', presentation: 'en' } },
};
for (const [name, value] of Object.entries(variants)) writeFileSync(path.join(output, `${name}.json`), JSON.stringify(value, null, 2) + '\n');
for (const value of Object.values(variants)) assert.deepEqual(value.model.evidence, original.model.evidence);
const results = [];
function run(which, command, name, expected, format) {
  const checkout = which === 'baseline' ? baseline : candidate;
  const args = [path.join(checkout, 'tools/inquiry.mjs'), command, path.join(output, `${name}.json`), ...(format ? ['--as', format] : [])];
  const result = spawnSync(process.execPath, args, { encoding: 'utf8', cwd: checkout });
  assert.equal(result.status, expected, `${which} ${command} ${name}: ${result.stderr}`);
  results.push({ checkout: which, command, input: `${name}.json`, ...(format ? { format } : {}), exit: result.status, outputSha256: sha(result.stdout + result.stderr) });
  if (command === 'validate') writeFileSync(path.join(output, `${which}-${name}.txt`), result.stdout + result.stderr);
  return result.stdout + (command === 'validate' ? result.stderr : '');
}
run('baseline', 'validate', 'original', 0);
run('candidate', 'validate', 'original', 0);
assert.match(run('candidate', 'validate', 'configured-authored', 1), /exact canonical proposition/);
run('candidate', 'validate', 'configured', 0);
assert.match(run('baseline', 'validate', 'qualified', 1), /as a fact/);
assert.match(run('candidate', 'validate', 'qualified', 0), /[1-9]\d* inference/);
run('candidate', 'validate', 'structured', 0);
assert.match(run('candidate', 'validate', 'unqualified', 1), /as a fact/);
assert.match(run('candidate', 'validate', 'negated', 1), /as a fact/);
run('candidate', 'validate', 'mixed', 0);
assert.match(run('candidate', 'validate', 'strengthened', 1), /exact canonical proposition/);
for (const name of ['configured', 'qualified']) {
  for (const format of ['markdown', 'html']) {
    const content = run('candidate', 'render', name, 0, format);
    for (const heading of ['Kaj je bilo razumljeno', 'Kaj ostaja negotovo', 'Kako smo iskali odgovore', 'Kaj je bilo ugotovljeno', 'Kje si dokazi nasprotujejo', 'Odgovor z dokazno podlago', 'Sledljivost']) assert(content.includes(heading));
    assert(!/What was understood|The answer, grounded|Rendered from model|grounding TARGET|searched:/.test(content));
    for (const evidence of original.model.evidence) assert(content.includes(evidence.id));
    for (const q of original.questions) assert(content.includes(q.id));
    for (const p of original.procedures) assert(content.includes(p.id));
    for (const claim of original.answer) assert(content.includes(claim.proposition));
    if (name === 'qualified') {
      assert(content.includes(`Kanonična trditev: ${statement}`));
      assert(content.includes('Opredelitev: Ni ugotovljeno, da trditev drži.'));
    }
    assert(content.includes('Trditev je navedena, ni pa neodvisno ugotovljena.'));
    assert(content.includes('Izpeljano iz omejenega pregleda, ne neodvisno preverjeno.'));
    if (format === 'html') assert(content.includes('<html lang="sl">'));
    writeFileSync(path.join(output, `${name}.${format === 'markdown' ? 'md' : 'html'}`), content);
  }
}
assert.equal(run('candidate', 'render', 'qualified', 0, 'markdown'), readFileSync(path.join(output, 'qualified.md'), 'utf8'));
const mixed = run('candidate', 'render', 'mixed', 0, 'markdown');
assert(mixed.includes('# Inquiry') && mixed.includes(statement) && mixed.includes('It is not established that the proposition holds.'));
writeFileSync(path.join(output, 'mixed.md'), mixed);
assert.equal(sha(readFileSync(source)), originalHash);
assert.equal(execFileSync(process.execPath, [path.join(ROOT, 'semantic-core/tools/check-pin.mjs')], { encoding: 'utf8' }), pinBefore);
assert.equal(git(candidate, 'status', '--porcelain'), '');
const report = {
  baselineCommit, candidateCommit, input: 'model/amendment-inquiry.json', inputSha256: originalHash,
  node: process.version, purpose: 'Compatibility test only; no case-study proposition is re-evaluated.',
  pinCheck: pinBefore.trim(), originalEvidenceUnchanged: true,
  originalCounts: { propositions: original.model.propositions.length, evidence: original.model.evidence.length, answer: original.answer.length },
  answerProjection: { mode: 'Canonical propositions, with separately derived qualifications; original free paraphrases are not certified.', propositions: configured.answer.map(a => a.proposition) },
  probe: { id: probeId, statement, qualification: controlled, evidenceAdded: false }, results,
};
writeFileSync(path.join(output, 'results.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report, null, 2));

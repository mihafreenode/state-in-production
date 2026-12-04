/**
 * Check the captured ZaZakon household tables, without executing publisher code.
 * Run from this case study: node analysis/zazakon-household-check.mjs
 * Source: zazakon-app-20261204; legal parameters: change-manifest.csv arts 25,26,40,58.
 * Risk addressed: displayed annual savings can hide rounding or duration errors.
 * Limited to sn's household chapter; does not test the interactive calculators,
 * actual price pass-through, eligibility outside listed goods, or future implementation.
 * Source-derived output stays local. Node version: data/derived/tool-versions.txt.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

const source = readFileSync('sources/local/zazakon-app-20261204.js', 'utf8');
assert.equal(createHash('sha256').update(source).digest('hex'),
  '607dc98891d442b0344d121355643cc6ee97f6ead829008d1971252b6edca431');
const start = source.indexOf('sn=[{slug:') + 3;
const end = source.indexOf('],Vf=', start) + 1;
assert.ok(start >= 3 && end > start, 'Captured literal boundaries must exist');
// Quote property names outside string literals; JSON.parse refuses executable expressions.
const literal = source.slice(start, end).replace(/"(?:\\.|[^"\\])*"|\b[A-Za-z_$][\w$]*(?=\s*:)/g,
  s => s[0] === '"' ? s : JSON.stringify(s));
const household = JSON.parse(literal).find(c => c.slug === 'gospodinjstva');
assert.deepEqual(household.measures.map(m => m.id), ['1-1', '1-2']);
const amount = s => Number(s.replace('€', '').trim().replace(',', '.'));
const round = n => Math.round((n + Number.EPSILON) * 100) / 100;
const checks = [];
for (const [id, oldRate, newRate, months] of [['1-1', .22, .095, 9], ['1-2', .095, .05, 12]]) {
  const m = household.measures.find(m => m.id === id);
  const saving = (oldRate - newRate) / (1 + oldRate);
  for (const [index, row] of m.tables[1].rows.entries()) {
    const [bill, ...shown] = row.map(amount);
    const expected = id === '1-1'
      ? [round(bill * (1 - saving)), round(bill * saving), round(bill * saving * months)]
      : [round(bill * saving), round(bill * saving * months)];
    assert.deepEqual(shown, expected, `${id}, savings table row ${index}`);
    checks.push({measure: id, row: index, bill, expected});
  }
  const priceRows = m.tables[0].rows;
  const finalPrices = priceRows.at(-1).slice(1).map(amount);
  assert.deepEqual(finalPrices, [100 * (1 + oldRate), 100 * (1 + newRate)]);
}
writeFileSync('data/local/zazakon-household-check.json', JSON.stringify(checks, null, 2) + '\n');
console.log(`Checked ${checks.length} savings rows and both base-price tables; all match stated assumptions.`);

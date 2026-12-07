// SPDX-License-Identifier: MIT
/** Risk: quotations or the arithmetic behind the verdicts on referendum-night coverage drift.
 * Offline check of the RTV, Delo and 24ur reports of 6-7 December 2026 in evidence/commentary-claims.csv:
 * captured bytes match the manifest, every quotation is exact and at most 15 words, locators are unique,
 * and the figures the notes rely on follow from the captured DVK data. Full texts stay local; without them
 * the quotation check is skipped and said so.
 */
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {parseCsv, locate} from '../../../tools/lib-env.mjs';

const IDS = /^(news-rtv-8024\d\d-20261207|news-delo-2026-12-06-pobudniki-zmaga|news-24ur-2026-12-06-slovenija-odloca)$/;
const manifest = parseCsv(readFileSync('sources/manifest.csv', 'utf8'));
const rows = parseCsv(readFileSync('evidence/commentary-claims.csv', 'utf8')).filter((r) => IDS.test(r.source_id));
assert.ok(rows.length > 0, 'Missing review rows');

function plain(s) {
  return s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/\s+/g, ' ').trim();
}

const texts = new Map(), seen = new Set();
let skipped = 0;
for (const r of rows) {
  assert.ok(r.quote.trim().split(/\s+/).length <= 15, `${r.source_id}: quotation too long`);
  const key = r.source_id + '|' + r.locator;
  assert.ok(!seen.has(key), `Duplicate locator ${key}`);
  seen.add(key);
  if (!texts.has(r.source_id)) {
    const m = manifest.find((s) => s.id === r.source_id);
    assert.ok(m, `${r.source_id} not in manifest`);
    const p = locate(m.path);
    if (!existsSync(p)) { texts.set(r.source_id, null); continue; }
    const b = readFileSync(p);
    assert.equal(createHash('sha256').update(b).digest('hex'), m.sha256);
    texts.set(r.source_id, plain(b.toString('utf8')));
  }
  const t = texts.get(r.source_id);
  if (t === null) { skipped++; continue; }
  assert.ok(t.includes(plain(r.quote)), `${r.source_id}: quote absent: ${r.quote}`);
}

// Figures used in the notes, from the captured DVK data.
const res = Object.fromEntries(parseCsv(readFileSync('data/derived/referendum-result.csv', 'utf8')).map((r) => [r.measure, r.value]));
assert.equal(Math.ceil(Number(res.electorate_register_only) / 5), 339525); // RTV's 339,525
assert.equal(res.rejection_quorum_one_fifth, '339551.4');
assert.notEqual(Math.ceil(Number(res.electorate) / 5), 339750); // 24ur's 339,750 matches neither basis
assert.notEqual(Math.ceil(Number(res.electorate_register_only) / 5), 339750);
assert.equal(res.ballots_cast, '834039'); // RTV 802476 reports ballots cast as participants
assert.equal(res.participants, '834391');
assert.equal(res.for_pct_of_valid, '41.29');
assert.equal(res.turnout_16h_pct, '32.23');
assert.equal(res.units_with_more_against_than_for, '8');
assert.equal(res.district_highest_turnout, 'VO 1009 - ŠKOFJA LOKA 2');
assert.equal(res.district_lowest_turnout, 'VO 8001 - LENDAVA');
assert.equal(res.district_lowest_turnout_16h, 'VO 7008 - MARIBOR 4');

const totals = {};
for (const r of rows) totals[r.verdict] = (totals[r.verdict] ?? 0) + 1;
console.log(JSON.stringify({rows: rows.length, sources: texts.size, verdicts: totals,
  quotes: skipped ? `${skipped} not checked (local texts absent)` : 'exact, at most 15 words', arithmetic: 'passed'}));

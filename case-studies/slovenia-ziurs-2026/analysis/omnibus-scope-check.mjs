// Narrow counterexample, not a census of omnibus breadth.
// Node 24.19.0; Poppler 26.09.0-0. Run from the case directory.
import fs from 'node:fs';
import cp from 'node:child_process';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { requirePoppler } from '../../../tools/lib-env.mjs';
const pdf = requirePoppler('pdftotext');
const inputs = [
  ['ul-2012-40-zujf', '628feb64a72bd1cd4608afbf66fbcaf4c1c208f626f7c577d4db0989e2d40cb0', 39],
  ['dz-15x-2839512cd88e-1', 'bc2720115b03d227be93163926340b34d8b17fcf25e3568a039c1a252058c478', 10],
];
const rows = inputs.map(([id, hash, expected]) => {
  const file = `sources/files/${id}.pdf`;
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'), hash);
  // Physical layout preserves both columns. Match each numbered act, including SZ.
  const text = cp.execFileSync(pdf, ['-f', '1', '-l', '2', '-layout', file, '-'], { encoding: 'utf8' });
  const pattern = id === 'ul-2012-40-zujf'
    ? /(?:^|\s)(\d+)\.\s+(?:Zakona\b|Stanovanjskega zakona\b)/gm
    : /(?:^|\s)(\d+)\.\s+Zakon\b/gm;
  const ordinals = [...text.matchAll(pattern)].map(m => Number(m[1])).sort((a,b) => a-b);
  assert.deepEqual(ordinals, Array.from({length:expected},(_,i)=>i+1));
  return {source:id, locator:'Article 1(1), PDF pages 1–2', enumeratedAmendmentTargets:ordinals.length};
});
const result = {rows, limits:'Counts enumerated act targets, not unique policy fields, operational dependencies or total derogations. ZUJF separately lists further permanent and temporary measures; ZIURS separately lists temporary measures. Not a complete historical comparison.'};
fs.writeFileSync('data/derived/omnibus-scope-check.json', JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));

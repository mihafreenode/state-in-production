// Original arithmetic diagnostics only; no publisher formulas/code executed.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const file='sources/local/razvojnik-fiscal-manual-202609.pdf';
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),'52aba0eb15c6df225c2adf24ddb1ba83fe4d184194076ee4300c3a85b57df669');
// Values transcribed from visually inspected PDF p36 table7 and prose.
const rows=[{year:2027,revenue:34883,expenditure:37605,printedBalance:-2772},{year:2030,revenue:39175,expenditure:39946,printedBalance:-770,proseBalance:-779}];
const diagnostics=rows.map(r=>({...r,subtraction:r.revenue-r.expenditure,printedMinusSubtraction:r.printedBalance-(r.revenue-r.expenditure)}));
assert.equal(diagnostics[0].printedMinusSubtraction,-50);
assert.equal(diagnostics[1].printedMinusSubtraction,1);
assert.equal(rows[1].printedBalance-rows[1].proseBalance,9);
const output={source:'razvojnik-fiscal-manual-202609',locator:'PDF p36 table7; section4.4 prose',unit:'EUR million',diagnostics,limits:'Displayed-integer arithmetic only. One-million difference can reflect rounding. Does not select corrected source figures, validate inputs, or reproduce forecast.'};
fs.mkdirSync('data/local',{recursive:true});
fs.writeFileSync('data/local/razvojnik-fiscal-consistency.json',JSON.stringify(output,null,2)+'\n');
console.log('PASS: 3 arithmetic assertions; source SHA verified.');

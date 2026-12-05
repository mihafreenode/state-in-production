// Reconcile published cash execution without treating it as available ZIURS funding.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {readXlsx} from '../../../tools/xlsx.mjs';
const specs=[['ozdo','830eeb3608e5e8adcab0f8f46931dfdc638463b9a94eddd7d4cf698187f39c59','OZDO',75,77],['ozz','83a72bbf5f9f92083c8a9ababbe22606452b2eea479bc97cb1aa678a25c5b0ea','ZZZS - OZZ',58,60]];
const output={};
for(const [fund,sha,sheet,expenseRow,balanceRow] of specs){
  const source='zzzs-'+fund+'-execution-202609';
  const bytes=readFileSync('sources/local/'+source+'.xlsx');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha);
  const rows=readXlsx(bytes).get(sheet);
  assert.match(rows[5][11],/I\.-IX\. 2026/);
  assert.match(rows[21][0],/SKUPAJ PRIHODKI/);
  assert.match(rows[expenseRow-1][0],/SKUPAJ ODHODKI/);
  assert.match(rows[balanceRow-1][0],/RAZLIKA MED PRIHODKI IN ODHODKI/);
  const n=(r,c)=>Number(rows[r-1][c-1]);
  const scenarios={};
  for(const [label,c] of [['annualPlan2026',4],['periodPlan2026',8],['periodActual2026',12]]){
    const revenue=n(22,c),expense=n(expenseRow,c),balance=n(balanceRow,c);
    assert.ok(Math.abs(revenue-expense-balance)<.01);
    scenarios[label]={revenue,expense,balance};
  }
  output[fund]={source,sheet,scenarios,periodExpenseExecutionPercent:scenarios.periodActual2026.expense/scenarios.periodPlan2026.expense*100,
    budgetReceipts:n(20,12),recoveryReceipts:n(18,12)};
}
output.limits='Separate insurance funds. January–September cash execution versus source-specific redistributed 2026 plans; not a 2027 plan, unrestricted cash reserve, employer-only recoveries, or ZIURS compensation.';
writeFileSync('data/local/zzzs-execution-check.json',JSON.stringify(output,null,2)+'\n');
console.log(JSON.stringify(output));

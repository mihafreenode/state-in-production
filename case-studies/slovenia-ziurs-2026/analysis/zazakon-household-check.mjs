/**
 * Check captured ZaZakon static tables in all eight chapters.
 * Run from this case study: node analysis/zazakon-household-check.mjs
 * Source: zazakon-app-20261204; legal parameters: change-manifest.csv arts 25,26,40,58.
 * Risk addressed: displayed annual savings can hide rounding or duration errors.
 * Covers sn chapters and the named story tables; does not test interactive calculators,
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
const chapters = JSON.parse(literal);
const household = chapters.find(c => c.slug === 'gospodinjstva');
assert.deepEqual(household.measures.map(m => m.id), ['1-1', '1-2']);
const amount = s => Number(s.replace(/[€%]/g, '').trim().replaceAll('.', '').replace(',', '.'));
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

// Pension/rent parameters: manifest articles 4,16,19,22,53; captured ZDoh-2 article 77(1).
// Figures are scenarios at fixed pensions/rents, not a forecast of incidence or eligibility.
const reviewed = [], discrepancies = [];
function compare(measure, table, row, shown, expected) {
  reviewed.push({measure, table, row, shown, expected});
  if (JSON.stringify(shown) !== JSON.stringify(expected)) discrepancies.push(reviewed.at(-1));
}
const pension = chapters.find(c => c.slug === 'upokojenci');
for (const m of pension.measures) for (const [i, row] of m.tables[0].rows.entries()) {
  const [base, ...shown] = row.map(amount);
  compare(m.id, 0, i, shown, m.id === '2-1'
    ? [round(base * .01), round(base * .01 * 12)]
    : [round(base * .4), base, round(base * .6 * 12)]);
}
const rent = chapters.find(c => c.slug === 'stanovanja');
for (const m of rent.measures) {
  const newRate = m.id === '4-1' ? .05 : .15;
  for (const [i, row] of m.tables[1].rows.entries()) {
    const [base, ...shown] = row.map(amount);
    const next = base * (1 - .25 * .9) / (1 - newRate * .9);
    compare(m.id, 1, i, shown, [round(next), Math.round((base - next) * 12)]);
  }
  if (m.id === '4-1') {
    const expected = [[800,800],[9600,9600],[960,960],[8640,8640],[25,5],[2160,432],[7440,9168]];
    for (const [i,row] of m.tables[0].rows.entries()) compare(m.id, 0, i, row.slice(1).map(amount), expected[i]);
  } else for (const [i,row] of m.tables[0].rows.entries()) {
    const [base,...shown] = row.map(amount);
    compare(m.id, 0, i, shown, [round(base*12*.9*.25),round(base*12*.9*.15),round(base*12*.9*.1)]);
  }
}
assert.equal(discrepancies.length, 1, 'Expected exactly the recorded source rounding discrepancy');
assert.deepEqual(discrepancies[0], {measure:'4-1',table:1,row:8,shown:[1217.28,3392],expected:[1217.28,3393]});
writeFileSync('data/local/zazakon-rent-pension-check.json', JSON.stringify({reviewed, discrepancies}, null, 2)+'\n');
console.log(`Checked ${reviewed.length} pension/rental rows; one recorded annual-saving rounding discrepancy.`);

// Tourism is gross revenue at assumed occupancy, not a profit or booking forecast.
// Additional income is an already determined contribution base, not necessarily gross pay.
const extraChecks = [];
const tourism = chapters.find(c => c.slug === 'turizem').measures[0];
for (const [i,row] of tourism.tables[0].rows.entries()) {
  const [nights,shown] = row.map(amount);
  assert.equal(shown, nights * 80);
  extraChecks.push({measure:'7-1',table:0,row:i,expected:nights*80});
}
const tourismComparison = [60*80,150*80,(150-60)*80];
tourism.tables[1].rows.forEach((row,i) => {
  assert.equal(amount(row[1]),tourismComparison[i]);
  extraChecks.push({measure:'7-1',table:1,row:i,expected:tourismComparison[i]});
});
const extra = chapters.find(c => c.slug === 'dodatno-delo').measures.find(m => m.id === '8-1');
for (const [i,row] of extra.tables[0].rows.entries()) {
  const [base,...shown] = row.map(amount);
  const expected = [round(base*.01),round(base*.01*12)];
  assert.deepEqual(shown,expected);
  extraChecks.push({measure:'8-1',table:0,row:i,expected});
}
assert.equal(extraChecks.length,13);
writeFileSync('data/local/zazakon-tourism-income-check.json',JSON.stringify(extraChecks,null,2)+'\n');
console.log(`Checked ${extraChecks.length} tourism/additional-income rows; all match stated assumptions.`);

// Assumed extra examinations do not establish net capacity or shorter waiting times.
const health = chapters.find(c => c.slug === 'zdravstvo').measures.find(m => m.id === '6-1');
const healthChecks = health.tables[0].rows.map((row,i) => {
  const [doctors,...shown] = row.map(amount);
  const expected = [doctors*5,doctors*5*48];
  assert.deepEqual(shown,expected);
  return {measure:'6-1',table:0,row:i,doctors,expected};
});
assert.equal(healthChecks.length,5);
writeFileSync('data/local/zazakon-health-check.json',JSON.stringify(healthChecks,null,2)+'\n');
console.log(`Checked ${healthChecks.length} hypothetical healthcare-capacity rows; all match stated assumptions.`);

const farm = chapters.find(c => c.slug === 'kmetijstvo');
const farmChecks = [];
function farmCheck(measure,row,shown,expected,basis) {
  assert.deepEqual(shown,expected);
  farmChecks.push({measure,row,shown,expected,basis});
}
for (const [i,row] of farm.measures[0].tables[0].rows.entries()) {
  const [base,...shown] = row.map(amount);
  farmCheck('5-1',i,shown,[round(base*105/109.5),round(base*4.5/109.5)],'Fixed pretax price; no input-VAT deduction');
}
const low = farm.measures[1].tables[0].rows.map(r=>amount(r[1].replace('približno ','')));
farmCheck('5-2','difference',[low[2],low[3]],[low[0]-low[1],(low[0]-low[1])*12],
  'Arithmetic only; see separate contributions check; farmer universality and Q-145A unresolved');
const side = farm.measures[2].tables[0].rows.map(r=>amount(r[1]));
farmCheck('5-3','multiples',side.slice(1),[12,24,60].map(n=>round(side[0]*n)),
  'Arithmetic only; FURS guide p17 supplies side-occupation baseline; constant amounts assumed');
const income=150000,oldExpenses=Math.min(income*.8,48000),newExpenses=Math.min(income*.8,120000);
const oldBase=income-oldExpenses,newBase=income-newExpenses;
const oldTax=Math.min(oldBase,72000)*.2+Math.max(0,oldBase-72000)*.35,newTax=newBase*.2;
const expectedFarm=[[income,income],[oldExpenses,newExpenses],[oldBase,newBase],[oldTax,newTax]];
farm.measures[3].tables[0].rows.forEach((row,i)=>farmCheck('5-4',i,row.slice(1).map(amount),expectedFarm[i],
  'One eligible insured farm member; eligibility under both regimes assumed; ZDoh-2 59(3), ZPZR 7(2)'));
farmCheck('5-4','saving',[amount(farm.measures[3].figures[0].value)],[oldTax-newTax],'Same conditional tax scenario');
assert.equal(farmChecks.length,13);
writeFileSync('data/local/zazakon-farm-check.json',JSON.stringify(farmChecks,null,2)+'\n');
console.log(`Checked ${farmChecks.length} farming arithmetic groups; contribution scope checked separately.`);

const traders=chapters.find(c=>c.slug==='podjetnistvo'),traderChecks=[];
function expense(revenue,bands){let last=0,total=0;for(const [limit,rate]of bands){total+=Math.max(0,Math.min(revenue,limit)-last)*rate;last=limit;}return round(total);}
function traderTax(revenue,full,proposed){
  const bands=proposed?(full?[[100000,.8],[120000,.7],[150000,.4]]:[[50000,.8],[70000,.7]])
    :(full?[[60000,.8]]:[[12500,.8],[30000,.4]]);
  const costs=expense(revenue,bands),base=round(revenue-costs),threshold=full?72000:33000;
  const tax=round(proposed?base*.2:Math.min(base,threshold)*.2+Math.max(0,base-threshold)*.35);
  return {costs,base,tax};
}
for(const [i,row]of traders.measures[1].tables[2].rows.entries()){
  const [income,...shown]=row.map(amount),old=traderTax(income,true,false),next=traderTax(income,true,true);
  const expected=[old.tax,next.tax,round(old.tax-next.tax)];assert.deepEqual(shown,expected);
  traderChecks.push({measure:'3-2',row:i,income,expected});
}
for(const [i,row]of traders.measures[2].tables[1].rows.entries()){
  const [income,...shown]=row.map(amount),next=traderTax(income,false,true),expected=[next.costs,next.base,next.tax];
  assert.deepEqual(shown,expected);traderChecks.push({measure:'3-3',row:i,income,expected});
}
const sideAt70={old:traderTax(70000,false,false).tax,next:traderTax(70000,false,true).tax};
assert.deepEqual(sideAt70,{old:13600,next:3200});
const reductionAt100=(traderTax(100000,true,false).tax-traderTax(100000,true,true).tax)/traderTax(100000,true,false).tax*100;
assert.equal(Math.round(reductionAt100*10)/10,61.5);
const spAmount=s=>amount(s.replaceAll('EUR','').replace('približno ','').replace('−','-'));
const micro=traders.measures[0].tables.map(t=>t.rows.map(r=>spAmount(r[1])));
assert.equal(round(micro[0][1]+micro[0][2]),micro[0][3]);
assert.equal(round(micro[1][1]+micro[1][2]),micro[1][3]);
assert.equal(round(micro[0][3]-micro[1][3]),micro[2][0]);
assert.equal(round(micro[2][0]*12),micro[2][1]);
const sideRows=traders.measures[3].tables[0].rows.map(r=>r.slice(1).map(amount));
for(let col=0;col<2;col++)assert.equal(round(sideRows.slice(0,4).reduce((s,r)=>s+r[col],0)),sideRows[4][col]);
const sideSavings=traders.measures[3].tables[1].rows.map(r=>amount(r[1]));
assert.deepEqual(sideSavings.slice(1),[12,24,60].map(n=>round(sideSavings[0]*n)));
writeFileSync('data/local/zazakon-trader-check.json',JSON.stringify({traderChecks,sideAt70,reductionAt100,micro,sideRows,sideSavings,
  limits:'Arithmetic of displayed inputs only; micro-contribution legal base and component rounding are reviewed separately.'},null,2)+'\n');
console.log(`Checked ${traderChecks.length} trader tax rows and the displayed contribution arithmetic; legal-input limits remain separate.`);

// JSON-only extraction of two story tables: no evaluation of application code.
function storyRows(marker) {
  const region=source.slice(source.indexOf(marker));
  const raw=region.match(/rows:(\[\[.*?\]\])/)[1];
  return JSON.parse(raw);
}
const energyStory=storyRows('const ut={title:').map(row=>row.map(amount));
assert.equal(energyStory.length,5);
for(const [bill,monthly,annual] of energyStory)assert.deepEqual([monthly,annual],[round(bill*.1),round(bill*.1*12)]);
const rentStory=storyRows('qt={title:').map(row=>row.slice(1).map(amount));
assert.equal(rentStory.length,5);
const monthlyRent=rentStory[0][0],annualRent=monthlyRent*12;
const rentTaxes=[.25,.05].map(rate=>round(annualRent*.9*rate));
assert.deepEqual(rentStory,[[monthlyRent,monthlyRent],[annualRent,annualRent],[25,5],rentTaxes,rentTaxes.map(t=>annualRent-t)]);
const storyOutput={energyStory,rentStory,rentalAnnualDifference:round(rentTaxes[0]-rentTaxes[1]),
 rentalMonthlyDifference:round((rentTaxes[0]-rentTaxes[1])/12),
 homeExamples:{pension:round(900*.01*12),foodMonthly:Math.round(500*4.5/109.5),foodAnnual:Math.round(500*4.5/109.5*12),
 rentalTax:[.25,.15].map(rate=>round(600*12*.9*rate)),farmInputs:Math.round(1000*4.5/109.5)},
 limit:'Twelve-month energy arithmetic is not the statutory maximum nine-month duration; rent example is landlord tax saving, not negotiated rent reduction.'};
writeFileSync('data/local/zazakon-story-check.json',JSON.stringify(storyOutput,null,2)+'\n');
console.log('Checked both story tables and home-card arithmetic; legal duration and incidence remain separate.');

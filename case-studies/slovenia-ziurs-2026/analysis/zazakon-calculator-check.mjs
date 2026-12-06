/**
 * Static audit and independent arithmetic reconstruction of the captured ZaZakon calculators.
 * Run from this case study: node analysis/zazakon-calculator-check.mjs
 * Risk addressed: correct static examples need not imply correct boundary calculations,
 * meaningful input handling, or a valid interpretation of the combined result.
 * NO publisher code is executed; no browser, network, DOM, or React behavior is tested.
 * The manually reviewed S0/dE/Xg/hE/N0 semantics are reconstructed below, tied to the source hash.
 * Numeric bracket literals are parsed as JSON. A separate integer oracle checks cents rounding.
 * Legal parameters: change-manifest.csv arts 2,3,4,9,22,25,26,40; captured ZDoh-2/ZPZR.
 * All source-derived observations/results stay local. Node version: data/derived/tool-versions.txt.
 */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const text=readFileSync('sources/local/zazakon-app-20261204.js','utf8');
const digest='607dc98891d442b0344d121355643cc6ee97f6ead829008d1971252b6edca431';
assert.equal(createHash('sha256').update(text).digest('hex'),digest);
const ranges={
  household:[text.indexOf('sE=12.5'),text.indexOf('const af=1e9;')],
  trader:[text.indexOf('const af=1e9;'),text.indexOf('var gE=Object.defineProperty')]
};
for(const [a,b] of Object.values(ranges)) assert.ok(a>=0&&b>a);
const slices=Object.fromEntries(Object.entries(ranges).map(([k,[a,b]])=>[k,text.slice(a,b)]));
function brackets(name){
  const found=slices.trader.match(new RegExp(name+'=(\\[\\[[0-9eE+.,\\[\\] -]+\\]\\])'));
  assert.ok(found,`Numeric literal ${name}`);
  return JSON.parse(found[1]);
}
const captured={oldFull:brackets('fE'),oldSide:brackets('pE'),newFull:brackets('mE'),newSide:brackets('vE')};
const legal={oldFull:[[60000,80]],oldSide:[[12500,80],[30000,40]],newFull:[[100000,80],[120000,70],[150000,40]],newSide:[[50000,80],[70000,70]]};
assert.deepEqual(captured,legal);
// Float reconstruction of inspected source semantics, not evaluation of source functions.
function floatExpense(cents,bands){
  let lower=0,numerator=0;
  for(const [ceiling,percent] of bands){
    numerator+=Math.max(0,Math.min(cents,ceiling*100)-lower)*percent;
    lower=ceiling*100;
  }
  return Math.round(numerator/100);
}
function floatTax(revenue,full){
  const cents=Math.round(revenue*100);
  const oldExpense=floatExpense(cents,full?captured.oldFull:captured.oldSide);
  const newExpense=floatExpense(cents,full?captured.newFull:captured.newSide);
  const oldBase=cents-oldExpense,newBase=cents-newExpense,threshold=(full?72000:33000)*100;
  const oldTax=Math.round((Math.min(oldBase,threshold)*20+Math.max(0,oldBase-threshold)*35)/100);
  const flatTax=Math.round(oldBase*.2),newTax=Math.round(newBase*.2);
  return {oldExpense,newExpense,oldBase,newBase,oldTax,newTax,saving:oldTax-newTax,
    rateSaving:oldTax-flatTax,expenseSaving:flatTax-newTax,monthlySaving:Math.round((oldTax-newTax)/12)};
}
// Rational oracle: integer cent input, exact percentages and positive half-up rounding. It checks the arithmetic of the
// transcribed formulas, not that the transcription matches the publisher's code (review v8, Fable N10).
const divRound=(n,d)=>(n+d/2n)/d;
function exactExpense(cents,bands){
  let remaining=cents,lower=0n,total=0n;
  for(const [limit,pct] of bands){
    const width=BigInt(limit)*100n-lower;
    const inBand=remaining<width?remaining:width;
    total+=inBand*BigInt(pct); remaining-=inBand; lower+=width;
    if(remaining===0n) break;
  }
  return divRound(total,100n);
}
function exactTax(cents,full){
  const oldExpense=exactExpense(cents,full?legal.oldFull:legal.oldSide);
  const newExpense=exactExpense(cents,full?legal.newFull:legal.newSide);
  const oldBase=cents-oldExpense,newBase=cents-newExpense,threshold=BigInt(full?7200000:3300000);
  const low=oldBase<threshold?oldBase:threshold;
  const oldTax=divRound(low*20n+(oldBase-low)*35n,100n),newTax=divRound(newBase*20n,100n);
  const flatTax=divRound(oldBase*20n,100n);
  return Object.fromEntries(Object.entries({oldExpense,newExpense,oldBase,newBase,oldTax,newTax,saving:oldTax-newTax,
    rateSaving:oldTax-flatTax,expenseSaving:flatTax-newTax,monthlySaving:divRound(oldTax-newTax,12n)}).map(([k,v])=>[k,Number(v)]));
}
const values=new Set([0,1,2,3,10,99,100,1234567,100000000000]);
// Includes expense-band boundaries and the revenue equivalents of both current tax thresholds.
for(const euro of [0,12500,30000,50000,60000,70000,100000,120000,150000,200000,1000000000])
  for(let delta=-100;delta<=100;delta++){
    const c=euro*100+delta;if(c>=0&&c<=100000000000)values.add(c);
  }
const taxChecks=[];
for(const cents of [...values].sort((a,b)=>a-b)) for(const full of [true,false]){
  const actual=floatTax(cents/100,full),expected=exactTax(BigInt(cents),full);
  assert.deepEqual(actual,expected,`Tax cents ${cents}, full ${full}`);
  assert.equal(actual.rateSaving+actual.expenseSaving,actual.saving);
  assert.ok(actual.saving>=0);
  taxChecks.push({cents,type:full?'full':'part-time',...actual});
}
// Independently authored parser matching the inspected accepted grammar, tested as reconstruction.
function parseRevenue(value){
  const trimmed=value.replace(/\s/g,'');
  if(!trimmed||trimmed[0]==='-')return null;
  const grouped=/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(trimmed);
  if(!grouped&&!/^\d+(?:[.,]\d{1,2})?$/.test(trimmed))return null;
  const numeric=Number((grouped?trimmed.replaceAll('.',''):trimmed).replace(',','.'));
  return Number.isFinite(numeric)&&numeric<=1e9?numeric:null;
}
const parserCases=[['100000',100000],['100.000,50',100000.5],['100000.50',100000.5],['1.000',1000],
  ['1.00',1],['0,01',.01],[' 1 000,50 ',1000.5],['1.000.000.000',1e9],['',null],['-1',null],
  ['1,000.50',null],['1.0000',null],['1e3',null],['NaN',null],['Infinity',null],['1000000000.01',null],
  ['0.001',1],['1,234',null]];
parserCases.forEach(([s,want])=>assert.equal(parseRevenue(s),want,s));
// Household reconstruction uses full precision until independent currency formatting.
function household({energy=0,food=0,pension=0,rent=0,young=true}){
  const n=x=>Number(x)||0;
  const e=n(energy)*12.5/122*9,f=n(food)*4.5/109.5*12,p=n(pension)*.01*12;
  const r=n(rent)*(1-(1-.25*.9)/(1-(young?.05:.15)*.9))*12;
  return {energy:e,food:f,pension:p,rent:r,total:e+f+p+r};
}
function householdOracle(x){
  const oldRentNet=.775,newRentNet=x.young===false?.865:.955;
  const e=(Number(x.energy)||0)*112.5/122;
  const f=(Number(x.food)||0)*54/109.5;
  const p=(Number(x.pension)||0)*.12;
  const r=(Number(x.rent)||0)*(newRentNet-oldRentNet)/newRentNet*12;
  return {energy:e,food:f,pension:p,rent:r,total:e+f+p+r};
}
const householdInputs=[{}, {energy:150,food:400}, {energy:200,food:500,pension:900,rent:800},
  {energy:600,food:1000,pension:3000,rent:1500}, {energy:.01,food:.03,pension:.05,rent:.07},
  {energy:1000,food:5000,pension:10000,rent:10000}, {energy:-100}, {energy:'',food:'bad'}];
const householdChecks=[];
const money=x=>Math.round(x*100)/100;
for(const input of householdInputs)for(const young of [true,false]){
  const params={...input,young},a=household(params),b=householdOracle(params);
  for(const k of Object.keys(a))assert.ok(Math.abs(a[k]-b[k])<1e-8,`${k}: ${JSON.stringify(params)}`);
  householdChecks.push({input:params,result:a,displayed:Object.fromEntries(Object.entries(a).map(([k,v])=>[k,money(v)]))});
}
assert.ok(household({energy:-100}).total<0,'Static negative-input witness');
const roundingWitness=[];
for(let cents=1;cents<100&&roundingWitness.length===0;cents++){
  const input={energy:cents/100,food:cents/100,pension:cents/100,rent:cents/100};
  const a=household(input),sum=money(a.energy)+money(a.food)+money(a.pension)+money(a.rent);
  if(Math.abs(sum-money(a.total))>.005)roundingWitness.push({input,componentSum:money(sum),total:money(a.total)});
}
assert.equal(roundingWitness.length,1);
const observations={
  kind:'static code reading plus reconstruction; not execution of publisher code or browser UI',
  source:'zazakon-app-20261204',sha256:digest,ranges,
  limitations:[
    'No proof of individual eligibility, implementation, actual prices, behavior or net welfare.',
    'Household input has HTML min=0 but calculation reads Number(value)||0 without a nonnegative/finite guard; a negative reconstructed witness is possible. Browser entry and rendering not exercised.',
    'Dedicated /izracun explanatory text gives nine energy months and twelve other months. Embedded home S0 only gives the nine-month energy condition; do not call the entire site missing a horizon.',
    'Total is rounded after adding unrounded components; a cent difference from adding individually displayed components is ordinary rounding, not an arithmetic defect.',
    'Sole-trader parser rejects invalid/negative/out-of-range inputs in inspected code; reconstruction does not establish runtime UI behavior.',
    'Rate-versus-expense savings are an explicitly ordered decomposition, not independent causal effects.',
    'Calculator-local code has no network call; whole-site data privacy was not audited.'
  ],taxCaseCount:taxChecks.length,parserCaseCount:parserCases.length,householdCaseCount:householdChecks.length,
  taxChecks,parserCases,householdChecks,roundingWitness
};
writeFileSync('data/local/zazakon-calculator-check.json',JSON.stringify(observations,null,2)+'\n');
console.log(`Checked ${taxChecks.length} tax reconstruction cases, ${parserCases.length} parser cases and ${householdChecks.length} household cases; source code was not executed.`);

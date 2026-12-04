/** Independent reconstruction, not execution of publisher spreadsheet formulas.
 * Risk: an attributed scenario may be mistaken for observed recipients or a forecast.
 * Uses captured input values; workbook is read-only and no Excel/macros/network run.
 * Source-derived details remain private. Node version: data/derived/tool-versions.txt.
 */
import{readFileSync,writeFileSync}from'node:fs';import{createHash}from'node:crypto';import assert from'node:assert/strict';
import{readXlsx}from'../../../tools/xlsx.mjs';
const b=readFileSync('sources/local/razvojnik-model-september-xlsx.xlsx');
assert.equal(createHash('sha256').update(b).digest('hex'),'b2b222ee7ed6e1ae5f338fdd7eb2398469ff893dfdffc0187551e88e058c92b3');
const w=readXlsx(b),d=w.get('Dohod-SP'),p=w.get('Pomožni'),r=w.get('Prihodki'),params=w.get('Davčna');
const n=(s,row,col)=>Number(s[row-1][col-1]);
const cap=n(params,17,24)/n(d,6,5)/12;
assert.equal(cap,7500);
const rates=[11,12,13,14,15].map(c=>n(d,6,c)),bounds=[11,12,13,14].map(c=>n(d,5,c));
function incomeTax(base){let total=0,lo=0;for(let i=0;i<5;i++){const hi=bounds[i]??Infinity;total+=Math.max(0,Math.min(base,hi)-lo)*rates[i];lo=hi;}return total;}
const employee=n(d,6,5),employer=n(d,6,7),ozp=n(d,7,6);
function individual(gross,allowance,abolishOzp){const annual=gross*12,above=gross>cap;const e=Math.min(annual,cap*12)*employee, f=above&&abolishOzp?0:ozp,g=Math.min(annual,cap*12)*employer;const tax=incomeTax(Math.max(0,annual-e-f-allowance));return{tax,e:e+f,g,net:annual-e-f-tax,cost:annual+g};}
function scenario(abolishOzp=true){const raw={tax:0,employee:0,employer:0};let beneficiaries=0;
 for(let row=7;row<=30;row++){const gross=n(d,row,2),count=n(d,row,3);if(gross<=cap)continue;beneficiaries+=count;const out=individual(gross,n(d,row,9),abolishOzp);raw.tax+=(out.tax-n(d,row,16))*count/1e6;raw.employee+=(out.e-n(d,row,5)-n(d,row,6))*count/1e6;raw.employer+=(out.g-n(d,row,7))*count/1e6;}
 const tax=raw.tax*n(d,33,17),emp=raw.employee*n(d,33,18),er=raw.employer*n(d,33,19),direct=tax+emp+er,netIncome=-emp-tax;
 const saved=n(p,12,30),abroad=n(p,13,30),share=n(p,15,29),standard=n(p,15,28),reduced=n(p,16,28);
 const fraction=(1-saved-abroad)*(share*standard+(1-share)*reduced);
 assert.ok(Math.abs(fraction-n(p,18,30))<1e-12);
 const vat=netIncome*fraction;
 // Diagnostic only: hold stated spending weights fixed and extract embedded VAT.
 const grossFraction=(1-saved-abroad)*(share*standard/(1+standard)+(1-share)*reduced/(1+reduced));
 return{beneficiaries,raw,tax,employee:emp,employer:er,direct,netIncome,vat,total:direct+vat,fraction,grossFraction,vatHoldingSpendingWeights:netIncome*grossFraction,totalHoldingSpendingWeights:direct+netIncome*grossFraction};}
const out=scenario(),retain=scenario(false);
const annual=[];for(let row=36;row<=39;row++){const wage=n(r,row,6)/n(r,36,6),gdp=n(r,row,2)/n(r,36,2);annual.push({year:n(r,row,1),tax:out.tax*wage,employee:out.employee*wage,employer:out.employer*wage,vat:out.vat*gdp,total:out.direct*wage+out.vat*gdp});}
// Published numbers checked against all nine PDF page images; assertions use rounding.
assert.equal(Math.round(out.beneficiaries),16236);assert.equal(Math.round(-out.direct*10)/10,161.1);assert.equal(Math.round(-out.total*10)/10,147.1);
assert.equal(Math.round(-annual.at(-1).total*10)/10,167.7);
const individualExamples=[8000,9000,10000,12000,15000].map(gross=>{const annual=gross*12;const beforeTax=incomeTax(annual-annual*employee-ozp-n(d,6,9));const beforeNet=annual-annual*employee-ozp-beforeTax,after=individual(gross,n(d,6,9),true);return{gross,netGain:(after.net-beforeNet)/12,netPercent:100*(after.net/beforeNet-1),costPercent:100*(after.cost/(annual*(1+employer))-1)};});
writeFileSync('data/local/razvojnik-cap-check.json',JSON.stringify({sourceHash:createHash('sha256').update(b).digest('hex'),savedSettings:{employeeCap:params[20][4],employerCap:params[21][4]},out,retainOzp:retain,annual,cumulative:annual.reduce((s,x)=>s+x.total,0),individualExamples,limits:['Manual reconstruction of cap scenario only; default cached workbook does not select cap.','Calibration ratios are retained, not independently validated.','VAT alternative is a diagnostic holding weights fixed, not a fully corrected fiscal forecast.','No claim that 16236 is observed or that slower top-wage growth creates a proved upper bound.']},null,2)+'\n');
console.log('Independent cap reconstruction matches reported 2027/2030 rounded totals and beneficiary count; private output includes VAT-base diagnostic.');

/**
 * Offline independent reconstruction of Delo's captured embedded calculator.
 * Risk: illustrative output may conceal eligibility assumptions and rounding effects.
 * Run from case directory. No publisher JS execution, browser, network or DOM testing.
 * Static semantics manually read in items(), result(), fields() and input listener.
 * This checks reconstruction arithmetic, NOT observed application execution.
 * Source-derived results stay private. Node version is in data/derived/tool-versions.txt.
 */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const bytes=readFileSync('sources/local/delo-calculator-20261204.html');
const hash='7e7905aaf32a53ff721cf2d2fc0b0dd508f536454ea7f35b326b36e05a933c96';
assert.equal(createHash('sha256').update(bytes).digest('hex'),hash);
const html=bytes.toString('utf8');
for(const token of ['function items()','function result()','Math.max(0,parseFloat(el.value)||0)','Object.assign(S.v,o.v)','i.amt>0']) assert.ok(html.includes(token),token);
assert.equal((html.match(/<script\b/g)||[]).length,1);
assert.equal((html.match(/<script[^>]*\bsrc=/g)||[]).length,0);
const tax=r=>(r-(Math.min(r,100000)*.8+Math.max(0,Math.min(r,120000)-100000)*.7+Math.max(0,Math.min(r,150000)-120000)*.4))*.2;
// Integer oracle: revenue cents, tax numerator in hundredths of cents. It checks the arithmetic of our transcription of
// the formulas, not that the transcription matches the publisher's code (review v8, Fable N10).
const oracle=c=>{let rest=c,n=0n;for(const [width,rate] of [[10000000n,4n],[2000000n,6n],[3000000n,12n]]){const part=rest<width?rest:width;n+=part*rate;rest-=part;}return n+rest*20n;};
const cases=[];
for(const bound of [0,10000000,12000000,15000000])for(let d=-100;d<=100;d++){const c=bound+d;if(c<0)continue;const a=tax(c/100),b=Number(oracle(BigInt(c)))/10000;assert.ok(Math.abs(a-b)<1e-8);cases.push({revenue:c/100,tax:a});}
const parser=x=>Math.max(0,parseFloat(x)||0);
const parsing=[['',0],['-1',0],['0.01',.01],['1,5',1],['abc',0],['12abc',12],['Infinity',Infinity],['1e309',Infinity]].map(([input,expected])=>{assert.equal(parser(input),expected);return{input,output:String(parser(input))};});
// Programmatic strings outside number-input validity are not browser-entry findings.
const household=(food,elec,heat,pen=0,wage=0,rent=0,young=false)=>({food:food*12*(1-1.05/1.095),energy:(elec+heat)*9*(1-1.095/1.22),pension:pen*.12,wage:Math.max(0,wage-7500)*.231*.5*12,rent:rent*(young?.2:.1)});
const examples=[];
for(const amount of [0,.001,.005,.01,.5,50,100,150,1000]){
 const r=household(amount,amount,amount,amount,7500+amount,amount);
 const rational={food:amount*36/73,energy:amount*225/122,pension:amount*3/25,wage:amount*693/500,rent:amount/10};
 for(const key of Object.keys(r))assert.ok(Math.abs(r[key]-rational[key])<1e-9);
 examples.push({input:amount,...r});
}
assert.equal(household(0,0,0,0,7499.99).wage,0);
assert.equal(household(0,0,0,0,7500).wage,0);
assert.equal(household(0,0,0,0,0,6000,true).rent,1200);
const defaults=household(150,50,80);
const fmt=x=>new Intl.NumberFormat('sl-SI',{maximumFractionDigits:0,minimumFractionDigits:0}).format(x);
const rounding={components:Object.values(defaults).map(fmt),total:fmt(Object.values(defaults).reduce((a,b)=>a+b,0))};
const counterexample={previousYearRevenue:140000,currentYearRevenue:150001,twoYearAverage:145000.5,staticMessageAbove150k:true,exitAverageAbove150k:false};
writeFileSync('data/local/delo-calculator-check.json',JSON.stringify({hash,taxCaseCount:cases.length,parsing,examples,defaults,rounding,counterexample,limits:['No publisher code executed; no browser validity or storage interaction tested.','All outcomes assume eligibility, timing, full VAT pass-through and stated tax assumptions.','Gross pension input differs from government net-base guidance; 50% wage marginal rate is a rough assumption.','No authenticated access, fonts or external framework assets required.']},null,2)+'\n');
console.log(`Delo reconstruction: ${cases.length} boundary cases; ${parsing.length} parser cases; ${examples.length} fractional household cases passed. Results private.`);

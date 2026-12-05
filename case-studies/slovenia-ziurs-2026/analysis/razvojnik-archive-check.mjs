// Bounded archive inventory and scenario arithmetic; Node 24.19.0, offline.
// Whole-source-derived inventory remains private under the publisher's terms.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function read(id,hash){const b=fs.readFileSync(`sources/local/${id}.json`);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);return JSON.parse(b);}
const index=read('razvojnik-posts-2026-index','04cd4d904bc6c46940f45993193b831eda7f1deecee65c2ccd5e553b9aba445d');
const bodies=read('razvojnik-posts-2026-bodies','48472c49137378b64b876e56b9a42649f90504cf56842e9e49c09e6d2605d6df');
assert.deepEqual(index.map(x=>x.id),bodies.map(x=>x.id));
assert.equal(new Set(index.map(x=>x.id)).size,index.length);
assert.ok(index.length<100,'Page is full: cannot infer the last page');
assert.ok(index.every(x=>x.date.startsWith('2026-')));
const strip=s=>s.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
const text=id=>strip(bodies.find(x=>x.id===id).content.rendered);
const n=(s,re)=>{const m=s.match(re);assert.ok(m,String(re));return Number(m[1].replace(/\./g,'').replace(',','.'));};
const sp=text(683),health=text(562);
const target=n(sp,/minimalnega neto dohodka v višini ([\d.]+) evrov/);
const contributions=n(sp,/približno ([\d.]+) evrov, in dohodnine/);
const rate=n(sp,/efektivni ([\d,]+)% stopnji/)/100;
const costs=n(sp,/dosežejo približno ([\d.]+) evrov na mesec/);
const benefits=n(sp,/preseže ([\d.]+) evrov v enem letu/);
const wage=n(health,/Predpostavimo povprečno bruto plačo ([\d.]+) evrov/);
const years=n(health,/evrov, ([\d]+) let delovne dobe/);
const ozz=n(health,/skupaj ([\d,]+) % bruto/)/100;
const ozp=n(health,/znaša ([\d,]+) evra na mesec/);
const expenditure=n(health,/Pri ([\d,]+) milijardah/)*1e9;
const oop=n(health,/znašala »plačila iz žepa« v Sloveniji ([\d,]+) %/)/100;
const population=n(health,/približno ([\d,]+) milijona prebivalcih/)*1e6;
const result={source:'razvojnik-posts-2026-bodies',count:index.length,
 coverage:'Published posts returned by this dated WordPress endpoint, not deleted/private posts, pages or attachments; dates can be republication dates.',
 inventory:index,
 selfEmployment:{postId:683,target,contributions,rate,costs,benefits,
  revenueForTarget:(target+contributions)/(1-rate),
  revenueWithCosts:(target+contributions+costs)/(1-rate),
  revenueWithAnnualBenefits:(target+contributions+costs+benefits/12)/(1-rate)},
 healthcare:{postId:562,wage,years,ozz,ozp,expenditure,oop,population,
  constantScenarioTotal:wage*ozz*12*years+ozp*12*years+expenditure*oop/population*years},
 limits:'Arithmetic using article assumptions only; no validation of tax law, observed individual costs, lifetime outcomes, incidence or behavioural effects.'};
fs.mkdirSync('data/local',{recursive:true});fs.writeFileSync('data/local/razvojnik-archive-check.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({count:result.count,selfEmployment:result.selfEmployment,healthcare:result.healthcare},null,2));

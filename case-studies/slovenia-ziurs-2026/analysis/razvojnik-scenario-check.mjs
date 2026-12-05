// Bounded arithmetic checks of published assumptions, not a financial forecast.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function read(id,hash){
 const path=['sources/local/','sources/files/'].map(p=>p+id+'.html').find(p=>fs.existsSync(p));
 assert.ok(path);const b=fs.readFileSync(path);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);
 return b.toString().replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
}
const brain=read('razvojnik-brain-drain-20260707','a33704d9c8ba6c8f5b650d5345953994f60e9f29a4fe638a1065546f89f6ba52');
const housing=read('razvojnik-housing-policy-2026','0b7c519bc0f77e161314afdf277aabf57a36fc1e2663fe0b5ce3c0c1f911e340');
const spot=read('spot-employment-social-insurance-20261205','258e055e9f3b3d8d3c2c0f8464ef4ddee20f139f9525d0eb0580fc643092340b');
const num=s=>Number(s.replaceAll('.','').replace(',','.'));
const salaryMatches=[...brain.matchAll(/\(([\d.]+) € bruto\)/g)];
const salaries=[num(salaryMatches[0][1]),num(brain.match(/oktober 2025:\s*([\d.]+) € bruto/)[1]),num(salaryMatches.at(-1)[1])];
assert.deepEqual(salaries,[1480,2572,8000]);
const years=Number(brain.match(/v (\d+) letih delovne dobe/)[1]);
const annualReturn=num(brain.match(/INR \(([\d,]+)% letna donosnost/)[1])/100;
const rates=spot.match(/pokojninsko in invalidsko zavarovanje\s+([\d,]+)\s+([\d,]+)/);
assert.ok(rates);const employer=num(rates[1])/100,employee=num(rates[2])/100;
const scenarios=salaries.map(gross=>({gross,monthlyContribution: gross*(employer+employee),
 totalContributions:gross*(employer+employee)*12*years,
 effectiveAnnualReturnFV:gross*(employer+employee)*((1+annualReturn)**years-1)/((1+annualReturn)**(1/12)-1),
 nominalAnnualMonthlyCompoundingFV:gross*(employer+employee)*((1+annualReturn/12)**(years*12)-1)/(annualReturn/12)}));
const completed=num(housing.match(/dokončanih\s+([\d.]+)\s+stanovanj/)[1]);
const stock=num(housing.match(/864[.]300/)[0]);
const highPaid=num(brain.match(/skupaj vplača\s+([\d.]+) EUR/)[1]);
const highReceived=num(brain.match(/prejme ocenjenih\s+([\d.]+) EUR/)[1]);
const highSurplus=num(brain.match(/presežek takega posameznika znaša\s+([\d.]+) EUR/)[1]);
assert.equal(highPaid-highReceived,highSurplus);
const inr=read('gov-inr-launch-20260305','edf2669ed638eae59620c44a6fc5c3c458cf2a936c23e73702a64fdfaef96719');
const lifetimeLimit=num(inr.match(/Skupna vsota vseh vplačil ne sme preseči ([\d.]+) evrov/)[1]);
assert.ok(scenarios.every(s=>s.totalContributions>lifetimeLimit));
const output={lifetime:{highPaid,highReceived,highSurplus},investment:{years,annualReturn,employer,employee,scenarios,lifetimeLimit},housing:{completed,stock,completionToStockPercent:completed/stock*100},limits:'Article assumptions held fixed. End-of-month deposits; both pension contributions. All profiles exceed the lifetime deposit limit described by the ministry. Investment figures do not reconstruct an undisclosed original formula or compare equivalent insured rights. Housing denominator is the article 2021 stock, not an independently updated 2025 stock. Lifetime subtraction validates no underlying tax or service estimate.'};
fs.mkdirSync('data/local',{recursive:true});fs.writeFileSync('data/local/razvojnik-scenario-check.json',JSON.stringify(output,null,2)+'\n');console.log(JSON.stringify(output));

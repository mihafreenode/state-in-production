// Reproduce QA6's unweighted index; Node 24.19.0, Poppler 26.09.0-0.
// Whole-source-derived tables remain local under the source rights rule.
import fs from 'node:fs';
import { requirePoppler } from '../../../tools/lib-env.mjs';
const pdftotext=requirePoppler('pdftotext');
import cp from 'node:child_process';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const id='eu-eurobarometer-105-annex-mirror';
const source=['sources/files/','sources/local/'].map(p=>p+id+'.pdf').find(p=>fs.existsSync(p));
assert.ok(source);
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'08512c888e79b25920cb7da10e1ff930b21b778cfa23cd66d274ff4d5bb82b99');
const pages=cp.execFileSync(pdftotext,['-layout',source,'-'],{encoding:'utf8',maxBuffer:10_000_000}).split('\f');
const countries='BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE'.split(' ');
const tables=[];
for(let q=1;q<=18;q++){
  const question=q<=14?'QA6.'+q:'QA12.'+(q-14);
  const page=q<=14?67+2*q:124+2*(q-15),text=pages[page-1];
  assert.ok(text.includes(question));
  const rows={};
  for(const geo of ['EU27',...countries]){
    const matches=[...text.matchAll(new RegExp('^\\s*'+geo+'\\s+([^\\r\\n]+)','gm'))];
    assert.equal(matches.length,1,`${page}/${geo}`);
    const values=matches[0][1].trim().split(/\s+/).map(Number);
    assert.ok(values.every(Number.isFinite));
    assert.ok(values.length===3||values.length===6);
    const step=values.length/3,trust=values[0],distrust=values[step],unknown=values[2*step];
    assert.equal(trust+distrust+unknown,100,`${page}/${geo}`);
    rows[geo]={trust,distrust,unknown};
  }
  tables.push({question,pdfPage:page,printedPage:page-2,rows});
}
const mean=(geo,selected=tables.slice(0,14))=>selected.reduce((sum,t)=>sum+t.rows[geo].trust,0)/selected.length;
const countryMeans=countries.map(geo=>({geo,mean:mean(geo)})).sort((a,b)=>b.mean-a.mean||a.geo.localeCompare(b.geo,'en'));
const result={source:id,method:'Equal-weight mean of 14 rounded published QA6 trust percentages; descending rank; ties share rank. EU benchmark averages published EU27 item values, not country means.',slovenia:mean('SI'),eu:mean('EU27'),sloveniaRank:1+countryMeans.filter(x=>x.mean>mean('SI')).length,all18BelowEU:tables.every(t=>t.rows.SI.trust<t.rows.EU27.trust),countryMeans,tables,limits:'Descriptive custom index, not an official Eurobarometer index, causal estimate or significance test. QA12 items are checked separately but excluded from the index. IMD correlations are not included.'};
const imdId='imd-wcy-booklet-2026',imdSource='sources/local/'+imdId+'.pdf';
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(imdSource)).digest('hex'),'75c1af29dd7699148923bc325d2c9e40cb6bf38413315edbbb02e42cbc3e0de9');
const imdPages=cp.execFileSync(pdftotext,['-layout',imdSource,'-'],{encoding:'utf8',maxBuffer:20_000_000}).split('\f');
const ranks=new Map();
for(const p of [65,66])for(const m of imdPages[p].matchAll(/^\s*(\d{2})\s+(.+?)\s+(\d+\.\d{2})\b/gm))ranks.set(m[2].trim(),Number(m[1]));
assert.equal(ranks.size,70);
const labelSource='eurostat-digital-skills-primary';
const labelBytes=fs.readFileSync(['sources/files/','sources/local/'].map(p=>p+labelSource+'.json').find(p=>fs.existsSync(p)));
assert.equal(crypto.createHash('sha256').update(labelBytes).digest('hex'),'a3526f62533665f8d716b498e07d0d343dc399a74ca68ab74774a07932e50097');
const labels=JSON.parse(labelBytes).dimension.geo.category.label;
const aliases={CZ:'Czech Republic',SK:'Slovak Republic'};
const common=countries.filter(geo=>ranks.has(aliases[geo]??labels[geo]));
assert.equal(common.length,26);
assert.deepEqual(countries.filter(g=>!common.includes(g)),['MT']);
result.countryLabelSource=labelSource;
const ranked=values=>values.map(v=>1+values.filter(x=>x<v).length+(values.filter(x=>x===v).length-1)/2);
const pearson=(a,b)=>{const ma=a.reduce((s,x)=>s+x,0)/a.length,mb=b.reduce((s,x)=>s+x,0)/b.length;let n=0,da=0,db=0;for(let i=0;i<a.length;i++){n+=(a[i]-ma)*(b[i]-mb);da+=(a[i]-ma)**2;db+=(b[i]-mb)**2;}return n/Math.sqrt(da*db);};
assert.deepEqual(ranked([1,2,2,4]),[1,2.5,2.5,4]);
assert.equal(pearson([1,2,3],[3,2,1]),-1);
function correlations(sample){const r=sample.map(g=>ranks.get(aliases[g]??labels[g]));return {n:sample.length,countries:sample,values:tables.filter(t=>['QA6.3','QA6.4','QA6.10'].includes(t.question)).map(t=>({question:t.question,rho:pearson(ranked(sample.map(g=>t.rows[g].trust)),ranked(r))}))};}
result.imd={source:imdId,pdfPages:[66,67],missingEU:countries.filter(g=>!common.includes(g)),belgium:ranks.get('Belgium'),sloveniaEUrank:1+common.filter(g=>ranks.get(aliases[g]??labels[g])<ranks.get('Slovenia')).length,allAvailable:correlations(common),articleExclusion:correlations(common.filter(g=>g!=='BE'))};
const oecdId='oecd-trust-report-2026',oecdFile='sources/local/'+oecdId+'.pdf';
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(oecdFile)).digest('hex'),'6a477383c8b04bd3db47565765090fa39f8800be04658eecb729d02a0f72a7cf');
const op=cp.execFileSync(pdftotext,['-layout',oecdFile,'-'],{encoding:'utf8',maxBuffer:20_000_000}).split('\f');
const oecdRows=[];
for(const p of [42,43]){
 const lines=op[p].split('\n');
 // Both reference rows contain all paired institutional values; the final armed-force column is 2025 only.
 const reference=lines.find(l=>p===42?/^\s*Australia\s/.test(l):/^\s*Mexico\s/.test(l));
 const centres=[...reference.matchAll(/\d+%/g)].map(m=>m.index+m[0].length/2);
 assert.equal(centres.length,23);
 for(const line of lines){
  if(p===43&&/^\s*Brazil\s/.test(line))break; // Partner economies follow the OECD members.
  const name=line.match(/^\s*([A-Za-z ]+?)\s{2,}\d*%?/);
  if(!name||!/\d+%/.test(line)||name[1].trim().startsWith('OECD'))continue;
  const label=({Czech:'Czech Republic',Slovak:'Slovak Republic',United:'United Kingdom'})[name[1].trim()]??name[1].trim();
  const values=Array(23).fill(null);
  for(const m of line.matchAll(/\d+%/g)){
   const centre=m.index+m[0].length/2;
   const distances=centres.map(c=>Math.abs(c-centre));
   const col=distances.indexOf(Math.min(...distances));
   assert.ok(distances[col]<3,`${label}: unmatched table column`);
   assert.equal(values[col],null);values[col]=parseInt(m[0],10);
  }
  oecdRows.push({country:label,government:values[1],police:values[11],courts:values[17],pdfPage:p+1});
 }
}
assert.equal(oecdRows.length,34);
const oecdAvailable=oecdRows.filter(r=>r.government!==null&&r.police!==null&&r.courts!==null);
assert.equal(oecdAvailable.length,33);
assert.deepEqual(oecdRows.filter(r=>!oecdAvailable.includes(r)).map(r=>r.country),['Czech Republic']);
const imdName=name=>name==='Korea'?'Korea Rep.':name;
assert.deepEqual(oecdAvailable.filter(r=>!ranks.has(imdName(r.country))).map(r=>r.country),['Costa Rica']);
const oecdCommon=oecdAvailable.filter(r=>ranks.has(imdName(r.country)));
assert.equal(oecdCommon.length,32);
const oecdCorrelation=sample=>['government','police','courts'].map(key=>({institution:key,rho:pearson(ranked(sample.map(r=>r[key])),ranked(sample.map(r=>ranks.get(imdName(r.country)))))}));
result.oecd={source:oecdId,n:oecdCommon.length,excluded:['Czech Republic: no 2025 trust observations','Costa Rica: absent from IMD table'],rows:oecdCommon,correlations:oecdCorrelation(oecdCommon),withoutBelgium:{n:oecdCommon.length-1,correlations:oecdCorrelation(oecdCommon.filter(r=>r.country!=='Belgium'))}};
result.limits='Descriptive custom index and Spearman correlations of rounded trust shares with IMD ranks, using mean ranks for ties. No causal inference or significance test. QA12 excluded from the composite index. The Belgium-excluded calculation is a sensitivity check of the article, not the preferred sample. OECD uses its separate 2025 question; it is not pooled with Eurobarometer.';
fs.mkdirSync('data/local',{recursive:true});fs.writeFileSync('data/local/trust-index-check.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({slovenia:result.slovenia,eu:result.eu,sloveniaRank:result.sloveniaRank,all18BelowEU:result.all18BelowEU,imd:result.imd,oecd:{n:result.oecd.n,correlations:result.oecd.correlations}}));

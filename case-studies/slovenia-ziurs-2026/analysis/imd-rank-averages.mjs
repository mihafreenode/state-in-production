// Reproduce descriptive rank means; Node 24.19.0, Poppler 26.09.0-0.
import fs from 'node:fs';
import { requirePoppler } from '../../../tools/lib-env.mjs';
const pdftotext=requirePoppler('pdftotext');
import cp from 'node:child_process';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const source='imd-wcy-slovenia-extended-2026';
const file=`sources/local/${source}.pdf`;
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'),'d82a9cb9f557039b1b5939fa48ece833f05a814c5e60feea644fb7d11523ce06');
const pages=cp.execFileSync(pdftotext,['-layout',file,'-'],{encoding:'utf8'}).split('\f');
const rows=[];
for(let p=5;p<23;p++)for(const line of pages[p].split('\n')){
 const m=line.match(/^\s*(\d\.\d\.\d+)\s+((?:\[[^\]]+\]\s*)*)(.*?)\s{2,}(.*?)\s*$/);
 if(!m)continue;
 const cells=m[4].trim().split(/\s+/);
 assert.ok([1,2,3,4].includes(cells.length));
 const rank=cells.length===4?m[4].match(/(?:^|\s)(\d{1,2})\s+(20\d\d)\s*$/):null;
 if(cells.length===4)assert.ok(rank,`${m[1]}: invalid rank/year columns`);
 rows.push({id:m[1],type:m[2].includes('[S]')?'survey':m[2].includes('[B]')?'background':'hard',label:m[3],rank:rank?Number(rank[1]):null,pdfPage:p+1});
}
assert.equal(rows.length,342);assert.equal(new Set(rows.map(r=>r.id)).size,342);
assert.ok(rows.filter(r=>r.rank!==null).every(r=>r.rank>=1&&r.rank<=70));
assert.deepEqual(rows.filter(r=>r.rank===null).map(r=>r.id),['1.1.00','1.1.12','1.2.16','1.2.22','1.4.05','2.5.07','2.5.08','3.2.09','4.1.08','4.4.10']);
const mean=rs=>{const selected=rs.filter(r=>r.rank!==null);return {n:selected.length,mean:selected.reduce((s,r)=>s+r.rank,0)/selected.length};};
const summary={allNonSurvey:mean(rows.filter(r=>r.type!=='survey')),hardExcludingBackground:mean(rows.filter(r=>r.type==='hard')),survey:mean(rows.filter(r=>r.type==='survey')),institutionalHard:mean(rows.filter(r=>r.id.startsWith('2.3.')&&r.type==='hard')),institutionalNonSurvey:mean(rows.filter(r=>r.id.startsWith('2.3.')&&r.type!=='survey')),institutionalSurvey:mean(rows.filter(r=>r.id.startsWith('2.3.')&&r.type==='survey'))};
fs.writeFileSync('data/local/imd-rank-averages.json',JSON.stringify({source,summary,rows,limits:'Unweighted means of available ranks; background inclusion is shown separately. Not IMD aggregate scores, equal coverage measurements, or measures of formal law versus implementation.'},null,2)+'\n');
console.log(JSON.stringify(summary,null,2));

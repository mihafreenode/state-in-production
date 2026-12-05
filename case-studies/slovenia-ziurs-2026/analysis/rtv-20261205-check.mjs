/** Risk: quotations or illustrative arithmetic drift while reviewing updated news.
 * Offline check of captured bytes and the 5 December commentary increment.
 * Node version recorded in data/derived/tool-versions.txt. Full text stays local.
 */
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {parseCsv,locate} from '../../../tools/lib-env.mjs';
const manifest=parseCsv(readFileSync('sources/manifest.csv','utf8'));
const rows=parseCsv(readFileSync('evidence/commentary-claims.csv','utf8')).filter(r=>/^news-rtv-\d+-20261205$/.test(r.source_id));
assert.ok(rows.length>0,'Missing review rows');
function plain(s){return s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/\s+/g,' ').trim();}
const seen=new Set(),texts=new Map();
for(const r of rows){
 if(!texts.has(r.source_id)){const m=manifest.find(s=>s.id===r.source_id);assert.ok(m);const b=readFileSync(locate(m.path));assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);texts.set(r.source_id,plain(b.toString('utf8')));}
 assert.ok(r.quote.trim().split(/\s+/).length<=15,`${r.source_id}: quotation too long`);
 assert.ok(texts.get(r.source_id).includes(plain(r.quote)),`${r.source_id}: quote absent: ${r.quote}`);
 const key=r.source_id+'|'+r.locator;assert.ok(!seen.has(key),`Duplicate locator ${key}`);seen.add(key);
}
// Published DVK counts are cited in timeline.md VOTE-EARLY-01/03/04.
for(const[id,values]of[['dvk-early-voting-day2-20261203',['45.145','21.277','28.710','9.308','13.125']]]){
 const m=manifest.find(s=>s.id===id),b=readFileSync(locate(m.path));assert.equal(createHash('sha256').update(b).digest('hex'),m.sha256);for(const v of values)assert.ok(plain(b.toString()).includes(v));
}
assert.ok(45145<21277+28710);assert.ok(45145>9308+13125);
// Bratusek's conditional illustration, article 802178: fixed pension base and rates.
assert.equal(1500*0.635,952.5);assert.equal(1500*0.725,1087.5);
assert.equal(Math.trunc(1500*0.635),952);assert.equal(Math.trunc(1500*0.725),1087);
const totals={};for(const r of rows)totals[r.verdict]=(totals[r.verdict]??0)+1;
console.log(JSON.stringify({rows:rows.length,sources:texts.size,verdicts:totals,quotes:'exact, at most 15 words',arithmetic:'passed'}));

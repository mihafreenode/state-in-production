import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {requirePoppler} from '../../../tools/lib-env.mjs';
const source='sources/local/gov-msp-housing-needs-202507.pdf';
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(source)).digest('hex'),'15a8ae00e465db42e9347296f10eaac6c5e3a2a95137b66ab3c2a8e63c377c03');
// Extract only the required pages offline from the immutable capture.
const pdfTool=requirePoppler('pdftotext');
fs.mkdirSync('data/local',{recursive:true});
function page(n){const text=execFileSync(pdfTool,['-enc','UTF-8','-layout','-f',String(n),'-l',String(n),source,'-'],{encoding:'utf8'});fs.writeFileSync('data/local/housing-needs-check-page-'+n+'.txt',text);return text;}
function regionalRows(text){const rows=text.split(/\r?\n/).filter(l=>/^\s*(?:Gorenjska|Goriška|Jugovzhodna Slovenija|Koroška|Obalno-kraška|Osrednjeslovenska|Podravska|Pomurska|Posavska|Primorsko-notranjska|Savinjska|Zasavska)\s+\d/.test(l)).map(l=>(l.match(/-?\d[\d.]*(?:,\d+)?/g)||[]).map(x=>Number(x.replaceAll('.','').replace(',','.'))));assert.equal(rows.length,12);return rows;}
const stockRows=regionalRows(page(35)),gapRows=regionalRows(page(41)),populationRows=regionalRows(page(43));
assert.ok(stockRows.every(r=>r.length===4));assert.ok(gapRows.every(r=>r.length===4));assert.ok(populationRows.every(r=>r.length===3));
const existing=stockRows.map(r=>r[0]),needs=stockRows.map(r=>r[1]),plans=gapRows.map(r=>r[1]),gaps=gapRows.map(r=>-r[2]),pop=populationRows.map(r=>r[0]);
const sum=a=>a.reduce((x,y)=>x+y,0);
assert.equal(sum(existing),30650);assert.equal(sum(needs),20407);assert.equal(sum(plans),9018);assert.equal(sum(gaps),11389);assert.equal(sum(pop),2061973);
needs.forEach((v,i)=>assert.equal(v-plans[i],gaps[i]));
assert.equal(sum(existing)+sum(needs),51057);
const diagnostic={source:'gov-msp-housing-needs-202507',checks:'Five column sums, twelve regional gaps, combined stock-plus-need total',totals:{existing:sum(existing),needs:sum(needs),plans:sum(plans),conditionalUncovered:sum(gaps)},rateCheck:{locator:'PDF p43 table3.2 total; numerator p41',displayedPopulation:sum(pop),needPer1000:-sum(needs)/sum(pop)*1000,printedNeedPer1000:-9.95,conditionalGapPer1000:-sum(gaps)/sum(pop)*1000,printedGapPer1000:-5.52},responseRate:{locator:'PDF p6',ratio:195/212*100,printed:91.98},limits:'No correction of survey observations, municipal deduplication, population or rates; diagnostic using displayed aggregates only. Plans are not delivered homes.'};
assert.notEqual(Number(diagnostic.rateCheck.needPer1000.toFixed(2)),-9.95);
fs.writeFileSync('data/local/housing-needs-check.json',JSON.stringify(diagnostic,null,2)+'\n');
console.log('PASS: source hash; 18 aggregate/gap assertions; diagnosed total rate mismatch.');

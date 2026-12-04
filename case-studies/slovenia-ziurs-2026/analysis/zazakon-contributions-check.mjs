/** Reproduce contribution comparisons from captured FURS inputs, offline.
 * Risk: an arithmetically correct subtraction can hide unverified bases or cent rounding.
 * FURS guide p13/17 checked against page images; full sources and output remain local.
 * Hypothetical 45%-monthly base is NOT a resolution of Q-145A or an official FURS forecast.
 */
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {readXlsx} from '../../../tools/xlsx.mjs';
function source(path,hash){const b=readFileSync(path);assert.equal(createHash('sha256').update(b).digest('hex'),hash);return b;}
const sz=readXlsx(source('sources/local/furs-sz-2026-11.xlsx','291b35982c8a27991932ba702652b8c8eeab6407c2ff0e6612b81099044ad41a')).get('List1');
const kd=readXlsx(source('sources/local/furs-kd-2026-11.xlsx','5207fa67f1f384fe4ddc5ee09773405f256f4aba30a2acbee45740f1c4d8cc7c')).get('2026');
source('sources/local/furs-beginners-2026-03.pdf','0bd262905d1998f133dca57ba7dd4aa711c7ab793879a7840f081bfd459150f7');
const wageHtml=source('sources/local/gov-minimum-wage-2026.html','e02cbe600b913b476188091299e459e90d8065039e17834cd8b0c5841376c8a1').toString('utf8');
const wage=Number(wageHtml.match(/<aside><strong>([0-9.,]+) evra<\/strong><br>minimalna plača za leto 2026/)[1].replace('.','').replace(',','.'));
const round=n=>Math.round((n+Number.EPSILON)*100)/100;
const base=Number(sz[3][4]),total=Number(sz[22][4]),piz=Number(sz[7][4]),ozp=Number(sz[9][4]);
const retainedPiz=round(piz*.5),currentBeginner=round(total-piz+retainedPiz);
// Page13 explicitly supplies February values and the March OZP increment.
const guideCheck=round(463.60+ozp-37.17);
assert.equal(currentBeginner,guideCheck);
const rates=[6,7,9,11,12,14,16,17,19,20].map(row=>({row,rate:Number(sz[row-1][1])}));
const hypotheticalBase=round(wage*.45);
const parts=rates.map(x=>({...x,amount:round(hypotheticalBase*x.rate)}));
const hypotheticalTotal=round(parts.reduce((s,x)=>s+x.amount,ozp));
const hypotheticalPiz=round(parts[0].amount+parts[1].amount);
const hypotheticalRetained=round(hypotheticalPiz*.5);
const hypotheticalBeginner=round(hypotheticalTotal-hypotheticalPiz+hypotheticalRetained);
const flatTotal=round(hypotheticalBase*rates.reduce((s,x)=>s+x.rate,0)+ozp);
const out={sources:['furs-sz-2026-11','furs-kd-2026-11','furs-beginners-2026-03','gov-minimum-wage-2026'],
  wage,annualThreshold:round(wage*12),base,total,piz,ozp,retainedPiz,currentBeginner,guideCheck,
  hypotheticalBase,parts,hypotheticalTotal,hypotheticalPiz,hypotheticalRetained,hypotheticalBeginner,flatTotal,
  hypotheticalMonthlySaving:round(currentBeginner-hypotheticalBeginner),
  farmerSpecificBases:{previous:[Number(kd[4][5]),Number(kd[8][5])],current:[Number(kd[4][6]),Number(kd[8][6])]},
  limit:'Scenario only: monthly interpretation of 145.a unresolved; no assurance that startup relief combines with this base. Farmer workbook covers only article407 category.'};
assert.equal(total,651.04);assert.equal(currentBeginner,465.79);assert.equal(hypotheticalBeginner,226.25);
writeFileSync('data/local/zazakon-contributions-check.json',JSON.stringify(out,null,2)+'\n');
console.log('FURS baseline and conditional component-rounding comparisons reproduced; Q-145A remains open.');

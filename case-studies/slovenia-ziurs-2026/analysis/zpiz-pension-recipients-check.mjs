/** March 2026 ZPIZ recipient snapshot: count reconciliation, not a fiscal forecast.
 * Run from case directory. Read-only cached workbook values; no formulas/macros run.
 * Full source and derived details stay private. Node version: tool-versions.txt.
 */
import{readFileSync,writeFileSync}from'node:fs';import{createHash}from'node:crypto';import assert from'node:assert/strict';
import{readXlsx,unzip}from'../../../tools/xlsx.mjs';
const member='2_7_1 Podatki uživalcev dela starostne pokojnine_marec2026.xlsx';
// The workbook is read from the captured archive itself, so a fresh clone with --fetch-missing can rerun this
// (independent review v8, Fable N11; before, it read a manually unpacked copy in data/local/).
const archive=readFileSync('sources/local/zpiz-council-20260507-bundle.zip');
assert.equal(createHash('sha256').update(archive).digest('hex'),'a7115162eee3d5928fb5957fa84f71b55ae14e19aa55242fa53d4504d671344f');
const bytes=unzip(archive).get(member)(),sha=createHash('sha256').update(bytes).digest('hex');
assert.equal(sha,'b9ecc4e0edd3c3cc9081edea1c632cc8d9e4b7631b66037462b21fc67c7a7984');
const w=readXlsx(bytes);assert.equal(w.size,6);
const c=w.get('ŠTEVILO PO SEKTORJU'),pay=w.get('ZNESKI PO SEKTORJU'),sex=w.get('ŠTEVILO PO SPOLU'),age=w.get('ŠTEVILO PO STAROSTI'),basis=w.get('ŠTEVILO PO ZAV.PODL.'),activity=w.get('ŠTEVILO PO DEJAVNOSTI');
const n=(s,r,col)=>Number(s[r-1][col-1]??0),sum=(s,lo,hi,col)=>s.slice(lo-1,hi).reduce((a,r)=>a+Number(r[col-1]??0),0);
let assertions=0;const eq=(a,b)=>{assert.equal(a,b);assertions++;};
for(let r=4;r<=8;r++)eq(n(c,r,2)+n(c,r,4),n(c,r,6));
for(const col of[2,4,6]){eq(sum(c,4,7,col),n(c,8,col));eq(n(c,8,col),n(c,20,col));eq(n(c,8,col),n(basis,11,col));eq(sum(basis,5,10,col),n(basis,11,col));}
for(const col of[2,3,4])eq(sum(activity,3,84,col),n(activity,85,col));
// The three activities named in ZPIZ-MAR-ACTIVITY (rows 3 to 5) are the three largest of rows 3 to 84 (review v8, Fable N11).
{const tot=activity.slice(2,84).map(r=>Number(r[3]??0)).sort((x,y)=>y-x);assert.equal([3,4,5].map(r=>n(activity,r,4)).sort((x,y)=>y-x).join(),tot.slice(0,3).join());}
eq(n(sex,3,4),n(c,8,2));eq(n(sex,6,4),n(c,8,4));eq(n(sex,9,4),n(c,8,6));
eq(n(sex,9,2)+n(sex,9,3),n(c,8,6));
const total=n(c,8,6),types=c.slice(3,7).map((r,i)=>({row:i+4,label:r[0],count:Number(r[5]),share:Number(r[5])/total*100}));
const sectors=[{name:'public',count:n(c,8,2),col:2,meanCol:2,sexRow:3},{name:'private',count:n(c,8,4),col:4,meanCol:3,sexRow:6}].map(s=>{
 const count40=n(c,4,s.col)+n(c,5,s.col),count20=n(c,6,s.col)+n(c,7,s.col);
 const gross=n(pay,4,s.meanCol),net=n(pay,7,s.meanCol),groupGross=(count40*n(pay,5,s.meanCol)+count20*n(pay,6,s.meanCol))/s.count,groupNet=(count40*n(pay,8,s.meanCol)+count20*n(pay,9,s.meanCol))/s.count;
 return{name:s.name,count:s.count,share:s.count/total*100,count40,count20,grossMean:gross,netMean:net,groupWeightedGross:groupGross,groupWeightedNet:groupNet,grossMeanResidual:groupGross-gross,netMeanResidual:groupNet-net,men:n(sex,s.sexRow,2),women:n(sex,s.sexRow,3),averageAge:n(age,s.sexRow,4)};
});
const weightedGross=sectors.reduce((a,s)=>a+s.count*s.grossMean,0)/total,weightedNet=sectors.reduce((a,s)=>a+s.count*s.netMean,0)/total;
const out={source:'zpiz-council-20260507-bundle',member,sha,assertions,total,types,sectors,sex:{men:n(sex,9,2),women:n(sex,9,3)},averageAge:n(age,9,4),weightedGross,weightedNet,topActivities:activity.slice(2,5).map((r,i)=>({row:i+3,name:r[0],public:Number(r[1]),private:Number(r[2]),total:Number(r[3])})),basisRows:basis.slice(4,10).map((r,i)=>({row:i+5,name:r[0],total:Number(r[5])})),limits:['March2026 snapshot; not annual financial-plan amounts.','Sector/type payment means do not exactly reconcile under displayed recipient counts; denominator and timing unknown.','Proportional 40/20payment cases differ from the distinct partial-pension population in responsep2.','No inference of240million forecast or full-pension amounts from averaged partial benefits.']};
writeFileSync('data/local/zpiz-pension-recipients-check.json',JSON.stringify(out,null,2)+'\n');
console.log(`${assertions} count reconciliations passed; ${total} March recipients. Mean reconciliation residuals preserved, not repaired.`);

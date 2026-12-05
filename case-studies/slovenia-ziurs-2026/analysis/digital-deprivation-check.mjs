// Offline primary-data check; Node 24.19.0. No estimates of sampling uncertainty.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
function load(id,hash){const p=['sources/files/','sources/local/'].map(x=>x+id+'.json').find(x=>fs.existsSync(x));assert.ok(p,id);const b=fs.readFileSync(p);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);return JSON.parse(b);}
const digital=load('eurostat-digital-skills-primary','a3526f62533665f8d716b498e07d0d343dc399a74ca68ab74774a07932e50097');
const deprivation=load('eurostat-deprivation-2025-primary','1fc736afa3e225a1e655b250def65aa0027dd210d4e2c4a8a6c456a0c8ddb41c');
const history=load('eurostat-deprivation-history-primary','8afa09b5f68c0180a19c3dc624f556abb57d75ba8327a3c3f92aac2a4793dfbf');
const ict=load('eurostat-ict-specialists-primary','df2ab56e70aecfad38fd398a24127b73e07e56b3215a5f1e7025dd977912ece9');
const eu='BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE'.split(' ');
function cell(d,s){let i=0;for(let n=0;n<d.id.length;n++){const k=d.id[n],v=s[k];const pos=d.dimension[k].category.index[v];assert.ok(Number.isInteger(pos),k+':'+v);i=i*d.size[n]+pos;}return {value:d.value[i]??null,status:d.status?.[i]??null,index:i};}
function comparison(d,s,descending){const rows=eu.map(geo=>({geo,...cell(d,{...s,geo})}));const valid=rows.filter(x=>x.value!==null);assert.equal(valid.length,27);valid.sort((a,b)=>(descending?b.value-a.value:a.value-b.value)||a.geo.localeCompare(b.geo,'en'));const si=valid.find(x=>x.geo==='SI');return {selection:s,slovenia:si,eu:cell(d,{...s,geo:'EU27_2020'}),rank:1+valid.filter(x=>descending?x.value>si.value:x.value<si.value).length,ordered:valid};}
const result={sources:['eurostat-digital-skills-primary','eurostat-deprivation-2025-primary'],digitalUpdated:digital.updated,deprivationUpdated:deprivation.updated,digital:[],deprivation:[],limits:'Point-estimate ranks, ties share rank. Current capture vintage, not the articles download. No causal inference or significance test. All EU27 values required.'};
for(const indic_is of ['I_DSK2_BAB','I_DSK2_AB'])for(const time of ['2023','2025'])result.digital.push(comparison(digital,{freq:'A',ind_type:'IND_TOTAL',unit:'PC_IND',indic_is,time},true));
for(const age of ['TOTAL','Y_LT18','Y18-64','Y_GE65','Y65-74','Y_GE75'])result.deprivation.push(comparison(deprivation,{freq:'A',sex:'T',unit:'PC',age,time:'2025'},false));
result.history=Object.keys(history.dimension.time.category.index).map(time=>comparison(history,{freq:'A',sex:'T',unit:'PC',age:'TOTAL',time},false));
result.ict=Object.keys(ict.dimension.time.category.index).map(time=>comparison(ict,{freq:'A',unit:'PC_EMP',time},true));
result.sources.push('eurostat-deprivation-history-primary','eurostat-ict-specialists-primary');
fs.mkdirSync('data/derived',{recursive:true});fs.writeFileSync('data/derived/digital-deprivation-check.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({...result,history:result.history.map(({ordered,...r})=>r),ict:result.ict.map(({ordered,...r})=>r),digital:result.digital.map(({ordered,...r})=>r),deprivation:result.deprivation.map(({ordered,...r})=>r)},null,2));

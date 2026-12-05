// Reproduce country comparisons without confusing attainment with employment rates.
import fs from 'node:fs';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const id='eurostat-migrant-attainment-2025';
const file=['sources/files/','sources/local/'].map(p=>p+id+'.json').find(p=>fs.existsSync(p));
assert.ok(file);
const bytes=fs.readFileSync(file);
assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),'7a3032a3798e46b3647892141712a5ff9a2b516fd990dffb87f620074c6328de');
const d=JSON.parse(bytes);
assert.match(d.label,/educational attainment level and country of birth/);
function cell(geo,birth){
  const selection={freq:'A',unit:'PC',sex:'T',isced11:'ED5-8',c_birth:birth,age:'Y25-64',geo,time:'2025'};
  let index=0;
  for(let n=0;n<d.id.length;n++){
    const position=d.dimension[d.id[n]].category.index[selection[d.id[n]]];
    assert.ok(Number.isInteger(position));index=index*d.size[n]+position;
  }
  return {value:d.value[index]??null,status:d.status?.[index]??null,index};
}
// EU membership defines the requested comparison, not the report's selected sample.
const countries='BE BG CZ DK DE EE IE EL ES FR HR IT CY LV LT LU HU MT NL AT PL PT RO SI SK FI SE'.split(' ');
const rows=countries.map(geo=>{
  const native=cell(geo,'NAT'),nonEU=cell(geo,'NEU27_2020_FOR');
  return {geo,native,nonEU,gapPP:native.value===null||nonEU.value===null?null:Number((nonEU.value-native.value).toFixed(1))};
});
const valid=rows.filter(r=>r.gapPP!==null).sort((a,b)=>a.gapPP-b.gapPP||a.geo.localeCompare(b.geo,'en'));
const slovenia=rows.find(r=>r.geo==='SI');
assert.equal(slovenia.native.value,38.6);assert.equal(slovenia.nonEU.value,13.5);assert.equal(slovenia.gapPP,-25.1);
const result={source:id,updated:d.updated,selection:{year:2025,age:'Y25-64',sex:'T',education:'ED5-8',unit:'PC'},slovenia,sloveniaEUBorn:cell('SI','EU27_2020_FOR'),available:valid.length,missing:rows.filter(r=>r.gapPP===null).map(r=>r.geo),ordered:valid,flags:d.extension.status,limits:'Current captured vintage, not the April download used by the report. Point estimates only; missing and low-reliability observations retained explicitly; no significance test or migration-flow inference.'};
fs.mkdirSync('data/local',{recursive:true});
fs.writeFileSync('data/local/migrant-attainment-check.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result));

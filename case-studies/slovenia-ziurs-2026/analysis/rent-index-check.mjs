/** Offline SURS actual-rent CPI extraction and period checks.
 * Risk addressed: confusing year-average growth with December-to-December growth,
 * or presenting incomplete 2026 as a full year. This is not a tax-effect estimate.
 * Run from the case directory. Derived data: SURS; calculations by this project.
 */
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {readPx} from '../../../tools/px.mjs';

const sourceId='surs-rent-cpi-0400608s-20261204';
const bytes=readFileSync(`sources/files/${sourceId}.px`);
const sha256=createHash('sha256').update(bytes).digest('hex');
assert.equal(sha256,'9b8a9a7af923243c3acff6876abca3e5f8c4cf24337601ce2bd1df022bc0257c');
const table=readPx(bytes), text=new TextDecoder('windows-1250').decode(bytes);
assert.equal(table.matrix,'0400608S');
// readPx selects VALUES labels; map the source's CODES to those labels explicitly.
function label(dimension,code){
  const raw=text.split(`CODES("${dimension}")=`)[1]?.split(';')[0];
  assert.ok(raw,`Missing codes: ${dimension}`);
  const codes=[...raw.matchAll(/"([^"]*)"/g)].map(m=>m[1]);
  const dim=table.dims.find(d=>d.name===dimension);
  assert.equal(codes.length,dim.values.length);
  const index=codes.indexOf(code); assert.ok(index>=0,`Missing code: ${code}`);
  return dim.values[index];
}
const category=label('ŽIVLJENJSKA POTREBŠČINA','041');
assert.equal(category,'04.1 Dejanske najemnine za stanovanje');
const measures=Object.fromEntries(['33','2','6'].map(c=>[c,label('MERITVE',c)]));
const available=table.dims.find(d=>d.name==='MESEC').values;
const month=(year,n)=>`${year}M${String(n).padStart(2,'0')}`;
function value(time,measure='33'){
  const n=table.get({'ŽIVLJENJSKA POTREBŠČINA':category,MESEC:time,MERITVE:measures[measure]});
  assert.ok(Number.isFinite(n)&&n>0,`Missing/nonpositive ${time}/${measure}`); return n;
}
const mean=values=>values.reduce((a,b)=>a+b,0)/values.length;
const growth=(a,b)=>(a/b-1)*100;
const round=n=>Number(n.toFixed(6));
const periods=[];
for(let year=2021;year<=2026;year++){
  const months=available.filter(m=>m.startsWith(`${year}M`));
  assert.equal(months[0],month(year,1));
  assert.deepEqual(months,Array.from({length:months.length},(_,i)=>month(year,i+1)));
  if(year<2026)assert.equal(months.length,12);
  const average=mean(months.map(m=>value(m)));
  const previous=mean(months.map(m=>value(m.replace(String(year),String(year-1)))));
  const end=months.at(-1),previousEnd=end.replace(String(year),String(year-1));
  periods.push({year,period:months.length===12?'full_year':'partial_year',months:months.length,
    first_month:months[0],last_month:end,mean_index_2025_100:round(average),
    same_months_previous_year_mean_index:round(previous),
    mean_growth_percent:round(growth(average,previous)),
    published_mean_growth_percent:round(value(end,'6')-100),
    last_month_annual_growth_percent:round(growth(value(end),value(previousEnd))),
    published_last_month_annual_growth_percent:round(value(end,'2')-100)});
}
const y2022=periods.find(p=>p.year===2022);
// Independent published-rate checks permit differences from rounded index inputs.
for(const p of periods){
  assert.ok(Math.abs(p.mean_growth_percent-p.published_mean_growth_percent)<0.1);
  assert.ok(Math.abs(p.last_month_annual_growth_percent-p.published_last_month_annual_growth_percent)<0.1);
}
const monthly=available.filter(m=>m>='2021M01'&&m<='2026M12').map(m=>({month:m,index_2025_100:value(m)}));
// Separate endpoint check for the campaign's 2015–2023 rent-growth claim.
const annualMean=year=>mean(Array.from({length:12},(_,i)=>value(month(year,i+1))));
const historicalEndpointCheck={start_year:2015,end_year:2023,
  start_year_mean_index:round(annualMean(2015)),end_year_mean_index:round(annualMean(2023)),
  annual_mean_growth_percent:round(growth(annualMean(2023),annualMean(2015))),
  december_to_december_growth_percent:round(growth(value('2023M12'),value('2015M12'))),
  limit:'Endpoint alternatives for the rent component only; no tourist-bed or housing-price calculation.'};
const out={source_id:sourceId,source_sha256:sha256,publisher:'Statistični urad Republike Slovenije (SURS)',
  derivation:'Own calculations from captured SURS data',runtime:process.version,matrix:table.matrix,
  category_code:'041',category,measure_code:'33',measure:measures['33'],
  methodology_reference:'surs-cpi-methodology-2026 pp6–8 (page images checked)',
  limits:['CPI actual-rent component, not a rent level in euros or a pure private asking-rent series.',
    'No causal estimate of the 2022 tax cut; no inference that all rental contracts changed alike.',
    'Historical series uses the captured ECOICOP version 2 release; no splicing with the archived classification.',
    '2026 is incomplete; its mean growth compares the same available months of 2025.',
    'Ratios of rounded index levels can differ from directly published growth rates.'],
  periods,historical_2015_2023:historicalEndpointCheck,check_2022:{published_december_to_december_percent:y2022.published_last_month_annual_growth_percent,
    published_annual_average_percent:y2022.published_mean_growth_percent},monthly};
writeFileSync('data/derived/rent-index-check.json',JSON.stringify(out,null,2)+'\n');
const keys=Object.keys(periods[0]);
writeFileSync('data/derived/rent-index-periods.csv',keys.join(',')+'\n'+periods.map(p=>keys.map(k=>p[k]).join(',')).join('\n')+'\n');
console.log(JSON.stringify({periods,check_2022:out.check_2022},null,2));

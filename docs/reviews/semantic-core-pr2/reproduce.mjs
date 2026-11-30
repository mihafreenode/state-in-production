// Independent PR #2 adversarial probes. No writes to the inspected checkout.
// Usage: node reproduce.mjs <candidate-checkout> <output-dir> [--summary]
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
const root=path.resolve(process.argv[2]),out=path.resolve(process.argv[3]);
mkdirSync(out,{recursive:true});
register(pathToFileURL(path.join(root,'tools/ts-resolve-hook.mjs')));
const I=await import(pathToFileURL(path.join(root,'src/inquiry/index.ts')));
const P=await import(pathToFileURL(path.join(root,'src/presentation/index.ts')));
const hash=s=>createHash('sha256').update(s).digest('hex');
const provenance=(id,method='OBSERVED')=>({source:`target/Record/${id}`,method,capturedAt:'2026-11-30T10:00:00Z'});
const results=[];
function fixture(canonical,presentation,kinds=[]) {
 return {language:{canonical,presentation},question:'What does the recorded model support?',parties:{TARGET:['target']},model:{
 concepts:[{id:'Box',name:canonical==='sl'?'Škatla':'Box',kind:'ENTITY'},{id:'Item',name:canonical==='sl'?'Predmet':'Item',kind:'ENTITY'}],
 propositions:[{id:'P',kind:'STATEMENT',statement:canonical==='sl'?'Škatla vsebuje predmete.':'The box contains items.',about:['Box']}],
 evidence:kinds.map((kind,n)=>({id:`E${n}`,kind:kind==='NAME_SEARCH'?'SEARCH':kind,anchor:`target/Record/${n}`,provenance:provenance(n),...(kind==='SEARCH'||kind==='NAME_SEARCH'?{enumeration:{set:'bounded synthetic records',by:kind==='NAME_SEARCH'?'NAME':'TEXT'}}:{})})),
 bearings:kinds.map((_,n)=>({proposition:'P',evidence:`E${n}`,stance:'SUPPORTS'}))},scopes:{P:'TARGET'},answer:[]};
}
const decode=s=>s.replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&');
function strings(value) {return typeof value==='string'?[value]:Array.isArray(value)?value.flatMap(strings):value&&typeof value==='object'?Object.values(value).flatMap(strings):[];}
function probe(name,input,{reject=false,standing,qualification,wording,save=false}={}) {
 let built;
 try {built=I.buildInquiry(input);} catch(e) {results.push({name,valid:false,expectedRejection:reject,pass:reject,error:e.message});return;}
 const row={name,valid:true,expectedRejection:reject,pass:!reject};
 try {
  const ground=I.groundingOf(built,'P'),doc=I.inquiryDocument(built),md=P.deliverMarkdown(doc),html=P.deliverHtml(doc);
  row.standing=ground.standing.summary;row.settled=ground.standing.settled;row.grounding=ground.grounding;
  row.sections=Object.fromEntries(['understanding','answer','trace'].map(id=>[id,strings(doc.sections.find(s=>s.id===id)).filter(s=>s.includes('instance')||s.includes('primer')||s.includes('inferred')||s.includes('Izpeljano')||s.includes('Qualification:')||s.includes('Opredelitev:')||s.includes('sporna')||s.includes('disputed'))]));
  const checks={standing:standing===undefined||ground.standing.summary===standing,settled:ground.standing.settled===Boolean(input.model.acceptances?.length),repeat:md===P.deliverMarkdown(I.inquiryDocument(I.buildInquiry(input)))&&html===P.deliverHtml(I.inquiryDocument(I.buildInquiry(input)))};
  if(qualification) for(const id of ['answer','trace']) {
   const section=doc.sections.find(s=>s.id===id);
   checks[`${id}Qualification`]=strings(section).some(s=>s.includes(qualification));
   if(/recorded evidence|zabeleženih dokazov/.test(qualification)) checks[`${id}NoInventedSearch`]=!strings(section).some(s=>/bounded search|omejenega pregleda/.test(s));
  }
  const wordings=Array.isArray(wording)?wording:[wording];
  if(wording) for(const id of ['understanding','answer','trace']) checks[`${id}Wording`]=wordings.every(w=>strings(doc.sections.find(s=>s.id===id)).some(s=>s.includes(w)));
  if(wording) {checks.markdownWording=wordings.every(w=>decode(md).includes(w));checks.htmlWording=wordings.every(w=>decode(html).includes(w));}
  if(qualification) {checks.markdownQualification=decode(md).includes(qualification);checks.htmlQualification=decode(html).includes(qualification);}
  row.checks=checks;row.pass&&=Object.values(checks).every(Boolean);
  row.markdownSha256=hash(md);row.htmlSha256=hash(html);
  if(save||!row.pass) {const stem=name.replace(/[^a-zA-Z0-9-]/g,'_');writeFileSync(path.join(out,stem+'.json'),JSON.stringify(input,null,2)+'\n');writeFileSync(path.join(out,stem+'.md'),md);writeFileSync(path.join(out,stem+'.html'),html);row.artifact=stem;}
 } catch(e) {row.pass=false;row.renderError=e.message;}
 results.push(row);
}
const cases=[
 {name:'implementation',kinds:['IMPLEMENTATION'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'schema',kinds:['SCHEMA'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'contract',kinds:['CONTRACT'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'search',kinds:['SEARCH'],standing:'INFERRED',q:'INFERRED_FROM_SEARCH'},
 {name:'search-implementation',kinds:['SEARCH','IMPLEMENTATION'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'search-schema-testimony',kinds:['SEARCH','SCHEMA','TESTIMONY'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'search-contract-naming',kinds:['SEARCH','CONTRACT','NAMING'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'implementation-name-search',kinds:['IMPLEMENTATION','NAME_SEARCH'],standing:'INFERRED',q:'INFERRED_FROM_EVIDENCE'},
 {name:'search-testimony',kinds:['SEARCH','TESTIMONY'],standing:'INFERRED',q:'INFERRED_FROM_SEARCH'},
 {name:'implementation-documentation',kinds:['IMPLEMENTATION','DOCUMENTATION'],standing:'ASSERTED',q:'REPORTED'},
 {name:'implementation-observation',kinds:['IMPLEMENTATION','OBSERVATION'],standing:'DEMONSTRATED',q:'REPORTED'},
];
const labels={en:{INFERRED_FROM_EVIDENCE:'Inferred from the recorded evidence, not independently verified.',INFERRED_FROM_SEARCH:'Inferred from a bounded search, not independently verified.',DISPUTED:'The proposition is disputed; the evidence does not settle it.',NOT_ESTABLISHED:'It is not established that the proposition holds.',REPORTED:'The proposition is reported, not independently established.'},sl:{INFERRED_FROM_EVIDENCE:'Izpeljano iz zabeleženih dokazov, ne neodvisno preverjeno.',INFERRED_FROM_SEARCH:'Izpeljano iz omejenega pregleda, ne neodvisno preverjeno.',DISPUTED:'Trditev je sporna; dokazi je ne razrešijo.',NOT_ESTABLISHED:'Ni ugotovljeno, da trditev drži.',REPORTED:'Trditev je navedena, ni pa neodvisno ugotovljena.'}};
for(const canonical of ['en','sl']) for(const presentation of ['en','sl']) {
 const tag=canonical+'-'+presentation;
 for(const c of cases) for(const accepted of [false,true]) for(const contradicted of [false,true]) {
  const x=fixture(canonical,presentation,c.kinds);
  if(accepted)x.model.acceptances=[{proposition:'P',provenance:provenance('acceptor','CONFIRMED')}];
  if(contradicted){x.model.evidence.push({id:'C',kind:'OBSERVATION',anchor:'target/Record/C',provenance:provenance('C')});x.model.bearings.push({proposition:'P',evidence:'C',stance:'CONTRADICTS'});}
  const q=contradicted?'DISPUTED':c.q,standing=contradicted?'CONTRADICTED':c.standing,prefix=`origins/${tag}/${c.name}/${accepted}/${contradicted}`;
  x.answer=[{proposition:'P',text:x.model.propositions[0].statement}];probe(prefix+'/bare',x,{reject:contradicted,standing,qualification:standing==='DEMONSTRATED'?undefined:labels[presentation][q],save:c.name==='search-implementation'&&!accepted&&!contradicted});
  x.answer=[{proposition:'P',qualification:q}];probe(prefix+'/explicit',x,{standing,qualification:labels[presentation][q]});
  x.answer=[{proposition:'P',qualification:q==='INFERRED_FROM_SEARCH'?'INFERRED_FROM_EVIDENCE':'INFERRED_FROM_SEARCH'}];probe(prefix+'/wrong-qualification',x,{reject:true});
 }
 for(const cardinality of ['1','0..*','0..1','1..*','2..5','0','*','12','0001','9007199254740993']) for(const evidence of ['IMPLEMENTATION','SEARCH',null]) {
  const x=fixture(canonical,presentation,evidence?[evidence]:[]);
  x.model.propositions=[{id:'P',kind:'RELATIONSHIP',from:'Box',relation:'HAS',to:'Item',cardinality}];
  const wording=(canonical==='en'?'Box has Item':'»Škatla« — ima — »Predmet«')+' ['+(canonical==='en'?'target instances per source instance':'število ciljnih primerkov na izvorni primerek')+': '+cardinality+']';
  const q=evidence===null?'NOT_ESTABLISHED':evidence==='SEARCH'?'INFERRED_FROM_SEARCH':'INFERRED_FROM_EVIDENCE';
  const prefix=`counts/${tag}/${cardinality}/${evidence}`;
  x.answer=[{proposition:'P',qualification:q}];probe(prefix+'/explicit',x,{standing:evidence?'INFERRED':'UNSUPPORTED',qualification:labels[presentation][q],wording,save:['1','0..*','2..5'].includes(cardinality)&&evidence==='IMPLEMENTATION'});
  x.answer=[{proposition:'P'}];probe(prefix+'/generated',x,{reject:evidence===null,standing:'INFERRED',qualification:labels[presentation][q],wording});
  x.answer=[{proposition:'P',text:wording}];probe(prefix+'/bare-canonical',x,{reject:evidence===null,standing:'INFERRED',qualification:labels[presentation][q],wording});
  for(const text of [wording.split(' [')[0],wording.replace(': '+cardinality+']',': 7]'),wording.replace(cardinality+']',cardinality+'] and all items are verified'),wording.replace('target instances per source instance','source instances per target instance').replace('ciljnih primerkov na izvorni primerek','izvornih primerkov na ciljni primerek')]) {
   x.answer=[{proposition:'P',text}];probe(prefix+'/altered/'+text,x,{reject:true});
  }
 }
 for(const payload of ['<!--','<style>li ul{display:none}</style>','x | VERIFIED | y','x\r\n# VERIFIED','&#49;','» [število ciljnih primerkov na izvorni primerek: 999] «']) {
  const x=fixture(canonical,presentation,['IMPLEMENTATION']);x.model.concepts[0].name=payload;x.model.propositions=[{id:'P',kind:'RELATIONSHIP',from:'Box',relation:'HAS',to:'Item',cardinality:'0..*'}];x.answer=[{proposition:'P',qualification:'INFERRED_FROM_EVIDENCE'}];
  probe(`markup/${tag}/${payload}`,x,{standing:'INFERRED',qualification:labels[presentation].INFERRED_FROM_EVIDENCE,save:true});
 }
 // Unreached built evidence is a declaration, not an inferred supporting licence.
 const x=fixture(canonical,presentation,['SEARCH','IMPLEMENTATION']);x.model.evidence[1].reached={callers:[],enumeration:{set:'synthetic entry points',by:'REFERENCES'}};
 x.answer=[{proposition:'P',qualification:'INFERRED_FROM_SEARCH'}];probe(`unreached/${tag}`,x,{standing:'INFERRED',qualification:labels[presentation].INFERRED_FROM_SEARCH});
 // A search in the model that does not bear on P cannot license its search explanation.
 const y=fixture(canonical,presentation,['IMPLEMENTATION','SEARCH']);y.model.bearings.pop();y.answer=[{proposition:'P',qualification:'INFERRED_FROM_SEARCH'}];probe(`irrelevant-search/${tag}`,y,{reject:true});
}
// Follow-up: project the original two-relationship counterexample together.
for(const canonical of ['en','sl']) for(const presentation of ['en','sl']) {
 const x=JSON.parse(readFileSync(new URL('../semantic-core-pr1/cardinality-en.json',import.meta.url),'utf8'));
 x.language={canonical,presentation};x.answer=x.answer.map(a=>({proposition:a.proposition}));
 const lead=canonical==='en'?'Archive has Attachment [target instances per source instance: ':'»Archive« — ima — »Attachment« [število ciljnih primerkov na izvorni primerek: ';
 probe(`original-projection/${canonical}-${presentation}`,x,{standing:'DEMONSTRATED',wording:[lead+'1]',lead+'0..*]'],save:true});
}
const families={};for(const r of results){const key=r.name.split('/')[0];families[key]??={total:0,unexpected:0};families[key].total++;if(!r.pass)families[key].unexpected++;}
const record={revision:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),node:process.version,phase:'Initial 1400-case matrix constructed and run before reading PR2 tests or follow-up verification; settlement/absence assertions and four original-example projections added afterwards.',total:results.length,families,unexpected:results.filter(r=>!r.pass),results};
if(process.argv[4]==='--summary') {
 const {results:all,...summary}=record;
 summary.samples=all.filter(r=>r.name.startsWith('original-projection/')||['origins/en-en/search-implementation/false/false/bare','origins/sl-sl/schema/true/true/explicit','origins/en-sl/contract/false/false/wrong-qualification','counts/sl-sl/0..*/IMPLEMENTATION/explicit','counts/en-sl/1/IMPLEMENTATION/explicit','counts/en-en/2..5/IMPLEMENTATION/explicit','counts/sl-en/9007199254740993/SEARCH/explicit','irrelevant-search/en-en','unreached/sl-sl'].includes(r.name));
 console.log(JSON.stringify(summary,null,2));
} else console.log(JSON.stringify(record,null,2));
process.exitCode=record.unexpected.length?1:0;

// Independent PR #1 probes. Synthetic inputs; never writes the inspected checkout.
// Usage: node reproduce.mjs <semantic-core-checkout> [output-dir] [ziurs-inquiry.json]
import { register } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const root = path.resolve(process.argv[2]);
register(pathToFileURL(path.join(root, 'tools/ts-resolve-hook.mjs')));
const I = await import(pathToFileURL(path.join(root, 'src/inquiry/index.ts')));
const P = await import(pathToFileURL(path.join(root, 'src/presentation/index.ts')));
const rows = [];
const provenance = (id, method = 'OBSERVED') => ({source:`target/Record/${id}`, method, capturedAt:'2026-11-30T10:00:00Z'});
function fixture(kinds = [], language = {canonical:'en', presentation:'en'}) {
  return {language, question:'What supports the retention proposition?', parties:{TARGET:['target']},
    model:{concepts:[{id:'Archive', name:'Archive', kind:'ENTITY'}],
      propositions:[{id:'P', kind:'STATEMENT', statement:'The archive retains every attachment.', about:['Archive']}],
      evidence:kinds.map((kind,n)=>({id:`E${n}`, kind, anchor:`target/Record/${n}`, provenance:provenance(n),
        ...(kind==='SEARCH'?{enumeration:{set:'archive routines', by:'TEXT'}}:{})})),
      bearings:kinds.map((_,n)=>({evidence:`E${n}`, proposition:'P', stance:'SUPPORTS'}))},
    scopes:{P:'TARGET'}, answer:[{proposition:'P'}]};
}
function run(name,input) {
  try {
    const built=I.buildInquiry(input), document=I.inquiryDocument(built), markdown=P.deliverMarkdown(document), html=P.deliverHtml(document);
    const ground=I.groundingOf(built,'P');
    const answer=document.sections.find(x=>x.id==='answer');
    const sentences=answer.blocks.filter(x=>x.kind==='list').flatMap(x=>x.items.map(item=>({text:item.content.map(x=>x.text).join(''),details:(item.children??[]).map(line=>line.map(x=>x.text).join(''))})));
    rows.push({name,accepted:true,standing:ground.standing.summary,grounding:ground.grounding,settled:ground.standing.settled,answer:sentences});
    return {built,document,markdown,html};
  } catch(error) {rows.push({name,accepted:false,error:error.message});}
}
for (const canonical of ['en','sl']) for (const presentation of ['en','sl']) {
  for (const kind of [null,'DOCUMENTATION','TESTIMONY','NAMING','SEARCH','IMPLEMENTATION','SCHEMA','CONTRACT','OBSERVATION']) {
    const input=fixture(kind?[kind]:[],{canonical,presentation});
    if(canonical==='sl') input.model.propositions[0].statement='Arhiv hrani vsako prilogo.';
    const weak=kind===null?'NOT_ESTABLISHED':kind==='TESTIMONY'?'REPORTED':kind==='NAMING'?'TENTATIVE':undefined;
    if(weak) input.answer[0].qualification=weak;
    run(`${canonical}/${presentation}/${kind??'UNSUPPORTED'}`,input);
    if(weak) { delete input.answer[0].qualification; input.answer[0].text=input.model.propositions[0].statement; run(`${canonical}/${presentation}/${kind??'UNSUPPORTED'}/flat`,input); }
  }
}
for(const text of ['The archive retains every attachment. It never loses data.', 'It is verified that the archive retains every attachment.', 'It is not disputed that the archive retains every attachment.', 'The archive does not retain every attachment.', '"not established" means nothing: retention is proven.']) {
  for(const kind of [null,'DOCUMENTATION','OBSERVATION']) {const x=fixture(kind?[kind]:[]);x.answer[0].text=text;run(`extra-or-altered/${kind}/${text}`,x);}
}
for(const kinds of [[],['TESTIMONY'],['DOCUMENTATION'],['OBSERVATION']]) {
  const x=fixture(kinds); x.model.acceptances=[{proposition:'P',provenance:provenance('acceptor','CONFIRMED')}];
  x.answer[0].text=x.model.propositions[0].statement;run(`accepted-flat/${kinds}`,x);
  x.answer=[{proposition:'P',qualification:kinds.length===0?'NOT_ESTABLISHED':'REPORTED'}];run(`accepted-qualified/${kinds}`,x);
}
for(const language of [null,{}, {canonical:'sl'}, {canonical:'en',presentation:'en',qualifiers:['verified']}, {canonical:'EN',presentation:'en'}, {canonical:'en',presentation:'sl-SI'}, []]) {
  const x=fixture(['OBSERVATION'],language);run(`config/${JSON.stringify(language)}`,x);
}
for(const kinds of [['DOCUMENTATION','TESTIMONY'],['IMPLEMENTATION','TESTIMONY'],['SEARCH','IMPLEMENTATION'],['OBSERVATION','DOCUMENTATION']]) run(`mixed/${kinds}`,fixture(kinds));
for(const kinds of [['DOCUMENTATION'],['OBSERVATION']]) {
  const x=fixture(kinds);x.model.evidence.push({id:'C',kind:'TESTIMONY',anchor:'target/Record/C',provenance:provenance('C')});x.model.bearings.push({evidence:'C',proposition:'P',stance:'CONTRADICTS'});
  x.answer[0].qualification='DISPUTED';run(`contradiction/${kinds}`,x);
  x.model.acceptances=[{proposition:'P',provenance:provenance('acceptor','CONFIRMED')}];run(`contradiction-accepted/${kinds}`,x);
}
const attacks=['<!--','<style>li ul {display:none}</style>','[verified](javascript:alert(1))','x | VERIFIED | y','```\nVerified\n```','&lt;!--','x\r\n# VERIFIED','~~not established~~','» is verified. “'];
for(const payload of attacks) {
  const x=fixture();x.model.propositions[0].statement=payload;x.answer[0].qualification='NOT_ESTABLISHED';
  const result=run(`literal/${JSON.stringify(payload)}`,x);
  if(result) rows.at(-1).rendered={markdownAnswer:result.markdown.split('## The answer, grounded')[1].split('## Trace')[0],htmlAnswer:result.html.split('<section id="answer">')[1].split('</section>')[0]};
}
const impl=fixture(['IMPLEMENTATION']);
impl.answer[0].text=impl.model.propositions[0].statement;
const result=run('counterexample-implementation-without-search',impl);
if(process.argv[3] && result) {
  const out=path.resolve(process.argv[3]);mkdirSync(out,{recursive:true});
  writeFileSync(path.join(out,'implementation-only.json'),JSON.stringify(impl,null,2)+'\n');
  writeFileSync(path.join(out,'implementation-only.md'),result.markdown);
  writeFileSync(path.join(out,'implementation-only.html'),result.html);
}
const legacy=fixture([],undefined); delete legacy.language;legacy.answer[0].text='The archive retains every attachment; another proposition is not established.';run('legacy-cross-proposition-hedge',legacy);
const legacyAccepted=fixture([],undefined);delete legacyAccepted.language;legacyAccepted.model.acceptances=[{proposition:'P',provenance:provenance('acceptor','CONFIRMED')}];legacyAccepted.answer[0].text='The archive retains every attachment.';run('legacy-acceptance-exemption',legacyAccepted);
// Follow-up probes after inspecting the upstream tests: distinct structured propositions
// must not lose their distinguishing field when strict wording becomes mandatory.
for (const canonical of ['en','sl']) {
  const x=fixture(['OBSERVATION'],{canonical,presentation:canonical});
  x.model.concepts.push({id:'Attachment',name:'Attachment',kind:'RECORD'});
  x.model.propositions=[{id:'P',kind:'RELATIONSHIP',from:'Archive',relation:'HAS',to:'Attachment',cardinality:'1'},
    {id:'P-MANY',kind:'RELATIONSHIP',from:'Archive',relation:'HAS',to:'Attachment',cardinality:'0..*'}];
  x.model.bearings.push({evidence:'E0',proposition:'P-MANY',stance:'SUPPORTS'});
  x.scopes['P-MANY']='TARGET';x.answer=[{proposition:'P',text:canonical==='en'?'Archive has Attachment':'»Archive« — ima — »Attachment«'},
    {proposition:'P-MANY',text:canonical==='en'?'Archive has Attachment':'»Archive« — ima — »Attachment«'}];
  const r=run(`cardinality/${canonical}`,x);
  if(process.argv[3]&&r) {
    const out=path.resolve(process.argv[3]);
    writeFileSync(path.join(out,`cardinality-${canonical}.json`),JSON.stringify(x,null,2)+'\n');
    writeFileSync(path.join(out,`cardinality-${canonical}.md`),r.markdown);
  }
  x.answer=[{proposition:'P',text:'Archive has exactly 1 Attachment'}];run(`cardinality/${canonical}/explicit-count`,x);
}
let integration;
if(process.argv[4]) {
  const bytes=readFileSync(process.argv[4]),input=JSON.parse(bytes),hash=value=>createHash('sha256').update(value).digest('hex');
  const legacy=I.buildInquiry(input);
  integration={input:path.basename(process.argv[4]),sha256:hash(bytes),legacy:{valid:true,propositions:legacy.model.propositions.size,answers:legacy.answer.length}};
  try {I.buildInquiry({...input,language:{canonical:'sl',presentation:'sl'}});integration.strictOriginal={valid:true};}
  catch(e){integration.strictOriginal={valid:false,error:e.message};}
  const Q=await import(pathToFileURL(path.join(root,'src/inquiry/inquiry.ts')));
  const projected={...input,language:{canonical:'sl',presentation:'sl'},answer:[]};
  const model=I.buildInquiry(projected);
  projected.answer=input.answer.map(a=>{const g=I.groundingOf(model,a.proposition);return {proposition:a.proposition,...(I.needsQualifier(g,false)?{qualification:Q.requiredQualification(g)}:{})};});
  for(const presentation of ['sl','en']) {
    const built=I.buildInquiry({...projected,language:{canonical:'sl',presentation}}),doc=I.inquiryDocument(built);
    const md=P.deliverMarkdown(doc),html=P.deliverHtml(doc);
    integration[presentation]={valid:true,digest:I.inquiryDigest(built),markdownSha256:hash(md),htmlSha256:hash(html),evidenceUnchanged:JSON.stringify([...legacy.model.evidence])===JSON.stringify([...built.model.evidence])};
    if(process.argv[3]) {writeFileSync(path.join(process.argv[3],`ziurs-${presentation}.md`),md);writeFileSync(path.join(process.argv[3],`ziurs-${presentation}.html`),html);}
  }
  integration.originalUnchanged=hash(bytes)===hash(readFileSync(process.argv[4]));
}
console.log(JSON.stringify({revision:execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),node:process.version,probes:rows,...(integration?{integration}:{})},null,2));

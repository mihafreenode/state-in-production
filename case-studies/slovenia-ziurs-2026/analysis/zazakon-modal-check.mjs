/** Check copied statutory text, avoiding unnoticed transcription changes.
 * Run offline from the case study; Poppler version is recorded in tool-versions.txt.
 * Text-layer comparison only; substantive legal readings require page-image review.
 */
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {requirePoppler} from '../../../tools/lib-env.mjs';
const s=fs.readFileSync('sources/local/zazakon-app-20261204.js','utf8');
assert.equal(createHash('sha256').update(s).digest('hex'),'607dc98891d442b0344d121355643cc6ee97f6ead829008d1971252b6edca431');
const region=s.slice(s.indexOf('k4={'),s.indexOf('function rj'));
const modal=[...region.matchAll(/(\d+):\{number:(\d+),page:(\d+),text:`([\s\S]*?)`\}/g)].map(m=>({article:+m[1],page:+m[3],text:m[4]}));
modal.push(...[...region.matchAll(/(\d+):\{number:(\d+),page:(\d+),text:("(?:\\.|[^"\\])*")\}/g)].map(m=>({article:+m[1],page:+m[3],text:JSON.parse(m[4])})));
modal.sort((a,b)=>a.article-b.article);
assert.deepEqual(modal.map(x=>x.article),[2,3,4,9,19,21,22,25,26,40]);
const pdf=execFileSync(requirePoppler('pdftotext'),['-enc','UTF-8','-layout','sources/files/dz-15x-2839512cd88e-1.pdf','-'],{encoding:'utf8'});
const pages=pdf.split('\f');
const norm=t=>t.replace(/\r/g,'').split('\n').filter(l=>!/^\s*\d+\s*$/.test(l)).join('\n').replace(/\s+/g,'');
const out=modal.map(m=>({article:m.article,page:m.page,
 exactIgnoringWhitespace:norm(pdf).includes(norm(m.text)),
 startsOnReferencedPage:norm(pages[m.page-1]).includes(norm(m.text).slice(0,100))}));
for(const row of out){assert.ok(row.exactIgnoringWhitespace);assert.ok(row.startsOnReferencedPage);}
fs.writeFileSync('data/local/zazakon-modal-check.json',JSON.stringify(out,null,2)+'\n');
console.log('All ten statutory modals match normalized adopted text and start on the referenced pages.');

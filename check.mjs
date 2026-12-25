import {readFile, stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import compare from './calculator.js';
import {identity, stories} from './content.mjs';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const pages=['index.html','en.html',...stories.flatMap(s=>[s.id+'.html',s.id+'-en.html'])];
const origin='https://'+identity.account+'.github.io/';
const src='https://github.com/'+identity.account+'/'+identity.account+'.github.io/blob/main/';
let links=0;

async function check(raw,from) {
  const u=new URL(raw,new URL(from,origin));
  assert.equal(u.protocol,'https:', raw);
  if(!u.href.startsWith(origin)&&!u.href.startsWith(src)) return;
  const path=u.href.startsWith(src)?u.href.slice(src.length):u.pathname.slice(1)||'index.html';
  assert.ok((await stat(path)).isFile(),from+' → '+path);
  if (u.hash) assert.ok((await readFile(path,'utf8')).includes('id="'+u.hash.slice(1)+'"'),raw);
  links++;
}

for (const file of pages) {
  const html=await readFile(file,'utf8');
  assert.equal(html.match(/<h1>/g)?.length,1,file);
  assert.ok(!html.includes('undefined'),file);
  for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) await check(m[1],file);
}
if (process.argv.includes('--profile')) {
  const md=await readFile('../'+identity.account+'/README.md','utf8');
  for(const match of md.matchAll(/\]\(([^)]+)\)/g)) await check(match[1],'index.html');
}
assert.deepEqual(compare([200,100,6,5,2,120]),{difference:-2000,target:107,margin:300,gap:32000});
assert.equal(compare([200,107,6,5,2,120]).difference,100);
assert.equal(compare([200,106,6,5,2,120]).difference,-200);
assert.equal(compare([200,100,6,5,2,100]).difference,0);
assert.equal(compare([200,50,6,2,2,120]).target,null);
assert.equal(compare([200,50,6,1,2,120]).target,null);
assert.equal(compare([200,0,6,6,2,0]).target,0);
assert.equal(compare([1,1,0.3,0.2,0.1,0]).difference,0);
console.log(pages.length+' pages, '+links+' local references and 8 calculator cases passed.');

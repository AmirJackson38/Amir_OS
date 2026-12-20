import {readFileSync,writeFileSync,mkdirSync,copyFileSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const [install, output] = process.argv.slice(2);
if (!install || !output) throw Error('Expected Knolo install directory and new output directory');
const core = resolve(install,'node_modules/@knolo/core');
assert.equal(JSON.parse(readFileSync(join(core,'package.json'))).version,'6.2.6');
const entry = join(core,'dist/index.js');
const {createKnowledgeImageV5,mountKnowledgeImageV5} = await import(pathToFileURL(entry));
const root = realpathSync(fileURLToPath(new URL('../../',import.meta.url)));
const ids = 'build debug deploy grill-me learn plan research tdd verify'.split(' ');
const docs = ids.map(id=>{
  const file=join(root,'workflows',id+'.md');
  assert.equal(realpathSync(file),file);
  const text=readFileSync(file,'utf8').replaceAll('\r\n','\n');
  assert(text.includes('\nname: '+id+'\n'));
  return {id,text};
});
const objects=docs.map(({id,text})=>({kind:'chunk',bytes:Buffer.from(text),meta:{title:id}}));
const {bytes}=createKnowledgeImageV5({actor:'tars',objects});
const restored=mountKnowledgeImageV5(bytes).objects;
assert.equal(restored.length,docs.length);
for(const d of docs) assert.equal(Buffer.from(restored.find(o=>o.meta.title===d.id).bytes).toString(),d.text);
mkdirSync(output);
const hashes={};
for(const [name,data] of Object.entries({'workflows.json':JSON.stringify(docs),'workflows.v5':bytes})){
  writeFileSync(join(output,name),data);
  hashes[name]=createHash('sha256').update(data).digest('hex');
}
writeFileSync(join(output,'hashes.json'),JSON.stringify(hashes,null,2));
for(const name of ['read.mjs','README.md']) copyFileSync(new URL(name,import.meta.url),join(output,name));
console.log(hashes);

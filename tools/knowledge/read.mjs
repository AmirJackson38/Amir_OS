import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=name=>readFileSync(new URL(name,import.meta.url));
const hashes=JSON.parse(read('hashes.json'));
let docs;
for(const name of ['workflows.v5','workflows.json']){
  const bytes=read(name);
  if(createHash('sha256').update(bytes).digest('hex')!==hashes[name]) throw Error('Checksum mismatch for '+name);
  if(name.endsWith('.json')) docs=JSON.parse(bytes);
}
const id=process.argv[2];
if(!id) console.log(docs.map(d=>d.id).join('\n'));
else {
  const doc=docs.find(d=>d.id===id);
  if(!doc) throw Error('Unknown workflow');
  process.stdout.write(doc.text);
}

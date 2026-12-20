import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {tmpdir} from 'node:os';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const script = fileURLToPath(new URL('./tars_workflows.mjs',import.meta.url));
function run(command,input,status=0){
  const result=spawnSync(command[0], command.slice(1), {cwd:tmpdir(),input,encoding:'utf8',timeout:10000});
  assert.equal(result.status,status,result.stderr);
  return result.stdout;
}
const cli=(...args)=>run([process.execPath,script,...args]);
const docs=JSON.parse(cli('export'));
assert(docs.some(d=>d.kind==='skills'));
assert.equal(docs.length,JSON.parse(cli('list')).length);
for(const doc of docs){
  assert.equal(cli('read',doc.id),doc.text);
  assert.equal(createHash('sha256').update(doc.text).digest('hex'),doc.sha256);
}
assert(JSON.parse(cli('list','prerequisite')).some(d=>d.id==='tdd'));
run([process.execPath,script,'read','../identity/COLLABORATION.md'],undefined,2);
const generic=JSON.parse(cli('config','json')).mcpServers.tars_catalog;
const opencode=JSON.parse(cli('config','opencode')).mcp.tars_catalog;
const call=args=>['tools/call',{name:'tars_catalog',arguments:args}];
const input=[['initialize',{protocolVersion:'2025-03-26'}],['notifications/initialized'],['tools/list'],
  call({id:'tdd'}),call({id:'../memory'}),call({path:'anything'}),call({query:'prerequisite'}),call({})]
  .map(([method,params],i)=>JSON.stringify({jsonrpc:'2.0',method,params,id:i===1?undefined:i})).join('\n')+'\n';
for(const cmd of [opencode.command,[generic.command,...generic.args]]){
  const [init,list,read,bad,path,search,all]=run(cmd,input).trim().split('\n').map(line=>JSON.parse(line).result);
  assert.equal(init.protocolVersion,'2025-03-26');
  assert.equal(list.tools[0].name,'tars_catalog');
  assert.equal(JSON.parse(read.content[0].text).text,cli('read','tdd'));
  assert(bad.isError && path.isError);
  assert(JSON.parse(search.content[0].text).some(d=>d.id==='tdd'));
  assert.equal(JSON.parse(all.content[0].text).length,docs.length);
}
console.log('Verified',docs.length,'documents, CLI, hashes and both MCP launch formats');

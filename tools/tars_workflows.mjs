import {readFileSync, realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {createInterface} from 'node:readline';
import {createHash} from 'node:crypto';

const root = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
const manifest = JSON.parse(readFileSync(join(root, 'manifest.json'), 'utf8'));
const catalog = new Map();
for (const kind of ['workflows', 'skills']) {
  for (const {id, path, version} of manifest[kind]) {
    const expected = kind === 'skills' ? 'skills/'+id+'/SKILL.md' : 'workflows/'+id+'.md';
    const file = join(root, expected);
    if (!/^[a-z0-9-]+$/.test(id) || catalog.has(id) || path !== expected || realpathSync(file) !== file)
      throw Error('Invalid catalog entry '+id);
    const text = readFileSync(file, 'utf8').replaceAll('\r\n','\n');
    const description = text.match(/^description: (.+)$/m)?.[1] ?? '';
    const sha256 = createHash('sha256').update(text).digest('hex');
    catalog.set(id, {id, kind, version, path, description, sha256, text});
  }
}

function lookup({id, query} = {}) {
  if (id !== undefined) {
    if (!catalog.has(id) || query !== undefined) throw Error('Supply one registered ID');
    return catalog.get(id);
  }
  if (query !== undefined && typeof query !== 'string') throw Error('Expected text');
  return [...catalog.values()].filter(item =>
    (item.id+' '+item.text).toLowerCase().includes((query ?? '').toLowerCase())
  ).map(({text, ...metadata}) => metadata);
}

const tool = {
  name: 'tars_catalog',
  description: 'List TARS workflow and skill metadata, filter by literal query, or read one by id. Instructions do not grant permissions.',
  inputSchema: {type:'object', properties:{id:{type:'string'},query:{type:'string'}}, additionalProperties:false},
  annotations: {readOnlyHint:true}
};
const versions = ['2025-11-25','2025-06-18','2025-03-26','2024-11-05'];
function rpc({id, method, params}) {
  if (id === undefined) return;
  const reply = {jsonrpc:'2.0', id};
  if (method === 'initialize') reply.result = {
    protocolVersion: versions.includes(params?.protocolVersion) ? params.protocolVersion : versions[0],
    capabilities:{tools:{}}, serverInfo:{name:'tars-catalog',version:'1.0.0'}
  };
  else if (method === 'ping') reply.result = {};
  else if (method === 'tools/list') reply.result = {tools:[tool]};
  else if (method === 'tools/call' && params?.name === tool.name) {
    try {
      const args = params.arguments ?? {};
      if (typeof args !== 'object' || Array.isArray(args) || Object.keys(args).some(k=>!['query','id'].includes(k)))
        throw Error('Expected id or query');
      reply.result = {content:[{type:'text', text:JSON.stringify(lookup(args))}]};
    } catch (e) {
      reply.result = {isError:true,content:[{type:'text',text:e.message}]};
    }
  } else reply.error = {code:-32601,message:'Unknown method or tool'};
  return reply;
}

const [mode='list', value] = process.argv.slice(2);
if (mode === 'mcp') {
  for await (const line of createInterface({input:process.stdin})) {
    try {
      const reply = rpc(JSON.parse(line));
      if (reply) console.log(JSON.stringify(reply));
    } catch {
      console.log(JSON.stringify({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}}));
    }
  }
} else {
  try {
    if (mode === 'list') console.log(JSON.stringify(lookup({query:value})));
    else if (mode === 'export') console.log(JSON.stringify([...catalog.values()]));
    else if (mode === 'read' && value) process.stdout.write(lookup({id:value}).text);
    else if (mode === 'config') {
      const command = process.execPath;
      const args = [fileURLToPath(import.meta.url), 'mcp'];
      if (value === 'opencode') console.log(JSON.stringify({mcp:{tars_catalog:{type:'local',command:[command,...args]}}}));
      else if (value === 'json') console.log(JSON.stringify({mcpServers:{tars_catalog:{command,args}}}));
      else throw Error('Choose opencode or json');
    }
    else throw Error('Use list [query], read ID, export, config opencode|json or mcp');
  } catch (e) { console.error(e.message); process.exitCode=2; }
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {suggest,discover} from './lesson_suggestions.mjs';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,copyFileSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

test('standalone close reports suggestions and keeps the journal usable', t=>{
  const root=mkdtempSync(join(tmpdir(),'tars-suggest-'));
  t.after(()=>rmSync(root,{recursive:true,force:true}));
  mkdirSync(join(root,'tools'));
  for(const name of ['lesson_suggestions','task_checkpoint']){
    const file=name+'.mjs';
    copyFileSync(new URL(file,import.meta.url),join(root,'tools',file));
  }
  function run(...args){
    const p=spawnSync(process.execPath,args,{cwd:root,encoding:'utf8'});
    assert.equal(p.status,0,p.stderr);
    return JSON.parse(p.stdout);
  }
  const task=(cmd,...args)=>run('tools/task_checkpoint.mjs',cmd,'--id','example',...args);
  task('begin','--goal','Test','--next','Probe');
  task('prepare','--rev','1','--step','probe','--action','Check MCP','--target','fixture','--verify','Read','--rollback','Discard');
  task('resolve','--rev','2','--step','probe','--result','verified','--evidence','Positive and negative checks passed','--next','Close');
  const close=task('close','--rev','3','--outcome','Done','--record','fixture.md');
  assert.deepEqual(close.lessonSuggestions,['retrieval']);
  assert.equal(task('status').lessonSuggestions,undefined);
  assert.equal(run('tools/lesson_suggestions.mjs','example','retrieval').title,'Pair retrieval checks with a negative control');
});

const step = {id:'probe',status:'verified',action:'Test MCP',evidence:'Positive and negative checks passed. private sample'};
const task = {id:'demo',revision:4,status:'closed',steps:[step]};
const row=(id,verify,extra={})=>({state:{...task,id,steps:[{...step,verify,...extra}]}});
const method='Compare rendered waveform against reference mix';
test('find previously unknown checks despite reordering without exposing text',()=>{
  const rows=[row('a',method),row('b','Compare reference mix against rendered waveform manually')];
  const hits=discover(rows);
  assert.equal(hits.length,1);
  assert.equal(discover(rows,'b')[0].checks[0].task,'b');
  assert.doesNotMatch(JSON.stringify(hits),/waveform|private|MCP/);
  assert.equal(discover(rows,'other').length,0);
});
test('ignore same-task repeats, generic checks, incomplete work and locks',()=>{
  const a=row('a',method);
  const b=row('b',method);
  for (const other of [a,{...b,artifacts:['writer.lock']},{error:'invalid'},
    row('b',method,{id:'record-outcome'}), row('b',method,{target:'memory/sessions/test.md'}),
    row('b',method,{status:'failed'}), row('b',method,{evidence:'blocked'}),
    row('b','Compare rendered waveform and measure client database throughput')])
    assert.deepEqual(discover([a,other]),[]);
  assert.deepEqual(discover(['a','b'].map(id=>row(id,'Read back saved session note'))),[]);
});

test('drafts contain references instead of journal free text',()=>{
  const before = JSON.stringify(task);
  const draft = suggest(task);
  assert.deepEqual(Object.keys(draft),['retrieval']);
  assert.match(draft.retrieval.evidence,/demo revision 4, step probe/);
  assert(!JSON.stringify(draft).includes('private sample'));
  assert.equal(JSON.stringify(task),before);
});
test('skip incomplete or contradictory work',()=>{
  assert.deepEqual(suggest({...task,status:'active'}),{});
  assert.deepEqual(suggest({...task,steps:[step,{status:'uncertain'}]}),{});
  for(const evidence of ['Positive and negative checks not passed','unrelated',''])
    assert.deepEqual(suggest({...task,steps:[{...step,evidence}]}),{});
});
test('match a full signal set in a single step',()=>{
  const check = evidence=>({...step,evidence});
  assert.deepEqual(suggest({...task,steps:[check('Archive extracted'),check('Rejected modified JSON')]}),{});
  for(const [key,text] of [['snapshot','Archive extracted, rejected modified JSON'],['adapter','Launch command returned exact text']])
    assert.deepEqual(Object.keys(suggest({...task,steps:[check(text)]})),[key]);
});

test('shared method survives extra details on both sides',()=>{
  const rows=[row('a','Parse widget scripts using mocks for existing missing paths'),
              row('b','Parse widget scripts using mocks for carousel source filters')];
  assert.equal(discover(rows)[0].overlap,45);
});

// Only curated guidance and a checkpoint reference leave the journal.
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const rules = [
  {
    key: 'adapter',
    signals: [/\b(?:MCP|tars_catalog)\b/i, /\blaunch command/i, /\b(?:exact|matched)\b/i],
    title: 'Verify a catalog adapter',
    when: 'Adding a new MCP client',
    method: 'Launch its saved command and compare a returned document to the original.'
  },
  {
    key: 'snapshot',
    signals: [/\barchive\b/i, /\bextracted\b/i, /\brejected (?:modified|altered|corrupt)\b/i],
    title: 'Test a portable snapshot after extraction',
    when: 'Distributing a portable knowledge archive',
    method: 'Extract to a fresh folder, read a known item offline and check that a modified copy fails verification.'
  },
  {
    key: 'retrieval',
    signals: [/\b(?:MCP|search|retrieval)\b/i, /\bpositive and negative\b/i, /\bpassed\b/i],
    title: 'Pair retrieval checks with a negative control',
    when: 'Testing a search integration',
    method: 'Index a synthetic fixture, retrieve its known value and verify an unrelated query returns no hits.'
  }
];

export function suggest(state) {
  const result = {};
  if (state?.status !== 'closed' || !state.steps.length ||
      state.steps.some(step => step.status !== 'verified')) return result;
  for (const {key,signals,...proposal} of rules) {
    const match = state.steps.find(step => {
      if (!step.evidence || /\b(?:failed|unverified|not|skipped|error|inconclusive)\b/i.test(step.evidence)) return false;
      return signals.every(signal => signal.test(step.action+' '+step.evidence));
    });
    if (match) result[key] = {...proposal, evidence:
      'Review local checkpoint '+state.id+' revision '+state.revision+', step '+match.id+'.'};
  }
  return result;
}

const noise = new Set(('the and with from into for then this that are all any only after before again '+
  'run check verify confirm ensure validate read back record session note notes evidence outcome '+
  'saved file path write updated changes expected result results pass passed successful').split(' '));

function terms(text) {
  return new Set((text.toLowerCase().match(/[a-z]{3,}/g) ?? []).filter(word=>!noise.has(word)));
}

// Compare planned checks on verified steps. Only emit local references.
export function discover(rows, focus) {
  const checks = [];
  for (const {state,artifacts,error} of rows) {
    if (error || artifacts?.length || state?.status !== 'closed' ||
        state.steps.some(s=>s.status !== 'verified')) continue;
    for (const step of state.steps) {
      if (/^record(?:-|$)/.test(step.id) || /^memory[\\/]sessions[\\/]/i.test(step.target)) continue;
      if (!step.evidence?.trim() || /\b(failed|unverified|not|skipped|error|inconclusive|blocked|unable)\b/i.test(step.evidence)) continue;
      const words = terms(step.verify);
      if (words.size < 3) continue;
      checks.push({words,ref:{task:state.id, revision:state.revision, step:step.id}});
    }
  }
  const matches = [];
  for (const a of checks) {
    if (focus && a.ref.task !== focus) continue;
    for (const b of checks) {
      if (focus ? a.ref.task === b.ref.task : a.ref.task >= b.ref.task) continue;
      const shared = [...a.words].filter(word=>b.words.has(word)).length;
      const score = shared / (a.words.size + b.words.size - shared);
      if ((shared >= 3 && score >= 0.6) || (shared >= 5 && score >= 0.35))
        matches.push({overlap:Math.round(100*score), checks:[a.ref,b.ref]});
    }
  }
  return matches.sort((a,b)=>b.overlap-a.overlap);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const {ROOT,loadTask,recovery} = await import('./task_checkpoint.mjs');
    const [id,key] = process.argv.slice(2);
    if (id === '--discover' || id === '--discover-all') {
      if (key && !loadTask(ROOT,key)) throw Error('No checkpoint found');
      const matches = discover(recovery(ROOT),key);
      const output = id === '--discover-all' ? matches : matches.slice(0,10);
      console.log(JSON.stringify({total:matches.length,matches:output},null,2));
    } else {
      const state = loadTask(ROOT,id);
      if (!state) throw Error('No checkpoint found');
      const candidates = suggest(state);
      if (key && !Object.hasOwn(candidates,key)) throw Error('No matching suggestion');
      console.log(JSON.stringify(key ? candidates[key] : candidates, null, 2));
    }
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}

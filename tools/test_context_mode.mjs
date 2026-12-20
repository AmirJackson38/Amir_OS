import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { check } from './context_mode_check.mjs';

test('CLI produces a usable report even with restricted PATH entries', () => {
  const script = fileURLToPath(new URL('./context_mode_check.mjs', import.meta.url));
  const run = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  const report = JSON.parse(run.stdout);
  assert.equal(report.node, process.versions.node);
  assert.equal(run.status, report.missing.length ? 1 : 0);
});

test('minimum stable Node version', () => {
  for (const v of ['24.11.0','24.14.99','24.15.0-rc.1','unknown'])
    assert.deepEqual(check(v, true, true), ['Node >=24.15.0']);
  for (const v of ['24.15.0','24.22.1','25.0.0'])
    assert.deepEqual(check(v, true, true), []);
});

test('missing Windows prerequisites are independent', () => {
  assert.deepEqual(check('24.15.0', false, false), ['npm', 'Git Bash']);
  assert.deepEqual(check('24.15.0', false, true), ['npm']);
  assert.deepEqual(check('24.15.0', true, false), ['Git Bash']);
});

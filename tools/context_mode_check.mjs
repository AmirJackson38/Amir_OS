// Offline check for the npm installation route at https://github.com/mksglu/context-mode
import { statSync } from 'node:fs';
import { delimiter, join } from 'node:path';

export function check(version, npm, shell) {
  const missing = [];
  const [, major, minor] = /^(\d+)\.(\d+)\.\d+$/.exec(version) ?? [];
  if (!(major > 24 || (+major === 24 && minor >= 15))) missing.push('Node >=24.15.0');
  if (!npm) missing.push('npm');
  if (!shell) missing.push('Git Bash');
  return missing;
}

if (import.meta.main) {
  const windows = process.platform === 'win32';
  const dirs = (process.env.PATH ?? '').split(delimiter).filter(Boolean);
  const file = path => {
    try {
      return statSync(path, { throwIfNoEntry: false })?.isFile();
    } catch (error) {
      if (!['EPERM', 'EACCES'].includes(error.code)) throw error;
      console.error('Skipped inaccessible path:', path);
      return false;
    }
  };
  const npm = dirs.some(dir => file(join(dir, windows ? 'npm.cmd' : 'npm')));
  const roots = [process.env.ProgramFiles, process.env.LOCALAPPDATA &&
    join(process.env.LOCALAPPDATA, 'Programs')].filter(Boolean);
  const shell = !windows || roots.some(dir => file(join(dir, 'Git/bin/bash.exe'))) ||
    dirs.some(dir => file(join(dir, 'git.exe')) && file(join(dir, '../bin/bash.exe')));
  const missing = check(process.versions.node, npm, shell);
  console.log(JSON.stringify({ runtime: process.execPath, node: process.versions.node, missing }));
  process.exitCode = missing.length ? 1 : 0;
}

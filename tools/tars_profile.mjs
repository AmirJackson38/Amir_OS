// Print a self-contained prompt for clients without filesystem tools.
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../' + name, import.meta.url), 'utf8').trim();
const startup = read('START_HERE.md').split('Read `identity/COLLABORATION.md`')[0].trim();
const contract = read('identity/COLLABORATION.md');
const prompt = [startup, contract, 'If a referenced file or tool is unavailable, use the supplied context and state any limits relevant to the result.'].join('\n\n');

const args = process.argv.slice(2);
if (!args.length) console.log(prompt);
else if (args.length === 2 && args[0] === '--ollama' && /^[a-zA-Z0-9][a-zA-Z0-9_.:/-]*$/.test(args[1]) && !prompt.includes('"""')) {
  console.log(`FROM ${args[1]}\nSYSTEM """${prompt}"""`);
} else {
  console.error('Usage: node tools/tars_profile.mjs [--ollama installed-model:tag]');
  process.exitCode = 2;
}

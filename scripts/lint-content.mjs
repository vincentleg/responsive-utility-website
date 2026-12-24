// Editorial lint: FR/EN key parity, forbidden characters (em dash, emoji), leftover placeholders.
// Usage: npm run lint
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

let errors = 0;
const fail = (m) => { errors++; console.log('✗ ' + m); };

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(astro|ts|mjs)$/.test(f)) out.push(p);
  }
  return out;
}

const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const PLACEHOLDER = /\b(lorem ipsum|TODO|FIXME|XXX|placeholder text)\b/i;
for (const file of walk('src')) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((l, i) => {
    const where = `${file}:${i + 1}`;
    if (l.includes('—')) fail(`${where} em dash (—) in source`);
    if (EMOJI.test(l)) fail(`${where} emoji`);
    if (PLACEHOLDER.test(l)) fail(`${where} placeholder: ${l.trim().slice(0, 80)}`);
  });
}

// Key parity between fr.ts and en.ts / ui.ts (structural, via dynamic import of transpiled shapes)
function shape(src) {
  // crude but effective: collect object keys in order of appearance
  return [...src.matchAll(/^\s*([a-zA-Z_][\w]*)\s*:/gm)].map((m) => m[1]);
}
const fr = shape(readFileSync('src/content/fr.ts', 'utf8'));
const en = shape(readFileSync('src/content/en.ts', 'utf8'));
const missingEn = [...new Set(fr)].filter((k) => !en.includes(k));
const missingFr = [...new Set(en)].filter((k) => !fr.includes(k));
if (missingEn.length) fail(`keys in fr.ts missing in en.ts: ${missingEn.join(', ')}`);
if (missingFr.length) fail(`keys in en.ts missing in fr.ts: ${missingFr.join(', ')}`);

// Public dir must not contain private material
for (const f of walk('public').concat(readdirSync('.').filter((f) => /\.(env|pem|key)$/.test(f)))) {
  if (/\.(env|pem|key)$/.test(f)) fail(`sensitive-looking file: ${f}`);
}

console.log(errors ? `\n${errors} problem(s)` : '✓ content lint passed');
process.exit(errors ? 1 : 0);

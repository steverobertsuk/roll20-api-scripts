// Checks translations against en-US: the same keys, the same array lengths, the
// same {placeholders} and --flags, and no characters that break Roll20 queries
// in prompts.*. Usage: node scripts/check-locale.mjs [code ...] (all when none).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dir = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  'src',
  'locales',
  'locale'
);
const load = async (code) =>
  (await import(pathToFileURL(path.join(dir, `${code}.js`)).href)).default;
const tokens = (s) =>
  [...String(s).matchAll(/\{\w+\}|--[a-z-]+|!actiondeck|!dead|!dt\b|!aura/g)].map((m) => m[0]).sort();

const en = await load('en-US');
const codes = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs
      .readdirSync(dir)
      .map((f) => f.replace(/\.js$/, ''))
      .filter((c) => c !== 'en-US');

// Text that is shown inside a Roll20 prompt.
const PROMPT_KEY = /^(prompts\.|macro\.(prompt|kind)|settings\.[^.]+\.(label$|auto$|options\.))/;
const join = (where, key) => (where ? `${where}.${key}` : key);

const checkString = (a, b, where, problems) => {
  if (typeof b !== 'string' || b.trim() === '') {
    problems.push(`${where}: missing`);
    return;
  }
  const want = tokens(a).join(' ');
  const got = tokens(b).join(' ');
  if (want !== got) {
    problems.push(`${where}: placeholders ${want} became ${got}`);
  }
  if (PROMPT_KEY.test(where) && /[|,{}]/.test(b)) {
    problems.push(`${where}: has | , { or } which break Roll20 queries`);
  }
};

const walk = (a, b, where, problems) => {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || b.length !== a.length) {
      problems.push(`${where}: needs an array of ${a.length}`);
      return;
    }
    a.forEach((v, i) => walk(v, b[i], `${where}[${i}]`, problems));
    return;
  }
  if (!a || typeof a !== 'object') {
    checkString(a, b, where, problems);
    return;
  }
  if (!b || typeof b !== 'object') {
    problems.push(`${where}: missing`);
    return;
  }
  for (const k of Object.keys(a)) {
    walk(a[k], b[k], join(where, k), problems);
  }
  for (const k of Object.keys(b).filter((key) => !(key in a))) {
    problems.push(`${join(where, k)}: not in en-US`);
  }
};

let failed = 0;
for (const code of codes) {
  const problems = [];
  let loc;
  try {
    loc = await load(code);
  } catch (err) {
    problems.push(`does not load: ${err.message}`);
  }
  if (loc) {
    walk(en, loc, '', problems);
  }
  if (problems.length) {
    failed++;
    console.log(`${code}: ${problems.length} problems`);
    problems.slice(0, 40).forEach((p) => console.log(`  ${p}`));
  } else {
    console.log(`${code}: ok`);
  }
}
process.exit(failed ? 1 : 0);

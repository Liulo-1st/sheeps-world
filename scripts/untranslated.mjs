// Teksty w T('…') bez wpisu w słowniku EN: po angielsku (i w innych językach) pokazałyby się po polsku.
// Użycie: node scripts/untranslated.mjs  → lista brakujących kluczy, kod wyjścia 1, gdy jakiś brakuje
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../src/sheeps-world.js', import.meta.url), 'utf8');
const start = src.indexOf('const EN = {'), end = src.indexOf('\n};', start);
const lit = /'((?:[^'\\]|\\.)*)'/g;
const keys = new Set([...src.slice(start, end).matchAll(/'((?:[^'\\]|\\.)*)':'/g)].map(m => m[1]));
const used = new Set([...src.slice(end).matchAll(/\bT\('((?:[^'\\]|\\.)*)'/g)].map(m => m[1]));
// teksty przekazywane do T() przez stałe (np. tabNames, KIND_LABEL) sprawdzają testy tłumaczeń
const missing = [...used].filter(k => !keys.has(k) && /[A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]/.test(k));
console.log(missing.length ? missing.join('\n') : 'OK: każdy tekst T(\'…\') ma tłumaczenie EN');
process.exitCode = missing.length ? 1 : 0;
void lit;

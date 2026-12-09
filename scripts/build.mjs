// Copies src/sheeps-world.js to dist/ after checking that the version in the header matches package/CHANGELOG.
// Usage: node scripts/build.mjs
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {inject, languages} from './i18n.mjs';

const src = fs.readFileSync('src/sheeps-world.js', 'utf8');
const version = (src.match(/· v(\d+\.\d+\.\d+)/) || [])[1];
if (!version) throw new Error('No version in the src header');
if (!fs.readFileSync('CHANGELOG.md', 'utf8').includes(`## ${version}`)) throw new Error(`CHANGELOG.md has no entry for ${version}`);
execFileSync(process.execPath, ['--check', 'src/sheeps-world.js'], {stdio: 'inherit'});
fs.mkdirSync('dist', {recursive: true});
// --dev: build roboczy do własnego HA — w konsoli „v0.x.y-dev.RRRRMMDDGGMM”, żeby było wiadomo, co jest wgrane
// (bez --dev plik dist to src z wklejonymi językami, tak jak sprawdza CI przed wydaniem)
const dev = process.argv.includes('--dev');
const stamp = new Date().toISOString().slice(0,16).replace(/[-:T]/g,'');
// języki z i18n/*.json wklejane do jednego pliku karty (HACS pobiera jeden plik)
const langs = languages();
const out = inject(src, langs);
fs.writeFileSync('dist/sheeps-world.js', dev ? out.replace(`%c v${version} '`, `%c v${version}-dev.${stamp} '`) : out);
// demo: adres pliku karty z numerem wersji, żeby GitHub Pages nie podawał starej kopii z pamięci podręcznej
const demo = 'demo/index.html';
if (fs.existsSync(demo)) {
  const html = fs.readFileSync(demo, 'utf8'), next = html.replace(/'\.\.\/dist\/sheeps-world\.js(\?v=[^']*)?'/, `'../dist/sheeps-world.js?v=${version}'`);
  if (next !== html) fs.writeFileSync(demo, next);
}
console.log(`dist/sheeps-world.js · v${version}${dev ? `-dev.${stamp}` : ''} · ${out.length} B · języki: pl, en${Object.keys(langs).map(k=>`, ${k}`).join('')}`);

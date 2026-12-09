// Sheep’s World: Auswahlmenüs (input_select / select) als Schnellaktion auf der Startseite
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const MODES = ['Automatik','Dauerhaft an','Aus'];

function setup(scenes) {
  const k = loadCard(), c = new k.SheepsWorld();
  for (const m of ['queue','toast','render']) c[m] = () => {};
  c.config = {scenes};
  c._hass = makeHass({language:'de', entities:[
    {id:'input_select.musik_modus', name:'Musik-Modus', state:'Automatik', attrs:{options:MODES}},
    {id:'select.radio', name:'Sender', state:'unavailable', attrs:{options:['A','B']}},
    {id:'scene.abend', name:'Abend', state:'2026-11-30T10:00:00Z'},
  ]});
  const calls = [];
  c._hass.callService = async (...a) => { calls.push(a); };
  c.applyLang();
  const dlg = {open:false, innerHTML:'', dataset:{}, showModal() { this.open = true; }, close() { this.open = false; }, querySelector:()=>null};
  c.$ = sel => sel === '.pick-dialog' ? dlg : null;
  return {c, dlg, calls, run:k.run};
}

test('Auswahlmenüs sind als Schnellaktion wählbar', () => {
  const {run} = setup([]);
  assert.ok(run('QUICK_DOMAINS').includes('input_select'));
  assert.ok(run('QUICK_DOMAINS').includes('select'));
});

test('Startseite: Knopf zeigt Name und aktuelle Option und öffnet die Liste statt zu schalten', () => {
  const {c} = setup(['input_select.musik_modus','scene.abend']);
  const html = c.presets(c.getModel().rows);
  assert.match(html, /data-act="pick" data-pick="select" data-id="input_select\.musik_modus"/);
  assert.match(html, /<small>Musik-Modus<\/small>Automatik/);
  assert.match(html, /data-act="scene" data-id="scene\.abend"/);
});

test('nicht verfügbares Auswahlmenü ist deaktiviert', () => {
  const {c} = setup(['select.radio']);
  assert.match(c.presets(c.getModel().rows), /disabled/);
});

test('Liste zeigt alle Optionen, die aktuelle markiert; Auswahl ruft select_option auf', async () => {
  const {c, dlg, calls} = setup(['input_select.musik_modus']);
  c.openPicker('select','input_select.musik_modus');
  assert.equal(dlg.open, true);
  assert.equal((dlg.innerHTML.match(/data-act="pick-set"/g) || []).length, 3);
  assert.match(dlg.innerHTML, /data-val="Automatik" aria-pressed="true"/);
  assert.equal(dlg.dataset.back, '[data-pick=select][data-id="input_select.musik_modus"]');
  c.choosePicked('Dauerhaft an');
  await new Promise(r => setTimeout(r, 0));
  assert.equal(dlg.open, false);
  assert.deepEqual(JSON.parse(JSON.stringify(calls.map(x => x.slice(0, 3)))), [['input_select','select_option',{entity_id:'input_select.musik_modus',option:'Dauerhaft an'}]]);
});

test('unbekannte Option oder dieselbe Option: kein Aufruf', async () => {
  const {c, calls} = setup(['input_select.musik_modus']);
  c.openPicker('select','input_select.musik_modus');
  c.choosePicked('Gibt es nicht');
  c.openPicker('select','input_select.musik_modus');
  c.choosePicked('Automatik');
  await new Promise(r => setTimeout(r, 0));
  assert.equal(calls.length, 0);
  assert.equal(c.pickOptions('select','scene.abend'), null);
});

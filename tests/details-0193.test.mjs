// 0.19.3: data z czujnika bez klasy timestamp czytelnie, ikona Aury dla urządzenia, rysunek kafelka Piłki na Domu
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith, loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

test('tekst z datą i godziną (bez klasy timestamp) pokazany jako czytelna data', () => {
  const h = makeHass({language:'pl', entities:[{id:'sensor.temp_down', name:'Temp down', state:'2026-10-15T14:36:42.891888+00:00'}]});
  h.config.time_zone = 'UTC';
  const c = cardWith(h, {});
  const txt = c.stateText(c.row('sensor.temp_down'));
  assert.doesNotMatch(txt, /T14:36|891888/);
  assert.match(txt, /15 paź.* · 14:36/);
});

test('ikona Aury wybrana w oknie urządzenia zmienia ikonę kafelka; „Automatycznie” wraca', () => {
  const c = cardWith(makeHass({entities:[{id:'sensor.water_level', name:'Water level', state:'40', attrs:{unit_of_measurement:'%'}}]}), {});
  c.queue = () => {}; c.toast = () => {};
  const before = c.entityTile(c.row('sensor.water_level'));
  c.picking = {kind:'devicon', id:'sensor.water_level'}; c.closePicker = () => {};
  c.choosePicked('water');
  assert.equal(c.prefs().entities['sensor.water_level'].icon, 'water');
  const after = c.entityTile(c.row('sensor.water_level'));
  assert.notEqual(after, before);
  const {run} = loadCard();
  assert.ok(after.includes(run('glyphs.water')));
  c.picking = {kind:'devicon', id:'sensor.water_level'}; c.choosePicked('');
  assert.equal(c.prefs().entities['sensor.water_level']?.icon, undefined);
});

test('kafelek Piłki na Domu ma rysunek', () => {
  const {run} = loadCard();
  assert.ok(run('art.ball').length > 50);
});

// 0.18.9: klimatyzacja bez jednej nastawy nie jest „wyłączona”; temperatura pokoju z klimatyzatora bez czujnika
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const ac = (state, attrs) => ({id:'climate.ac', name:'AC', area:'sypialnia', state, attrs:{hvac_modes:['off','cool','heat','dry','fan_only','heat_cool'], current_temperature:23.5, min_temp:16, max_temp:30, ...attrs}});
const card = e => cardWith(makeHass({areas:[{id:'sypialnia', name:'Sypialnia'}], entities:[e]}), {});

test('sam nawiew bez nastawy: stan pracy zamiast „wyłączone”, bez −/+', () => {
  const c = card(ac('fan_only', {temperature:null}));
  const html = c.climateBody(c.row('climate.ac'));
  assert.doesNotMatch(html, /wyłączone/);
  assert.match(html, /Nawiew/);
  assert.equal((html.match(/data-act="temp"[^>]*disabled/g) || []).length, 2);
});

test('auto z zakresem od–do: pokazuje zakres', () => {
  const c = card(ac('heat_cool', {temperature:null, target_temp_low:20, target_temp_high:24}));
  assert.match(c.climateBody(c.row('climate.ac')), /cel 20°–24°/);
});

test('chłodzenie z nastawą działa jak wcześniej; wyłączony pokazuje „wyłączone”', () => {
  const c = card(ac('cool', {temperature:22}));
  const html = c.climateBody(c.row('climate.ac'));
  assert.match(html, /cel 22°/);
  assert.doesNotMatch(html, /disabled/);
  const c2 = card(ac('off', {temperature:22}));
  assert.match(c2.climateBody(c2.row('climate.ac')), /wyłączone/);
});

test('pokój bez czujnika temperatury bierze odczyt z klimatyzatora', () => {
  const c = card(ac('cool', {temperature:22}));
  c.getModel();
  const room = c.allRooms.find(r => r.id === 'sypialnia');
  assert.equal(room.temperature, 'climate.ac');
});

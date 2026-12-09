// Zgłoszenia do 0.18.2: ukrywanie pokoi, pięter i żarówek z grup; tryby wszystkich termostatów w Ogrzewaniu;
// klimatyzator spoza listy pokoi w zakładce Klimat; statystyki kosztów wykrywane automatycznie.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith, loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const plain = v => JSON.parse(JSON.stringify(v));
const light = (id, extra = {}) => ({id, name:id, state:'on', attrs:{supported_color_modes:['onoff'], ...extra}});

test('Ustawienia: ukryty pokój i ukryte piętro znikają z pokoi, ale zostają na liście do przywrócenia', () => {
  const c = cardWith(makeHass({entities:[light('light.a'), light('light.b'), light('light.c')]}),
    {rooms:[{id:'bath', name:'Bath', floor:'Ground', lights:['light.a']}, {id:'kids', name:'Kids', floor:'First', lights:['light.b']}, {id:'attic', name:'Attic', floor:'First', lights:['light.c']}]});
  c.toggleRoomPref('bath');
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), ['kids','attic']);
  c.toggleRoomPref('@floor:First');
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), []);
  assert.deepEqual(plain(c.allRooms.map(r=>r.id)), ['bath','kids','attic']);
  c.toggleRoomPref('bath'); c.toggleRoomPref('@floor:First');
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), ['bath','kids','attic']);
  assert.equal(c.prefs().rooms.bath, undefined);
});

test('Ustawienia: żarówki z grupy świateł można ukryć, grupa zostaje', () => {
  const c = cardWith(makeHass({entities:[light('light.kitchen', {entity_id:['light.k1','light.k2']}), light('light.k1'), light('light.k2'), light('light.other')]}),
    {rooms:[{id:'k', name:'Kitchen', lights:['light.kitchen','light.k1','light.k2','light.other']}]});
  const ids = () => plain(c.roomLights(c.getModel().rooms[0]).map(r=>r.id));
  assert.equal(ids().length, 4);
  c.toggleRoomPref('@options', 'group_members');
  assert.deepEqual(ids(), ['light.kitchen','light.other']);
  assert.equal(c.row('light.k1').hidden, true);
});

test('Ogrzewanie: tryby ma też główny termostat, a nieznany tryb dostaje czytelną nazwę', () => {
  const c = cardWith(makeHass({entities:[{id:'climate.nest', state:'heat', attrs:{hvac_modes:['off','heat','eco_boost'], hvac_action:'idle', current_temperature:20, temperature:21}}]}),
    {heating_page:{source:'climate.nest', rooms:[{name:'Living', climate:'climate.nest'}]}});
  const html = c.hvacModes(c.row('climate.nest'));
  assert.equal((html.match(/data-act="hvac"/g) || []).length, 3);
  assert.match(html, />Eco boost<\/button>/);
});

test('Klimat: klimatyzator spoza list pokoi (np. Rotenso) pojawia się w zakładce, zwykły termostat nie', () => {
  const c = cardWith(makeHass({entities:[{id:'climate.rotenso', state:'cool', attrs:{hvac_modes:['off','cool','heat','dry','fan_only'], current_temperature:24, temperature:22}},
    {id:'climate.trv', state:'heat', attrs:{hvac_modes:['off','heat'], current_temperature:20, temperature:21}}, light('light.a')]}),
    {rooms:[{id:'r', name:'Room', lights:['light.a']}]});
  let html = '';
  c.setHTML = (sel, v) => { if (sel === '#climate-body') html = v; };
  c.renderPageScene = () => {};
  c.renderClimate(c.getModel().rooms);
  assert.match(html, /climate\.rotenso/);
  assert.doesNotMatch(html, /climate\.trv/);
});

test('Koszty: bez panelu Energia HA statystyki poboru, domu i kosztu są wykrywane; „Brak” wyłącza wykrytą', () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  const e = (id, unit, dc) => ({id, name:id, state:'10', attrs:{unit_of_measurement:unit, device_class:dc, state_class:'total_increasing'}});
  c._hass = makeHass({entities:[e('sensor.grid_import_energy','kWh','energy'), e('sensor.pv_energy','kWh','energy'), e('sensor.home_consumption_energy','kWh','energy'), e('sensor.energy_cost','PLN','monetary')]});
  c.config = {}; c.applyLang();
  c.energyPrefs = {energy_sources:[], device_consumption:[]};
  const cfg = c.energyCostConfig();
  assert.equal(cfg.grid, 'sensor.grid_import_energy');
  assert.equal(cfg.home, 'sensor.home_consumption_energy');
  assert.equal(cfg.cost, 'sensor.energy_cost');
  c.queue = () => {};
  c.setCostStat('home', 'none');
  c.invalidate();
  assert.equal(c.energyCostConfig().home, null);
  assert.equal(JSON.parse(storage.get('sheeps-world:energy-costs')).home, '');
});

test('Ustawienia: pokoje pogrupowane według pięter, ▲▼ przesuwa w obrębie piętra', () => {
  const c = cardWith(makeHass({entities:[light('light.a')]}),
    {rooms:[{id:'living', name:'Living', floor:'Ground'}, {id:'bed', name:'Bed', floor:'First'}, {id:'laundry', name:'Laundry', floor:'Ground'}]});
  c.getModel();
  c.moveRoom('room-up', 'laundry');
  assert.deepEqual(plain(c.getModel().rooms.map(r=>r.id)), ['laundry','bed','living']);
  let html = '';
  c.setHTML = (sel, v) => { if (sel === '#settings-body') html = v; };
  c.renderDevList = () => {};
  c.$ = () => null;
  c.renderSettings(c.getModel().rooms, c.getModel().rows);
  assert.equal((html.match(/floor-row/g) || []).length, 2);
});

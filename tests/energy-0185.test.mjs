// 0.18.5 (Graham): limit czujników sieci, wiele czujników „Pobór domu” zapisywanych od razu, reset naliczania kosztów.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith, loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const pw = (id, state) => ({id, name:id, state:String(state), attrs:{device_class:'power', unit_of_measurement:'W'}});
const plain = v => JSON.parse(JSON.stringify(v));

test('Sieć – moc: można dodać więcej niż 4 czujniki (do 10, jak zapis ustawień)', () => {
  const ids = Array.from({length:6}, (_, i) => `sensor.grid_${i}`);
  const c = cardWith(makeHass({entities:ids.map(id => pw(id, 100))}), {});
  for (const id of ids) { c.picking = {kind:'energy', id:'grid_power'}; c.closePicker = () => {}; c.choosePicked(id); }
  assert.deepEqual(plain(c.prefs().energy.grid_power), ids);
  assert.ok(c.pickOptions('energy', 'grid_power').options.some(([v]) => v === ''), 'lista dalej działa');
});

test('Pobór domu: każde stuknięcie od razu zapisuje, kolejne dodają, a ponowne usuwa; zamknięcie niczego nie gubi', () => {
  const c = cardWith(makeHass({entities:[pw('sensor.a', 10), pw('sensor.b', 20), pw('sensor.c', 30)]}), {});
  c.setPrefs(p => { p.energy.home_power = ['sensor.a']; });
  c.picking = {kind:'energy', id:'home_power', selected:new Set(['sensor.a'])};
  c.choosePicked('sensor.b');
  assert.deepEqual(plain(c.prefs().energy.home_power), ['sensor.a', 'sensor.b']);
  c.choosePicked('sensor.c');
  c.choosePicked('sensor.a');
  assert.deepEqual(plain(c.prefs().energy.home_power), ['sensor.b', 'sensor.c']);
  c.closePicker();
  assert.deepEqual(plain(c.prefs().energy.home_power), ['sensor.b', 'sensor.c']);
});

test('reset kosztów: zapis chwili startu bez kasowania cen i czujników; okres od resetu w zapytaniu do HA', async () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  c._hass = makeHass({entities:[{id:'sensor.grid_in', name:'g', state:'10', attrs:{device_class:'energy', unit_of_measurement:'kWh', state_class:'total_increasing'}}]});
  c.config = {}; c.applyLang(); c.queue = () => {}; c.toast = () => {};
  c.energyPrefs = {energy_sources:[], device_consumption:[]};
  storage.set('sheeps-world:energy-costs', JSON.stringify({price:0.3, currency:'EUR', grid:'sensor.grid_in'}));
  const before = Date.now();
  c.setCostSince(Date.now());
  const saved = JSON.parse(storage.get('sheeps-world:energy-costs'));
  assert.equal(saved.price, 0.3);
  assert.equal(saved.grid, 'sensor.grid_in');
  assert.ok(saved.since >= before);
  const cfg = c.energyCostConfig();
  assert.equal(cfg.since, saved.since);
  const msgs = [];
  c._hass.callWS = async m => { msgs.push(m); return m.type === 'recorder/get_statistics_metadata' ? [{statistic_id:'sensor.grid_in', statistics_unit_of_measurement:'kWh'}] : {change:1}; };
  await c.loadEnergyCosts({cfg, consumption:[['sensor.grid_in', 1]], sources:[{energy:'sensor.grid_in', price:0.3, currency:'EUR'}], devices:[]});
  const periods = msgs.filter(m => m.type === 'recorder/statistic_during_period');
  assert.ok(periods.length >= 2);
  for (const m of periods) assert.equal(m.fixed_period.start_time, new Date(saved.since).toISOString());
  assert.ok(!msgs.some(m => /delete|clear|import|adjust/.test(m.type)), 'Sheep’s World nie zmienia statystyk HA');
  c.setCostSince(null);
  assert.equal(JSON.parse(storage.get('sheeps-world:energy-costs')).since, undefined);
  assert.equal(JSON.parse(storage.get('sheeps-world:energy-costs')).price, 0.3);
});

test('reset wymaga drugiego stuknięcia', () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  c._hass = makeHass({entities:[]}); c.config = {}; c.applyLang(); c.queue = () => {}; c.toast = () => {};
  const btn = {dataset:{act:'cost-reset'}, closest:() => btn};
  c.click({target:btn, composedPath:() => [btn], preventDefault(){}, stopPropagation(){}});
  assert.equal(storage.get('sheeps-world:energy-costs'), undefined);
  c.click({target:btn, composedPath:() => [btn], preventDefault(){}, stopPropagation(){}});
  assert.ok(JSON.parse(storage.get('sheeps-world:energy-costs')).since > 0);
});

test('po zerowaniu: koszt liczony od resetu, widoczna data startu, zapis formularza jej nie gubi', async () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  const calls = [];
  c._hass = {language:'en', config:{currency:'EUR'}, states:{}, callWS:async m => {
    calls.push(m);
    if (m.type === 'energy/info') return {cost_sensors:{}};
    if (m.type === 'recorder/get_statistics_metadata') return m.statistic_ids.map(id => ({statistic_id:id, statistics_unit_of_measurement:'kWh'}));
    if (m.type === 'recorder/statistic_during_period') return {change:m.fixed_period ? 2 : 40};
    throw Error(m.type);
  }};
  c.config = {language:'en', energy_page:{}};
  c.energyPrefs = {energy_sources:[], device_consumption:[]};
  c.queue = () => {}; c.toast = () => {}; c.applyLang();
  c.saveEnergyCostConfig(new Map([['price','0.5'],['currency','eur'],['grid','sensor.grid']]));
  const since = Date.now() - 60000;
  c.setCostSince(since);
  const plan = c.energyCostPlan({});
  await c.loadEnergyCosts(plan);
  const out = c.energyCostSummary(plan, {});
  assert.equal(out.today.value, 1);
  assert.equal(out.month.value, 1);
  const html = {};
  c.setHTML = (id, v) => { html[id] = v; };
  c.renderEnergyCosts({});
  assert.match(html['#energy-cost-settings'], /Counted from: /);
  assert.match(html['#energy-cost-settings'], /data-act="cost-reset-undo"/);
  assert.match(html['#energy-cost-results'], /cost-since/);
  c.saveEnergyCostConfig(new Map([['price','0.6'],['currency','eur'],['grid','sensor.grid']]));
  const saved = JSON.parse(storage.get('sheeps-world:energy-costs'));
  assert.equal(saved.since, since);
  assert.equal(saved.price, 0.6);
});

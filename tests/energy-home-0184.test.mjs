// 0.18.4 (zgłoszenie Grahama): Energy flow pokazywał Home 0 W i Grid 0 W, a „Moc teraz” 125 W z gniazdek Zigbee.
// Dom ma brać te same czujniki co „Home use” / „Moc teraz”; sieć nie jest sumą gniazdek; brak odczytu to „—”, nie 0 W.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const pw = (id, state, extra = {}) => ({id, name:id, state:String(state), attrs:{device_class:'power', unit_of_measurement:'W', ...extra}});
const gridNoPower = {type:'grid', stat_energy_from:'sensor.grid_in', stat_energy_to:'sensor.grid_out', cost_adjustment_day:0};
function card(entities, sources, config = {}) {
  const c = cardWith(makeHass({entities}), config);
  c.energyPrefs = {energy_sources:sources, device_consumption:[]};
  c._hass.callWS = async () => ({change:null});
  c.invalidate();
  return c;
}
const tiles = c => { const html = c.energyFlowTiles((g, title, value) => `[${title}=${value}]`); return html; };

test('Graham: gniazdka jako „Moc teraz”, sieć bez czujnika mocy → Dom 125 W, Sieć „—” (nie 0 W)', () => {
  const c = card([pw('sensor.total_zigbee_plugs_power', 125)], [gridNoPower], {energy_page:{power:'sensor.total_zigbee_plugs_power'}});
  const n = c.energyNow();
  assert.equal(n.home, 125);
  assert.equal(n.grid, undefined);
  const html = tiles(c);
  assert.match(html, /\[Dom=125 W\]/);
  assert.match(html, /\[Sieć=—\]/);
});

test('„Home use” z Ustawień ma pierwszeństwo, a suma gniazdek nie staje się poborem z sieci', () => {
  const c = card([pw('sensor.total_zigbee_plugs_power', 125)], [gridNoPower]);
  c.setPrefs(p=>{ p.energy.home_power = ['sensor.total_zigbee_plugs_power']; });
  const n = c.energyNow();
  assert.equal(n.home, 125);
  assert.equal(n.grid, undefined);
});

test('kilka czujników „Home use”: suma w kafelku Dom, grupa i jej składowe liczone raz; brak odczytu = „—”', () => {
  const c = card([pw('sensor.plugs_total', 300, {entity_id:['sensor.plug_a','sensor.plug_b']}), pw('sensor.plug_a', 100), pw('sensor.plug_b', 200), pw('sensor.heat_pump', 900)], [gridNoPower]);
  c.setPrefs(p=>{ p.energy.home_power = ['sensor.plugs_total','sensor.plug_a','sensor.heat_pump']; });
  assert.equal(c.energyNow().home, 1200);
  c._hass.states['sensor.heat_pump'].state = 'unavailable'; c.invalidate();
  assert.equal(c.energyNow().home, null);
  assert.match(tiles(c), /\[Dom=—\]/);
});

test('prawdziwe 0 W zostaje 0 W', () => {
  const c = card([pw('sensor.grid_power', 0), pw('sensor.home_power', 0)], [{...gridNoPower, stat_rate:'sensor.grid_power'}], {energy_page:{home_power:'sensor.home_power'}});
  const n = c.energyNow();
  assert.equal(n.grid, 0);
  assert.equal(n.home, 0);
  assert.match(tiles(c), /\[Sieć=0 W\]/);
});

test('falownik (PV/magazyn): sieć nadal wyliczana z domu, jak przy Huawei EMMA', () => {
  const c = card([pw('sensor.emma', 641), pw('sensor.pv', 0), pw('sensor.luna', 644)], [gridNoPower, {type:'solar', stat_energy_from:'s.pv', stat_rate:'sensor.pv'}, {type:'battery', stat_energy_from:'s.bd', stat_energy_to:'s.bc', stat_rate:'sensor.luna'}], {energy_page:{home_power:'sensor.emma'}});
  assert.equal(c.energyNow().grid, -3);
});

test('wybór „Home use” przetrwa odświeżenie (zapis na koncie HA)', () => {
  const c = card([pw('sensor.a', 50), pw('sensor.b', 70)], [gridNoPower]);
  c.setPrefs(p=>{ p.energy.home_power = ['sensor.a','sensor.b']; });
  const saved = JSON.parse(JSON.stringify(c.ensureStore().user));
  const d = card([pw('sensor.a', 50), pw('sensor.b', 70)], [gridNoPower]);
  d.ensureStore().user = saved; d.prefsCache = null; d.invalidate();
  assert.equal(d.energyNow().home, 120);
});

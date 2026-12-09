// 0.18.8 (Piotr): zużycie energii pod mocą na karcie Energia – wybór czujników, sumowanie taryf, bez podwójnego liczenia.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const kwh = (id, state, attrs = {}, unit = 'kWh') => ({id, name:id, state:String(state), attrs:{device_class:'energy', state_class:'total_increasing', unit_of_measurement:unit, ...attrs}});
const um = (id, state, tariff, extra = {}) => kwh(id, state, {source:'sensor.licznik', status:tariff ? 'collecting' : undefined, meter_period:'monthly', last_period:'0', ...(tariff ? {tariff} : {}), ...extra});
const plain = v => JSON.parse(JSON.stringify(v));

test('licznik z taryfą w kWh nie jest już brany za cenę prądu', () => {
  const c = cardWith(makeHass({entities:[um('sensor.energia_miesieczna_taryfa_dzienna', 2.689, 'dzienna')]}), {});
  const html = c.overview(c.getModel().rows, []);
  assert.doesNotMatch(String(html), /class="price"[^<]*2,689/);
});

test('automatycznie: wszystkie taryfy miesięczne jednego licznika są sumowane, okres podpisany', () => {
  const c = cardWith(makeHass({entities:[um('sensor.m_dzienna', 2.689, 'dzienna'), um('sensor.m_nocna', 1.311, 'nocna'), kwh('sensor.lodowka_dzis', 0.4, {source:'sensor.lodowka', meter_period:'daily', status:'collecting'})]}), {});
  const u = c.usageEnergy();
  assert.equal(u.kwh, 4);
  assert.equal(u.label, 'w tym miesiącu');
  assert.deepEqual(plain(u.ids).sort(), ['sensor.m_dzienna', 'sensor.m_nocna']);
});

test('ręczny wybór: jednostki Wh i kWh, inny okres i licznik bez taryfy obok taryf są pomijane', () => {
  const c = cardWith(makeHass({entities:[
    um('sensor.m_dzienna', 2, 'dzienna'), um('sensor.m_nocna', 500, 'nocna', {}), um('sensor.m_total', 9, null),
    kwh('sensor.dzis', 3, {meter_period:'daily', source:'sensor.licznik'}),
  ]}), {});
  c._hass.states['sensor.m_nocna'].attributes.unit_of_measurement = 'Wh'; c.invalidate();
  c.setPrefs(p => { p.energy.usage_energy = ['sensor.m_dzienna', 'sensor.m_nocna', 'sensor.m_total', 'sensor.dzis']; });
  const u = c.usageEnergy();
  assert.equal(u.kwh, 2.5);
  assert.equal(u.skipped, 2);
});

test('grupa i jej składowe liczone raz; brak odczytu = brak sumy', () => {
  const c = cardWith(makeHass({entities:[kwh('sensor.a', 1), kwh('sensor.b', 2), kwh('sensor.ab', 3, {entity_id:['sensor.a', 'sensor.b']})]}), {});
  c.setPrefs(p => { p.energy.usage_energy = ['sensor.a', 'sensor.ab', 'sensor.b']; });
  assert.equal(c.usageEnergy().kwh, 3);
  c._hass.states['sensor.a'].state = 'unavailable'; c.invalidate();
  c.setPrefs(p => { p.energy.usage_energy = ['sensor.a', 'sensor.b']; });
  assert.equal(c.usageEnergy(), null);
});

test('wybór w okienku: każde stuknięcie dodaje albo usuwa jeden czujnik, lista tylko z czujników kWh', () => {
  const c = cardWith(makeHass({entities:[kwh('sensor.a', 1), kwh('sensor.b', 2), {id:'sensor.moc', name:'moc', state:'50', attrs:{device_class:'power', unit_of_measurement:'W'}}]}), {});
  const p = c.pickOptions('energy', 'usage_energy');
  assert.equal(p.multi, true);
  assert.deepEqual(plain(p.options.map(([v]) => v)).sort(), ['sensor.a', 'sensor.b']);
  c.closePicker = () => {};
  c.picking = {kind:'energy', id:'usage_energy', selected:new Set()};
  c.choosePicked('sensor.a'); c.choosePicked('sensor.b');
  assert.deepEqual(plain(c.prefs().energy.usage_energy), ['sensor.a', 'sensor.b']);
  c.choosePicked('sensor.a');
  assert.deepEqual(plain(c.prefs().energy.usage_energy), ['sensor.b']);
  assert.equal(c.usageEnergy().kwh, 2);
});

test('bez liczników i bez wyboru kafelek wygląda jak wcześniej', () => {
  const c = cardWith(makeHass({entities:[{id:'sensor.house_power', name:'Dom', state:'52', attrs:{device_class:'power', unit_of_measurement:'W'}}]}), {});
  assert.equal(c.usageEnergy(), null);
  assert.doesNotMatch(String(c.overview(c.getModel().rows, [])), /class="usage"/);
});

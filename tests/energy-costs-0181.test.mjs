// 0.18.10 paczka C: koszty z własnych czujników HA (koszt dnia, miesiąca, prognoza rachunku) i prostszy formularz
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const setup = () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  c._hass = makeHass({entities:[
    {id:'sensor.koszt_miesiac', name:'Koszt miesiąca (opust 1:0,8)', state:'312.40', attrs:{device_class:'monetary', unit_of_measurement:'zł'}},
    {id:'sensor.prognoza_rachunku', name:'Prognoza rachunku', state:'640', attrs:{device_class:'monetary', unit_of_measurement:'PLN'}},
    {id:'sensor.cena', name:'Cena', state:'0.9', attrs:{unit_of_measurement:'PLN/kWh'}},
  ]});
  c._hass.config.currency = 'PLN';
  c._hass.callWS = async () => ({});
  c.config = {}; c.applyLang(); c.queue = () => {}; c.toast = () => {};
  c.energyPrefs = {energy_sources:[], device_consumption:[]};
  return {c, storage};
};

test('lista czujników kosztu: tylko kwoty (bez cen za kWh); wybór zapisany na koncie HA', () => {
  const {c} = setup();
  const p = c.pickOptions('cost', 'cost_month');
  assert.deepEqual(JSON.parse(JSON.stringify(p.options.map(([v]) => v))), ['', 'sensor.koszt_miesiac', 'sensor.prognoza_rachunku']);
  c.picking = {kind:'cost', id:'cost_month'}; c.closePicker = () => {};
  c.choosePicked('sensor.koszt_miesiac');
  assert.equal(c.prefs().energy.cost_month, 'sensor.koszt_miesiac');
});

test('koszt miesiąca i prognoza z czujników zamiast wyliczenia; karta kosztów włączona bez ceny', () => {
  const {c} = setup();
  c.setPrefs(p => { p.energy.cost_month = 'sensor.koszt_miesiac'; p.energy.cost_forecast = 'sensor.prognoza_rachunku'; });
  const plan = c.energyCostPlan({});
  assert.equal(plan.enabled, true);
  const out = c.energyCostSummary(plan, {});
  assert.deepEqual(JSON.parse(JSON.stringify(out.month)), {value:312.4, currency:'PLN', estimate:false});
  assert.equal(out.forecast.value, 640);
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderEnergyCosts({});
  assert.match(html['#energy-cost-results'], /Prognoza rachunku/);
  assert.match(html['#energy-cost-settings'], /data-pick="cost"/);
});

test('cena bez waluty: waluta z Home Assistant zamiast błędu', () => {
  const {c, storage} = setup();
  c.saveEnergyCostConfig(new Map([['price', '0.9'], ['currency', '']]));
  const saved = JSON.parse(storage.get('sheeps-world:energy-costs'));
  assert.equal(saved.price, 0.9);
  assert.equal(saved.currency, 'PLN');
});

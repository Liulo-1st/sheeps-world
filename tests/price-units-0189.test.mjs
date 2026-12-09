// 0.18.9: jednostki cen – PLN/kWh, zł/kWh, gr/kWh, groszy/kWh, ceny za MWh przeliczane na kWh
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const c = cardWith(makeHass({entities:[]}), {});
const r = (v, u) => c.energyRate({state:String(v), attrs:{unit_of_measurement:u}})?.text ?? null;

test('PLN: automatycznie zostaje jednostka z HA, a wybór PLN/kWh lub gr/kWh przelicza wszystkie zapisy', () => {
  assert.equal(r('0.95', 'PLN/kWh'), '0,95 PLN/kWh');
  c.setPrefs(p => { p.energy.rate_pln = 'major'; });
  for (const [v, u] of [['0.95', 'zł/kWh'], ['95', 'gr/kWh'], ['95', 'groszy/kWh'], ['0.95', 'pln/kwh'], ['950', 'PLN/MWh']]) assert.equal(r(v, u), '0,95 PLN/kWh', u);
  c.setPrefs(p => { p.energy.rate_pln = 'minor'; });
  for (const [v, u] of [['0.95', 'PLN / kWh'], ['95', 'gr/kWh'], ['950', 'PLN/MWh']]) assert.equal(r(v, u), '95 gr/kWh', u);
  assert.equal(r('-0.05', 'PLN/kWh'), '-5 gr/kWh', 'cena ujemna');
});

test('inne waluty za MWh zostają w jednostce z HA (bez zmian)', () => {
  assert.equal(r('120', 'EUR/MWh'), '120 EUR/MWh');
});

// Uwaga testera: linia po lewej na kafelkach Ogrzewania wyglądała jak wskaźnik zaworu, ale nie pokazywała otwarcia.
// Procent: `valve` z konfiguracji → atrybut termostatu → encja zaworu urządzenia → najbardziej otwarty zawór w grupie.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const trv = (id, device, attrs = {}) => ({id, name:id, state:'heat', device, attrs:{current_temperature:20, temperature:21, hvac_action:'idle', hvac_modes:['off','heat'], ...attrs}});
const pct = (id, device, state, extra = {}) => ({id, name:id, state:String(state), device, attrs:{unit_of_measurement:'%'}, ...extra});
function card(entities, rooms) {
  const c = cardWith(makeHass({devices:[{id:'d1'}, {id:'d2'}, {id:'d3'}], entities:[trv('climate.main', null, {hvac_action:'heating'}), ...entities]}),
    {heating_page:{source:'climate.main', rooms}});
  return c;
}
const valveOf = (c, r) => c.heatValve(r, c.row(r.climate));

test('źródła procentu: atrybut, encja zaworu tego samego urządzenia, wpis `valve` z konfiguracji', () => {
  const c = card([
    trv('climate.a', 'd1', {valve_open_percent:24}),
    trv('climate.b', 'd2'), pct('number.b_valve_position', 'd2', 36), pct('sensor.b_battery', 'd2', 90),
    trv('climate.c', 'd3'), pct('sensor.custom_valve', null, 59),
  ], []);
  assert.equal(valveOf(c, {climate:'climate.a'}), 24);
  assert.equal(valveOf(c, {climate:'climate.b'}), 36);
  assert.equal(valveOf(c, {climate:'climate.c'}), null);
  assert.equal(valveOf(c, {climate:'climate.c', valve:'sensor.custom_valve'}), 59);
});

test('grupa termostatów (climate_group_helper): najbardziej otwarty zawór w grupie', () => {
  const c = card([
    trv('climate.bath_1', 'd1'), pct('number.bath_1_valve_position', 'd1', 12),
    trv('climate.bath_2', 'd2', {valve_open_percent:48}),
    {id:'climate.bath_group', name:'Bath group', state:'heat', attrs:{current_temperature:21, temperature:22, hvac_action:'heating', entity_id:['climate.bath_1', 'climate.bath_2']}},
  ], []);
  assert.equal(valveOf(c, {climate:'climate.bath_group'}), 48);
});

test('wartości poza zakresem i nieczytelne nie psują paska', () => {
  const c = card([trv('climate.a', 'd1', {valve_open_percent:140}), trv('climate.b', 'd2', {valve_open_percent:'abc'}), pct('number.b_valve', 'd2', 'unavailable')], []);
  assert.equal(valveOf(c, {climate:'climate.a'}), 100);
  assert.equal(valveOf(c, {climate:'climate.b'}), null);
});

test('kafelek: linia wypełniona według otwarcia; bez procentu i dla głównego termostatu zostaje jak dotąd', () => {
  const c = card([trv('climate.a', 'd1', {valve_open_percent:36, hvac_action:'heating'}), trv('climate.b', 'd2')],
    [{name:'Main', climate:'climate.main'}, {name:'Living', climate:'climate.a'}, {name:'Kitchen', climate:'climate.b'}]);
  const html = {};
  c.setHTML = (sel, v) => { html[sel] = v; }; c.$ = () => ({textContent:'', hidden:false, querySelector:() => null}); c.queue = () => {};
  c.renderHeating();
  const body = html['#heating-body'];
  assert.equal((body.match(/class="valve-bar"/g) || []).length, 1);
  assert.match(body, /has-valve"><span class="valve-bar" style="--valve:0\.36" role="img" aria-label="Otwarcie zaworu 36%">/);
  assert.match(body, /zawór 36% otwarty/);
});

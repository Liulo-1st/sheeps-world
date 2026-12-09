// Zgłoszenie z Facebooka: kafelki pokoi pokazywały temperaturę zadaną zamiast rzeczywistej.
// Prośba: rzeczywista duża, zadana mniejszymi cyframi.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const T = (id, name, state, device) => ({id, name, state, device, area:'l', attrs:{device_class:'temperature', unit_of_measurement:'°C', state_class:'measurement'}});
const thermostat = (attrs = {}, state = 'heat') => ({id:'climate.lr', name:'Living room thermostat', state, device:'th', area:'l', attrs:{current_temperature:19.4, temperature:21, hvac_modes:['off','heat'], supported_features:1, ...attrs}});
function room(entities, config = {}) {
  const c = cardWith(makeHass({areas:[{id:'l', name:'Living room'}], devices:[{id:'th', area:'l', name:'Thermostat'}], entities:[{id:'light.lr', name:'Living room light', state:'off', area:'l'}, ...entities]}), config);
  return {c, room:c.getModel().rooms.find(r => r.id === 'l')};
}
const text = h => String(h).replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

test('czujniki temperatury zadanej, korekty i kalibracji termostatu nie są temperaturą pokoju', () => {
  for (const [id, name] of [
    ['sensor.living_room_heating_setpoint', 'Living room heating setpoint'],
    ['sensor.living_room_target_temperature', 'Living room target temperature'],
    ['sensor.living_room_temperature_offset', 'Living room temperature offset'],
    ['sensor.living_room_local_temperature_calibration', 'Living room local temperature calibration'],
  ]) {
    const {room:r} = room([thermostat(), T(id, name, '0.5', 'th')]);
    assert.equal(r.cfg.temperature, 'climate.lr', id);
  }
});

test('kafelek: rzeczywista temperatura duża, zadana mniejszymi cyframi', () => {
  const {c, room:r} = room([thermostat()]);
  const html = c.roomTiles([r]);
  assert.match(html, /<span class="value">Zgaszone · 19,4 °C<small class="room-target"><span class="sep"> · <\/span>cel 21°<\/small>/);
});

test('bez temperatury zadanej: termostat wyłączony, z zakresem albo bez termostatu', () => {
  for (const ents of [[thermostat({}, 'off')], [thermostat({temperature:null, target_temp_low:18, target_temp_high:24}, 'heat_cool')], []]) {
    const {c, room:r} = room(ents);
    assert.doesNotMatch(c.roomTiles([r]), /room-target/);
  }
});

test('zwykły termostat ma pierwszeństwo przed klimatyzacją; zmiana z +/− widoczna od razu', () => {
  const ac = {id:'climate.ac', name:'AC', state:'cool', device:'th', area:'l', attrs:{current_temperature:23, temperature:24, hvac_modes:['off','cool'], supported_features:1}};
  const {c, room:r} = room([ac, thermostat()]);
  assert.equal(c.roomTarget(r), 21);
  c.targets.set('climate.lr', {value:21.5, at:Date.now()});
  assert.equal(c.roomTarget(r), 21.5);
});

test('Klimat: temperatura zadana w opisie kafelka pokoju', () => {
  const {c} = room([thermostat()]), html = {};
  c.setHTML = (sel, v) => { html[sel] = v; }; c.$ = () => ({});
  c.renderClimate(c.getModel().rooms);
  assert.match(text(html['#climate-body']), /Living room 19,4 °C cel 21°/);
});

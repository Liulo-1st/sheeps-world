// `light_switches`: przełączniki wskazane jako światła w trybie automatycznym (0.17.2)
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const hass = () => makeHass({areas:[{id:'k', name:'Kuchnia'}, {id:'s', name:'Salon'}], entities:[
  {id:'switch.sonoff_1', name:'Sonoff 1', state:'on', area:'k'},
  {id:'switch.gniazdko', name:'Gniazdko', state:'on', area:'k'},
  {id:'switch.ceiling', name:'Ceiling relay', state:'off', area:'k'},
  {id:'switch.fan_wall', name:'Fan wall', state:'on', area:'s'},
  {id:'light.lampa', name:'Lampa', state:'on', area:'k'},
]});
const lights = (card, id) => ((card.getModel().roomsCfg.find(r=>r.id === id) || {}).lights || []).map(i=>i.entity || i).sort().join();

test('wskazany przełącznik jest światłem obok rozpoznanych po nazwie, pozostałe bez zmian', () => {
  assert.equal(lights(cardWith(hass()),'k'), 'light.lampa,switch.ceiling');
  const card = cardWith(hass(), {light_switches:['switch.sonoff_1','switch.fan_wall']});
  assert.equal(lights(card,'k'), 'light.lampa,switch.ceiling,switch.sonoff_1');
  assert.equal(card.isLight(card.row('switch.sonoff_1')), true);
  assert.equal(card.isLight(card.row('switch.fan_wall')), true);
  assert.equal(card.isLight(card.row('switch.gniazdko')), false);
});

test('złe wartości i nieistniejące encje nie psują karty, exclude_lights nadal wygrywa', () => {
  for (const v of [null, {}, 5, [null, 7, 'switch.nie_ma']]) assert.equal(lights(cardWith(hass(), {light_switches:v}),'k'), 'light.lampa,switch.ceiling');
  const card = cardWith(hass(), {light_switches:['switch.sonoff_1'], exclude_lights:['switch.sonoff_1']});
  assert.equal(card.isLight(card.row('switch.sonoff_1')), false);
});

test('przy własnych rooms decyduje lista lights pokoju', () => {
  assert.equal(lights(cardWith(hass(), {light_switches:['switch.sonoff_1'], rooms:[{id:'k', name:'K', lights:['light.lampa']}]}),'k'), 'light.lampa');
});

test('kategoria wybrana w Ustawieniach ma pierwszeństwo przed light_switches', () => {
  const card = cardWith(hass(), {light_switches:['switch.sonoff_1']});
  const empty = {v:1, entities:{}, rooms:{}, cameras:{}, energy:{}};
  card.store = {user:{...empty, entities:{'switch.sonoff_1':{kind:'other'}}}, system:{...empty}, status:'local'};
  card.storeFor = card.localKey();
  card.prefsCache = null;
  card.invalidate();
  assert.equal(lights(card,'k'), 'light.lampa,switch.ceiling');
});

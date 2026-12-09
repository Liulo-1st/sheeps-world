// 0.19.2: zegar 12/24 h (profil HA albo wybór na urządzeniu) i włączniki światła rozpoznane po modelu urządzenia
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith, loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const at = Date.UTC(2026, 11, 8, 15, 5);
const card = (format, lang = 'en') => { const h = makeHass({language:lang}); h.locale = {language:lang, time_format:format}; h.config.time_zone = 'UTC'; return cardWith(h, {}); };

test('profil HA: 12 h, 24 h i „jak w języku”', () => {
  assert.match(card('12').time(at), /03:05\s?PM/i);
  assert.equal(card('24').time(at), '15:05');
  assert.equal(card('language').time(at), '15:05');
});

test('wybór na urządzeniu wygrywa z profilem HA', () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld(); const h = makeHass({language:'en'}); h.locale = {language:'en', time_format:'24'}; h.config.time_zone = 'UTC';
  c._hass = h; c.config = {}; c.applyLang();
  storage.set('sheeps-world:clock', '12');
  assert.match(c.time(at), /PM/i);
  storage.set('sheeps-world:clock', 'auto');
  assert.equal(c.time(at), '15:05');
});

test('włącznik światła nazwany od pokoju trafia do świateł po modelu urządzenia; zwykły przekaźnik nie', () => {
  const c = cardWith(makeHass({
    areas:[{id:'kuchnia', name:'Kuchnia'}],
    devices:[{id:'d_ws', area:'kuchnia', name:'Kuchnia', model:'Smart Wall Switch 2 gang'}, {id:'d_dim', area:'kuchnia', name:'Wyspa', model:'Zigbee Dimmer'}, {id:'d_rel', area:'kuchnia', name:'Bojler', model:'Smart relay'}],
    entities:[
      {id:'switch.kuchnia_l1', name:'Kuchnia L1', device:'d_ws', state:'off'},
      {id:'switch.kuchnia_l1_child_lock', name:'Kuchnia Child lock', device:'d_ws', state:'off'},
      {id:'switch.wyspa', name:'Wyspa', device:'d_dim', state:'on'},
      {id:'switch.bojler', name:'Bojler', device:'d_rel', state:'off'},
    ],
  }), {});
  c.getModel();
  const lights = JSON.parse(JSON.stringify((c.allRooms.find(r => r.id === 'kuchnia').lights || []).map(i => i.entity))).sort();
  assert.deepEqual(lights, ['switch.kuchnia_l1', 'switch.wyspa']);
});

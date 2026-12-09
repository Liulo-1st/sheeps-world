// Etap 6A: ustawienia użytkownika (Entity Manager) mają pierwszeństwo przed automatem i YAML
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {garageAndCar, roomTemps, cameras, makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));

function withPrefs(hass, prefs, config = {}) {
  const card = cardWith(hass, config);
  card.store = {user:{v:1, entities:{}, rooms:{}, cameras:{}, energy:{}, ...prefs}, system:{v:1, entities:{}, rooms:{}, cameras:{}, energy:{}}, status:'local'};
  card.storeFor = card.localKey();
  card.prefsCache = null;
  card.invalidate();
  return card;
}
const room = (card, id) => card.getModel().roomsCfg.find(r=>String(r.id) === id) || {};

test('ukryte światło znika z pokoju i z licznika świateł', () => {
  const card = withPrefs(garageAndCar(), {entities:{'light.salon':{hidden:true}}});
  assert.equal(room(card,'living').lights, undefined);
  assert.equal(card.isLight(card.row('light.salon')), false);
});

test('własna nazwa ma pierwszeństwo przed nazwą z HA i z automatu', () => {
  const card = withPrefs(garageAndCar(), {entities:{'light.salon':{name:'Lampa przy kanapie'}}});
  assert.equal(room(card,'living').lights[0].name, 'Lampa przy kanapie');
  assert.equal(card.labelFor(card.row('light.salon')), 'Lampa przy kanapie');
});

test('kategoria covera: brama bez klasy zmieniona na roletę trafia do zakładki Rolety', () => {
  const card = withPrefs(garageAndCar(), {entities:{'cover.garage_door':{kind:'shade'}}});
  assert.ok(card.shadeRows().some(r=>r.id === 'cover.garage_door'));
  assert.ok(!(card.securityConfig()?.locks || []).some(i=>i.entity === 'cover.garage_door'));
});

test('kategoria przełącznika: „światło” dodaje do świateł, „inne” usuwa', () => {
  const hass = makeHass({areas:[{id:'k', name:'Kuchnia'}], entities:[
    {id:'switch.listwa', name:'Listwa LED pod szafkami', state:'off', area:'k'},
    {id:'switch.czajnik', name:'Czajnik', state:'off', area:'k'},
    {id:'light.okap', name:'Okap', state:'off', area:'k'},
  ]});
  const card = withPrefs(hass, {entities:{'switch.czajnik':{kind:'light'}, 'light.okap':{kind:'other'}}});
  assert.deepEqual(plain(room(card,'k').lights.map(i=>i.entity).sort()), ['switch.czajnik','switch.listwa']);
  assert.equal(card.isLight(card.row('light.okap')), false);
});

test('wybrany czujnik temperatury pokoju wygrywa z rankingiem i z YAML', () => {
  const auto = withPrefs(roomTemps(), {rooms:{living:{temperature:'sensor.amplituner_temperatura'}}});
  assert.equal(room(auto,'living').temperature, 'sensor.amplituner_temperatura');
  const yaml = withPrefs(roomTemps(), {rooms:{salon:{humidity:'sensor.lazienka_wilgotnosc'}}}, {rooms:[{id:'salon', name:'Salon', humidity:'sensor.salon_wilgotnosc'}]});
  assert.equal(room(yaml,'salon').humidity, 'sensor.lazienka_wilgotnosc');
});

test('kandydaci na czujnik pokoju są dostępni dla wyboru (najlepszy pierwszy)', () => {
  const card = withPrefs(roomTemps(), {});
  card.getModel();
  assert.equal(card.auto.candidates.living.temperature[0], 'sensor.salon_czujnik_temperatura');
});

test('przeniesienie encji do innego pokoju (automat) i dodanie czujnika do pokoju z YAML', () => {
  const auto = withPrefs(garageAndCar(), {entities:{'light.salon':{room:'bed'}}});
  assert.ok(room(auto,'bed').lights.some(i=>i.entity === 'light.salon'));
  assert.equal(room(auto,'living').lights, undefined);
  const yaml = withPrefs(roomTemps(), {entities:{'sensor.salon_wilgotnosc':{room:'salon', name:'Wilgotność'}}}, {rooms:[{id:'salon', name:'Salon'}]});
  assert.deepEqual(plain(room(yaml,'salon').sensors), [{entity:'sensor.salon_wilgotnosc', name:'Wilgotność'}]);
});

test('„to nie jest auto”: urządzenie wraca do pokoju', () => {
  const card = withPrefs(garageAndCar(), {entities:{'cover.model_y_windows':{vehicle:false, kind:'shade'}}});
  assert.equal(card.row('cover.model_y_windows').vehicle, undefined);
  assert.ok(card.shadeRows().some(r=>r.id === 'cover.model_y_windows'));
});

test('wybrany strumień kamery zastępuje domyślny', () => {
  const base = withPrefs(cameras(), {});
  const key = base.pickCameras(base.getModel().rooms.find(r=>r.id === 'hall').rows.filter(r=>r.domain === 'camera'))[0].key;
  const card = withPrefs(cameras(), {cameras:{[key]:'camera.doorbell_low_resolution_channel'}});
  assert.ok(room(card,'hall').cameras.some(c=>c.entity === 'camera.doorbell_low_resolution_channel'));
  assert.ok(!room(card,'hall').cameras.some(c=>c.entity === 'camera.doorbell_high_resolution_channel'));
});

test('ukryta encja znika też z Ochrony; konfiguracja karty nie jest zmieniana', () => {
  const config = {security_page:{windows:[{entity:'binary_sensor.a'}, {entity:'binary_sensor.b'}]}};
  const hass = makeHass({entities:[{id:'binary_sensor.a', state:'off', attrs:{device_class:'window'}}, {id:'binary_sensor.b', state:'off', attrs:{device_class:'window'}}]});
  const card = withPrefs(hass, {entities:{'binary_sensor.a':{hidden:true}}}, config);
  assert.deepEqual(plain(card.securityConfig().windows), [{entity:'binary_sensor.b'}]);
  assert.equal(config.security_page.windows.length, 2);
});

test('okno edycji: ukrycie, pokazanie mimo ukrycia „dla domu” i przywrócenie automatu', () => {
  const card = withPrefs(garageAndCar(), {});
  card.ensureStore().system.entities['light.salon'] = {hidden:true};
  card.prefsCache = null; card.invalidate();
  card.queue = () => {};
  card.toast = () => {};
  card.editing = {type:'entity', id:'light.salon'};
  assert.equal(card.row('light.salon').hidden, true);
  card.editorAction('ed-hide');
  assert.equal(card.store.user.entities['light.salon'].hidden, false);
  assert.equal(card.row('light.salon').hidden, undefined);
  card.editorAction('ed-kind', 'fan');
  assert.equal(card.row('light.salon').kind, 'fan');
  card.editorAction('ed-reset');
  assert.equal(card.store.user.entities['light.salon'], undefined);
  assert.equal(card.row('light.salon').hidden, true);
  clearTimeout(card.prefsTimer);
});

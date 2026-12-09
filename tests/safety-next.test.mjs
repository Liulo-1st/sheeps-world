// Bezpieczeństwo: funkcje, których nie ma w 0.17.x (kategorie z Ustawień, przenoszenie, samochody, ukrywanie w Sheep’s World)
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass, garageAndCar} from './fixtures.mjs';

const wait = () => new Promise(r => setTimeout(r, 5));
function withPrefs(hass, entities = {}, config = {}) {
  const sent = [];
  hass.callService = async (d, service, data) => { sent.push([service, [].concat(data.entity_id)]); };
  const card = cardWith(hass, config), empty = {v:1, entities:{}, rooms:{}, cameras:{}, energy:{}};
  for (const k of ['queue','render','navigate','toast']) card[k] = () => {};
  card.store = {user:{...empty, entities}, system:{...empty}, status:'local'};
  card.storeFor = card.localKey();
  card.prefsCache = null;
  card.invalidate();
  card.getModel();
  const tap = dataset => card.click({target:{closest:sel => sel === 'button' ? {dataset, closest:()=>null} : null}, preventDefault(){}, stopPropagation(){}});
  return {card, sent, tap};
}
const home = (cover, devices = []) => makeHass({areas:[{id:'g', name:'Dom'}, {id:'h', name:'Ogród'}], devices, entities:[
  {id:'cover.roleta', name:'Roleta salon', state:'closed', area:'g', attrs:{device_class:'shade', supported_features:15}},
  {id:'light.ogrod', name:'Lampa', state:'off', area:'h'},
  {id:'cover.x', name:'Entry', state:'closed', area:'g', ...cover, attrs:{supported_features:15, current_position:0, ...(cover.attrs || {})}}]});

async function assertGuarded(label, make) {
  const hits = sent => sent.filter(([, ids]) => ids.includes('cover.x')).map(([service]) => service);
  for (const [cmd, val] of [['open_cover'], ['close_cover'], ['set_cover_position','50']]) {
    const {card, sent, tap} = make();
    tap({act:'covers', cmd, val}); await wait();
    tap({act:'covers', cmd, val}); await wait();
    clearTimeout(card.lockArmTimer);
    assert.deepEqual(hits(sent), [], `${label}: ${cmd}`);
  }
  const s = make();
  s.card.coverPos('cover.x',70); await wait();
  assert.deepEqual(hits(s.sent), [], `${label}: suwak`);
  for (const dataset of [{act:'cover', cmd:'open_cover', id:'cover.x'}, {act:'gate-open', id:'cover.x'}]) {
    const {card, sent, tap} = make();
    assert.match(card.coverTile({entity:'cover.x'}), /data-act="gate-open"/, label);
    tap(dataset); await wait();
    assert.deepEqual(hits(sent), [], `${label}: pierwsze stuknięcie ${dataset.act}`);
    tap(dataset); await wait();
    clearTimeout(card.lockArmTimer);
    assert.deepEqual(hits(sent), ['open_cover'], `${label}: drugie stuknięcie ${dataset.act}`);
  }
}

test('klasa bramy, garażu lub drzwi wygrywa z kategorią z Ustawień i po przeniesieniu do innego pokoju', async () => {
  for (const device_class of ['gate','garage','door']) {
    for (const prefs of [{kind:'shade'}, {kind:'other'}, {kind:'shade', room:'h'}, {room:'h'}]) {
      await assertGuarded(`${device_class} ${JSON.stringify(prefs)}`, () => withPrefs(home({name:'Roleta', attrs:{device_class}}),{'cover.x':prefs}));
    }
    const config = {rooms:[{id:'g', name:'Dom', covers:['cover.roleta', {entity:'cover.x', type:'shade'}]}]};
    await assertGuarded(`${device_class} rooms + Ustawienia`, () => withPrefs(home({attrs:{device_class}}),{'cover.x':{kind:'shade'}},config));
  }
});

test('`type: gate` i lista locks wygrywają z kategorią „Roleta” z Ustawień', async () => {
  for (const type of ['gate','garage','door']) {
    const config = {rooms:[{id:'g', name:'Dom', covers:['cover.roleta', {entity:'cover.x', type}]}]};
    await assertGuarded(type, () => withPrefs(home({}),{'cover.x':{kind:'shade'}},config));
  }
  for (const key of ['security_page','security']) {
    const config = {rooms:[{id:'g', name:'Dom', covers:['cover.roleta','cover.x']}], [key]:{locks:['cover.x']}};
    await assertGuarded(key, () => withPrefs(home({name:'Roleta'}),{'cover.x':{kind:'shade'}},config));
  }
});

test('kategorie „Brama”, „Drzwi” i „Inne” z Ustawień chronią nawet urządzenie z klasą rolety', async () => {
  for (const kind of ['gate','door','other']) await assertGuarded(kind, () => withPrefs(home({name:'Roleta', attrs:{device_class:'shutter'}}),{'cover.x':{kind}}));
});

test('brama na sterowniku „Roller Shutter” nie rusza z roletami, a nierozpoznane urządzenie jest w „Do sprawdzenia”', async () => {
  const devices = [{id:'d', area:'g', name:'Roller Shutter 3', model:'Roller Shutter / Blind'}];
  const make = () => withPrefs(home({device:'d'},devices));
  await assertGuarded('sterownik', make);
  const {card} = make();
  let html = '';
  card.$ = () => ({});
  card.setHTML = (sel, value) => { html = value; };
  card.devFilter = 'check';
  card.renderDevList();
  assert.match(html, /cover\.x/);
});

test('świadomy wybór „Roleta” nadal działa, gdy nic nie wskazuje na bramę w HA ani w YAML', async () => {
  for (const name of ['Entry','Garage door']) {
    const {card, sent, tap} = withPrefs(home({name}),{'cover.x':{kind:'shade'}});
    tap({act:'covers', cmd:'open_cover'}); await wait();
    assert.ok(sent[0][1].includes('cover.x'), name);
    assert.equal(card.coverGuarded(card.row('cover.x')), false);
  }
});

test('okno urządzenia wyjaśnia, dlaczego wybór „Roleta” nie zadziałał', () => {
  for (const [attrs, expected] of [[{device_class:'garage'}, true], [{}, false]]) {
    const {card} = withPrefs(home({attrs}),{'cover.x':{kind:'shade'}});
    let html = '';
    card.$ = () => ({close(){}});
    card.setHTML = (sel, value) => { html = value; };
    card.editing = {type:'entity', id:'cover.x'};
    card.renderEditor();
    assert.equal(/Dla bezpieczeństwa Sheep’s World nadal chroni/.test(html), expected, JSON.stringify(attrs));
  }
});

test('części samochodu nigdy nie ruszają z roletami i otwierają się po drugim stuknięciu', async () => {
  const {card, sent, tap} = withPrefs(garageAndCar());
  const cars = card.getModel().rows.filter(r=>r.vehicle && r.domain === 'cover');
  assert.ok(cars.length);
  for (const row of cars) {
    assert.equal(card.coverGuarded(row), true, row.id);
    tap({act:'cover', cmd:'open_cover', id:row.id}); await wait();
    clearTimeout(card.lockArmTimer);
    card.lockArm = null;
  }
  assert.deepEqual(sent, []);
  tap({act:'covers', cmd:'open_cover'}); await wait();
  assert.ok(sent.every(([, ids]) => !ids.some(id => cars.some(r => r.id === id))));
});

test('część samochodu jest chroniona mimo kategorii „Roleta”, przeniesienia i type: shade; „to nie samochód” ją zwalnia', async () => {
  const id = 'cover.model_y_windows';
  const variants = [[{[id]:{kind:'shade'}}, {}], [{[id]:{kind:'shade', room:'living'}}, {}], [{}, {rooms:[{id:'living', name:'Salon', covers:[{entity:id, type:'shade'}]}]}]];
  for (const [prefs, config] of variants) {
    const label = JSON.stringify([prefs, config]);
    const {card, sent, tap} = withPrefs(garageAndCar(),prefs,config);
    assert.equal(card.row(id).vehicle, true, label);
    for (const cmd of ['open_cover','close_cover','set_cover_position']) { tap({act:'covers', cmd, val:'50'}); await wait(); }
    card.coverPos(id,75);
    tap({act:'cover', cmd:'open_cover', id});
    await wait();
    clearTimeout(card.lockArmTimer);
    assert.deepEqual(sent.filter(([, ids]) => ids.includes(id)), [], label);
  }
  const free = withPrefs(garageAndCar(),{[id]:{kind:'shade', vehicle:false}});
  assert.equal(free.card.coverGuarded(free.card.row(id)), false);
});

test('okno urządzenia wyjaśnia ochronę części samochodu', () => {
  const id = 'cover.model_y_windows', {card} = withPrefs(garageAndCar(),{[id]:{kind:'shade'}});
  let html = '';
  card.$ = () => ({close(){}});
  card.setHTML = (sel, value) => { html = value; };
  card.editing = {type:'entity', id};
  card.renderEditor();
  assert.match(html, /Części samochodu są zawsze chronione/);
  assert.match(html, /To nie jest samochód/);
});

test('czujnik ukryty w Sheep’s World nie wywołuje alarmu, a po pokazaniu tak', () => {
  for (const [prefs, mood] of [[{hidden:true}, false], [{}, true]]) {
    const hass = makeHass({areas:[{id:'g', name:'Dom'}], entities:[{id:'binary_sensor.dym', name:'Dym', state:'on', area:'g', attrs:{device_class:'smoke'}}]});
    const {card} = withPrefs(hass,{'binary_sensor.dym':prefs},{security_page:{windows:[]}});
    card.hour = () => 12;
    const m = card.getModel();
    card.overview(m.rows, m.rooms);
    assert.equal(card.snapshot.mood === 'alert', mood, JSON.stringify(prefs));
  }
});

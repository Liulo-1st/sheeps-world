// Trzeci audyt (bb75d57), błędy P1: kolejność zdarzeń HA, bezpieczny import, Dostosuj w trakcie animacji, brama z YAML
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard, cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));
const tick = ms => new Promise(r=>setTimeout(r, ms));

// atrapa HA; order 'before': zmiana trafia do subskrybentów PRZED potwierdzeniem zapisu (jak w HA Core),
// 'after': po potwierdzeniu
function fakeHA({setDelay = 0, order = 'before'} = {}) {
  const ha = {value:null, subs:[], writes:0};
  const broadcast = () => { const v = plain(ha.value); for (const cb of ha.subs) cb({value:plain(v)}); };
  ha.connect = () => ({
    connection:{subscribeMessage(cb, msg) { if (msg.type === 'frontend/subscribe_user_data') { ha.subs.push(cb); setTimeout(()=>cb({value:ha.value ? plain(ha.value) : null}), 0); } return Promise.resolve(()=>{}); }},
    callWS:async msg => {
      if (msg.type === 'frontend/get_user_data') return {value:ha.value ? plain(ha.value) : null};
      if (msg.type === 'frontend/set_user_data') {
        ha.value = plain(msg.value); ha.writes++;
        if (order === 'before') broadcast();
        if (setDelay) await tick(setDelay);
        if (order === 'after') setTimeout(broadcast, 0);
        return null;
      }
      return {};
    },
    user:{id:'u1', is_admin:true},
  });
  return ha;
}
function device(ha) {
  const {SheepsWorld, storage} = loadCard();
  const card = new SheepsWorld();
  Object.defineProperty(card, 'isConnected', {value:true});
  card.toast = () => {}; card.queue = () => {}; card.config = {};
  card._hass = {...makeHass({}), ...ha.connect()};
  card.startPrefs();
  return {card, storage};
}

for (const order of ['before', 'after']) {
  test(`P1-01 dwie sesje zapisują naraz (zdarzenie ${order === 'before' ? 'przed' : 'po'} potwierdzeniu): obie zmiany zostają`, async () => {
    const ha = fakeHA({setDelay:40, order});
    const a = device(ha), b = device(ha);
    await tick(20);
    a.card.setPrefs(p=>{ p.entities['light.salon'] = {hidden:true}; });
    b.card.setPrefs(p=>{ p.rooms.salon = {temperature:'sensor.t'}; });
    await tick(3000);
    assert.deepEqual(ha.value.entities, {'light.salon':{hidden:true}});
    assert.deepEqual(ha.value.rooms, {salon:{temperature:'sensor.t'}});
    assert.deepEqual(plain(a.card.prefs().rooms), {salon:{temperature:'sensor.t'}});
    assert.deepEqual(plain(b.card.prefs().entities), {'light.salon':{hidden:true}});
    assert.ok(ha.writes <= 6, `za dużo zapisów: ${ha.writes}`);
  });
}

test('P1-01 zmiana w trakcie zapisu: obie zmiany oznaczone jako oczekujące w przeglądarce', async () => {
  const ha = fakeHA({setDelay:200});
  const d = device(ha);
  await tick(20);
  d.card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  await tick(650);
  assert.equal(d.card.prefsSaving, true);
  d.card.setPrefs(p=>{ p.entities['light.b'] = {hidden:true}; });
  const marked = JSON.parse(d.storage.get('sheeps-world.sheeps-world:u1:dirty')).map(([k])=>k.split('\u0000')[1]).sort();
  assert.deepEqual(marked, ['light.a','light.b']);
  await tick(1200);
  assert.deepEqual(ha.value.entities, {'light.a':{hidden:true}, 'light.b':{hidden:true}});
});

function importer() {
  const {SheepsWorld} = loadCard();
  const card = new SheepsWorld();
  const toasts = [];
  card.toast = m => toasts.push(m); card.queue = () => {};
  card._hass = {...makeHass({}), callWS:async () => null};
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; p.rooms.salon = {temperature:'sensor.t'}; });
  clearTimeout(card.prefsTimer);
  return {card, toasts};
}

test('P1-02 import z sekcją w złym typie ({"entities":[]}) jest odrzucony, ustawienia zostają', () => {
  const {card, toasts} = importer();
  assert.equal(card.importPrefs('{"entities":[]}'), false);
  assert.deepEqual(plain(card.store.user.entities), {'light.a':{hidden:true}});
  assert.match(toasts.at(-1), /nie jest kopia/);
});

test('P1-02 kopia bez poprawnych wpisów jest odrzucona; pusta kopia wymaga drugiego stuknięcia; cofnięcie przywraca', () => {
  const {card, toasts} = importer();
  assert.equal(card.importPrefs('{"entities":{"zle id":{"hidden":true}}}'), false);
  assert.match(toasts.at(-1), /poprawnych/);
  assert.equal(card.importPrefs('{"v":1,"entities":{},"rooms":{}}'), false);
  assert.match(toasts.at(-1), /pusta/);
  assert.equal(card.importPrefs('{"v":1,"entities":{},"rooms":{}}'), true);
  clearTimeout(card.prefsTimer); clearTimeout(card.lockArmTimer);
  assert.deepEqual(plain(card.store.user.entities), {});
  card.undoImport();
  clearTimeout(card.prefsTimer);
  assert.deepEqual(plain(card.store.user.entities), {'light.a':{hidden:true}});
  assert.deepEqual(plain(card.store.user.rooms), {salon:{temperature:'sensor.t'}});
});

test('P1-03 Dostosuj: przycisk trafiony w trakcie animacji otwiera edytor, nie wysyła polecenia; call() zablokowane', async () => {
  const hass = makeHass({areas:[{id:'k', name:'Kuchnia'}], entities:[{id:'switch.czajnik', name:'Czajnik', state:'on', area:'k'}]});
  const c = cardWith(hass);
  const calls = [];
  c._hass.callService = async (...a) => { calls.push(a); };
  c.queue = () => {};
  const opened = [];
  c.openEditor = what => opened.push(what);
  c.editMode = true; c.ui = {page:'room', area:'k'};
  const toggle = {dataset:{act:'toggle', id:'switch.czajnik'}, closest:()=>null};
  const body = {contains:el => el === toggle};
  c.$ = sel => sel === '#room-body' ? body : null;
  c.hitDuringEnter = () => toggle;
  c.click({target:{closest:()=>null}, preventDefault(){}, stopPropagation(){}});
  assert.deepEqual(plain(opened), [{type:'entity', id:'switch.czajnik'}]);
  assert.equal(await c.call('x','switch','turn_off',{entity_id:'switch.czajnik'},'e'), false);
  assert.equal(calls.length, 0);
});

test('P1-04 brama z YAML rozpoznana po nazwie: kafelek ma podwójne stuknięcie, a polecenie otwarcia też go wymaga', async () => {
  const hass = makeHass({areas:[{id:'g', name:'Podjazd'}], entities:[{id:'cover.brama', name:'Brama wjazdowa', state:'closed', attrs:{supported_features:3}, area:'g'}]});
  const c = cardWith(hass, {rooms:[{id:'g', name:'Podjazd', covers:['cover.brama']}]});
  c.queue = () => {};
  const calls = [];
  c._hass.callService = async (d, s, data) => { calls.push([s, plain(data.entity_id)]); };
  assert.match(c.coverTile({entity:'cover.brama'}), /data-act="gate-open"/);
  const btn = {dataset:{act:'cover', cmd:'open_cover', id:'cover.brama'}, closest:()=>null};
  const ev = {target:{closest:sel => sel === 'button' ? btn : null}, preventDefault(){}, stopPropagation(){}};
  c.click(ev);
  await tick(5);
  assert.equal(calls.length, 0);
  c.click(ev);
  await tick(5);
  assert.deepEqual(calls, [['open_cover', 'cover.brama']]);
  clearTimeout(c.lockArmTimer);
});

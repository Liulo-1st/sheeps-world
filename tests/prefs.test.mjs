// Etap 5: ustawienia Sheep’s World w danych użytkownika HA (wszystkie urządzenia) + kopia w przeglądarce
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));
const tick = ms => new Promise(r=>setTimeout(r, ms));

function setup({fail = false, slow = 0} = {}) {
  const {SheepsWorld, storage} = loadCard();
  const card = new SheepsWorld();
  Object.defineProperty(card, 'isConnected', {value:true});
  const subs = [], writes = [], toasts = [];
  const hass = makeHass({});
  hass.connection = {subscribeMessage(cb, msg) { subs.push({cb, msg}); return Promise.resolve(()=>{}); }};
  const remote = {value:null};
  hass.callWS = async msg => { if (fail) throw new Error('nope'); if (msg.type === 'frontend/get_user_data') return {value:remote.value}; if (slow) await tick(slow); writes.push(plain(msg)); remote.value = plain(msg.value); return null; };
  card.toast = m => toasts.push(m);
  card.queue = () => {};
  card.config = {};
  card._hass = hass;
  card.startPrefs();
  const push = (type, value) => subs.find(s=>s.msg.type === type).cb({value});
  return {card, subs, writes, toasts, storage, push, remote};
}

test('subskrypcja danych użytkownika i domu, klucz osobny dla pulpitu', async () => {
  const {card, subs} = setup();
  await tick(0);
  assert.deepEqual(plain(subs.map(s=>s.msg)), [
    {type:'frontend/subscribe_user_data', key:'sheeps-world.sheeps-world'},
    {type:'frontend/subscribe_system_data', key:'sheeps-world.sheeps-world'},
  ]);
  assert.equal(card.store.status, 'synced');
});

test('ustawienia domu + użytkownika: przy tej samej encji wygrywa użytkownik, reszta się łączy', () => {
  const {card, push} = setup();
  push('frontend/subscribe_system_data', {v:1, entities:{'light.a':{hidden:true, name:'Dom'}, 'light.b':{hidden:true}}});
  push('frontend/subscribe_user_data', {v:1, entities:{'light.a':{name:'Moja'}}, rooms:{salon:{temperature:'sensor.t'}}});
  const p = plain(card.prefs());
  assert.deepEqual(p.entities, {'light.a':{hidden:true, name:'Moja'}, 'light.b':{hidden:true}});
  assert.deepEqual(p.rooms, {salon:{temperature:'sensor.t'}});
});

test('seria zmian to jeden zapis do HA, od razu kopia w przeglądarce', async () => {
  const {card, writes, storage} = setup();
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  card.setPrefs(p=>{ p.entities['light.b'] = {name:'B'}; });
  assert.equal(writes.length, 0);
  assert.match(storage.get('sheeps-world.sheeps-world:u1:prefs'), /light\.b/);
  await tick(700);
  assert.equal(writes.length, 1);
  assert.equal(writes[0].type, 'frontend/set_user_data');
  assert.deepEqual(writes[0].value.entities, {'light.a':{hidden:true}, 'light.b':{name:'B'}});
});

test('starsza wersja z HA nie nadpisuje zmiany, która czeka na zapis', async () => {
  const {card, push} = setup();
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  push('frontend/subscribe_user_data', {v:1, entities:{}});
  assert.deepEqual(plain(card.prefs().entities), {'light.a':{hidden:true}});
  await tick(700);
});

test('pierwsze połączenie: ustawienia z przeglądarki trafiają na konto HA', async () => {
  const a = setup();
  a.storage.set('sheeps-world.sheeps-world:u1:prefs', JSON.stringify({v:1, entities:{'light.x':{hidden:true}}}));
  a.card.store = null;
  a.card.ensureStore();
  a.push('frontend/subscribe_user_data', null);
  await tick(0);
  assert.equal(a.writes.length, 1);
  assert.deepEqual(a.writes[0].value.entities, {'light.x':{hidden:true}});
});

test('błąd zapisu: ustawienia zostają w przeglądarce, użytkownik dostaje komunikat', async () => {
  const {card, toasts, storage} = setup({fail:true});
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  await tick(700);
  assert.equal(card.store.status, 'local');
  assert.equal(toasts.length, 1);
  assert.match(storage.get('sheeps-world.sheeps-world:u1:prefs'), /light\.a/);
});

test('wczytanie kopii: zła treść odrzucona, dobra zapisana z nieznanymi polami', async () => {
  const {card, writes} = setup();
  assert.equal(card.importPrefs('to nie json'), false);
  assert.equal(card.importPrefs('{"foo":1}'), false);
  assert.equal(card.importPrefs(JSON.stringify({v:1, entities:{'light.a':{hidden:true}}, future:{x:1}})), true);
  await tick(700);
  assert.deepEqual(writes[0].value.future, {x:1});
  assert.deepEqual(writes[0].value.entities, {'light.a':{hidden:true}});
});

// audyt P1-2: zapis nie gubi zmian z innego urządzenia ani zmian zrobionych w trakcie zapisu
test('zmiana z innego urządzenia w międzyczasie zostaje (nakładamy tylko własne zmienione klucze)', async () => {
  const {card, writes, remote} = setup();
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  remote.value = {v:1, entities:{'light.b':{name:'Z telefonu'}}, rooms:{}, cameras:{}, energy:{}};
  await tick(700);
  assert.deepEqual(writes.at(-1).value.entities, {'light.b':{name:'Z telefonu'}, 'light.a':{hidden:true}});
  assert.deepEqual(plain(card.prefs().entities), {'light.b':{name:'Z telefonu'}, 'light.a':{hidden:true}});
});

test('starsza wiadomość z subskrypcji w trakcie zapisu nie nadpisuje nowych ustawień', async () => {
  const {card, push} = setup({slow:150});
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  await tick(650);
  assert.equal(card.prefsSaving, true);
  push('frontend/subscribe_user_data', {v:1, entities:{}});
  assert.deepEqual(plain(card.prefs().entities), {'light.a':{hidden:true}});
  await tick(200);
  assert.equal(card.prefsSaving, false);
});

test('nieudany zapis nie ponawia się w kółko; wraca przy następnej zmianie', async () => {
  const s = setup({fail:true});
  s.card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  await tick(1500);
  assert.equal(s.card.prefsTimer, null);
  assert.equal(s.toasts.length, 1);
  s.card.setPrefs(p=>{ p.entities['light.b'] = {hidden:true}; });
  assert.ok(s.card.prefsTimer);
  clearTimeout(s.card.prefsTimer);
});

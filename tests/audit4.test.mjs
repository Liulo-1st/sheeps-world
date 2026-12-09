// Audyt na żywym HA (build 1707), P1: dwie sesje zmieniają TO SAMO urządzenie. Warunek audytora: różne pola i to samo
// pole, obie kolejności zdarzeń HA; zapisy się kończą, stan jest wspólny i stabilny.
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));
const tick = ms => new Promise(r=>setTimeout(r, ms));

function fakeHA({setDelay = 40, order = 'before'} = {}) {
  const ha = {value:null, subs:[], writes:0};
  const broadcast = () => { const v = plain(ha.value); for (const cb of ha.subs) cb({value:plain(v)}); };
  ha.connect = () => ({
    connection:{subscribeMessage(cb, msg) { if (msg.type === 'frontend/subscribe_user_data') { ha.subs.push(cb); setTimeout(()=>cb({value:ha.value ? plain(ha.value) : null}), 0); } return Promise.resolve(()=>{}); }},
    callWS:async msg => {
      if (msg.type === 'frontend/get_user_data') return {value:ha.value ? plain(ha.value) : null};
      if (msg.type === 'frontend/set_user_data') {
        ha.value = plain(msg.value); ha.writes++;
        if (order === 'before') broadcast();
        await tick(setDelay);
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
  const {SheepsWorld} = loadCard();
  const card = new SheepsWorld();
  Object.defineProperty(card, 'isConnected', {value:true});
  card.toast = () => {}; card.queue = () => {}; card.config = {};
  card._hass = {...makeHass({}), ...ha.connect()};
  card.startPrefs();
  return card;
}
const settle = async (ha, ms = 2500) => { await tick(ms); const w = ha.writes; await tick(2000); return {before:w, after:ha.writes}; };

for (const order of ['before', 'after']) {
  const when = order === 'before' ? 'zdarzenie przed potwierdzeniem' : 'zdarzenie po potwierdzeniu';

  test(`różne pola jednego urządzenia (A: nazwa, potem B: ukrycie), ${when}: oba pola zostają, zapisy się kończą`, async () => {
    const ha = fakeHA({order});
    const a = device(ha), b = device(ha);
    await tick(20);
    a.setPrefs(p=>{ p.entities['light.lampa'] = {name:'Lampa po edycji A'}; });
    await tick(900);
    assert.equal(b.prefs().entities['light.lampa']?.name, 'Lampa po edycji A');
    b.setPrefs(p=>{ p.entities['light.lampa'] = {...p.entities['light.lampa'], hidden:true}; });
    const w = await settle(ha);
    const want = {name:'Lampa po edycji A', hidden:true};
    assert.deepEqual(ha.value.entities['light.lampa'], want);
    assert.deepEqual(plain(a.prefs().entities['light.lampa']), want);
    assert.deepEqual(plain(b.prefs().entities['light.lampa']), want);
    assert.equal(w.after, w.before, 'zapisy po ustaleniu stanu');
    assert.ok(ha.writes <= 3, `za dużo zapisów: ${ha.writes}`);
  });

  test(`różne pola naraz (A: nazwa, B: ukrycie w tej samej chwili), ${when}: oba pola zostają, zapisy się kończą`, async () => {
    const ha = fakeHA({order});
    const a = device(ha), b = device(ha);
    await tick(20);
    a.setPrefs(p=>{ p.entities['light.lampa'] = {name:'A'}; });
    b.setPrefs(p=>{ p.entities['light.lampa'] = {hidden:true}; });
    const w = await settle(ha);
    const want = {name:'A', hidden:true};
    assert.deepEqual(ha.value.entities['light.lampa'], want);
    assert.deepEqual(plain(a.prefs().entities['light.lampa']), want);
    assert.deepEqual(plain(b.prefs().entities['light.lampa']), want);
    assert.equal(w.after, w.before);
    assert.ok(ha.writes <= 5, `za dużo zapisów: ${ha.writes}`);
  });

  test(`to samo pole naraz (A: „X”, B: „Y”), ${when}: wspólny stan na obu urządzeniach, zapisy się kończą`, async () => {
    const ha = fakeHA({order});
    const a = device(ha), b = device(ha);
    await tick(20);
    a.setPrefs(p=>{ p.entities['light.lampa'] = {name:'X'}; });
    b.setPrefs(p=>{ p.entities['light.lampa'] = {name:'Y'}; });
    const w = await settle(ha);
    const final = ha.value.entities['light.lampa'];
    assert.ok(['X','Y'].includes(final.name));
    assert.deepEqual(plain(a.prefs().entities['light.lampa']), final);
    assert.deepEqual(plain(b.prefs().entities['light.lampa']), final);
    assert.equal(w.after, w.before);
    assert.ok(ha.writes <= 5, `za dużo zapisów: ${ha.writes}`);
  });
}

test('zmiany z poprzedniej wersji (klucz bez pola) nadal działają po przeładowaniu', async () => {
  const ha = fakeHA();
  ha.value = {v:1, entities:{'light.inna':{name:'Z telefonu'}}, rooms:{}, cameras:{}, energy:{}, _rev:3};
  const {SheepsWorld, storage} = loadCard();
  storage.set('sheeps-world.sheeps-world:u1:prefs', JSON.stringify({v:1, entities:{'light.a':{hidden:true}}, rooms:{}, cameras:{}, energy:{}}));
  storage.set('sheeps-world.sheeps-world:u1:dirty', JSON.stringify([['entities\u0000light.a', {hidden:true}]]));
  const card = new SheepsWorld();
  Object.defineProperty(card, 'isConnected', {value:true});
  card.toast = () => {}; card.queue = () => {}; card.config = {};
  card._hass = {...makeHass({}), ...ha.connect()};
  card.startPrefs();
  await tick(900);
  assert.deepEqual(ha.value.entities, {'light.inna':{name:'Z telefonu'}, 'light.a':{hidden:true}});
});

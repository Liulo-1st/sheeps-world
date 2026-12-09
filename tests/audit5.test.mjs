// Retest 1921 (P1): spóźnione potwierdzenie zapisu A, w tym czasie B zapisuje dwa razy (wersje 2 i 3).
// Wyższy numer wersji nie dowodzi, że B widziało zapis A — rozstrzyga historia zapisów (_log).
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));
const tick = ms => new Promise(r=>setTimeout(r, ms));

function fakeHA(order) {
  const start = {v:1, entities:{}, rooms:{}, cameras:{}, energy:{}, _rev:1, _log:['start']};
  const ha = {value:plain(start), subs:[], writes:[], hold:{}, staleGet:{}};
  const broadcast = () => { const v = plain(ha.value); for (const cb of ha.subs) cb({value:plain(v)}); };
  ha.connect = name => ({
    connection:{subscribeMessage(cb, msg) { if (msg.type === 'frontend/subscribe_user_data') { ha.subs.push(cb); setTimeout(()=>cb({value:plain(ha.value)}), 0); } return Promise.resolve(()=>{}); }},
    callWS:async msg => {
      // staleGet: ten odczyt zwraca wersję startową (oba urządzenia odczytały wersję 1, zanim ktokolwiek zapisał)
      if (msg.type === 'frontend/get_user_data') { if (ha.staleGet[name]) { ha.staleGet[name] = false; return {value:plain(start)}; } return {value:plain(ha.value)}; }
      if (msg.type === 'frontend/set_user_data') {
        ha.value = plain(msg.value); ha.writes.push([name, msg.value._rev]);
        if (order === 'before') broadcast();
        if (ha.hold[name]) await ha.hold[name];
        else await tick(10);
        if (order === 'after') setTimeout(broadcast, 0);
        return null;
      }
      return {};
    },
    user:{id:'u1', is_admin:true},
  });
  return ha;
}
function device(ha, name) {
  const {SheepsWorld} = loadCard();
  const card = new SheepsWorld();
  Object.defineProperty(card, 'isConnected', {value:true});
  card.toast = () => {}; card.queue = () => {}; card.config = {};
  card._hass = {...makeHass({}), ...ha.connect(name)};
  card.startPrefs();
  return card;
}

for (const order of ['before', 'after']) {
  test(`spóźnione potwierdzenie A, B zapisuje wersje 2 i 3 (zdarzenie ${order === 'before' ? 'przed' : 'po'} potwierdzeniu): wszystkie trzy zmiany zostają`, async () => {
    const ha = fakeHA(order);
    let release;
    ha.hold.A = new Promise(r=>{ release = r; });
    ha.staleGet.B = true;
    const a = device(ha, 'A'), b = device(ha, 'B');
    await tick(20);
    a.setPrefs(p=>{ p.entities['light.lampa'] = {name:'Nowa nazwa'}; });
    await tick(80);
    b.setPrefs(p=>{ p.entities['light.lampa'] = {hidden:true}; });
    // zapis A przyjęty (wersja 2), potwierdzenie wstrzymane; B nadpisuje wersją 2 i dopisuje czujnik jako wersję 3
    for (let i = 0; i < 100 && !ha.writes.some(([n])=>n === 'B'); i++) await tick(20);
    await tick(50);
    b.setPrefs(p=>{ p.rooms.salon = {temperature:'sensor.t'}; });
    for (let i = 0; i < 100 && ha.value._rev < 3; i++) await tick(20);
    assert.equal(ha.value._rev, 3);
    assert.equal(ha.value.entities['light.lampa']?.name, undefined, 'w wersji 3 nie ma nazwy A — to warunek scenariusza');
    release();
    await tick(2500);
    const writes = ha.writes.length;
    await tick(1500);
    const want = {name:'Nowa nazwa', hidden:true};
    assert.deepEqual(ha.value.entities['light.lampa'], want);
    assert.deepEqual(ha.value.rooms.salon, {temperature:'sensor.t'});
    assert.deepEqual(plain(a.prefs().entities['light.lampa']), want);
    assert.deepEqual(plain(b.prefs().entities['light.lampa']), want);
    assert.deepEqual(plain(b.prefs().rooms.salon), {temperature:'sensor.t'});
    assert.equal(ha.writes.length, writes, 'zapisy po ustaleniu stanu');
    assert.ok(ha.writes.length <= 6, `za dużo zapisów: ${ha.writes.length}`);
  });
}

test('historia zapisów: ograniczona do 20 pozycji, zapis z wiedzą o naszym nie jest nadpisywany przez nas ponownie', async () => {
  const ha = fakeHA('before');
  const a = device(ha, 'A');
  await tick(20);
  for (let i = 0; i < 25; i++) { a.setPrefs(p=>{ p.entities[`light.l${i}`] = {hidden:true}; }); await a.savePrefs(); }
  assert.equal(ha.value._log.length, 20);
  assert.equal(ha.value._rev, 26);
});

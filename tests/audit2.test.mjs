// Drugi audyt (ChatGPT) po commicie 02971d2: synchronizacja dwóch urządzeń, kopia na konto, zbiorcze rolety z YAML,
// EV bez zgadywania, kompletność energii dziś, walidacja ustawień
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard, cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));
const tick = ms => new Promise(r=>setTimeout(r, ms));

// atrapa HA: wspólne dane użytkownika, subskrypcje dostają zmiany po kolei (jak w HA), zapis może trwać
function fakeHA({setDelay = 0} = {}) {
  const ha = {value:null, subs:[], failGet:false, writes:0};
  ha.connect = (user = 'u1') => ({
    connection:{subscribeMessage(cb, msg) { if (msg.type === 'frontend/subscribe_user_data') { ha.subs.push(cb); setTimeout(()=>cb({value:ha.value ? plain(ha.value) : null}), 0); } return Promise.resolve(()=>{}); }},
    callWS:async msg => {
      if (msg.type === 'frontend/get_user_data') { if (ha.failGet) throw new Error('get'); return {value:ha.value ? plain(ha.value) : null}; }
      if (msg.type === 'frontend/set_user_data') { if (setDelay) await tick(setDelay); ha.value = plain(msg.value); ha.writes++; const v = plain(ha.value); for (const cb of ha.subs) setTimeout(()=>cb({value:plain(v)}), 0); return null; }
      return {};
    },
    user:{id:user, is_admin:true},
  });
  return ha;
}
function device(ha, {user = 'u1', storage} = {}) {
  const {SheepsWorld, storage: own} = loadCard();
  const card = new SheepsWorld();
  Object.defineProperty(card, 'isConnected', {value:true});
  card.toast = () => {}; card.queue = () => {}; card.config = {};
  const hass = {...makeHass({}), ...ha.connect(user)};
  card._hass = hass;
  card.startPrefs();
  return {card, storage:own};
}

test('dwa urządzenia zapisują naraz: obie zmiany zostają (wykrycie nadpisania i ponowny zapis)', async () => {
  const ha = fakeHA({setDelay:40});
  const phone = device(ha), pc = device(ha);
  await tick(20);
  phone.card.setPrefs(p=>{ p.entities['camera.front'] = {hidden:true}; });
  pc.card.setPrefs(p=>{ p.rooms.salon = {temperature:'sensor.t'}; });
  await tick(2500);
  assert.deepEqual(ha.value.entities, {'camera.front':{hidden:true}});
  assert.deepEqual(ha.value.rooms, {salon:{temperature:'sensor.t'}});
  assert.deepEqual(plain(phone.card.prefs().rooms), {salon:{temperature:'sensor.t'}});
  assert.deepEqual(plain(pc.card.prefs().entities), {'camera.front':{hidden:true}});
});

test('błąd odczytu z HA: nic nie jest zapisywane (HA nie zostaje nadpisany lokalną kopią)', async () => {
  const ha = fakeHA();
  ha.value = {v:1, entities:{'light.z_innego':{hidden:true}}, rooms:{}, cameras:{}, energy:{}, _rev:3};
  const d = device(ha);
  await tick(20);
  ha.failGet = true;
  d.card.setPrefs(p=>{ p.entities['light.a'] = {name:'A'}; });
  await tick(700);
  assert.equal(ha.writes, 0);
  assert.deepEqual(ha.value.entities, {'light.z_innego':{hidden:true}});
  assert.equal(d.card.store.status, 'local');
});

test('kopia w przeglądarce osobno dla konta HA', () => {
  const {SheepsWorld, storage} = loadCard();
  const card = new SheepsWorld();
  card.toast = () => {}; card.queue = () => {};
  card._hass = {...makeHass({}), user:{id:'anna'}};
  card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  clearTimeout(card.prefsTimer);
  card._hass = {...makeHass({}), user:{id:'jan'}};
  assert.deepEqual(plain(card.prefs().entities), {});
  assert.ok(storage.has('sheeps-world.sheeps-world:anna:prefs'));
});

test('niezapisana zmiana przeżywa przeładowanie strony i trafia do HA (HA ma już inne ustawienia)', async () => {
  const ha = fakeHA();
  ha.value = {v:1, entities:{'light.z_telefonu':{name:'T'}}, rooms:{}, cameras:{}, energy:{}, _rev:1};
  const first = device(ha);
  await tick(20);
  first.card.setPrefs(p=>{ p.entities['light.a'] = {hidden:true}; });
  clearTimeout(first.card.prefsTimer); // strona zamknięta przed zapisem
  // ponowne otwarcie w tej samej przeglądarce: nowa karta z tą samą zawartością localStorage
  const {SheepsWorld, storage} = loadCard();
  for (const [k, v] of first.storage) storage.set(k, v);
  const re = new SheepsWorld();
  Object.defineProperty(re, 'isConnected', {value:true});
  re.toast = () => {}; re.queue = () => {}; re.config = {};
  re._hass = {...makeHass({}), ...ha.connect()};
  re.startPrefs();
  await tick(800);
  assert.deepEqual(ha.value.entities, {'light.z_telefonu':{name:'T'}, 'light.a':{hidden:true}});
});

test('YAML: markiza, okno dachowe i brama rozpoznana po nazwie nie biorą udziału w „otwórz wszystkie”', () => {
  const hass = makeHass({areas:[{id:'s', name:'Salon'}], entities:[
    {id:'cover.markiza', name:'Markiza', state:'closed', attrs:{device_class:'awning', supported_features:15}, area:'s'},
    {id:'cover.okno', name:'Okno dachowe', state:'closed', attrs:{device_class:'window', supported_features:15}, area:'s'},
    {id:'cover.brama', name:'Brama wjazdowa', state:'closed', attrs:{supported_features:3}, area:'s'},
    {id:'cover.roleta', name:'Roleta', state:'closed', attrs:{supported_features:15}, area:'s'},
    {id:'cover.relay', name:'Relay 3', state:'closed', attrs:{supported_features:15}, area:'s'},
  ]});
  const c = cardWith(hass, {rooms:[{id:'s', name:'Salon', covers:['cover.markiza','cover.okno','cover.brama','cover.roleta','cover.relay']}]});
  assert.deepEqual(plain(c.shadeRows().map(r=>r.id)), ['cover.roleta']);
  // od 0.17.4 nierozpoznane urządzenie nigdy nie jest w grupie i otwiera się po drugim stuknięciu
  assert.equal(c.coverGuarded(c.row('cover.relay'), {entity:'cover.relay'}), true);
  assert.equal(c.coverGuarded(c.row('cover.roleta'), {entity:'cover.roleta'}), false);
});

test('EV (audyt 3, P2-01): auta i ładowarka bez wskazania sesji = „—”; ręczna lista daje dokładną sumę', () => {
  const pw = (id, v, unit, device, platform) => ({id, name:id, state:String(v), attrs:{device_class:'power', unit_of_measurement:unit}, device, platform});
  const bat = (id, device, platform) => ({id, name:id, state:'50', attrs:{device_class:'battery', unit_of_measurement:'%'}, device, platform});
  const hass = makeHass({devices:[{id:'t'}, {id:'v'}, {id:'wb'}], entities:[
    {id:'device_tracker.t', state:'home', device:'t', platform:'teslemetry'}, bat('sensor.t_battery', 't', 'teslemetry'), pw('sensor.t_charger_power', 7, 'kW', 't', 'teslemetry'),
    {id:'device_tracker.v', state:'home', device:'v', platform:'myskoda'}, bat('sensor.v_battery', 'v', 'myskoda'), pw('sensor.v_charging_power', 3000, 'W', 'v', 'myskoda'),
    pw('sensor.wb_power', 7.1, 'kW', 'wb', 'wallbox'),
    {id:'sensor.grid', state:'10500', attrs:{device_class:'power', unit_of_measurement:'W'}},
  ]});
  const c = cardWith(hass);
  c.energyPrefs = {energy_sources:[{type:'grid', stat_energy_from:'a', stat_rate:'sensor.grid', cost_adjustment_day:0}]};
  c.invalidate();
  assert.equal(c.evList().length, 3);
  assert.equal(c.energyNow().ev, null);
  // ręcznie: jedna sesja z ładowarki (Tesla na Wallboxie) + drugie auto ze swojego czujnika = 7,1 + 3 kW
  const m = cardWith(hass, {energy_page:{ev:[{name:'Tesla', soc:'sensor.t_battery', power:'sensor.wb_power'}, {name:'Skoda', soc:'sensor.v_battery', power:'sensor.v_charging_power'}]}});
  m.energyPrefs = c.energyPrefs; m.invalidate();
  assert.equal(m.energyNow().ev, 10100);
});

test('energia dziś: magazyn bez statystyki oddawania przy drugim z nią = „—”, nie wynik jednego magazynu', () => {
  const c = cardWith(makeHass({}), {energy_page:{battery_soc:['sensor.s1','sensor.s2','sensor.s3']}});
  c.energyPrefs = {energy_sources:[{type:'battery', stat_energy_from:'b1d', stat_energy_to:'b1c'}, {type:'battery', stat_energy_from:'b2d', stat_energy_to:'b2c'}]};
  c._hass.callWS = async () => ({change:null});
  c.invalidate();
  c.energyDayFor = c.dayKey(Date.now()); c.energyDayAt = Date.now();
  c.energyDay = {b1d:2, b1c:3, b2d:1, b2c:1};
  const t = c.energyToday();
  assert.equal(t.discharge, null);
  assert.equal(t.charge, null);
});

test('import: złe pola i encje odrzucone, nieznane proste pola zostają, za duży plik odrzucony', async () => {
  const {SheepsWorld} = loadCard();
  const card = new SheepsWorld();
  const toasts = [];
  card.toast = m => toasts.push(m); card.queue = () => {};
  card._hass = {...makeHass({}), callWS:async () => null};
  card.importPrefs(JSON.stringify({v:1,
    entities:{'light.ok':{hidden:true, name:'X'.repeat(61), kind:'rakieta', room:5, future:'tak'}, 'zle id':{hidden:true}, 'light.b':{hidden:'yes'}},
    rooms:{salon:{temperature:'<img src=x>', humidity:'sensor.h'}},
    cameras:{k:'sensor.nie_kamera'},
    energy:{battery_soc:['sensor.a','sensor.b'], grid_power:'nie encja'},
  }));
  clearTimeout(card.prefsTimer);
  assert.deepEqual(plain(card.store.user.entities), {'light.ok':{hidden:true, future:'tak'}});
  assert.deepEqual(plain(card.store.user.rooms), {salon:{humidity:'sensor.h'}});
  assert.deepEqual(plain(card.store.user.cameras), {});
  assert.deepEqual(plain(card.store.user.energy), {battery_soc:['sensor.a','sensor.b']});
  assert.equal(card.importPrefs('x'.repeat(600000)), false);
  assert.match(toasts.at(-1), /za duża/);
});

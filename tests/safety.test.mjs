// Bezpieczeństwo (audyt na żywo, 0.17.4): bramy, funkcje urządzeń i alarmy.
// Sprawdzane są faktyczne wywołania callService na atrapie HA, a nie tylko wygląd przycisków.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const wait = () => new Promise(r => setTimeout(r, 5));
const SAFE = {id:'cover.roleta', name:'Roleta salon', state:'closed', area:'g', attrs:{device_class:'shade', supported_features:15, current_position:0}};

// wszystkie drogi ruchu: grupa (otwórz, zamknij, 50%), suwak, zwykły przycisk rolety i przycisk z kafelka
async function moves(cover, config = {}, devices = []) {
  const id = 'cover.x';
  const run = async act => {
    const hass = makeHass({areas:[{id:'g', name:'Dom'}], devices, entities:[SAFE, {id, name:'X', state:'closed', area:'g', ...cover, attrs:{supported_features:15, current_position:0, ...(cover.attrs || {})}}]});
    const sent = [];
    hass.callService = async (domain, service, data) => { sent.push([service, [].concat(data.entity_id)]); };
    const card = cardWith(hass, config);
    for (const k of ['queue','render','navigate','toast']) card[k] = () => {};
    const tap = dataset => card.click({target:{closest:sel => sel === 'button' ? {dataset, closest:()=>null} : null}, preventDefault(){}, stopPropagation(){}});
    card.getModel();
    await act(card, tap);
    await wait();
    clearTimeout(card.lockArmTimer);
    return sent.filter(([, ids]) => ids.includes(id)).map(([service]) => service);
  };
  const group = [];
  for (const [cmd, val] of [['open_cover'], ['close_cover'], ['set_cover_position', '50']]) {
    group.push(...await run((card, tap) => tap({act:'covers', cmd, val})));
  }
  const slider = await run(card => card.coverPos(id, 80));
  const direct = await run((card, tap) => tap({act:'cover', cmd:'open_cover', id}));
  const twice = await run(async (card, tap) => { tap({act:'cover', cmd:'open_cover', id}); await wait(); tap({act:'cover', cmd:'open_cover', id}); });
  let button = '';
  const tile = await run((card, tap) => {
    const item = card.getModel().roomsCfg.flatMap(r => r.covers || []).map(i => typeof i === 'string' ? {entity:i} : i).find(i => i.entity === id) || {entity:id};
    const html = card.coverTile(item);
    button = /data-act="gate-open"/.test(html) ? 'gate-open' : 'cover';
    tap({act:button, cmd:'open_cover', id});
  });
  return {group, slider, direct, twice, tile, button};
}
const own = (item, extra = {}) => ({rooms:[{id:'g', name:'Dom', covers:['cover.roleta', item]}], ...extra});
const guarded = async (label, ...args) => {
  const m = await moves(...args);
  assert.deepEqual({group:m.group, slider:m.slider, direct:m.direct, tile:m.tile, button:m.button}, {group:[], slider:[], direct:[], tile:[], button:'gate-open'}, label);
  assert.deepEqual(m.twice, ['open_cover'], `${label}: drugie stuknięcie`);
};
const free = async (label, ...args) => {
  const m = await moves(...args);
  assert.deepEqual([m.group.length, m.slider.length, m.direct.length, m.tile.length], [3, 1, 1, 1], label);
};

test('klasa bramy, garażu albo drzwi z HA wygrywa z każdym ustawieniem karty', async () => {
  for (const device_class of ['gate','garage','door']) {
    const c = {name:'Roleta', attrs:{device_class}};
    await guarded(`${device_class}, automat`, c);
    await guarded(`${device_class}, rooms`, c, own('cover.x'));
    await guarded(`${device_class}, type: shade`, c, own({entity:'cover.x', type:'shade'}));
    await guarded(`${device_class}, locks type: shade`, c, own('cover.x', {security_page:{locks:[{entity:'cover.x', type:'shade'}]}}));
  }
});

test('brama bez klasy: type z YAML, lista locks i nazwa w różnych językach', async () => {
  for (const type of ['gate','garage','door']) await guarded(`type: ${type}`, {name:'Entry'}, own({entity:'cover.x', type}));
  await guarded('locks', {name:'Roleta'}, own('cover.x', {security_page:{locks:['cover.x']}}));
  await guarded('sprzeczne type w dwóch pokojach', {name:'Entry'}, {rooms:[{id:'g', name:'A', covers:['cover.roleta', {entity:'cover.x', type:'shade'}]}, {id:'h', name:'B', covers:[{entity:'cover.x', type:'gate'}]}]});
  for (const name of ['Brama wjazdowa','Garaż','Furtka','Szlaban','Drzwi wejściowe','Front gate','Garage door','Driveway barrier','Garagentor','Einfahrt','Haustür','Garagedeur','Poort','Poarta','Ușă','Garage roller shutter']) {
    await guarded(`${name}, automat`, {name});
    await guarded(`${name}, rooms`, {name}, own('cover.x'));
  }
});

test('niepewne urządzenie jest chronione jak brama, a model sterownika nie czyni go roletą', async () => {
  for (const name of ['Entry','Shelly 2PM','Cover 1','Roller Shutter 3','Roller Shutter','Store entry']) {
    await guarded(name, {name});
    await guarded(`${name}, rooms`, {name}, own('cover.x'));
  }
  const dev = [{id:'d', area:'g', name:'Roller Shutter 3', model:'Roller Shutter / Blind / Curtain'}];
  await guarded('Entry na sterowniku rolet', {name:'Entry', device:'d'}, {}, dev);
  await guarded('nazwa urządzenia wskazuje bramę', {name:'Roleta', device:'d'}, {}, [{id:'d', area:'g', name:'Brama', model:'X'}]);
});

test('brama, której integracja podaje klasę rolety, jest chroniona nazwą', async () => {
  for (const name of ['Brama wjazdowa','Garage','Front gate','Garage roller shutter','Sektionaltor','Rolltor','Flügeltor','Schuifpoort','Tuinhek','Barieră acces','Garaj']) {
    for (const device_class of ['shutter','shade']) await guarded(`${name} (${device_class})`, {name, attrs:{device_class}});
  }
});

test('lista locks działa w obu sekcjach Ochrony naraz, także przy type: shade', async () => {
  const item = {entity:'cover.x', type:'shade'};
  for (const [a, b] of [['security_page','security'], ['security','security_page']]) {
    await guarded(`locks tylko w ${b}`, {name:'Entry'}, own(item,{[a]:{windows:['binary_sensor.okno']}, [b]:{locks:['cover.x']}}));
    await guarded(`różne locks, brama w ${b}`, {name:'Entry'}, own(item,{[a]:{locks:['lock.inny']}, [b]:{locks:[{entity:'cover.x', type:'shade'}]}}));
  }
});

test('okno dachowe, markiza i przepustnica nigdy nie ruszają z roletami ani suwakiem; nieznana klasa jest chroniona', async () => {
  for (const device_class of ['window','awning','damper']) {
    for (const config of [{}, own('cover.x')]) {
      const m = await moves({name:'Taras', attrs:{device_class}}, config);
      assert.deepEqual([m.group, m.slider, m.direct], [[], [], ['open_cover']], device_class);
    }
  }
  await guarded('nieznana klasa', {name:'Taras', attrs:{device_class:'nowa_klasa'}}, own('cover.x'));
});

test('zwykłe rolety działają jak dotąd', async () => {
  for (const name of ['Roleta sypialnia','Living room blind','Kitchen shutter','Zasłona','Żaluzja','Outdoor blind','Rollo Küche','Gordijn','Rollladen Wohnzimmer','Rolladen Küche']) await free(name, {name});
  for (const device_class of ['shade','blind','curtain','shutter']) {
    await free(`X (${device_class})`, {name:'X', attrs:{device_class}});
    await free(`Garage window blind (${device_class})`, {name:'Garage window blind', attrs:{device_class}});
  }
  await free('roleta na drzwiach z klasą', {name:'Roleta drzwi tarasowe', attrs:{device_class:'shutter'}});
  await free('type: shade dla nierozpoznanej', {name:'Shelly 2PM'}, own({entity:'cover.x', type:'shade'}));
});

test('pierwsze stuknięcie od razu przerywa animację i odświeża widok, żeby było widać „Stuknij ponownie”', async () => {
  for (const [id, dataset] of [['cover.x',{act:'gate-open'}], ['cover.x',{act:'cover', cmd:'open_cover'}], ['lock.x',{act:'lock', cmd:'unlock'}]]) {
    const hass = makeHass({entities:[{id:'cover.x', name:'Brama', state:'closed'}, {id:'lock.x', name:'Drzwi', state:'locked'}]});
    const sent = [], steps = [];
    hass.callService = async (d, service) => { sent.push(service); };
    const card = cardWith(hass);
    card.getModel();
    for (const k of ['render','navigate','toast']) card[k] = () => {};
    card.enterSection = {classList:{remove(){ steps.push('stop'); }}};
    card.queue = () => { steps.push(card.enterSection ? 'zablokowane' : 'odśwież'); };
    card.click({target:{closest:sel => sel === 'button' ? {dataset:{...dataset, id}, closest:()=>null} : null}, preventDefault(){}, stopPropagation(){}});
    await wait();
    clearTimeout(card.lockArmTimer);
    assert.deepEqual(sent, [], `${id} ${dataset.act}`);
    assert.ok(card.lockArm);
    assert.deepEqual(steps.slice(0,2), ['stop','odśwież'], `${id} ${dataset.act}`);
  }
});

/* ---------- światła: funkcje urządzeń ---------- */
const lightIds = async (names, state, extra = {}, config = {}) => {
  const hass = makeHass({areas:extra.noArea ? [] : [{id:'k', name:'Dom'}], devices:extra.devices || [], entities:[
    ...names.map((name, i) => ({id:`switch.s_${i}`, name, state, area:extra.noArea ? undefined : 'k', ...(extra.device ? {device:extra.device} : {})})),
    {id:'light.lampa', name:'Lampa', state, area:extra.noArea ? undefined : 'k'}, ...(extra.entities || [])]});
  const sent = [];
  hass.callService = async (d, service, data) => { sent.push(service, [].concat(data.entity_id).sort()); };
  const card = cardWith(hass, config);
  for (const k of ['queue','render','navigate','toast']) card[k] = () => {};
  if (state === 'on' || extra.noArea) await card.allOff(); else await card.toggleRoom('k');
  return sent;
};
const FUNCTIONS = ['Led Salon Mic Enable','Led_Salon Mic EnableLed_Salon','Lampa microphone','Taśma LED mikrofon','LED Musik Mikrofon','LED microfoon','AC display light','AC Panel light','Panel light','580a0b3cdef1 Panel light','PIR LED','LED Rhythm','LED Automation','Indicator light','Salon A/C light','Lamp sound reactive','LED music sync','Doorbell LED','Dzwonek LED','Klingel LED','Motion detection light','Lampa wykrywanie ruchu','LED speaker','LED buzzer','Light schedule','Night light mode','Light auto off','Lamp timer'];

test('funkcje urządzeń nie są włączane ani wyłączane razem ze światłami', async () => {
  assert.deepEqual(await lightIds(FUNCTIONS,'on'), ['turn_off', ['light.lampa']]);
  assert.deepEqual(await lightIds(FUNCTIONS,'off'), ['turn_on', ['light.lampa']]);
  assert.deepEqual(await lightIds(FUNCTIONS,'on',{noArea:true}), ['turn_off', ['light.lampa']]);
});

test('przełącznik na urządzeniu klimatyzacji, kamery itp. to jego funkcja, także bez obszarów', async () => {
  for (const host of ['climate.ac','camera.ogrod','media_player.tv','vacuum.robot']) {
    for (const noArea of [false, true]) {
      const extra = {noArea, device:'d', devices:[{id:'d', name:'Urządzenie'}], entities:[{id:host, name:'Urządzenie', state:'idle', device:'d'}]};
      assert.deepEqual(await lightIds(['Panel light','Camera light'],'on',extra), ['turn_off', ['light.lampa']], `${host} ${noArea}`);
    }
  }
});

test('prawdziwe światła i świadomy wybór nadal działają, exclude_lights wygrywa', async () => {
  const lamps = ['Światło kuchnia','Panel LED kuchnia','Music room light','Display cabinet light','Podświetlenie LED szafek','Sensor light','Ceramic lamp','Modern lamp','Acrylic lamp','Terrace light','Camera light','Motion Sensor Light','Music Studio Light','Kitchen panel light','PIR light'];
  assert.equal((await lightIds(lamps,'on'))[1].length, lamps.length + 1);
  const pick = ['switch.s_0'];
  assert.deepEqual((await lightIds(['Lampa microphone'],'off',{},{light_switches:pick}))[1], ['light.lampa','switch.s_0']);
  assert.deepEqual((await lightIds(['Lampa microphone'],'off',{},{light_switches:pick, exclude_lights:pick}))[1], ['light.lampa']);
});

/* ---------- alarmy ---------- */
function home(sensor, config = {}) {
  const hass = makeHass({areas:[{id:'k', name:'Dom'}], entities:[
    {id:'binary_sensor.okno', name:'Okno', state:'off', area:'k', attrs:{device_class:'window'}},
    {id:'binary_sensor.alarm', name:'<b>Czujnik</b>', area:'k', ...sensor}]});
  const card = cardWith(hass, config);
  card.queue = () => {};
  card.hour = () => 12;
  const m = card.getModel();
  card.overview(m.rows, m.rooms);
  return card;
}
const PARTIAL = {security_page:{windows:['binary_sensor.okno']}};
const on = (device_class, more = {}) => ({state:'on', attrs:{device_class}, ...more});

test('dym, czad, gaz i zalanie zawsze dają stały alarm, także spoza Ochrony', () => {
  for (const config of [{}, PARTIAL, {security_page:{}}, {security:{windows:['binary_sensor.okno']}}]) {
    for (const dc of ['smoke','carbon_monoxide','gas','moisture']) {
      const card = home(on(dc),config);
      assert.equal(card.snapshot.mood, 'alert', `${dc} ${JSON.stringify(config)}`);
      assert.ok(card.snapshot.chips.some(([, text]) => text.includes('Czujnik')), dc);
    }
  }
});

test('brak alarmu: czujnik wyłączony, ukryty w HA albo inna klasa spoza Ochrony', () => {
  for (const sensor of [{state:'off', attrs:{device_class:'smoke'}}, {state:'unavailable', attrs:{device_class:'smoke'}}, on('smoke',{hidden:true}), on('safety'), on('tamper'), on('problem'), on('motion')]) {
    assert.notEqual(home(sensor,PARTIAL).snapshot.mood, 'alert', JSON.stringify(sensor));
  }
  for (const dc of ['safety','tamper']) assert.equal(home(on(dc),{security_page:{co:['binary_sensor.alarm']}}).snapshot.mood, 'alert', dc);
});

test('zakładka Ochrona pokazuje czujnik spoza listy raz, a jego nazwa jest tekstem', () => {
  for (const [config, label] of [[PARTIAL,'poza listą'], [{security_page:{co:['binary_sensor.alarm']}},'na liście']]) {
    const card = home(on('smoke'),config);
    let html = '';
    card.setHTML = (sel, value) => { if (sel.startsWith('#security-')) html += value; };
    card.renderSecurity();
    assert.match(html, /data-bad="true"/, label);
    assert.match(html, /&lt;b&gt;Czujnik/, label);
    assert.doesNotMatch(html, /<b>Czujnik/, label);
    assert.equal((html.match(/data-id="binary_sensor\.alarm"/g) || []).length, 1, label);
  }
});

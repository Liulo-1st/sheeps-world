// Szybkie menu pokoju (koło): domyślnie wyłączone, tylko światła, temperatura i pewne rolety
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const dim = {supported_color_modes:['brightness'], brightness:128};
const entities = [
  {id:'light.a', name:'Sufit', state:'on', attrs:dim},
  {id:'light.b', name:'LED', state:'off', attrs:{supported_color_modes:['color_temp']}},
  {id:'switch.c', name:'Kinkiet', state:'off'},
  {id:'light.onoff', name:'Zwykła', state:'off', attrs:{supported_color_modes:['onoff']}},
  ...[1,2,3,4,5,6,7].map(n => ({id:`switch.l${n}`, name:`Lampa ${n}`, state:n === 1 ? 'on' : 'off'})),
  {id:'light.gone', name:'Brak', state:'unavailable', attrs:dim},
  {id:'cover.blind', name:'Roleta', state:'open', attrs:{device_class:'shutter', current_position:60, supported_features:15}},
  {id:'cover.simple', name:'Roleta 2', state:'closed', attrs:{device_class:'shutter', supported_features:11}},
  {id:'cover.gate', name:'Brama', state:'closed', attrs:{device_class:'gate', supported_features:15}},
  {id:'cover.garage', name:'Garaż', state:'closed', attrs:{device_class:'garage', supported_features:15}},
  {id:'cover.mystery', name:'Napęd', state:'closed', attrs:{current_position:0, supported_features:15}},
  {id:'cover.awning', name:'Markiza', state:'closed', attrs:{device_class:'awning', supported_features:15}},
  {id:'lock.door', name:'Drzwi', state:'locked'},
  {id:'climate.ac', name:'Klima', state:'cool', attrs:{temperature:22, hvac_modes:['off','cool'], supported_features:1}},
  {id:'climate.trv', name:'Głowica', state:'heat', attrs:{temperature:20, hvac_modes:['off','heat'], supported_features:1, hvac_action:'heating'}},
  {id:'climate.off', name:'Wyłączony', state:'off', attrs:{temperature:20, supported_features:1}},
  {id:'climate.range', name:'Zakres', state:'heat_cool', attrs:{temperature:null, target_temp_low:18, target_temp_high:24, supported_features:2}},
];
const rooms = [
  {id:'dim', name:'Salon', lights:['light.a','light.b','switch.c'], climate:['climate.ac','climate.trv'], covers:['cover.blind','cover.gate','cover.garage','cover.mystery','cover.awning','lock.door']},
  {id:'one', name:'Łazienka', lights:['switch.c']},
  {id:'onedim', name:'Biuro', lights:['light.a']},
  {id:'many', name:'Hol', lights:['switch.l1','switch.l2','switch.l3','switch.l4','switch.l5','switch.l6','switch.l7']},
  {id:'manydim', name:'Strych', lights:['light.a','light.b','switch.l1','switch.l2','switch.l3']},
  {id:'gates', name:'Garaż', covers:['cover.gate','cover.garage','cover.mystery','cover.awning'], climate:['climate.off','climate.range']},
  {id:'blinds', name:'Taras', covers:['cover.blind','cover.simple','cover.blind']},
];

function setup(config = {}) {
  const k = loadCard(), c = new k.AuraDomu(), sent = [];
  for (const m of ['queue','render','toast','navigate']) c[m] = (...a) => { if (m === 'navigate') sent.push(['navigate', ...a]); };
  c.config = {rooms, room_menu:true, ...config};
  c._hass = makeHass({entities});
  c._hass.callService = async (...a) => { sent.push(a); };
  c.applyLang();
  const room = id => c.getModel().rooms.find(r => r.id === id);
  const keys = (kind, id) => Array.from(c.ringOptions(kind, room(id)), o => o.key);
  const run = (kind, id, key) => { c.ring = {kind, id, ready:true}; c.ringRun(key); };
  // obiekty powstają w osobnym kontekście, dlatego porównujemy zwykłe kopie
  const calls = () => JSON.parse(JSON.stringify(sent));
  return {c, sent, calls, room, keys, run, storage:k.storage};
}

test('domyślnie wyłączone: kafelki bez ikon; wybór na ekranie ma pierwszeństwo przed YAML', () => {
  const {c, room, storage} = setup({room_menu:undefined});
  assert.equal(c.roomMenu(), false);
  assert.doesNotMatch(c.roomTiles([room('dim')]), /data-ring|ring-strip/);
  storage.set('aura-domu:roommenu', 'on');
  assert.equal(c.roomMenu(), true);
  assert.match(c.roomTiles([room('dim')]), /ring-strip/);
  c.config.room_menu = true;
  storage.set('aura-domu:roommenu', 'off');
  assert.equal(c.roomMenu(), false);
  storage.set('aura-domu:roommenu', 'xyz');
  assert.equal(c.roomMenu(), true);
  c.config.room_menu = 'false';
  assert.equal(c.roomMenu(), false);
});

test('reset ekranu wyłącza menu', () => {
  const {c, storage} = setup({room_menu:undefined});
  c.wake = () => {};
  storage.set('aura-domu:roommenu', 'on');
  c.resetScreen();
  assert.equal(c.roomMenu(), false);
});

test('kafelek pokazuje tylko to, co pokój ma', () => {
  const {c, room} = setup(), kinds = id => [...c.roomTiles([room(id)]).matchAll(/data-act="ring" data-ring="(\w+)"/g)].map(m => m[1]);
  // światła: menu otwiera przytrzymanie żarówki, więc pasek nie powtarza tego przycisku (uwaga testera)
  assert.deepEqual(kinds('dim'), ['climate','blinds']);
  assert.match(c.roomTiles([room('dim')]), /<button class="bulb" data-act="room" data-id="dim" data-ring="light"/);
  assert.deepEqual(kinds('one'), []);
  assert.doesNotMatch(c.roomTiles([room('one')]), /data-ring/);
  assert.deepEqual(kinds('gates'), []);
  assert.deepEqual(kinds('blinds'), ['blinds']);
  // kafelek bez świateł nie może mieć przycisku w przycisku
  assert.match(c.roomTiles([room('blinds')]), /^<article/);
});

test('światła: opcje zależą od lamp i jest ich najwyżej 6', () => {
  const {c, room, keys} = setup();
  assert.deepEqual(keys('light','dim'), ['light.a','light.b','switch.c','level-50','level-100','all-off']);
  assert.deepEqual(keys('light','one'), []);
  assert.deepEqual(keys('light','onedim'), ['level-25','level-50','level-100','all-off']);
  assert.deepEqual(keys('light','many'), ['switch.l1','switch.l2','switch.l3','more','all-on','all-off']);
  assert.deepEqual(keys('light','manydim'), ['light.a','light.b','level-50','level-100','more','all-off']);
  for (const r of c.getModel().rooms) for (const kind of ['light','climate','blinds']) assert.ok(c.ringOptions(kind, r).length <= 6, `${r.id}/${kind}`);
  assert.equal(c.canDim(c.row('light.onoff')), false);
  assert.equal(c.canDim(c.row('switch.c')), false);
  assert.equal(c.ringOptions('light', room('dim')).find(o => o.key === 'level-50').on, true);
});

test('jasność zmienia tylko zapalone lampy, a gdy żadna się nie świeci, wszystkie ze ściemnianiem', async () => {
  const {c, calls, sent, run} = setup();
  run('light','dim','level-100');
  assert.deepEqual(calls(), [['light','turn_on',{entity_id:['light.a'], brightness_pct:100}]]);
  sent.length = 0;
  c._hass.states['light.a'] = {...c._hass.states['light.a'], state:'off'};
  c.invalidate();
  run('light','dim','level-50');
  assert.deepEqual(calls(), [['light','turn_on',{entity_id:['light.a','light.b'], brightness_pct:50}]]);
});

test('zgaszenie obejmuje tylko zapalone światła pokoju, a „Więcej” otwiera pokój', () => {
  const {calls, sent, run} = setup();
  run('light','many','all-off');
  assert.deepEqual(calls(), [['homeassistant','turn_off',{entity_id:['switch.l1']}]]);
  sent.length = 0;
  run('light','many','more');
  assert.deepEqual(calls(), [['navigate','room','many']]);
});

test('rolety: brama, garaż, markiza, zamek i nieznany napęd nigdy nie dostają polecenia', () => {
  const {calls, sent, keys, run, c, room} = setup();
  assert.deepEqual(keys('blinds','dim'), ['open','half','close','stop']);
  assert.deepEqual(keys('blinds','gates'), []);
  for (const key of ['open','half','close','stop']) run('blinds','dim',key);
  assert.equal(sent.length, 4);
  for (const [domain, , data] of calls()) { assert.equal(domain, 'cover'); assert.deepEqual(data.entity_id, ['cover.blind']); }
  sent.length = 0;
  for (const key of ['open','half','close','stop']) run('blinds','gates',key);
  assert.equal(sent.length, 0);
  // pokój z dwiema roletami: 50% tylko dla tej, która obsługuje pozycję, bez powtórzeń
  assert.equal(c.ringShades(room('blinds')).length, 2);
  run('blinds','blinds','half');
  assert.deepEqual(calls()[0], ['cover','set_cover_position',{entity_id:['cover.blind'], position:50}]);
  run('blinds','blinds','open');
  assert.deepEqual(calls()[1][2], {entity_id:['cover.blind','cover.simple']});
});

test('roleta rozpoznana jako brama przy otwartym menu nie przyjmie już polecenia', () => {
  const {c, sent, run} = setup();
  assert.equal(c.ringOptions('blinds', c.ringRoom('dim')).length, 4);
  c._hass.states['cover.blind'] = {...c._hass.states['cover.blind'], attributes:{...c._hass.states['cover.blind'].attributes, device_class:'gate'}};
  c.invalidate();
  run('blinds','dim','open');
  assert.equal(sent.length, 0);
});

test('temperatura: najpierw zwykły termostat; wyłączony i z zakresem bez menu', () => {
  const {c, keys, run} = setup(), steps = [];
  c.stepTemp = (...a) => steps.push(a);
  assert.deepEqual(keys('climate','dim'), ['up:climate.trv','down:climate.trv']);
  assert.equal(c.ringState('climate', c.ringRoom('dim')).title, 'Głowica');
  assert.deepEqual(keys('climate','gates'), []);
  run('climate','dim','up:climate.trv');
  run('climate','dim','down:climate.trv');
  assert.deepEqual(steps, [['climate.trv',1],['climate.trv',-1]]);
  // termostat wyłączył się przy otwartym menu: przycisk nie zmieni w zamian klimatyzacji
  c._hass.states['climate.trv'] = {...c._hass.states['climate.trv'], state:'off'};
  c.invalidate();
  run('climate','dim','up:climate.trv');
  assert.equal(steps.length, 2);
});

test('puszczenie palca po przytrzymaniu niczego nie naciska ani nie przełącza świateł', () => {
  const {c, sent} = setup();
  c.ring = {kind:'light', id:'dim', ready:false};
  c.ringRun('all-off');
  assert.equal(sent.length, 0);
  let toggled = 0;
  c.toggleRoom = () => { toggled++; };
  const btn = {dataset:{act:'room', id:'dim'}, closest:() => null};
  const ev = {target:{closest:sel => sel === 'button' ? btn : null}, preventDefault(){}, stopPropagation(){}};
  c.ringSkip = true;
  c.click(ev);
  assert.equal(toggled, 0);
  c.click(ev);
  assert.equal(toggled, 1);
});

test('przytrzymanie przerywa tylko ten wskaźnik, który je zaczął', () => {
  const {c} = setup();
  const btn = {dataset:{ring:'light', id:'dim', act:'room'}, classList:{add(){}, remove(){}}};
  const down = {pointerId:5, button:0, isPrimary:true, clientX:10, clientY:10, target:{closest:() => btn}};
  c.ringDown(down);
  c.ringMove({pointerId:9, clientX:200, clientY:10});
  c.ringEnd({pointerId:9});
  assert.ok(c.press);
  c.ringMove({pointerId:5, clientX:15, clientY:10});
  assert.ok(c.press);
  c.ringMove({pointerId:5, clientX:40, clientY:10});
  assert.equal(c.press, null);
  c.ringDown(down);
  c.ringEnd({pointerId:5});
  assert.equal(c.press, null);
  clearTimeout(c.ringEndTimer);
});

test('menu jest przetłumaczone, a nazwy urządzeń są kodowane', () => {
  for (const [lang, text] of [['en','Warmer'],['de','Wärmer'],['ro','Mai cald']]) {
    const {c, room} = setup({language:lang});
    assert.equal(c.ringOptions('climate', room('dim'))[0].cap, text);
  }
  const {c} = setup({rooms:[{id:'x', name:'<img>', lights:['light.a']}]});
  assert.doesNotMatch(c.roomTiles(c.getModel().rooms), /<img>/);
});

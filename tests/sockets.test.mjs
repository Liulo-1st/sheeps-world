// 0.18.8 (Piotr): sekcja „Gniazdka” w pokojach – wykrywanie, moc, ręczne dodanie i ukrycie, bez zwykłych przełączników.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const plain = v => JSON.parse(JSON.stringify(v));
const home = () => makeHass({
  areas:[{id:'salon', name:'Salon'}, {id:'lazienka', name:'Łazienka'}, {id:'kuchnia', name:'Kuchnia'}],
  devices:[{id:'d_tv', area:'salon'}, {id:'d_pralka', area:'lazienka'}, {id:'d_rel', area:'kuchnia'}],
  entities:[
    {id:'switch.salon_socket_1', name:'Salon_socket_plug 1', area:'salon', state:'on'},
    {id:'switch.tv_plug', name:'TV plug', device:'d_tv', state:'on', attrs:{device_class:'outlet'}},
    {id:'sensor.tv_plug_power', name:'TV plug power', device:'d_tv', state:'52.4', attrs:{device_class:'power', unit_of_measurement:'W'}},
    {id:'switch.tv_plug_child_lock', name:'TV plug Child lock', device:'d_tv', state:'off'},
    {id:'switch.tv_plug_led', name:'TV plug LED indicator', device:'d_tv', state:'on'},
    {id:'switch.pralka_plug', name:'pralka_plug', device:'d_pralka', state:'off'},
    {id:'switch.pralka_plug_protect', name:'Pralka Plug Outlet control protect', device:'d_pralka', state:'off', category:'config'},
    {id:'switch.salon_lamp', name:'Salon lamp', area:'salon', state:'off'},
    {id:'switch.kitchen_light_1', name:'Kitchen_Light 1', device:'d_rel', state:'off'},
    {id:'switch.sonoff_r4_przekaznik', name:'Sonoff-R4 Przekaźnik Kuchnia', device:'d_rel', state:'off'},
  ],
});
const room = (c, id) => { c.getModel(); return c.allRooms.find(r => r.id === id); };
const ids = list => plain((list || []).map(i => i.entity)).sort();

test('wykrywa gniazdka w pokojach, ale nie światła, ustawienia urządzeń ani zwykłe przekaźniki', () => {
  const c = cardWith(home(), {});
  assert.deepEqual(ids(room(c, 'salon').sockets), ['switch.salon_socket_1', 'switch.tv_plug']);
  assert.ok(ids(room(c, 'salon').lights).includes('switch.salon_lamp'), 'lampa zostaje światłem');
  assert.deepEqual(ids(room(c, 'lazienka').sockets), ['switch.pralka_plug']);
  assert.equal(room(c, 'kuchnia').sockets, undefined, 'przekaźnik i światło to nie gniazdka – brak sekcji');
});

test('kafelek gniazdka: włącz/wyłącz i moc z czujnika tego samego urządzenia', () => {
  const c = cardWith(home(), {});
  const html = c.socketTile({entity:'switch.tv_plug', name:'TV'});
  assert.match(html, /data-act="toggle" data-id="switch.tv_plug"/);
  assert.match(html, /52 W/);
  assert.doesNotMatch(c.socketTile({entity:'switch.salon_socket_1'}), / W</);
});

test('ręcznie: kategoria „Gniazdko” dodaje przekaźnik, „Inne” ukrywa gniazdko; zapis przechodzi czyszczenie ustawień', () => {
  const c = cardWith(home(), {});
  c.setPrefs(p => { p.entities['switch.sonoff_r4_przekaznik'] = {kind:'socket'}; p.entities['switch.salon_socket_1'] = {kind:'other'}; });
  c.invalidate();
  assert.deepEqual(ids(room(c, 'kuchnia').sockets), ['switch.sonoff_r4_przekaznik']);
  assert.deepEqual(ids(room(c, 'salon').sockets), ['switch.tv_plug']);
  assert.equal(c.prefs().entities['switch.sonoff_r4_przekaznik'].kind, 'socket');
  c.setPrefs(p => { p.entities['switch.tv_plug'] = {hidden:true}; });
  c.invalidate();
  assert.equal(room(c, 'salon').sockets, undefined);
});

test('gniazdko przeniesione do innego pokoju i kategoria w oknie edycji', () => {
  const c = cardWith(home(), {});
  c.setPrefs(p => { p.entities['switch.pralka_plug'] = {room:'kuchnia'}; p.entities['switch.sonoff_r4_przekaznik'] = {kind:'socket', room:'salon'}; });
  c.invalidate();
  assert.deepEqual(ids(room(c, 'kuchnia').sockets), ['switch.pralka_plug']);
  assert.ok(ids(room(c, 'salon').sockets).includes('switch.sonoff_r4_przekaznik'));
});

test('własne rooms z YAML: gniazdka z obszaru HA o tym samym id albo nazwie; bez tych już wpisanych; sockets: [] wyłącza', () => {
  const c = cardWith(home(), {rooms:[
    {id:'salon', name:'Salon', lights:[{entity:'switch.salon_lamp'}, {entity:'switch.salon_socket_1'}]},
    {id:'bath', name:'Łazienka'},
    {id:'kuchnia', name:'Kuchnia', sockets:[]},
    {id:'k', name:'K', sockets:[{entity:'switch.pralka_plug'}]},
  ]});
  assert.deepEqual(ids(room(c, 'salon').sockets), ['switch.tv_plug'], 'gniazdko wpisane jako światło zostaje światłem');
  assert.ok(ids(room(c, 'salon').lights).includes('switch.salon_socket_1'));
  assert.equal(room(c, 'bath').sockets, undefined, 'pralka_plug jest już wpisana w pokoju K');
  assert.deepEqual(ids(room(c, 'k').sockets), ['switch.pralka_plug']);
  assert.equal(room(c, 'kuchnia')?.sockets?.length ?? 0, 0);
  const c2 = cardWith(home(), {rooms:[{id:'x', name:'Łazienka'}]});
  assert.deepEqual(ids(room(c2, 'x').sockets), ['switch.pralka_plug'], 'po nazwie obszaru');
});

test('ręcznie w Sheep’s World: gniazdko wpisane w YAML jako światło przechodzi do Gniazdek po wyborze kategorii „Gniazdko”', () => {
  const c = cardWith(home(), {rooms:[{id:'salon', name:'Salon', lights:[{entity:'switch.salon_lamp'}, {entity:'switch.salon_socket_1'}]}, {id:'k', name:'Kuchnia'}]});
  c.setPrefs(p => { p.entities['switch.salon_socket_1'] = {kind:'socket'}; p.entities['switch.sonoff_r4_przekaznik'] = {kind:'socket', room:'k'}; });
  c.invalidate();
  assert.ok(!ids(room(c, 'salon').lights).includes('switch.salon_socket_1'));
  assert.ok(ids(room(c, 'salon').sockets).includes('switch.salon_socket_1'));
  assert.ok(ids(room(c, 'k').sockets).includes('switch.sonoff_r4_przekaznik'));
});

test('gniazdko nazwane od sprzętu („Lodówka”) rozpoznane po modelu urządzenia w HA; przełączniki pralki nie', () => {
  const c = cardWith(makeHass({
    areas:[{id:'kuchnia', name:'Kuchnia'}],
    devices:[{id:'d_plug', area:'kuchnia', name:'Gniazdko 3', model:'Zigbee smart plug', manufacturer:'SONOFF'}, {id:'d_alexa', area:'kuchnia', name:'Czajnik', model:'Alexa Smart Plug'}, {id:'d_wm', area:'kuchnia', name:'Pralka', model:'WW90T'}],
    entities:[
      {id:'switch.lodowka', name:'Lodówka', device:'d_plug', state:'on'},
      {id:'switch.lodowka_child_lock', name:'Lodówka Child lock', device:'d_plug', state:'off'},
      {id:'switch.czajnik', name:'Czajnik', device:'d_alexa', state:'off'},
      {id:'switch.pralka_prewash', name:'Pralka Prewash', device:'d_wm', state:'off'},
    ],
  }), {});
  assert.deepEqual(ids(room(c, 'kuchnia').sockets), ['switch.czajnik', 'switch.lodowka']);
});

test('dwa czujniki mocy: pomija „zużycie własne” gniazdka; ręczny wybór w oknie urządzenia wygrywa', () => {
  const c = cardWith(makeHass({
    areas:[{id:'kuchnia', name:'Kuchnia'}],
    devices:[{id:'d_p', area:'kuchnia', name:'Lodówka', model:'Smart plug'}],
    entities:[
      {id:'switch.lodowka', name:'Lodówka', device:'d_p', state:'on'},
      {id:'sensor.lodowka_zuzycie_wlasne', name:'Lodówka zużycie własne', device:'d_p', state:'0.6', attrs:{device_class:'power', unit_of_measurement:'W'}},
      {id:'sensor.lodowka_moc', name:'Lodówka moc', device:'d_p', state:'85', attrs:{device_class:'power', unit_of_measurement:'W'}},
    ],
  }), {});
  c.queue = () => {}; c.toast = () => {};
  assert.equal(c.socketPower({entity:'switch.lodowka'}).id, 'sensor.lodowka_moc');
  assert.match(c.socketTile({entity:'switch.lodowka'}), /85 W/);
  const p = c.pickOptions('sockpow', 'switch.lodowka');
  assert.equal(p.options.length, 3);
  c.picking = {kind:'sockpow', id:'switch.lodowka'}; c.closePicker = () => {};
  c.choosePicked('sensor.lodowka_zuzycie_wlasne');
  assert.equal(c.prefs().entities['switch.lodowka'].power, 'sensor.lodowka_zuzycie_wlasne');
  assert.equal(c.socketPower({entity:'switch.lodowka'}).id, 'sensor.lodowka_zuzycie_wlasne');
});

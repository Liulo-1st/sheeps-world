// Ręczne ustawianie przełącznika jako światła: karta prosi o brakujący pokój albo kategorię,
// a sam wybór pokoju nie robi światła z czajnika
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const makeHome = () => makeHass({areas:[{id:'k', name:'Kuchnia'}, {id:'s', name:'Salon'}], entities:[
  {id:'switch.czajnik', name:'Czajnik', state:'on', area:'k'},
  {id:'switch.relay', name:'Relay', state:'on'},
  {id:'switch.fan_wall', name:'Fan wall', state:'on', area:'k'},
  {id:'fan.sufit', name:'Wentylator', state:'on', area:'k'},
  {id:'light.lampa', name:'Lampa', state:'on', area:'k'},
  {id:'light.strip', name:'Strip', state:'on', area:'s'},
  {id:'cover.brama', name:'Wjazd', state:'closed'},
]});
const OWN = {rooms:[{id:'k', name:'Kuchnia', lights:['light.lampa']}, {id:'s', name:'Salon', lights:['light.strip']}]};
function card(entities, config = {}) {
  const c = cardWith(makeHome(), config), empty = {v:1, entities:{}, rooms:{}, cameras:{}, energy:{}};
  c.store = {user:{...empty, entities}, system:{...empty}, status:'local'};
  c.storeFor = c.localKey();
  c.prefsCache = null;
  c.invalidate();
  return c;
}
const items = (c, room, key = 'lights') => (c.getModel().roomsCfg.find(r=>r.id === room)?.[key] || []).map(i=>typeof i === 'string' ? {entity:i} : i);
const has = (c, room, id, key) => items(c,room,key).some(i=>i.entity === id);
const needs = (c, id) => c.placeNeeds(c.row(id));

test('kategoria „światło” bez pokoju: karta prosi o pokój, po wyborze urządzenie jest światłem', () => {
  for (const [id, config] of [['switch.czajnik',OWN], ['switch.relay',OWN], ['switch.relay',{}]]) {
    assert.equal(needs(card({[id]:{kind:'light'}},config),id), 'room');
    assert.equal(needs(card({[id]:{kind:'light', room:'usuniety'}},config),id), 'room');
    const c = card({[id]:{kind:'light', room:'s'}},config);
    assert.equal(needs(c,id), '');
    assert.equal(c.isLight(c.row(id)), true);
    assert.ok(has(c,'s',id));
  }
  const auto = card({'switch.czajnik':{kind:'light'}});
  assert.equal(needs(auto,'switch.czajnik'), '');
  assert.ok(has(auto,'k','switch.czajnik'));
});

test('sam pokój nie robi światła ze zwykłego przełącznika, karta prosi o kategorię', () => {
  for (const config of [OWN, {}]) {
    const c = card({'switch.czajnik':{room:'s'}},config);
    assert.equal(c.isLight(c.row('switch.czajnik')), false);
    assert.ok(!has(c,'s','switch.czajnik'));
    assert.equal(needs(c,'switch.czajnik'), 'kind');
  }
});

test('kategoria „inne” razem z pokojem nigdy nie jest światłem', () => {
  for (const id of ['switch.czajnik','light.lampa']) for (const config of [OWN, {}]) {
    const c = card({[id]:{room:'s', kind:'other'}},config);
    assert.equal(c.isLight(c.row(id)), false);
    assert.ok(!has(c,'s',id));
    assert.equal(needs(c,id), '');
  }
});

test('przeniesiony wentylator pozostaje wentylatorem', () => {
  for (const id of ['switch.fan_wall','fan.sufit']) for (const config of [OWN, {}]) {
    const c = card({[id]:{room:'s'}},config);
    assert.equal(c.isLight(c.row(id)), false, id);
    assert.equal(items(c,'s').find(i=>i.entity === id)?.type, 'fan', id);
  }
});

test('przenoszona pozycja z YAML zachowuje rodzaj, nazwę i listę', () => {
  const config = {rooms:[
    {id:'k', name:'Kuchnia', lights:[{entity:'switch.relay', name:'Blat'}], sensors:[{entity:'switch.czajnik', name:'Czajnik'}], covers:[{entity:'cover.brama', name:'Brama', type:'gate'}]},
    {id:'s', name:'Salon', lights:['light.strip']}]};
  const c = card({'switch.relay':{room:'s'}, 'switch.czajnik':{room:'s'}, 'cover.brama':{room:'s'}},config);
  assert.equal(items(c,'s').find(i=>i.entity === 'switch.relay')?.name, 'Blat');
  assert.equal(c.isLight(c.row('switch.relay')), true);
  assert.ok(has(c,'s','switch.czajnik','sensors'));
  assert.equal(c.isLight(c.row('switch.czajnik')), false);
  assert.equal(items(c,'s','covers').find(i=>i.entity === 'cover.brama')?.type, 'gate');
  assert.ok(!has(c,'k','cover.brama','covers'));
  assert.equal(config.rooms[0].covers[0].type, 'gate');
});

test('light_switches działa też przy przeniesieniu; ukryte urządzenie o nic nie prosi', () => {
  const c = card({'switch.relay':{room:'s'}},{light_switches:['switch.relay']});
  assert.equal(c.isLight(c.row('switch.relay')), true);
  assert.equal(needs(card({'switch.relay':{kind:'light', hidden:true}},OWN),'switch.relay'), '');
});

test('okno urządzenia i „Do sprawdzenia” pokazują, czego brakuje', () => {
  const c = card({'switch.relay':{kind:'light'}, 'switch.czajnik':{room:'s'}},OWN);
  const html = {};
  c.setHTML = (sel, text) => { html[sel] = text; };
  c.$ = () => ({close(){}});
  c.editing = {type:'entity', id:'switch.relay'};
  c.renderEditor();
  assert.match(html['.aura-dialog'], /ed-room need/);
  assert.match(html['.aura-dialog'], /Wybierz pokój…/);
  assert.match(html['.aura-dialog'], /Bez niego to urządzenie nie pojawi się/);
  c.editing = {type:'entity', id:'switch.czajnik'};
  c.renderEditor();
  assert.match(html['.aura-dialog'], /Sheep’s World nie wie, czym jest to urządzenie/);
  assert.doesNotMatch(html['.aura-dialog'], /ed-room need/);
  c.editing = {type:'entity', id:'light.lampa'};
  c.renderEditor();
  assert.doesNotMatch(html['.aura-dialog'], /ed-need/);
  c.devFilter = 'check';
  c.renderDevList();
  assert.match(html['#dev-list'], /data-id="switch\.relay"/);
  assert.match(html['#dev-list'], /data-id="switch\.czajnik"/);
  assert.doesNotMatch(html['#dev-list'], /light\.lampa/);
});

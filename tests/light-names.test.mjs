// Filtr nazw i typów (0.17.3): mylnie nazwane urządzenie nie może być sterowane razem ze światłami.
// Sprawdzane są faktyczne wywołania callService na atrapie HA: wyłączanie i włączanie, dom i pokój.
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const APPLIANCES = ['Czajnik LED','Gniazdko LED','Wentylator sufitowy','Grzejnik z lampką','Pompa LED','Lodówka LED','Piekarnik LED','Żelazko LED','Syrena LED','Zawór LED',
  'Kettle LED','Socket LED','Smart plug lamp','Ceiling fan','Ceiling fans','Space heater LED','Heat lamp','Ceiling heating','Oven light','Iron LED','Coffee machine LED','Router LED','Fridge light','Boiler room heater LED',
  'Wasserkocher LED','Steckdose Lampe','Lüfter LED','Stopcontact lamp','Waterkoker LED','Priză lampă','Calorifer LED'];
const LIGHTS = ['Światło kuchnia','Lampa podłogowa','Taśma LED','Sufit','Kinkiet','Żyrandol','Światło pralnia','Światło kotłownia','Światło garaż','Światło TV',
  'Kitchen light','Ceiling','Floor lamp','LED strip','Coffee table lamp','Boiler room light','Server room light','Fantasy lamp','Slovenia lamp','Environment light','Gate light','Laundry light'];
function setup(names, state, config = {}, extra = []) {
  const hass = makeHass({areas:[{id:'k', name:'Parter'}], entities:[
    ...names.map((name, i) => ({id:`switch.urzadzenie_${i}`, name, state, area:'k'})), {id:'light.lampa', name:'Lampa', state, area:'k'}, ...extra]});
  const sent = [];
  hass.callService = async (domain, service, data) => { sent.push({service:`${domain}.${service}`, ids:[].concat(data.entity_id).sort()}); };
  const card = cardWith(hass, config);
  for (const k of ['toast','queue','render','navigate']) card[k] = () => {};
  return {card, sent};
}

test('żadne urządzenie o mylącej nazwie nie trafia do wyłączania ani włączania świateł', async () => {
  const off = setup(APPLIANCES,'on');
  await off.card.allOff();
  await off.card.toggleRoom('k');
  const on = setup(APPLIANCES,'off');
  await on.card.toggleRoom('k');
  assert.deepEqual(off.sent.map(c=>c.service), ['homeassistant.turn_off','homeassistant.turn_off']);
  assert.deepEqual(on.sent.map(c=>c.service), ['homeassistant.turn_on']);
  for (const call of [...off.sent, ...on.sent]) assert.deepEqual(call.ids, ['light.lampa'], call.ids.map(id=>APPLIANCES[id.split('_')[1]] || id).join());
});

test('zwykłe przełączniki świateł nadal są rozpoznawane po nazwie', () => {
  const {card} = setup(LIGHTS,'on');
  const missing = LIGHTS.filter((_, i) => !card.isLight(card.row(`switch.urzadzenie_${i}`)));
  assert.deepEqual(missing, []);
});

test('identyfikator encji też się liczy, a gniazdko (device_class: outlet) nie jest światłem mimo nazwy', async () => {
  const extra = [{id:'switch.kettle_led', name:'LED', state:'off', area:'k'}, {id:'switch.lampka', name:'Lampka', state:'off', area:'k', attrs:{device_class:'outlet'}}];
  const {card, sent} = setup([],'off',{},extra);
  await card.toggleRoom('k');
  assert.deepEqual(sent[0].ids, ['light.lampa']);
  // świadomy wybór użytkownika nadal działa
  const own = setup([],'off',{light_switches:['switch.lampka']},extra);
  await own.card.toggleRoom('k');
  assert.deepEqual(own.sent[0].ids, ['light.lampa','switch.lampka']);
  // exclude_lights wygrywa także z light_switches
  const ex = setup([],'off',{light_switches:['switch.lampka'], exclude_lights:['switch.lampka']},extra);
  await ex.card.toggleRoom('k');
  assert.deepEqual(ex.sent[0].ids, ['light.lampa']);
});

test('własne rooms i encje light.* nie przechodzą przez filtr', async () => {
  const extra = [{id:'switch.kettle_led', name:'Czajnik LED', state:'on', area:'k'}, {id:'light.kettle', name:'Kettle', state:'on', area:'k'}];
  const own = setup([],'on',{rooms:[{id:'k', name:'K', lights:['switch.kettle_led']}]},extra);
  await own.card.allOff();
  assert.deepEqual(own.sent[0].ids, ['switch.kettle_led']);
  const auto = setup([],'on',{},extra);
  await auto.card.allOff();
  assert.deepEqual(auto.sent[0].ids, ['light.kettle','light.lampa']);
});

test('bez obszarów w HA działa ten sam filtr', async () => {
  const hass = makeHass({entities:[{id:'switch.a', name:'Czajnik z lampką', state:'on'}, {id:'switch.b', name:'Lampka', state:'on'}]});
  const sent = [];
  hass.callService = async (d, s, data) => { sent.push([].concat(data.entity_id)); };
  const card = cardWith(hass);
  for (const k of ['toast','queue','render']) card[k] = () => {};
  await card.allOff();
  assert.deepEqual(sent.map(ids=>[...ids]), [['switch.b']]);
});

test('wentylator rozpoznany po nazwie jest w pokoju jako wentylator', () => {
  const {card} = setup(['Wentylator sufitowy'],'on');
  const item = card.getModel().roomsCfg[0].lights.find(i=>i.entity === 'switch.urzadzenie_0');
  assert.equal(item?.type, 'fan');
});

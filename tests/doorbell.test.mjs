// Zgłoszenie #4: wykrycia kamery z dzwonkiem (pojazd, osoba, ruch) nie mogą pokazywać „naciśnięto dzwonek”.
// Nazwy i typy encji jak w kodzie integracji HA (UniFi Protect, Ring, Nest, Reolink, Dahua).
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const T0 = '2026-12-02T03:00:00.000+00:00', T1 = '2026-12-02T03:40:00.000+00:00';
const st = (id, state, attrs = {}) => ({entity_id:id, state, attributes:{friendly_name:id, ...attrs}, last_changed:T1});
// encja zmienia stan, a pozostałe (`others`) tylko są w HA
function fire(id, attrs = {}, others = {}, config = {}) {
  const {SheepsWorld} = loadCard(), c = new SheepsWorld(), shown = [];
  c.config = {language:'en', ...config}; c._hass = makeHass({language:'en'}); c.applyLang();
  for (const m of ['queue', 'render', 'toast', 'wake']) c[m] = () => {};
  c.ui = {page:'home', area:''}; c.events = []; c.showEvent = e => { if (e) shown.push(e); };
  const event = id.startsWith('event.'), bin = id.startsWith('binary_sensor.');
  const rest = Object.fromEntries(Object.entries(others).map(([k, a]) => [k, st(k, 'unknown', a)]));
  c.observeEvents({...rest, [id]:st(id, event ? T0 : 'off', attrs)}, {...rest, [id]:st(id, event ? T1 : bin ? 'on' : 'x', attrs)});
  return shown[0]?.kind === 'bell';
}
const bell = {device_class:'doorbell', event_types:['ring'], event_type:'ring'};

test('UniFi Protect: naciśnięcie to dzwonek, a pojazd, osoba, ruch i dźwięk nie', () => {
  const home = {'event.front_doorbell_doorbell':bell};
  assert.equal(fire('event.front_doorbell_doorbell', bell), true);
  for (const [id, attrs] of [
    ['event.front_doorbell_vehicle', {event_types:['vehicle_detected']}],
    ['event.front_doorbell_package', {event_types:['package_detected']}],
    ['event.front_doorbell_smart_detection', {event_types:['person','vehicle']}],
    ['event.front_doorbell_sound_detection', {}],
    ['event.front_doorbell_motion_detection', {device_class:'motion'}],
    ['binary_sensor.front_doorbell_person_detected', {}],
    ['binary_sensor.front_doorbell_vehicle_detected', {}],
    ['binary_sensor.front_doorbell_animal_detected', {}],
    ['binary_sensor.front_doorbell_motion', {device_class:'motion'}],
    // drugi sygnał tego samego naciśnięcia (occupancy): bez podwójnego powiadomienia
    ['binary_sensor.front_doorbell_doorbell', {device_class:'occupancy'}],
  ]) assert.equal(fire(id, attrs, home), false, id);
});

test('Ring, Nest i DoorBird: dzwonek tak, ruch i osoba z kamery nie', () => {
  assert.equal(fire('event.front_door_ding', bell), true);
  assert.equal(fire('event.hallway_doorbell_chime', bell), true);
  assert.equal(fire('event.front_door_motion', {device_class:'motion', event_type:'motion'}), false);
  assert.equal(fire('event.doorbell_motion', {device_class:'motion', event_type:'camera_person'}), false);
});

test('zdarzenie „ring” bez typu doorbell też jest dzwonkiem', () => {
  assert.equal(fire('event.front_door_button', {event_type:'ring'}), true);
});

test('bez encji z typem doorbell: nazwa dzwonka wystarcza, ale wykrycia nadal nie', () => {
  // Reolink: „Visitor” bez typu; własny czujnik i polska nazwa
  assert.equal(fire('binary_sensor.front_door_visitor', {}), true);
  assert.equal(fire('binary_sensor.dzwonek', {}), true);
  assert.equal(fire('binary_sensor.doorbell_button_pressed', {device_class:'sound'}), true);
  assert.equal(fire('binary_sensor.doorbell_person', {device_class:'motion'}), false);
  assert.equal(fire('binary_sensor.doorbell_vehicle', {}), false);
  assert.equal(fire('binary_sensor.front_door', {}), false);
  // słowo w innym słowie nie wystarcza
  assert.equal(fire('binary_sensor.doorbellmotion_x', {}), false);
});

test('gdy w HA jest dzwonek z typem, nazwa innej encji już nie wystarcza', () => {
  assert.equal(fire('binary_sensor.front_door_visitor', {}, {'event.front_doorbell_doorbell':bell}), false);
});

test('własne `event_entities` działają jak dotąd', () => {
  const {SheepsWorld} = loadCard(), c = new SheepsWorld(), shown = [];
  c.config = {language:'en', event_entities:{'binary_sensor.front_doorbell_person_detected':{to:'on', title:'Someone at the door'}}};
  c._hass = makeHass({language:'en'}); c.applyLang();
  for (const m of ['queue', 'render', 'toast', 'wake']) c[m] = () => {};
  c.ui = {page:'home', area:''}; c.events = []; c.showEvent = e => { if (e) shown.push(e); };
  const id = 'binary_sensor.front_doorbell_person_detected';
  c.observeEvents({[id]:st(id, 'off')}, {[id]:st(id, 'on')});
  assert.equal(shown[0]?.title, 'Someone at the door');
  assert.notEqual(shown[0]?.kind, 'bell');
});

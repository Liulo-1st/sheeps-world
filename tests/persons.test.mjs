import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';

// Zeitpunkt immer heute (Mitte zwischen Mitternacht und jetzt), damit „seit HH:MM“ nicht vom Testdatum abhängt
const today = (() => { const n = new Date(), m = new Date(n); m.setHours(0, 0, 0, 0); return new Date((+m + +n) / 2).toISOString(); })();
const st = (entity_id, state, attributes = {}, last_changed = today) => ({entity_id, state, attributes, last_changed});
const phone = () => {
  const states = {
    'person.anna': st('person.anna','home',{friendly_name:'Anna',device_trackers:['device_tracker.router_anna','device_tracker.pixel_8'],source:'device_tracker.pixel_8'}),
    'person.ben': st('person.ben','not_home',{friendly_name:'Ben',device_trackers:['device_tracker.bens_phone']}),
    'device_tracker.pixel_8': st('device_tracker.pixel_8','home',{battery_level:51}),
    'device_tracker.router_anna': st('device_tracker.router_anna','home'),
    'device_tracker.bens_phone': st('device_tracker.bens_phone','not_home',{battery_level:9}),
    'sensor.pixel_8_battery_level': st('sensor.pixel_8_battery_level','84',{device_class:'battery',unit_of_measurement:'%'}),
    'sensor.pixel_8_battery_state': st('sensor.pixel_8_battery_state','charging'),
    'sensor.pixel_8_geocoded_location': st('sensor.pixel_8_geocoded_location','Musterstraße 12, 10115 Berlin, Deutschland',{Thoroughfare:'Musterstraße','Sub Thoroughfare':'12',Locality:'Berlin',Country:'Deutschland'}),
    'sensor.bens_phone_geocoded_location': st('sensor.bens_phone_geocoded_location','Hauptstr. 5, 80331 München, Deutschland',{Country:'Deutschland'}),
    'sensor.anna_heart_rate': st('sensor.anna_heart_rate','62',{unit_of_measurement:'bpm',friendly_name:'Anna Herzfrequenz'}),
    'sensor.anna_steps': st('sensor.anna_steps','4312',{friendly_name:'Anna Schritte'}),
  };
  const entities = {
    'device_tracker.pixel_8':{entity_id:'device_tracker.pixel_8',device_id:'dev1',platform:'mobile_app'},
    'device_tracker.router_anna':{entity_id:'device_tracker.router_anna',platform:'fritz'},
    'sensor.pixel_8_battery_level':{entity_id:'sensor.pixel_8_battery_level',device_id:'dev1',platform:'mobile_app'},
    'sensor.pixel_8_battery_state':{entity_id:'sensor.pixel_8_battery_state',device_id:'dev1',platform:'mobile_app'},
    'sensor.pixel_8_geocoded_location':{entity_id:'sensor.pixel_8_geocoded_location',device_id:'dev1',platform:'mobile_app'},
  };
  return {language:'de', states, entities, devices:{}, areas:{}, config:{time_zone:'Europe/Berlin'}, user:{name:'Anna'}};
};

test('Personen: Auto-Erkennung von Akku, Ladezustand und Adresse aus der Companion-App', () => {
  const c = cardWith(phone());
  const list = c.personCards();
  assert.deepEqual([...list.map(p=>p.row.id)], ['person.anna','person.ben']);
  const [anna, ben] = list;
  assert.equal(anna.battery, 'sensor.pixel_8_battery_level');
  assert.equal(anna.battery_state, 'sensor.pixel_8_battery_state');
  assert.equal(anna.location, 'sensor.pixel_8_geocoded_location');
  assert.deepEqual(JSON.parse(JSON.stringify(c.personBattery(anna))), {pct:84,id:'sensor.pixel_8_battery_level'});
  assert.equal(c.personCharging(anna), true);
  assert.equal(c.personAddress(anna).street, 'Musterstraße 12');
  assert.equal(c.personAddress(anna).city, 'Berlin');
  // ohne Geräteregister: Sensor nach Namen, Akku aus dem Tracker-Attribut, Adresse aus dem Text
  assert.equal(ben.location, 'sensor.bens_phone_geocoded_location');
  assert.deepEqual(JSON.parse(JSON.stringify(c.personBattery(ben))), {pct:9,id:'device_tracker.bens_phone'});
  assert.deepEqual([c.personAddress(ben).street, c.personAddress(ben).city], ['Hauptstr. 5','80331 München']);
  assert.equal(c.tabAvailable('persons'), true);
});

test('Personen: YAML überschreibt, false blendet aus, Gesundheitswerte nur wenn konfiguriert', () => {
  const c = cardWith(phone(), {persons:[{entity:'person.anna', name:'Mama', battery:false, location:'sensor.bens_phone_geocoded_location',
    health:[{entity:'sensor.anna_heart_rate'},{entity:'sensor.anna_steps', name:'Schritte', unit:'Schritte', icon:'steps'},{entity:'sensor.missing'}]}]});
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  const [p] = c.personCards();
  assert.equal(c.personCards().length, 1);
  assert.equal(p.name, 'Mama');
  assert.equal(p.battery, '');
  assert.equal(p.health.length, 2);
  c.renderPersons();
  const body = html['#persons-body'];
  assert.match(body, /Mama/);
  assert.match(body, /Zuhause<\/b><small>80331 München, Hauptstr\. 5/);
  assert.match(body, /62 bpm/);
  assert.match(body, /4\.312 Schritte/);
  assert.doesNotMatch(body, /Handy-Akku · 84/);
  // die Tracker-Batterie (51 %) bleibt aus, weil battery: false gesetzt ist
  assert.doesNotMatch(body, /Handy-Akku/);
  assert.match(html['#persons-scene-copy'], /page-scene-value">Zu Hause 1\/1<\/strong>.*Zuhause: Mama<\/span>/s);
});

test('Personen: ohne person.* oder mit persons: false kein Reiter; hidden_tabs blendet aus', () => {
  const none = cardWith({language:'de', states:{}, entities:{}, devices:{}, areas:{}});
  assert.equal(none.tabAvailable('persons'), false);
  assert.equal(cardWith(phone(), {persons:false}).tabVisible('persons'), false);
  assert.equal(cardWith(phone(), {hidden_tabs:['persons']}).tabVisible('persons'), false);
  assert.equal(cardWith(phone()).tabVisible('persons'), true);
});

test('Personen: Karte zeigt Akku mit Ladehinweis, Ort und Zeitpunkt', () => {
  const c = cardWith(phone(), {persons_address:true});
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderPersons();
  const body = html['#persons-body'];
  assert.match(body, /Handy-Akku · 84 %/);
  assert.match(body, /Lädt/);
  assert.match(body, /data-level="low"/);
  assert.match(body, /Handy-Akku.*Zuhause<\/b><small>Berlin, Musterstraße 12/);
  assert.doesNotMatch(body, /seit/i);
  const c2 = cardWith(phone(), {persons_since:true, persons_address:true}); const h2 = {}; c2.setHTML = (id, v) => { h2[id] = v; }; c2.renderPersons();
  assert.match(h2['#persons-body'], /Abwesend seit \d\d:\d\d<\/span>/);
  assert.match(body, /Abwesend/);
  assert.doesNotMatch(html['#persons-scene-copy'], /Akku/);
  assert.match(html['#persons-scene-copy'], /page-scene-value">Zu Hause 1\/2<\/strong>.*>Zuhause: Anna<\/span><span class="state-chip away">.*>Unterwegs: Ben<\/span>/s);
  assert.doesNotMatch(html['#persons-scene-copy'], /\d Person/);
});

test('Personen: ohne Geocoding-Sensor ein Hinweis mit dem Sensornamen, Klick öffnet die Person (Karte)', () => {
  const h = phone();
  delete h.states['sensor.bens_phone_geocoded_location'];
  const c = cardWith(h, {persons_address:true});
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderPersons();
  assert.match(html['#persons-body'], /data-id="person\.ben" title="person\.ben">.*Kein Standort-Sensor<\/b><small>In der HA-App aktivieren: sensor\.bens_phone_geocoded_location/);
  assert.match(html['#persons-body'], /data-id="person\.anna" title="sensor\.pixel_8_geocoded_location"/);
});

test('Personen: persons_header summary/none', () => {
  const one = {persons:['person.ben']};
  const c = cardWith(phone(), {...one, persons_header:'summary'});
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderPersons();
  assert.match(html['#persons-scene-copy'], /page-scene-value">Zu Hause 0\/1</);
  assert.doesNotMatch(html['#persons-scene-copy'], /state-chip/);
  assert.equal(cardWith(phone(), {...one, persons_header:'none'}).pageHeroSize('persons'), 'hidden');
  assert.equal(cardWith(phone(), one).pageHeroSize('persons'), 'large');
});

test('Personen: viele Namen im Kopf werden gekürzt', () => {
  const h = phone();
  for (const n of ['carl','dora','emil','fria']) h.states[`person.${n}`] = st(`person.${n}`,'not_home',{friendly_name:n[0].toUpperCase() + n.slice(1)});
  const c = cardWith(h);
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderPersons();
  assert.match(html['#persons-scene-copy'], /Zu Hause 1\/6.*>Zuhause: Anna<\/span>.*>Unterwegs: Ben, Carl \+3<\/span>/s);
});

test('Personen: in einer Zone steht der Zonenname, sonst PLZ und Ort', () => {
  const h = phone();
  h.states['person.anna'].state = 'Schule';
  h.states['zone.schule'] = st('zone.schule','0',{friendly_name:'Schule'});
  const c = cardWith(h, {persons_address:true});
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderPersons();
  assert.match(html['#persons-body'], /Schule<\/b><small>Berlin, Musterstraße 12/);
  assert.match(html['#persons-body'], /80331 München<\/b><small>Hauptstr\. 5/);
});

test('Personen: niemand zu Hause – kein Zuhause-Chip, nur gedämpftes Unterwegs', () => {
  const c = cardWith(phone(), {persons:[{entity:'person.ben'}]});
  const html = {}; c.setHTML = (id, v) => { html[id] = v; };
  c.renderPersons();
  assert.doesNotMatch(html['#persons-scene-copy'], /Zuhause:/);
  assert.match(html['#persons-scene-copy'], /state-chip away.*Unterwegs: Ben/s);
});

test('People: the address is hidden by default and turned on in Settings or YAML', () => {
  const render = (cfg, ui) => {
    const c = cardWith(phone(), cfg);
    if (ui) c.prefs = () => ({entities:{}, rooms:{}, cameras:{}, energy:{}, ui});
    const html = {}; c.setHTML = (id, v) => { html[id] = v; };
    c.renderPersons();
    return html['#persons-body'];
  };
  const off = render();
  assert.match(off, /Handy-Akku · 84 %/);
  assert.doesNotMatch(off, /Musterstraße|München|Standort/);
  assert.match(render(undefined, {persons_address:true}), /Musterstraße 12/);
  assert.doesNotMatch(render({persons_address:true}, {persons_address:false}), /Musterstraße/);
  // a person with its own location in YAML always shows it
  assert.match(render({persons:[{entity:'person.ben', location:'sensor.bens_phone_geocoded_location'}]}), /80331 München/);
});

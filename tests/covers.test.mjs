// Etap 1: rolety, bramy i pojazdy (zgłoszenie: Tesla i brama garażowa jako rolety)
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {garageAndCar, makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));

test('auto: zakładka Rolety i „otwórz wszystkie” biorą tylko prawdziwe osłony', () => {
  const card = cardWith(garageAndCar());
  assert.deepEqual(plain(card.shadeRows().map(r=>r.id).sort()), ['cover.roleta_salon','cover.sypialnia_rolety']);
});

test('auto: samochód jest rozpoznany, a Powerwall tego samego producenta nie', () => {
  const card = cardWith(garageAndCar());
  const byId = card.getModel().byId;
  assert.equal(byId.get('cover.model_y_windows').vehicle, true);
  assert.equal(byId.get('climate.model_y_climate').vehicle, true);
  assert.equal(byId.get('sensor.powerwall_battery_power').vehicle, undefined);
});

test('auto: encje auta nie trafiają do pokoi, ochrony ani temperatury', () => {
  const card = cardWith(garageAndCar());
  card.getModel();
  const all = JSON.stringify(card.auto);
  assert.ok(!all.includes('model_y'), all);
});

test('auto: brama bez device_class trafia do bram z podwójnym stuknięciem, nie do rolet', () => {
  const card = cardWith(garageAndCar());
  card.getModel();
  assert.deepEqual(plain(card.auto.security_page.locks), [{entity:'cover.garage_door', name:'Garage door · Garaż', type:'gate'}]);
  const tile = card.coverTile(card.auto.security_page.locks[0]);
  assert.match(tile, /data-act="gate-open"/);
});

test('auto: markiza i okno dachowe zostają w pokoju, ale poza „otwórz wszystkie”', () => {
  const card = cardWith(garageAndCar());
  card.getModel();
  const living = card.auto.rooms.find(r=>r.id === 'living');
  assert.deepEqual(plain(living.covers.map(c=>[c.entity,c.type || 'shade'])), [['cover.salon_markiza','awning'],['cover.salon_okno_dachowe','window'],['cover.roleta_salon','shade']]);
});

test('auto: klimat auta nie jest temperaturą domu', () => {
  const card = cardWith(garageAndCar());
  const climate = card.getModel().rows.filter(r=>r.domain === 'climate' && !r.vehicle).map(r=>r.id);
  assert.deepEqual(plain(climate), ['climate.salon']);
});

test('auto: cover bez klasy i bez nazwy to „inne” (także z pozycją — brama też ją miewa); nazwa rozstrzyga', () => {
  const card = cardWith(makeHass({entities:[]}));
  const row = (id,name,attrs) => ({id,name,attrs,domain:'cover'});
  assert.equal(card.coverKind(row('cover.x1','Living',{supported_features:15})), 'other');
  assert.equal(card.coverKind(row('cover.x2','Living',{supported_features:3})), 'other');
  assert.equal(card.coverKind(row('cover.x3','Brama wjazdowa',{supported_features:15})), 'gate');
  assert.equal(card.coverKind(row('cover.x4','Żaluzja kuchnia',{supported_features:3})), 'shade');
  assert.equal(card.coverKind(row('cover.x5','Anything',{device_class:'shutter'})), 'shade');
  assert.equal(card.coverKind(row('cover.x6','Roleta',{device_class:'garage'})), 'gate');
});

test('YAML: do Rolet i „wszystkie” tylko rolety — brama rozpoznana po nazwie nie, `type: shade` tak', () => {
  const hass = makeHass({areas:[{id:'g',name:'Garaż'}], entities:[
    {id:'cover.garage_door', name:'Garage door', state:'closed', attrs:{supported_features:3}, area:'g'},
    {id:'cover.gate2', name:'Gate 2', state:'closed', attrs:{supported_features:3}, area:'g'},
    {id:'cover.real_gate', name:'Gate', state:'closed', attrs:{device_class:'gate', supported_features:3}, area:'g'},
  ]});
  const card = cardWith(hass, {rooms:[{id:'g', name:'Garaż', covers:['cover.garage_door', {entity:'cover.gate2', type:'shade'}, 'cover.real_gate']}]});
  assert.deepEqual(plain(card.shadeRows().map(r=>r.id)), ['cover.gate2']);
});

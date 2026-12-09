// Etap 3: strumienie jednej kamery (UniFi High / Medium / Low) jako jedna kamera
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {cameras} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));
const camsOf = (card, area) => { card.getModel(); return plain((card.auto.rooms.find(r=>r.id === area)?.cameras || []).map(c=>c.entity)); };

test('UniFi: jeden kafelek głównego strumienia, kamera paczkowa osobno', () => {
  const card = cardWith(cameras());
  assert.deepEqual(camsOf(card,'hall'), ['camera.doorbell_high_resolution_channel','camera.doorbell_package_camera']);
});

test('Reolink: Clear zamiast Fluent i Snapshots', () => {
  const card = cardWith(cameras());
  assert.deepEqual(camsOf(card,'yard'), ['camera.front_clear','camera.garden']);
});

test('Ochrona dostaje te same kamery, z czytelną nazwą bez „High resolution channel”', () => {
  const card = cardWith(cameras());
  card.getModel();
  assert.deepEqual(plain(card.auto.security_page.cameras), [
    {entity:'camera.front_clear', name:'Front · Podwórko'},
    {entity:'camera.garden', name:'Garden · Podwórko'},
    {entity:'camera.doorbell_high_resolution_channel', name:'Doorbell · Wejście'},
    {entity:'camera.doorbell_package_camera', name:'Doorbell Package camera · Wejście'},
  ]);
});

test('`camera_streams: all` pokazuje wszystkie strumienie jak dotąd', () => {
  const card = cardWith(cameras(), {camera_streams:'all'});
  assert.equal(camsOf(card,'hall').length, 5);
});

test('YAML: kamery wpisane ręcznie zostają bez zmian', () => {
  const card = cardWith(cameras(), {rooms:[{id:'hall', name:'Wejście', cameras:['camera.doorbell_low_resolution_channel','camera.doorbell_medium_resolution_channel']}]});
  assert.deepEqual(plain(card.getModel().roomsCfg[0].cameras.map(c=>c.entity)), ['camera.doorbell_low_resolution_channel','camera.doorbell_medium_resolution_channel']);
});

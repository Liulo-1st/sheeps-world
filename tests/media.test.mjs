// 0.18.1: zakładka Multimedia (rodzaj, chowanie, przypinanie) i przyciski na Domu z okrągłym menu
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const plain = x => JSON.parse(JSON.stringify(x));
const text = h => String(h || '').replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const FULL = 1 | 4 | 16 | 32 | 128 | 256 | 1024 | 4096 | 16384;
const OLD = '2026-11-20T10:00:00Z';
// jak w prawdziwym HA: typ urządzenia bywa błędny albo go nie ma
const devices = [
  {id:'firetv', area:'living', name:'Living room TV', manufacturer:'Amazon', model:'Smart TV - Amazon Fire TV Edition - 2K'},
  {id:'beam', area:'living', name:'Living room', manufacturer:'Sonos', model:'Beam'},
  {id:'dot', area:'kitchen', name:'Kitchen', manufacturer:'Amazon', model:'Echo Dot'},
  {id:'radio', area:'kitchen', name:'Kitchen radio', manufacturer:'Frontier Silicon', model:'Internet Radio'},
  {id:'avr', area:'living', name:'AVR', manufacturer:'Denon', model:'AVR-X2700H'},
  {id:'phone', name:'iPhone', manufacturer:'Amazon', model:'Alexa Mobile Voice iOS'},
  {id:'f1', name:'F1', manufacturer:'Nicxe', model:'F1 Sensor - System'},
  {id:'g6', area:'living', name:'G6 PTZ', manufacturer:'Ubiquiti'},
  {id:'old', area:'kitchen', name:'Old speaker', manufacturer:'Google Inc.', model:'Google Nest Mini'},
];
const mp = (id, device, state, extra = {}) => ({id, name:extra.name || id, state, device, attrs:{supported_features:FULL, ...(extra.attrs || {})}, platform:extra.platform});
const entities = [
  mp('media_player.fire_tv', 'firetv', 'playing', {attrs:{device_class:'speaker', volume_level:0.35, media_title:'News'}}),
  mp('media_player.beam', 'beam', 'idle', {attrs:{volume_level:0.2}}),
  mp('media_player.kitchen_echo', 'dot', 'paused', {attrs:{volume_level:0.15}}),
  mp('media_player.kitchen_radio', 'radio', 'off', {attrs:{supported_features:1 | 4 | 128 | 256 | 4096 | 16384}}),
  mp('media_player.denon', 'avr', 'on'),
  mp('media_player.this_device', 'phone', 'idle'),
  mp('media_player.f1_sensor_system', 'f1', 'idle', {platform:'f1_sensor'}),
  mp('media_player.g6_ptz_speaker', 'g6', 'idle'),
  {id:'camera.g6_ptz_high', name:'G6', state:'idle', device:'g6'},
  mp('media_player.old_nest', 'old', 'unavailable'),
  {id:'light.k', name:'Kitchen light', state:'off', area:'kitchen'},
];
function card({config = {}, own = {}, storage = {}} = {}) {
  const k = loadCard(), c = new k.SheepsWorld(), sent = [];
  for (const [key, v] of Object.entries(storage)) k.storage.set(key, v);
  for (const m of ['queue', 'render', 'toast', 'stopSectionEnter', 'navigate']) c[m] = (...a) => { if (m === 'navigate') sent.push(['navigate', ...a]); };
  c.config = {language:'en', ...config};
  const hass = makeHass({language:'en', areas:[{id:'living', name:'Living room'}, {id:'kitchen', name:'Kitchen'}], devices, entities});
  hass.states['media_player.old_nest'].last_changed = OLD;
  hass.callService = async (...a) => { sent.push(a.slice(0, 2)); };
  c._hass = hass; c.applyLang();
  const empty = {v:1, entities:{}, rooms:{}, cameras:{}, energy:{}};
  c.store = {user:{...empty, entities:own}, system:{...empty}, status:'local'}; c.storeFor = c.localKey(); c.prefsCache = null; c.invalidate();
  c.editEntity = (id, change) => { const o = {...(c.store.user.entities[id] || {})}; change(o); if (Object.keys(o).length) c.store.user.entities[id] = o; else delete c.store.user.entities[id]; c.prefsCache = null; c.invalidate(); };
  return {c, sent, storage:k.storage};
}
const kinds = c => Object.fromEntries(c.mediaRows().map(m => [m.row.id, `${m.type}${m.hidden ? ' (hidden)' : ''}`]));

test('rodzaj z modelu i nazwy, a nie tylko z typu HA; głośnik kamery nie jest multimediami', () => {
  assert.deepEqual(kinds(card().c), {
    'media_player.fire_tv':'tv', 'media_player.beam':'soundbar', 'media_player.kitchen_echo':'speaker', 'media_player.kitchen_radio':'radio',
    'media_player.denon':'receiver', 'media_player.this_device':'other (hidden)', 'media_player.f1_sensor_system':'other (hidden)', 'media_player.old_nest':'speaker (hidden)',
  });
});

test('ręczny wybór rodzaju i schowanie z okienka; „Automatycznie” przywraca wykryty rodzaj', () => {
  const {c} = card(), dlg = {open:false, innerHTML:'', dataset:{}, showModal() { this.open = true; }, close() { this.open = false; }, querySelector:() => null};
  c.$ = sel => sel === '.pick-dialog' ? dlg : null;
  c.openPicker('media', 'media_player.beam');
  assert.match(text(dlg.innerHTML), /Device type .*Automatic \(Soundbar\).*TV.*Speaker.*Hide in Sheep’s World/);
  c.choosePicked('speaker');
  assert.equal(kinds(c)['media_player.beam'], 'speaker');
  assert.equal(c.mediaRows().find(m => m.row.id === 'media_player.beam').manual, true);
  c.openPicker('media', 'media_player.beam'); c.choosePicked('');
  assert.equal(kinds(c)['media_player.beam'], 'soundbar');
  c.openPicker('media', 'media_player.beam'); c.choosePicked('hide');
  assert.equal(kinds(c)['media_player.beam'], 'soundbar (hidden)');
});

test('schowane automatycznie można pokazać, a ręcznie schowane wrócić', () => {
  const {c} = card();
  c.mediaShow('media_player.this_device');
  assert.equal(kinds(c)['media_player.this_device'], 'other');
  c.openPicker = () => {};
  c.editEntity('media_player.denon', o => { o.hidden = true; });
  assert.equal(kinds(c)['media_player.denon'], 'receiver (hidden)');
  c.mediaShow('media_player.denon');
  assert.equal(kinds(c)['media_player.denon'], 'receiver');
});

test('przypinanie: najwyżej 3, tylko widoczne odtwarzacze, domyślnie z `media_pins`; reset ekranu je czyści', () => {
  const {c, storage} = card({config:{media_pins:['media_player.fire_tv', 'media_player.this_device', 'media_player.nope']}});
  assert.deepEqual(plain(c.mediaPins()), ['media_player.fire_tv']);
  for (const id of ['media_player.beam', 'media_player.kitchen_radio', 'media_player.denon', 'media_player.this_device']) c.toggleMediaPin(id);
  assert.deepEqual(plain(c.mediaPins()), ['media_player.fire_tv', 'media_player.beam', 'media_player.kitchen_radio']);
  c.toggleMediaPin('media_player.fire_tv');
  assert.deepEqual(plain(c.mediaPins()), ['media_player.beam', 'media_player.kitchen_radio']);
  c.wake = () => {}; c.resetScreen();
  assert.equal(storage.has('sheeps-world:mediapins'), false);
  clearTimeout(c.lockArmTimer); clearTimeout(c.idleTimer);
});

test('stuknięcie przycisku: gra → pauza, wyłączony → włącz, niedostępny → nic', () => {
  const {c, sent} = card();
  c.mediaQuick('media_player.fire_tv'); c.mediaQuick('media_player.kitchen_radio'); c.mediaQuick('media_player.old_nest');
  assert.deepEqual(plain(sent), [['media_player', 'media_play_pause'], ['media_player', 'turn_on']]);
});

test('okrągłe menu: przyciski zależne od urządzenia, zawsze „Multimedia”, bez włączonego szybkiego menu pokoi', () => {
  const {c, sent} = card(), keys = id => c.ringOptions('media', c.row(id)).map(o => o.key);
  assert.equal(c.roomMenu(), false);
  assert.deepEqual(plain(keys('media_player.fire_tv')), ['pp', 'vd', 'vu', 'nx', 'pv', 'open']);
  assert.deepEqual(plain(keys('media_player.kitchen_radio')), ['on', 'open']);
  c._hass.states['media_player.kitchen_radio'].state = 'playing'; c.invalidate();
  assert.deepEqual(plain(keys('media_player.kitchen_radio')), ['pp', 'vd', 'vu', 'st', 'off', 'open']);
  assert.deepEqual(plain(keys('media_player.old_nest')), []);
  c.ring = {kind:'media', id:'media_player.fire_tv', ready:true};
  c.ringRun('vu');
  assert.deepEqual(plain(sent.at(-1)), ['media_player', 'volume_up']);
  assert.deepEqual(plain(c.ringState('media', c.row('media_player.fire_tv'))), {title:'media_player.fire_tv', text:'Playing · 35%'});
  // pokoje dalej mają tylko swoje rodzaje menu
  c.config.room_menu = true;
  assert.doesNotMatch(c.roomTiles(c.getModel().rooms), /data-ring="media"/);
});

test('przyciski na Domu: stan, ikona rodzaju i otwieranie menu przytrzymaniem', () => {
  const {c} = card({storage:{'sheeps-world:mediapins':JSON.stringify(['media_player.fire_tv', 'media_player.kitchen_radio'])}});
  const html = c.mediaChips();
  assert.equal((html.match(/class="state-chip media-chip"/g) || []).length, 2);
  assert.match(html, /data-act="media-quick" data-ring="media" data-id="media_player.fire_tv" data-playing="true"/);
  assert.match(html, /M3 6h18v12H3z/);
  assert.match(html, /aria-label="[^"]*Tap: Pause\. Hold: menu"/);
});

test('zakładka: pokoje, przypinanie, rodzaj, schowane i zakładka tylko z widocznymi odtwarzaczami', () => {
  const {c} = card(), html = {};
  c.setHTML = (sel, v) => { html[sel] = v; }; c.$ = () => ({});
  assert.equal(c.tabAvailable('media'), true);
  c.renderMedia();
  const out = text(html['#media-body']);
  assert.match(out, /Kitchen .*Living room/);
  assert.match(out, /Detected: TV/);
  for (const re of [/this_device · a phone app, not a device/, /f1_sensor_system · an integration, not a device/, /old_nest · unavailable for more than a day/]) assert.match(out.slice(out.indexOf('Hidden')), re);
  assert.doesNotMatch(out, /g6_ptz/);
  const none = card({own:Object.fromEntries(entities.filter(e => e.id.startsWith('media_player.')).map(e => [e.id, {hidden:true}]))}).c;
  assert.equal(none.tabAvailable('media'), false);
});

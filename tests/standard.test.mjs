// Sheep’s World: „Als Standard für alle Geräte speichern“ (HA-Systemdaten) und Abweichungen pro Gerät
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const plain = v => JSON.parse(JSON.stringify(v));

// ein „Gerät“: eigener Browser-Speicher, gemeinsame HA-Systemdaten (ha.system)
function device(ha, {admin = true, user = 'u1'} = {}) {
  const k = loadCard(), c = new k.SheepsWorld();
  for (const m of ['queue', 'render', 'wake']) c[m] = () => {};
  c.toasts = []; c.toast = t => c.toasts.push(t);
  c.config = {};
  c._hass = makeHass({language:'de', entities:[
    {id:'scene.abend', name:'Abend', state:'2026-11-30T10:00:00Z'},
    {id:'input_select.musik_modus', name:'Musik', state:'Automatik', attrs:{options:['Automatik','Aus']}},
  ]});
  c._hass.user = {id:user, name:admin ? 'Chef' : 'Gast', is_admin:admin};
  c._hass.callWS = async msg => {
    ha.calls.push(msg.type);
    if (msg.type === 'frontend/set_system_data') { if (!admin) throw new Error('unauthorized'); ha.system = plain(msg.value); }
    return {};
  };
  c.applyLang();
  c.ensureStore();
  c.savePrefs = async () => {};   // Benutzerdaten bleiben in diesem Test lokal
  return {c, storage:k.storage};
}
const tapTwice = async c => { await c.saveStandard(); await c.saveStandard(); };

test('Standard: speichert Schnellaktionen, Startseiten-Karten und Tabs, aber nicht Design und Sprache', async () => {
  const ha = {calls:[]}, {c, storage} = device(ha);
  c.setPrefs(p => { p.ui.quick = ['input_select.musik_modus', 'scene.abend']; });
  storage.set('sheeps-world:cards', JSON.stringify({order:['energy','lights'], on:{energy:true, lights:true}}));
  storage.set('sheeps-world:taborder', JSON.stringify(['energy','rooms']));
  storage.set('sheeps-world:theme', 'dark');
  storage.set('sheeps-world:lang', 'en');
  await c.saveStandard();
  assert.equal(ha.system, undefined, 'erstes Tippen speichert noch nicht');
  await c.saveStandard();
  assert.deepEqual(ha.system.ui.quick, ['input_select.musik_modus', 'scene.abend']);
  assert.ok(ha.system.device['sheeps-world:cards']);
  assert.ok(ha.system.device['sheeps-world:taborder']);
  assert.equal(ha.system.device['sheeps-world:theme'], undefined);
  assert.equal(ha.system.device['sheeps-world:lang'], undefined);
  assert.equal(ha.system._std.force, false);
  // dieses Gerät folgt jetzt selbst dem Standard: keine eigenen Abweichungen mehr, Design und Sprache bleiben
  assert.equal(c.ownDeviceKeys().length, 0);
  assert.equal(storage.get('sheeps-world:theme'), 'dark');
  assert.deepEqual(plain(c.uiPrefs().quick), ['input_select.musik_modus', 'scene.abend']);
  assert.deepEqual(plain(c.tabOrder()).slice(0, 2), ['energy', 'rooms']);
});

test('neues Gerät übernimmt den Standard, eigene Änderungen haben Vorrang, „Auf Standard zurücksetzen“ verwirft sie', async () => {
  const ha = {calls:[]}, admin = device(ha);
  admin.c.setPrefs(p => { p.ui.quick = ['scene.abend']; });
  admin.storage.set('sheeps-world:taborder', JSON.stringify(['energy','rooms']));
  admin.storage.set('sheeps-world:nav', 'side');
  await tapTwice(admin.c);

  const {c, storage} = device(ha, {admin:false, user:'u2'});
  c.gotPrefs('system', plain(ha.system));
  assert.deepEqual(plain(c.uiPrefs().quick), ['scene.abend']);
  assert.equal(c.tabOrder()[0], 'energy');
  // eigene Änderung nur auf diesem Gerät
  c.moveTab('tab-down', 'energy');
  assert.equal(c.tabOrder()[0], 'rooms');
  assert.equal(c.ownDeviceKeys().length, 1);
  assert.match(String(storage.get('sheeps-world:taborder')), /rooms/);
  // Zurücksetzen auf Standard (zweimal tippen)
  c.handleStdReset = () => {};
  assert.equal(c.armTap('std-reset'), false);
  c.dropOwn(null);
  assert.equal(c.tabOrder()[0], 'energy');
  assert.equal(c.ownDeviceKeys().length, 0);
  clearTimeout(c.lockArmTimer);
});

test('nur ein Administrator kann speichern; ohne Rechte eine Meldung', async () => {
  const ha = {calls:[]}, {c} = device(ha, {admin:false});
  await tapTwice(c);
  assert.equal(ha.system, undefined);
  assert.equal(ha.calls.includes('frontend/set_system_data'), false);
  c._hass.user.is_admin = true;   // HA lehnt trotzdem ab (z. B. keine Rechte auf dem Server)
  await tapTwice(c);
  assert.match(c.toasts.at(-1), /Administratorrechte/);
});

test('„Abweichungen auf allen Geräten zurücksetzen“: einmal je Standard, danach sind eigene Änderungen wieder möglich', async () => {
  const ha = {calls:[]}, admin = device(ha);
  admin.storage.set('sheeps-world:nav', 'side');
  admin.c.stdForce = true;
  await tapTwice(admin.c);
  assert.equal(ha.system._std.force, true);
  assert.equal(admin.c.stdForce, false);

  const {c, storage} = device(ha, {admin:false, user:'u2'});
  storage.set('sheeps-world:nav', 'bottom');
  storage.set('sheeps-world:theme', 'dark');
  c.setPrefs(p => { p.ui.quick = ['scene.abend']; });
  c.gotPrefs('system', plain(ha.system));
  assert.equal(storage.has('sheeps-world:nav'), false, 'Abweichung verworfen');
  assert.equal(storage.get('sheeps-world:theme'), 'dark', 'Design bleibt');
  assert.equal(c.ensureStore().user.ui.quick, undefined);
  assert.equal(c.ensureStore().user._std_seen, ha.system._std.id);
  // danach eigene Änderung: dieselbe Standard-Version setzt sie nicht noch einmal zurück
  storage.set('sheeps-world:nav', 'bottom');
  c.gotPrefs('system', plain(ha.system));
  assert.equal(storage.get('sheeps-world:nav'), 'bottom');
});

test('Standard aus dem Browser-Zwischenspeicher gilt schon vor der Antwort von Home Assistant', async () => {
  const ha = {calls:[]}, admin = device(ha);
  admin.storage.set('sheeps-world:header', 'compact');
  await tapTwice(admin.c);
  const k = loadCard(), c = new k.SheepsWorld();
  k.storage.set('sheeps-world.sheeps-world:std', JSON.stringify(ha.system));
  c.config = {}; c._hass = makeHass({}); c.applyLang();
  c.ensureStore();
  assert.equal(k.run(`devGet('sheeps-world:header')`), 'compact');
});

test('#reset entfernt alle Geräte-Einstellungen, der Standard bleibt', async () => {
  const ha = {calls:[]}, admin = device(ha);
  admin.storage.set('sheeps-world:taborder', JSON.stringify(['energy']));
  await tapTwice(admin.c);
  const {c, storage} = device(ha, {admin:false, user:'u2'});
  c.gotPrefs('system', plain(ha.system));
  storage.set('sheeps-world:taborder', JSON.stringify(['weather']));
  storage.set('sheeps-world:hero-size:rooms', 'small');
  c.applyLang = () => {};
  c.resetScreen();
  assert.equal(c.ownDeviceKeys().length, 0);
  assert.equal(c.tabOrder()[0], 'energy');
});

// Schnellaktionen: alle abwählen ergibt „keine“, auch wenn ein Standard oder YAML-Szenen eine Liste vorgeben
const ids = c => [...c.presets(c.getModel().rows).matchAll(/data-id="([^"]+)"/g)].map(m => m[1]);
const press = (c, act, val, dir) => {
  const b = {dataset:{act, key:'quick', val, dir}}; b.closest = () => b;
  c.click({target:{closest:sel => sel === 'button' ? b : null}, composedPath:() => [b], preventDefault(){}, stopPropagation(){}});
};

test('Schnellaktionen aus dem Standard: verschieben, entfernen, zuletzt alle abwählen', async () => {
  const ha = {calls:[]}, admin = device(ha);
  admin.c.setPrefs(p => { p.ui.quick = ['scene.abend', 'input_select.musik_modus']; });
  await tapTwice(admin.c);
  const {c} = device(ha, {admin:false, user:'u2'});
  c.gotPrefs('system', plain(ha.system));
  assert.deepEqual(ids(c), ['scene.abend', 'input_select.musik_modus']);
  press(c, 'ui-move', 'input_select.musik_modus', '-1');
  assert.deepEqual(ids(c), ['input_select.musik_modus', 'scene.abend']);
  press(c, 'ui-del', 'scene.abend');
  assert.deepEqual(ids(c), ['input_select.musik_modus']);
  press(c, 'ui-del', 'input_select.musik_modus');
  assert.deepEqual(ids(c), [], 'der Standard kommt nicht zurück');
  // auch über die Auswahlliste: alles abwählen bleibt leer
  c.picking = {kind:'ui', id:'quick', selected:new Set(['scene.abend'])};
  c.choosePicked('scene.abend');
  assert.deepEqual(ids(c), []);
  // „Auf Standard zurücksetzen“ bringt den Standard zurück
  c.dropOwn(null);
  assert.deepEqual(ids(c), ['scene.abend', 'input_select.musik_modus']);
});

test('ohne Standard: alle Schnellaktionen abwählen ergibt keine (nicht die YAML-Szenen)', () => {
  const {c} = device({calls:[]});
  c.config = {scenes:['scene.abend']};
  assert.deepEqual(ids(c), ['scene.abend']);
  c.setPrefs(p => { p.ui.quick = ['input_select.musik_modus']; });
  press(c, 'ui-del', 'input_select.musik_modus');
  assert.deepEqual(ids(c), []);
});

test('Domownicy/Kalender: alle abwählen heißt „alle“, auch wenn der Standard eine Auswahl vorgibt', async () => {
  const ha = {calls:[]}, admin = device(ha);
  admin.c.setPrefs(p => { p.ui.calendars = ['calendar.familie']; });
  await tapTwice(admin.c);
  const {c} = device(ha, {admin:false, user:'u2'});
  c.gotPrefs('system', plain(ha.system));
  c.picking = {kind:'ui', id:'calendars', selected:new Set(['calendar.familie'])};
  c.pickOptions = () => ({multi:true, options:[['calendar.familie','Familie']], max:30, save:list => c.setPrefs(q => c.saveUiList(q, 'calendars', list))});
  c.choosePicked('calendar.familie');
  assert.deepEqual(plain(c.ensureStore().user.ui.calendars), []);
  assert.deepEqual(plain(c.uiPrefs().calendars), []);
});

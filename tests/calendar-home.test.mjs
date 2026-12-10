// Sheep’s World: Karte „Kalender“ auf Zuhause (Aufbau wie die Kalenderkarte der Bubble Card)
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

function card({events = {}, ui = {}} = {}) {
  const k = loadCard(), c = new k.SheepsWorld();
  for (const m of ['queue', 'render', 'wake']) c[m] = () => {};
  c.config = {};
  c._hass = makeHass({language:'de', entities:[
    {id:'calendar.familie', name:'Familie', state:'off'},
    {id:'calendar.arbeit', name:'Arbeit', state:'off'},
  ]});
  c._hass.config.time_zone = 'Europe/Berlin';
  c.calls = [];
  c._hass.callApi = async (method, url) => { const id = url.match(/calendars\/([^?]+)/)[1]; c.calls.push(id); return events[id] || []; };
  c._hass.callWS = async () => ({});
  c.applyLang();
  c.ensureStore();
  c.savePrefs = async () => {};
  c.setPrefs(p => { Object.assign(p.ui, ui); });
  return {c, storage:k.storage};
}
const plain = v => JSON.parse(JSON.stringify(v));
const settle = () => new Promise(r => setTimeout(r, 0));
// ganztägige Termine relativ zu heute: unabhängig vom Datum, an dem der Test läuft
const day = (c, n) => c.dayKey(Date.now() + n * 864e5);
const allDay = (c, n, summary, len = 1) => ({summary, start:{date:day(c, n)}, end:{date:day(c, n + len)}});

test('Startseite: die nächsten 3 Tage mit Terminen, jeweils mit allen Terminen', async () => {
  const {c} = card();
  const ev = {
    'calendar.familie':[allDay(c, 2, 'Kino'), allDay(c, 2, 'Geburtstag'), allDay(c, 5, 'Ausflug'), allDay(c, 9, 'Zu weit')],
    'calendar.arbeit':[allDay(c, 7, 'Messe'), allDay(c, 5, 'Meeting')],
  };
  c._hass.callApi = async (m, url) => ev[url.match(/calendars\/([^?]+)/)[1]] || [];
  assert.equal(c.homeCalDays(), null, 'erst laden');
  await settle();
  const days = c.homeCalDays();
  assert.deepEqual(plain(days.map(([k]) => k)), [day(c, 2), day(c, 5), day(c, 7)]);
  assert.deepEqual(plain(days[0][1].map(e => e.summary).sort()), ['Geburtstag', 'Kino']);
  assert.deepEqual(plain(days[1][1].map(e => e.summary).sort()), ['Ausflug', 'Meeting']);
  const html = c.calHomeCard();
  assert.match(html, /home-cal/);
  assert.match(html, /Kino/);
  assert.match(html, /Messe/);
  assert.doesNotMatch(html, /Zu weit/);
});

test('Startseite: eigene Kalenderauswahl und ausgeblendete Wörter', async () => {
  const {c} = card({ui:{home_calendars:['calendar.arbeit'], cal_hide:'geheim'}});
  const ev = {'calendar.familie':[allDay(c, 1, 'Familie')], 'calendar.arbeit':[allDay(c, 1, 'Geheim Projekt'), allDay(c, 3, 'Sprint')]};
  c._hass.callApi = async (m, url) => { const id = url.match(/calendars\/([^?]+)/)[1]; c.calls.push(id); return ev[id] || []; };
  c.homeCalDays();
  await settle();
  assert.deepEqual(plain(c.calls), ['calendar.arbeit']);
  const days = c.homeCalDays();
  assert.deepEqual(plain(days.map(([k, evs]) => [k, evs.map(e => e.summary)])), [[day(c, 3), ['Sprint']]]);
  // ohne Auswahl: dieselben Kalender wie im Kalender-Tab
  const {c:d} = card();
  assert.deepEqual(plain(d.homeCalIds().sort()), ['calendar.arbeit', 'calendar.familie']);
});

test('Startseite: laufender Termin mit Fortschritt, vergangener heute blass', async () => {
  const {c} = card();
  const now = Date.now(), iso = t => new Date(t).toISOString();
  c._hass.callApi = async (m, url) => /familie/.test(url) ? [{summary:'Läuft', start:{dateTime:iso(now - 60e3)}, end:{dateTime:iso(now + 60e3)}}] : [];
  c.homeCalDays();
  await settle();
  const html = c.calHomeCard();
  assert.match(html, /hcal-ev live/);
  assert.match(html, /hcal-bar/);
  const ev = {summary:'Vorbei', allDay:false, t:now - 7200e3, te:now - 3600e3, k:day(c, 0), ke:day(c, 0), cal:{entity:'calendar.familie'}, ci:0};
  assert.match(c.calHomeRow(ev, false, day(c, 0)), /hcal-ev past/);
});

test('Startseite: Karte ist eine Option unter „Karten auf der Startseite“, standardmäßig aus', () => {
  const {c} = card();
  const cal = c.homeCards().find(x => x.key === 'calendar');
  assert.ok(cal);
  assert.equal(cal.on, false);
  c.editCards('card-toggle', 'calendar');
  assert.equal(c.homeCards().find(x => x.key === 'calendar').on, true);
});

test('Oberer Bereich von Zuhause zeigt keinen Kalendertermin mehr', () => {
  const {c} = card();
  assert.doesNotMatch(c.overview.toString(), /calNext|chips\.push\(\['calendar'/);
});

test('Speicher: Zuhause, Liste und laufender Monat teilen sich eine Abfrage je Kalender', async () => {
  const {c} = card({ui:{}});
  c.calls = [];
  c._hass.callApi = async (m, url) => { c.calls.push(url); return []; };
  c.calPrefetch();
  c.homeCalDays(); c.calEventsSorted(); c.calByDay();
  await settle();
  c.homeCalDays(); c.calEventsSorted(); c.calByDay();
  await settle();
  assert.equal(c.calls.length, 2, 'eine Abfrage je Kalender');
});

test('Speicher: nach dem Neuladen sofort Termine aus dem Browser, dann Aktualisierung', async () => {
  const first = card();
  const ev = {'calendar.familie':[allDay(first.c, 2, 'Kino')]};
  first.c._hass.callApi = async (m, url) => ev[url.match(/calendars\/([^?]+)/)[1]] || [];
  first.c.homeCalDays();
  await settle();
  const saved = [...first.storage].filter(([k]) => k.startsWith('sheeps-world:calcache:'));
  assert.equal(saved.length, 1);
  // „neu geladen“: gleicher Browser-Speicher, Home Assistant antwortet noch nicht
  const {c, storage} = card();
  for (const [k, v] of saved) storage.set(k, v);
  let answer; c._hass.callApi = () => new Promise(r => { answer = r; });
  const days = c.homeCalDays();
  assert.deepEqual(plain(days.map(([k, evs]) => [k, evs.map(e => e.summary)])), [[day(c, 2), ['Kino']]]);
  assert.ok(answer, 'lädt trotzdem neu');
});

test('Speicher: ein langsamer Kalender hält die anderen nicht auf', async () => {
  const {c} = card();
  c._hass.callApi = (m, url) => /familie/.test(url) ? Promise.resolve([allDay(c, 1, 'Schnell')]) : new Promise(() => {});
  c.homeCalDays();
  await settle();
  assert.deepEqual(plain(c.homeCalDays().map(([, evs]) => evs.map(e => e.summary))), [['Schnell']]);
});

// Sheep’s World: Monatsansicht im Kalender-Tab (Aufbau wie HausPanel: Monat links, Termine des Tages rechts)
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const plain = v => JSON.parse(JSON.stringify(v));

function card({events = {}, colors = {}, firstWeekday} = {}) {
  const k = loadCard(), c = new k.SheepsWorld();
  for (const m of ['queue', 'render', 'wake']) c[m] = () => {};
  c.config = {};
  c._hass = makeHass({language:'de', entities:[
    {id:'calendar.familie', name:'Familie', state:'off'},
    {id:'calendar.arbeit', name:'Arbeit', state:'off'},
  ]});
  c._hass.config.time_zone = 'Europe/Berlin';
  if (firstWeekday) c._hass.locale.first_weekday = firstWeekday;
  c.calls = [];
  c._hass.callApi = async (method, url) => { c.calls.push(url); const id = url.match(/calendars\/([^?]+)/)[1]; return events[id] || []; };
  c._hass.callWS = async msg => msg.type === 'config/entity_registry/get_entries'
    ? Object.fromEntries(Object.entries(colors).map(([id, color]) => [id, {options:{calendar:{color}}}])) : {};
  c.applyLang();
  return {c, run:k.run};
}
const settle = () => new Promise(r => setTimeout(r, 0));

test('Raster: 6 Wochen ab Montag (oder Sonntag aus dem HA-Profil)', () => {
  const {c} = card();
  const g = c.calGrid('2026-12');
  assert.equal(g.length, 42);
  assert.equal(g[0], '2026-11-30');          // Montag vor dem 1. Dezember (Dienstag)
  assert.equal(g[1], '2026-12-01');
  assert.equal(g[41], '2027-01-10');
  const {c:us} = card({firstWeekday:'sunday'});
  assert.equal(us.calGrid('2026-12')[0], '2026-11-29');
});

test('Termine je Tag: ganztägig über mehrere Tage (Ende exklusiv), zeitlich, über Mitternacht', async () => {
  const {c} = card({events:{
    'calendar.familie':[
      {summary:'Urlaub', start:{date:'2026-12-21'}, end:{date:'2026-12-24'}},
      {summary:'Zahnarzt', start:{dateTime:'2026-12-10T09:00:00+01:00'}, end:{dateTime:'2026-12-10T10:00:00+01:00'}, location:'Praxis'},
    ],
    'calendar.arbeit':[
      {summary:'Nachtschicht', start:{dateTime:'2026-12-11T22:00:00+01:00'}, end:{dateTime:'2026-12-12T06:00:00+01:00'}},
      {summary:'Bis Mitternacht', start:{dateTime:'2026-12-13T20:00:00+01:00'}, end:{dateTime:'2026-12-14T00:00:00+01:00'}},
    ],
  }});
  c.calMonth = '2026-12';
  assert.equal(c.calByDay(), null, 'erst laden');
  await settle();
  const days = c.calByDay();
  assert.deepEqual([...days.keys()].sort(), ['2026-12-10','2026-12-11','2026-12-12','2026-12-13','2026-12-21','2026-12-22','2026-12-23']);
  assert.equal(days.get('2026-12-23')[0].summary, 'Urlaub');
  assert.equal(days.has('2026-12-24'), false);
  assert.equal(days.has('2026-12-14'), false, 'Ende genau um Mitternacht gehört nicht zum nächsten Tag');
  assert.ok(c.calls.every(u => decodeURIComponent(u.match(/start=([^&]+)/)[1]).slice(0,10) <= '2026-11-29' && decodeURIComponent(u.match(/end=([^&]+)/)[1]).slice(0,10) >= '2027-01-11'), 'lädt das ganze Raster mit einem Tag Reserve');
});

test('Ansicht: Punkte in Kalenderfarbe, heute markiert, gewählter Tag mit seinen Terminen', async () => {
  const {c} = card({
    events:{'calendar.familie':[{summary:'Zahnarzt', start:{dateTime:'2026-12-10T09:00:00+01:00'}, end:{dateTime:'2026-12-10T10:00:00+01:00'}, location:'Praxis'}]},
    colors:{'calendar.familie':'red', 'calendar.arbeit':'#00ff00'},
  });
  c.calMonth = '2026-12'; c.calSel = '2026-12-10';
  c.calMonthView(false); await settle(); await settle();
  const html = c.calMonthView(false);
  assert.match(html, /data-val="2026-12-10" aria-pressed="true"/);
  assert.match(html, /<span class="cal-marks"><i style="--c:var\(--red-color, #f44336\)"><\/i><\/span>/);
  assert.match(html, /Zahnarzt/);
  assert.match(html, /Familie · Praxis/);
  assert.match(html, /Dezember 2026/);
  assert.equal((html.match(/class="cal-day[ "]/g) || []).length, 42);
  // Details ausgeblendet: Punkte im Monat bleiben, Kalendername und Ort nicht
  const hidden = c.calMonthView(true);
  assert.doesNotMatch(hidden, /Praxis|Familie ·|red-color/);
  assert.match(hidden, /--c:var\(--muted\)/);
});

test('Navigation: Monat vor und zurück, Tag aus dem Nachbarmonat, Heute', () => {
  const {c} = card();
  c.calMonth = '2026-12';
  c.calPick('cal-month', {dataset:{dir:'1'}});
  assert.equal(c.calMonth, '2027-01');
  assert.equal(c.calSel, '2027-01-01');
  c.calPick('cal-month', {dataset:{dir:'-1'}});
  c.calPick('cal-month', {dataset:{dir:'-1'}});
  assert.equal(c.calMonth, '2026-11');
  c.calPick('cal-day', {dataset:{val:'2026-12-02'}});
  assert.equal(c.calMonth, '2026-12');
  assert.equal(c.calSel, '2026-12-02');
  c.calPick('cal-day', {dataset:{val:'kaputt'}});
  assert.equal(c.calSel, '2026-12-02');
  c.calPick('cal-today', {dataset:{}});
  assert.equal(c.calMonth, null);
  assert.equal(c.calMonthKey(), c.dayKey(Date.now()).slice(0, 7));
});

test('ausgeblendete Wörter gelten auch im Monat', async () => {
  const {c} = card({events:{'calendar.familie':[
    {summary:'Privat: Arzt', start:{date:'2026-12-05'}, end:{date:'2026-12-06'}},
    {summary:'Kino', start:{date:'2026-12-05'}, end:{date:'2026-12-06'}},
  ]}});
  c.calMonth = '2026-12';
  c.setPrefs = fn => { const p = c.ensureStore().user; fn(p); c.prefsCache = null; };
  c.setPrefs(p => { p.ui.cal_hide = 'privat'; });
  c.calByDay(); await settle();
  assert.deepEqual(plain(c.calByDay().get('2026-12-05').map(e => e.summary)), ['Kino']);
});

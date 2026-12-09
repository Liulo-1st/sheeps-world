// Trzeci audyt (bb75d57), błędy P2: energia dziś, temperatura (próg, null), EV bez zgadywania, prognoza po zmianie połączenia
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith, loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';
const plain = x => JSON.parse(JSON.stringify(x));

test('P2-02 ręczna fotowoltaika bez dziennej statystyki: zużycie domu dziś nieznane, nie „import = dom”', () => {
  const c = cardWith(makeHass({entities:[{id:'sensor.pv', state:'2000', attrs:{device_class:'power', unit_of_measurement:'W'}}]}), {energy_page:{solar_power:'sensor.pv'}});
  c.energyPrefs = {energy_sources:[{type:'grid', stat_energy_from:'s.gi', cost_adjustment_day:0}]};
  c._hass.callWS = async () => ({change:null});
  c.invalidate();
  c.energyDayFor = c.dayKey(Date.now()); c.energyDayAt = Date.now();
  c.energyDay = {'s.gi':4};
  const t = c.energyToday();
  assert.equal(t.gridIn, 4);
  assert.equal(t.solar, undefined);
  assert.equal(t.home, null);
});

test('P2-03 czujnik pokoju pokazuje 70 °C: model się przebudowuje i bierze zapasowy; po powrocie wraca główny', () => {
  const hass = makeHass({areas:[{id:'s', name:'Salon'}], devices:[{id:'main', area:'s'}, {id:'spare', area:'s'}], entities:[
    {id:'sensor.glowny_temperatura', name:'Główny temperatura', state:'22', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'main'},
    {id:'sensor.glowny_wilgotnosc', name:'Główny wilgotność', state:'45', attrs:{device_class:'humidity', unit_of_measurement:'%'}, device:'main'},
    {id:'sensor.zapas_temperatura', name:'Zapas temperatura', state:'23', attrs:{device_class:'temperature', unit_of_measurement:'°C'}, device:'spare'},
  ]});
  const c = cardWith(hass);
  const temp = () => { c.getModel(); return c.auto.rooms.find(r=>r.id === 's').temperature; };
  assert.equal(temp(), 'sensor.glowny_temperatura');
  const set = v => { const s = c._hass.states['sensor.glowny_temperatura']; c.hass = {...c._hass, states:{...c._hass.states, 'sensor.glowny_temperatura':{...s, state:v}}}; };
  set('70');
  assert.equal(temp(), 'sensor.zapas_temperatura');
  set('22.5');
  assert.equal(temp(), 'sensor.glowny_temperatura');
  // drobna zmiana w zakresie nie przebudowuje modelu
  const m = c.getModel(); set('22.6');
  assert.equal(c.getModel(), m);
});

test('P2-04 termostat z current_temperature: null to brak odczytu, a jawne 0 to 0', () => {
  const c = cardWith(makeHass({entities:[
    {id:'climate.a', state:'heat', attrs:{current_temperature:null}},
    {id:'climate.b', state:'heat', attrs:{current_temperature:0}},
    {id:'climate.c', state:'heat', attrs:{current_temperature:''}},
  ]}));
  assert.equal(c.reading('climate.a'), null);
  assert.equal(c.reading('climate.b'), 0);
  assert.equal(c.reading('climate.c'), null);
});

test('P2-08 pola auta w ustawieniach konta: tablica odrzucona; YAML ma pierwszeństwo także z `ev: false`', () => {
  const {SheepsWorld} = loadCard();
  const card = new SheepsWorld();
  card.toast = () => {}; card.queue = () => {};
  card._hass = {...makeHass({}), callWS:async () => null};
  // jedyna pozycja kopii jest błędna (tablica zamiast identyfikatora) — kopia odrzucona w całości
  assert.equal(card.importPrefs(JSON.stringify({v:1, energy:{ev:[{name:'X', soc:['sensor.a'], power:'sensor.p'}]}})), false);
  // obok poprawnej pozycji błędne auto jest pomijane
  assert.equal(card.importPrefs(JSON.stringify({v:1, entities:{'light.a':{hidden:true}}, energy:{ev:[{name:'X', soc:['sensor.a']}]}})), true);
  clearTimeout(card.prefsTimer);
  assert.equal(card.store.user.energy.ev, undefined);
  assert.deepEqual(plain(card.store.user.entities), {'light.a':{hidden:true}});
  const c = cardWith(makeHass({}), {energy_page:{ev:false}});
  c.store = {user:{v:1, entities:{}, rooms:{}, cameras:{}, energy:{ev:[{name:'Z konta', soc:'sensor.s'}]}}, system:{v:1, entities:{}, rooms:{}, cameras:{}, energy:{}}, status:'local'};
  c.storeFor = c.localKey(); c.prefsCache = null; c.invalidate();
  assert.deepEqual(plain(c.evList()), []);
});

test('P2-05 prognoza: po zmianie obiektu połączenia (ta sama encja) subskrypcja zakładana od nowa', async () => {
  const c = cardWith(makeHass({entities:[{id:'weather.dom', state:'sunny', attrs:{supported_features:3}}]}));
  c.queue = () => {};
  const subs = [];
  const conn = name => ({subscribeMessage:(cb, msg) => { subs.push([name, msg.forecast_type]); return Promise.resolve(()=>{}); }});
  const A = conn('A'), B = conn('B');
  c._hass = {...c._hass, connection:A};
  c.subscribeForecast(c.row('weather.dom'));
  c.subscribeForecast(c.row('weather.dom'));
  c._hass = {...c._hass, connection:B};
  c.subscribeForecast(c.row('weather.dom'));
  assert.deepEqual(subs, [['A','hourly'],['A','daily'],['B','hourly'],['B','daily']]);
});

test('P2-05 prognoza: nieudana subskrypcja jest ponawiana (nie zostaje na zawsze pusta)', async () => {
  const c = cardWith(makeHass({entities:[{id:'weather.dom', state:'sunny', attrs:{supported_features:1}}]}));
  c.queue = () => {};
  let n = 0;
  const conn = {subscribeMessage:() => { n++; return Promise.reject(new Error('busy')); }};
  c._hass = {...c._hass, connection:conn};
  c.subscribeForecast(c.row('weather.dom'));
  await new Promise(r=>setTimeout(r, 5));
  c.fcFailedAt = Date.now() - 31e3;
  c.subscribeForecast(c.row('weather.dom'));
  assert.equal(n, 2);
});

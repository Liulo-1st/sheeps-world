// Etap 2: temperatura i wilgotność pokoju, główny termostat na ekranie Dom
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {roomTemps, makeHass} from './fixtures.mjs';

const roomOf = (card, id) => { card.getModel(); return card.auto.rooms.find(r=>r.id === id) || {}; };

test('nazwa pokoju nie wyklucza czujnika („Ground floor office”, „Cinema”)', () => {
  const card = cardWith(roomTemps());
  assert.equal(roomOf(card,'office').temperature, 'sensor.office_temperature');
  assert.equal(roomOf(card,'cinema').temperature, 'sensor.cinema_temperature');
});

test('elektronika (NAS, amplituner) przegrywa z czujnikiem pokojowym, także bez wilgotności', () => {
  const card = cardWith(roomTemps());
  assert.equal(roomOf(card,'living').temperature, 'sensor.salon_czujnik_temperatura');
  assert.equal(roomOf(card,'living').humidity, 'sensor.salon_wilgotnosc');
});

test('czujnik z wilgotnością wygrywa z głowicą termostatu', () => {
  const card = cardWith(roomTemps());
  const bath = roomOf(card,'bath');
  assert.equal(bath.temperature, 'sensor.lazienka_temperatura');
  assert.equal(bath.humidity, 'sensor.lazienka_wilgotnosc');
});

test('chwilowa niedostępność nie przełącza pokoju na inny czujnik', () => {
  const card = cardWith(roomTemps());
  assert.equal(roomOf(card,'bed').temperature, 'sensor.sypialnia_temperatura');
  assert.equal(card.roomTemp({cfg:roomOf(card,'bed')}), null);
});

test('pokój bez czujnika bierze temperaturę z termostatu', () => {
  const hass = makeHass({areas:[{id:'k', name:'Kuchnia'}], entities:[
    {id:'climate.kuchnia', name:'Kuchnia Głowica', state:'heat', attrs:{hvac_modes:['off','heat'], current_temperature:19.5}, area:'k'},
  ]});
  const card = cardWith(hass);
  assert.equal(roomOf(card,'k').temperature, 'climate.kuchnia');
});

test('czujnik z wartością poza zakresem (lodówka, piekarnik) jest pomijany', () => {
  const hass = makeHass({areas:[{id:'k', name:'Kuchnia'}], devices:[{id:'f', area:'k'}, {id:'s', area:'k'}], entities:[
    {id:'sensor.a_fridge_probe', name:'A probe', state:'-18', attrs:{device_class:'temperature'}, device:'f'},
    {id:'sensor.kuchnia_temperatura', name:'Kuchnia temperatura', state:'21', attrs:{device_class:'temperature'}, device:'s'},
  ]});
  assert.equal(roomOf(cardWith(hass),'k').temperature, 'sensor.kuchnia_temperatura');
});

test('ekran Dom: główny termostat to źródło ogrzewania, nie pierwszy alfabetycznie klimatyzator', () => {
  const card = cardWith(roomTemps());
  assert.equal(card.mainClimate()?.id, 'climate.nest');
});

test('ekran Dom: `climate_entity` z konfiguracji ma pierwszeństwo', () => {
  const card = cardWith(roomTemps(), {climate_entity:'climate.a_klimatyzacja'});
  assert.equal(card.mainClimate()?.id, 'climate.a_klimatyzacja');
});

test('YAML: `temperature` pokoju z konfiguracji jest nienaruszone', () => {
  const card = cardWith(roomTemps(), {rooms:[{id:'living', name:'Salon', temperature:'sensor.amplituner_temperatura'}]});
  const room = card.getModel().rooms[0];
  assert.equal(card.roomTemp(room), 38);
});

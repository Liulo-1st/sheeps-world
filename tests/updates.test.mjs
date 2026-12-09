// Etap 4: zmiana samego stanu aktualizuje wiersze w miejscu, zmiany struktury przebudowują model
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {roomTemps, makeHass} from './fixtures.mjs';

const withState = (hass, id, patch) => ({...hass, states:{...hass.states, [id]:{...hass.states[id], ...patch}}});

test('zmiana wartości czujnika: ten sam model, nowa wartość w wierszu i w odczycie pokoju', () => {
  const card = cardWith(roomTemps());
  const model = card.getModel();
  card.hass = withState(card._hass, 'sensor.lazienka_temperatura', {state:'25.5'});
  assert.equal(card.getModel(), model);
  assert.equal(card.row('sensor.lazienka_temperatura').state, '25.5');
  const bath = card.getModel().rooms.find(r=>r.id === 'bath');
  assert.equal(card.roomTemp(bath), 25.5);
});

test('zmiana atrybutów (termostat): nowe atrybuty bez przebudowy', () => {
  const card = cardWith(roomTemps());
  const model = card.getModel();
  const s = card._hass.states['climate.nest'];
  card.hass = withState(card._hass, 'climate.nest', {attributes:{...s.attributes, current_temperature:22.7}});
  assert.equal(card.getModel(), model);
  assert.equal(card.mainClimate().attrs.current_temperature, 22.7);
});

test('utrata albo powrót dostępności przebudowuje model', () => {
  const card = cardWith(roomTemps());
  const model = card.getModel();
  card.hass = withState(card._hass, 'sensor.salon_czujnik_temperatura', {state:'unavailable'});
  assert.notEqual(card.getModel(), model);
});

test('nowa encja, usunięta encja i zmiana nazwy przebudowują model', () => {
  const card = cardWith(roomTemps());
  let model = card.getModel();
  card.hass = {...card._hass, states:{...card._hass.states, 'light.nowa':{entity_id:'light.nowa', state:'on', attributes:{friendly_name:'Nowa'}}}};
  assert.notEqual(card.getModel(), model);
  model = card.getModel();
  const {['light.nowa']:_, ...rest} = card._hass.states;
  card.hass = {...card._hass, states:rest};
  assert.notEqual(card.getModel(), model);
  model = card.getModel();
  const s = card._hass.states['climate.nest'];
  card.hass = withState(card._hass, 'climate.nest', {attributes:{...s.attributes, friendly_name:'Kocioł'}});
  assert.notEqual(card.getModel(), model);
  assert.equal(card.row('climate.nest').name, 'Kocioł');
});

test('zmiana rejestru encji przebudowuje model', () => {
  const card = cardWith(roomTemps());
  const model = card.getModel();
  card.hass = {...card._hass, entities:{...card._hass.entities}};
  assert.notEqual(card.getModel(), model);
});

test('ta sama referencja stanu nic nie zmienia', () => {
  const hass = makeHass({areas:[{id:'a', name:'A'}], entities:[{id:'light.a', name:'A lampa', state:'off', area:'a'}]});
  const card = cardWith(hass);
  const model = card.getModel();
  card.hass = {...hass};
  assert.equal(card.getModel(), model);
});

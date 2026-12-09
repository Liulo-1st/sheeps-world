import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const rate = (state, unit) => ({state, attrs:{unit_of_measurement:unit}});

test('energy tariffs preserve foreign units and only normalize British pence', () => {
  const hass = makeHass();
  hass.locale = {language:'en'};
  const card = cardWith(hass);
  for (const [value, unit, text, pence] of [
    ['0.25','GBP/kWh','25 p/kWh',25], ['25','GBp/kWh','25 p/kWh',25],
    ['0.25','£/kWh','25 p/kWh',25], ['0','p/kWh','0 p/kWh',0],
    ['0.25','EUR/kWh','0.25 EUR/kWh',null], ['1.25','PLN/kWh','1.25 PLN/kWh',null],
    ['0.18','USD/kWh','0.18 USD/kWh',null], ['23','EUR/MWh','23 EUR/MWh',null],
    ['6','GBP/MWh','6 GBP/MWh',null],
  ]) {
    const result = card.energyRate(rate(value,unit));
    assert.equal(result.text,text);
    assert.equal(result.pence,pence);
  }
  for (const value of ['unknown','unavailable','','  ',null,undefined]) {
    assert.equal(card.energyRate(rate(value,'GBP/kWh')),null);
  }
  assert.equal(card.energyRate(rate('25','')),null);
});

test('Dom grades British tariffs only and Energy displays current, next and gas units', () => {
  const sensor = (id,value,unit) => ({id,state:value,attrs:{unit_of_measurement:unit}});
  const hass = makeHass({entities:[
    sensor('sensor.current_rate','0.25','EUR/kWh'),
    sensor('sensor.next_rate','1.25','PLN/kWh'),
    sensor('sensor.gas_rate','0.2','USD/kWh'),
    sensor('sensor.gas_today','10','kWh'),
    sensor('sensor.british_rate','12','GBp/kWh'),
  ]});
  hass.locale = {language:'en'};
  const card = cardWith(hass,{overview:['energy'],price_entity:'sensor.current_rate',energy_page:{
    el_rate:'sensor.current_rate',el_next:'sensor.next_rate',gas_rate:'sensor.gas_rate',gas_today_kwh:'sensor.gas_today',
  }});
  const home = () => card.overview(card.getModel().rows,[]);
  const html = home();
  assert.match(html,/<span class="price">0\.25 EUR\/kWh<\/span>/);
  assert.doesNotMatch(html,/p\/kWh|expensive|cheap/);
  const set = new Map();
  card.setHTML = (selector, html) => set.set(selector,html);
  card.$ = () => ({});
  card.renderEnergy(card.getModel().rows);
  const energy = [...set.values()].join('');
  for (const value of ['0.25 EUR/kWh','1.25 PLN/kWh','0.2 USD/kWh']) assert.ok(energy.includes(value),value);
  card.config.price_entity = 'sensor.british_rate';
  assert.match(home(),/12 p\/kWh · cheap/);
});

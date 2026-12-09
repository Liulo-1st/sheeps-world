import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';

test('the Home Climate card opens from its body and arrow; temperature controls stay independent', () => {
  const card = cardWith({language:'en'}, {overview:['climate']});
  const thermostat = {id:'climate.living_room', domain:'climate', state:'heat',
    attrs:{current_temperature:21, temperature:22}};
  card.mainClimate = () => thermostat;
  const html = card.overview([thermostat], []);
  assert.match(html, /<article class="tile card[^"]*" data-card="climate">/);
  assert.match(html, /<button class="arrow" data-group="climate"/);
  assert.match(html, /data-act="temp" data-step="-1"/);
  assert.match(html, /data-act="temp" data-step="1"/);

  const actions = [];
  card.navigate = page => actions.push(['navigate', page]);
  card.stepTemp = (id, direction) => actions.push(['temperature', id, direction]);
  const click = button => card.click({target:{closest: selector => ({
    button, '[data-card]':{dataset:{card:'climate'}},
  })[selector] ?? null}});
  click(null);
  click({dataset:{group:'climate'}});
  click({dataset:{act:'temp', id:thermostat.id, step:'-1'}});
  click({dataset:{act:'temp', id:thermostat.id, step:'1'}});
  assert.deepEqual(actions, [
    ['navigate', 'climate'], ['navigate', 'climate'],
    ['temperature', thermostat.id, -1], ['temperature', thermostat.id, 1],
  ]);
});

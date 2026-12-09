import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

test('Kosze na Domu są opcjonalne, korzystają z harmonogramu i otwierają zakładkę', () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  c._hass = makeHass();
  c.config = {bins:{schedule:[{name:'Recycling <test>', color:'#48a260', dates:['2099-06-06']}]}};
  c.dayKey = () => '2099-06-05';
  c.queue = () => {};
  c.applyLang();
  const home = () => c.overview([], []);

  assert.doesNotMatch(home(), /data-card="bins"/);
  c.editCards('card-toggle','bins');
  const html = home();
  assert.match(html, /data-card="bins".*data-group="bins"/);
  assert.match(html, /bin-dot.*--bin:#48a260/);
  assert.match(html, /Jutro.*Recycling &lt;test&gt;/);
  assert.equal(JSON.parse(storage.get('sheeps-world:cards')).on.bins,true);

  c.navigate = page => assert.equal(page,'bins');
  c.openGroup('bins');
  c.editCards('card-toggle','bins');
  assert.doesNotMatch(home(), /data-card="bins"/);

  storage.clear();
  c.config.overview = ['bins'];
  assert.match(home(), /data-card="bins"/);
  c.config.hidden_tabs = ['bins'];
  assert.doesNotMatch(home(), /data-card="bins"/);
  c.setConfig({overview:['bins']});
  assert.doesNotMatch(home(), /data-card="bins"/);
});

test('preferences saved by 0.17.10 preserve optional Bins and the order across instances', () => {
  const {SheepsWorld, storage} = loadCard();
  const cfg = {bins:{schedule:[{name:'Recycling', dates:['2099-06-06']}]}};
  storage.set('sheeps-world:cards', '{"order":["bins","energy","lights"],"on":{"bins":true,"lights":false}}');
  const card = new SheepsWorld();
  card._hass = makeHass();
  card.setConfig(cfg);
  card.dayKey = () => '2099-06-05';
  card.applyLang();
  assert.deepEqual(Array.from(card.homeCards().slice(0,3), ({key,on}) => [key,on]),
    [['bins',true],['energy',true],['lights',false]]);
  const html = card.overview([],[]);
  assert.match(html,/data-card="bins"[\s\S]*data-card="energy"/);
  assert.doesNotMatch(html,/data-card="lights"/);
});

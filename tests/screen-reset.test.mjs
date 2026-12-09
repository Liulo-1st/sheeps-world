// Reset ustawień tego ekranu (sugestia z issue #2): przycisk w Ustawieniach, awaryjny adres #reset, nieprawidłowy motyw
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

function card() {
  const {SheepsWorld, storage} = loadCard();
  for (const [k, v] of [['theme','dark'],['lang','en'],['nav','bottom'],['anim','off'],['tabs','{"f1":true}'],['track:x','zostaje']]) storage.set(`sheeps-world:${k}`, v);
  const c = new SheepsWorld();
  const toasts = [];
  c.toast = m => toasts.push(m); c.queue = () => {}; c.render = () => {};
  c.config = {}; c._hass = makeHass({});
  return {c, storage, toasts};
}

test('przycisk: drugie stuknięcie przywraca motyw, język, menu, animacje i zakładki; pamięć toru F1 zostaje', () => {
  const {c, storage, toasts} = card();
  const btn = {dataset:{act:'screen-reset'}, closest:()=>null};
  const ev = {target:{closest:sel => sel === 'button' ? btn : null}, preventDefault(){}, stopPropagation(){}};
  c.click(ev);
  assert.equal(storage.get('sheeps-world:anim'), 'off');
  assert.match(toasts.at(-1), /ponownie/);
  c.click(ev);
  for (const k of ['theme','lang','nav','anim','tabs']) assert.equal(storage.has(`sheeps-world:${k}`), false, k);
  assert.equal(storage.get('sheeps-world:track:x'), 'zostaje');
  assert.equal(c.themeMode, 'auto');
  assert.equal(c.animMode(), 'idle');
  clearTimeout(c.lockArmTimer); clearTimeout(c.idleTimer);
});

test('adres #reset przywraca ustawienia ekranu i otwiera Dom (gdy Ustawień nie widać)', () => {
  const {SheepsWorld, storage, location} = loadCard();
  storage.set('sheeps-world:anim', 'off'); storage.set('sheeps-world:nav', 'side');
  const c = new SheepsWorld();
  c.toast = () => {}; c.queue = () => {}; c.render = () => {};
  c.config = {}; c._hass = makeHass({});
  c.ui = {page:'settings', area:''};
  location.hash = '#reset';
  c.fromHash();
  assert.equal(storage.has('sheeps-world:anim'), false);
  assert.equal(storage.has('sheeps-world:nav'), false);
  assert.equal(c.ui.page, 'home');
  clearTimeout(c.idleTimer);
});

test('nieprawidłowy zapisany motyw daje motyw automatyczny, a nie zepsute kolory', () => {
  const {SheepsWorld, storage} = loadCard();
  storage.set('sheeps-world:theme', 'xyz');
  assert.equal(new SheepsWorld().themeMode, 'auto');
  storage.set('sheeps-world:theme', 'dark');
  assert.equal(new SheepsWorld().themeMode, 'dark');
});

test('rozmiary ilustracji zapisują się osobno dla każdej zakładki i wracają do ustawień początkowych', () => {
  const {SheepsWorld, storage} = loadCard();
  const c = new SheepsWorld();
  c.config = {}; c._hass = makeHass({});
  c.toast = () => {}; c.queue = () => {}; c.render = () => {};
  c.setPageHeroSize('climate', 'small');
  c.setPageHeroSize('energy', 'hidden');
  c.setPageHeroSize('home', 'small');
  const reopened = new SheepsWorld();
  assert.equal(reopened.pageHeroSize('climate'), 'small');
  assert.equal(reopened.pageHeroSize('energy'), 'hidden');
  assert.equal(reopened.pageHeroSize('rooms'), 'large');
  assert.equal(storage.has('sheeps-world:hero-size:home'), false);
  storage.set('sheeps-world:hero-size:calendar', 'invalid');
  assert.equal(reopened.pageHeroSize('calendar'), 'large');

  c.resetScreen();
  assert.equal(c.pageHeroSize('climate'), 'large');
  assert.equal(reopened.pageHeroSize('energy'), 'large');
  clearTimeout(c.idleTimer);
});

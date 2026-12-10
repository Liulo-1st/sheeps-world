import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCard} from './harness.mjs';

test('calendar details are visible by default and can be hidden on this screen', () => {
  const {SheepsWorld} = loadCard();
  const event = {
    summary:'Evening rehearsal', k:'2026-12-04', t:Date.now() - 1000,
    te:Date.now() + 3600000, cal:{name:'tester@example.com', entity:'calendar.tester'}, ci:0,
    location:'Studio 4',
  };
  const allDay = {...event, summary:'School holiday', allDay:true};
  let html;
  const prepare = card => {
    card.config = {};
    card.calEventsSorted = () => [event,allDay];
    // Termine stehen in der Tagesliste neben dem Monat (heute ausgewählt)
    const today = card.dayKey(Date.now());
    Object.assign(event, {k:today, ke:today}); Object.assign(allDay, {k:today, ke:today});
    card.calByDay = () => new Map([[today,[allDay,event]]]);
    card.calIds = () => [event.cal];
    card.dayDiff = () => 0;
    card.time = value => value === event.t ? '18:00' : '19:00';
    card.setHTML = (_target, value) => { html = value; };
    card.$ = () => ({});
    card.queue = () => {};
    return card;
  };
  const toggle = card => card.click({target:{closest:() => ({dataset:{act:'calendar-details'}, setAttribute() {}})}});
  const card = prepare(new SheepsWorld());

  card.renderCalendar();
  assert.equal(card.hideCalendarDetails(),false);
  assert.match(html,/tester@example\.com · Studio 4/);

  toggle(card);
  const reloaded = prepare(new SheepsWorld());
  reloaded.renderCalendar();
  assert.equal(reloaded.hideCalendarDetails(),true);
  assert.doesNotMatch(html,/tester@example\.com|Studio 4|cal-dot"|class="when"/);
  assert.match(html,/Evening rehearsal/);
  assert.doesNotMatch(html,/data-act="calendar-details"/);
  assert.match(html,/School holiday/);
  assert.match(html,/18:00/);
  assert.match(html,/19:00/);
  assert.match(html,/cały dzień/);
  assert.match(html,/Dziś/);

  toggle(reloaded);
  reloaded.renderCalendar();
  assert.equal(reloaded.hideCalendarDetails(),false);
  assert.match(html,/tester@example\.com · Studio 4/);
});

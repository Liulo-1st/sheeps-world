import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';

test('the Home greeting keeps multi-part profile and configured names', () => {
  const greeting = config => {
    const card = cardWith({language:'en', user:{name:'  Anne Jan Example  '}}, config);
    card.hour = () => 9;
    return card.greeting();
  };

  assert.equal(greeting({}), 'Good morning, Anne Jan Example');
  assert.equal(greeting({name:'  Anne Jan  '}), 'Good morning, Anne Jan');
  assert.equal(greeting({name:''}), 'Good morning');
});

// Adres obrazka z HA (kamera, osoba): tylko ścieżka względna HA albo http(s)
import test from 'node:test';
import assert from 'node:assert/strict';
import {cardWith} from './harness.mjs';
import {makeHass} from './fixtures.mjs';

const cam = pic => cardWith(makeHass({entities:[{id:'camera.x', name:'X', state:'idle', attrs:{entity_picture:pic}}]}));

test('kamera: adres HA i https dają podgląd; javascript:, data: i // nie', () => {
  assert.match(cam('/api/camera_proxy/camera.x?token=abc').cameraTile({entity:'camera.x'}), /<img src="\/api\/camera_proxy\/camera\.x\?token=abc&amp;t=\d+"/);
  assert.match(cam('https://cdn.example.com/a.jpg').cameraTile({entity:'camera.x'}), /<img src="https:\/\/cdn\.example\.com\/a\.jpg\?t=/);
  for (const bad of ['javascript:alert(1)', 'data:image/svg+xml;base64,PHN2Zz4=', '//evil.example/a.jpg', ' JaVaScRiPt:alert(1)']) {
    const html = cam(bad).cameraTile({entity:'camera.x'});
    assert.doesNotMatch(html, /<img/, bad);
    assert.match(html, /cam-off/);
  }
});

test('osoba: zdjęcie tylko z bezpiecznego adresu, inaczej inicjał', () => {
  const c = cardWith(makeHass({entities:[{id:'person.ania', name:'Ania', state:'home', attrs:{entity_picture:'javascript:alert(1)'}}, {id:'person.jan', name:'Jan', state:'home', attrs:{entity_picture:'/api/image/serve/x/512x512'}}]}));
  assert.doesNotMatch(c.personTile(c.row('person.ania')), /<img/);
  assert.match(c.personTile(c.row('person.ania')), />A</);
  assert.match(c.personTile(c.row('person.jan')), /<img src="\/api\/image\/serve\/x\/512x512"/);
});

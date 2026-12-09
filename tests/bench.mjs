// Benchmark: koszt zmiany stanu jednego czujnika (node tests/bench.mjs)
// „aktualizacja” to zwykła ścieżka karty (set hass), „przebudowa” — pełne przeliczenie modelu (zmiana rejestru, nowa encja)
import {cardWith} from './harness.mjs';
import {sized} from './fixtures.mjs';

for (const n of [50, 400, 1000, 3000]) {
  const card = cardWith(sized(n));
  card.getModel();
  const runs = 30;
  let t0 = performance.now();
  for (let k = 0; k < runs; k++) {
    card.hass = {...card._hass, states:{...card._hass.states, 'sensor.e1':{...card._hass.states['sensor.e1'], state:String(100 + k)}}};
    card.getModel();
  }
  const update = (performance.now() - t0) / runs;
  t0 = performance.now();
  for (let k = 0; k < runs; k++) { card.invalidate(); card.getModel(); }
  const rebuild = (performance.now() - t0) / runs;
  console.log(`${String(n).padStart(5)} encji: aktualizacja ${update.toFixed(2)} ms · przebudowa ${rebuild.toFixed(2)} ms`);
}

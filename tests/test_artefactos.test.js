// Pruebas contra artefactos (P3.4 robustez, P2): la conclusión no cambia por razones numéricas
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const cargar = require('./cargar'), T = cargar();
const M7 = require(path.join(cargar.raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const q = T.controles();
for (const id of ['v0', 'v1']) {
  test(`${id}: el umbral de despegue no cambia con el doble de transitorio, el doble de resolución ni tres condiciones iniciales`, () => {
    const base = M7.decisionEncender(id, q), ds = [];
    for (const ntr of [800, 1600]) for (const n of [600, 1200]) for (const de of [0, 2, -2]) ds.push(M7.decisionEncender(id, q, { ntr, n, de }));
    assert.ok(ds.every(d => d !== null && d > 3 && d < 120), 'en algún caso no hay umbral');
    assert.ok((Math.max(...ds) - Math.min(...ds)) / base < 0.02, 'el umbral se mueve más de 2 %');
  });
  test(`${id}: en el barrido de ida y vuelta el despegue de ida ocurre a más horas que la caída de vuelta (histéresis)`, () => {
    const b = T.barrido(id, q, 3, 120, 600, 800, 1);
    assert.ok(T.saltoMayor(b.D, b.ida) > T.saltoMayor(b.D, b.vuelta));
  });
}
test('la robustez de una versión trivial conocida da el valor esperado (sin lazo: no aplica)', () => {
  assert.equal(M7.robustez('lit-Gu2023', q).R, null);
});

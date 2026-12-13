// Verificación ×2 (P2 y P3.4 error): fold analítico frente a numérico con error menor que 1 %
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const cargar = require('./cargar'), T = cargar();
const M7 = require(path.join(cargar.raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
for (const id of ['v0', 'v1']) test(`${id}: los dos folds numéricos coinciden con los analíticos (error < 1 %) y no cambian con el doble de transitorio`, () => {
  const v = M7.verificacionX2(id, T.controles());
  assert.equal(v.filas.length, 2);
  assert.ok(v.err_max < 0.01, `error ${v.err_max}`);
  assert.ok(v.artefacto);
});

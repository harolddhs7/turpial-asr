// P3.4 · Robustez: recalcula R completo (13 casos numéricos y 200 del hipercubo latino, semilla 2026) y lo compara con metricas.json
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const cargar = require('./cargar'), T = cargar(), { raiz } = cargar;
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const met = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', 'metricas.json'), 'utf8'));
for (const id of ['v0', 'v1']) test(`${id}: R recalculado coincide con metricas.json (diferencia < 0,001) sobre ${met.versiones[id].robustez.N} casos`, () => {
  const r = M7.robustez(id, T.controles(), { histeresis: false });
  assert.equal(r.N, met.versiones[id].robustez.N);
  assert.ok(Math.abs(r.R - met.versiones[id].robustez.R) < 0.001, `R = ${r.R} frente a ${met.versiones[id].robustez.R}`);
});

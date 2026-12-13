// Prueba «registro sano» (I0): cada versión corre con sus valores y reproduce su referencia
const test = require('node:test');
const assert = require('node:assert/strict');
const T = require('./cargar')();

test('cada versión corre con sus valores por defecto y da números finitos', () => {
  const q = T.controles();
  for (const id of T.opciones()) {
    const x = T.serie(id, q, T.REGISTRY[id].referencia(q.D, T.defaults(id)), 500);
    assert.ok(x.every(Number.isFinite), `${id} produce NaN o infinito`);
  }
});

test('cada versión tiene la ficha completa (id, semver, ecuaciones, supuestos, cambios, fuente)', () => {
  for (const id of T.opciones()) {
    const mv = T.REGISTRY[id];
    for (const k of ['semver', 'nombre', 'ecuaciones', 'cambios', 'fuente']) assert.ok(String(mv[k]).length > 0, `${id}: ${k} vacío`);
    assert.ok(Array.isArray(mv.supuestos) && mv.supuestos.length > 0, `${id}: sin supuestos`);
    for (const k in mv.params) { const v = mv.params[k]; assert.ok(Number.isFinite(v.valor) && v.unidad && v.fuente, `${id}.${k} sin valor, unidad o fuente`); }
  }
});

test('κ calibrado con Bartelds et al. (2023) vale 0,3699', () => {
  assert.ok(Math.abs(T.PARAMS.kappa.valor - 0.36986) < 1e-4, `κ = ${T.PARAMS.kappa.valor}`);
});

test('v0 reproduce los folds analíticos del Atlas V0 (9,121 h y 11,894 h)', () => {
  const f = T.foldsAnaliticos('v0', { D: 10, theta: 37, s: 1, N: 1000 });
  assert.equal(f.length, 2);
  assert.ok(Math.abs(f[0].D - 9.121) < 1e-3, `fold inferior ${f[0].D}`);
  assert.ok(Math.abs(f[1].D - 11.894) < 1e-3, `fold superior ${f[1].D}`);
});

test('v1 con N = 1000 tiene dos folds (zona biestable más angosta que v0)', () => {
  const f = T.foldsAnaliticos('v1', { D: 10, theta: 37, s: 1, N: 1000 });
  assert.equal(f.length, 2);
  assert.ok(f[1].D - f[0].D < 11.894 - 9.121);
});

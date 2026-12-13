// P3.2 · Selector y comparador de versiones (I2)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const cargar = require('./cargar'), T = cargar(), { raiz } = cargar;
const M5 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm5_versiones.js'));
const q = T.controles();

test('el selector se llena solo desde el registro (v0 y v1 al menos)', () => {
  assert.deepEqual(M5.opciones(), Object.keys(T.REGISTRY));
  for (const id of ['v0', 'v1']) assert.ok(M5.opciones().includes(id));
  const html = fs.readFileSync(path.join(raiz, 'p3_dashboard', 'lente_turpial.html'), 'utf8');
  assert.ok(!/<option[^>]*value="v[0-9]/.test(html), 'hay opciones de versión escritas a mano en el HTML');
});

test('A = B da diferencia cero (< 1e-12) para cada versión', () => {
  for (const id of M5.opciones()) { assert.ok(M5.comparar(id, id, q).max_abs < 1e-12, id); assert.ok(M5.compararBarrido(id, id, q, 40).max_abs < 1e-12, id + ' (barrido)'); }
});

test('versión fantasma: una v-test registrada aparece sola y es igual a v0', () => {
  const v0 = T.REGISTRY.v0;
  T.register({ id: 'v-test', semver: '0.0.0', tipo: 'propia', nombre: 'fantasma', f: v0.f, params: v0.params, controles: v0.controles,
    ecuaciones: 'igual a v0', supuestos: ['igual a v0'], cambios: 'ninguno', fuente: 'prueba' });
  try {
    assert.ok(M5.opciones().includes('v-test'), 'la versión fantasma no apareció en el selector');
    assert.ok(M5.comparar('v0', 'v-test', q).max_abs < 1e-12);
  } finally { delete T.REGISTRY['v-test']; }
  assert.ok(!M5.opciones().includes('v-test'));
});

test('v0 y v1 difieren y el comparador dice qué los separa', () => {
  const c = M5.comparar('v0', 'v1', q);
  assert.ok(c.max_abs > 0.1, 'v0 y v1 no deberían coincidir');
  assert.deepEqual(c.controlesSoloA, ['s']); assert.deepEqual(c.controlesSoloB, ['N']);
  assert.ok(M5.difEcuaciones('v0', 'v1').soloB.some(l => l.includes('s(e)')));
});

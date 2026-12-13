// P3.4 · Métricas de desempeño (I4): metricas.json escrito por script y coherente con un nuevo cálculo
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const cargar = require('./cargar'), T = cargar(), { raiz } = cargar;
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const met = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', 'metricas.json'), 'utf8'));

test('metricas.json tiene fecha, equipo y las cuatro métricas para al menos dos versiones', () => {
  assert.ok(met.fecha && met.equipo && met.script === 'scripts/calcular_metricas.js');
  const completas = Object.values(met.versiones).filter(v => ['error', 'tiempo', 'robustez', 'utilidad'].every(k => v[k] && v[k].def));
  assert.ok(completas.length >= 2);
});

test('lo que no se pudo calcular queda en null y su semáforo en ámbar', () => {
  for (const v of Object.values(met.versiones)) {
    if (v.robustez.R === null) assert.equal(v.semaforos.robustez, 'ambar');
    if (v.utilidad.confianza === null) assert.equal(v.semaforos.utilidad, 'ambar');
  }
});

test('el error guardado coincide con un nuevo cálculo de la verificación ×2', () => {
  for (const id of ['v0', 'v1']) { const x = M7.verificacionX2(id, T.controles()); assert.ok(Math.abs(x.err_max - met.versiones[id].error.valor) < 1e-5, id); }
});

test('la decisión guardada coincide con un nuevo cálculo (horas para encender el lazo)', () => {
  for (const id of ['v0', 'v1']) assert.ok(Math.abs(M7.decisionEncender(id, T.controles()) - met.versiones[id].utilidad.decision.D_encender) < 0.01, id);
});

test('con una versión trivial conocida las métricas dan el valor esperado', () => {
  // Una versión constante e = 30 % no tiene lazo: su decisión es nula y su tiempo es finito
  T.register({ id: 'v-trivial', semver: '0.0.0', tipo: 'propia', nombre: 'trivial', params: { c: { valor: 30, unidad: '%', fuente: 'prueba' } }, lazo: false, controles: ['D'],
    referencia: () => 30, f: () => 30, ecuaciones: 'e = 30', supuestos: ['constante'], cambios: '—', fuente: 'prueba' });
  try {
    assert.equal(M7.decisionEncender('v-trivial', T.controles()), null);
    assert.equal(M7.horasParaMeta('v-trivial', T.controles(), 35), 3);   // ya está por debajo de la meta desde 3 h
    assert.equal(M7.horasParaMeta('v-trivial', T.controles(), 25), null); // nunca llega a 25 %
    assert.ok(Number.isFinite(M7.tiempo('v-trivial', T.controles(), 3).t50_s));
  } finally { delete T.REGISTRY['v-trivial']; }
});

test('el radar normaliza con el umbral: error y tiempo invertidos, robustez = R', () => {
  const r = M7.radar({ error: { valor: 0.005, umbral: 0.01 }, tiempo: { t50_s: 0.25, umbral_s: 1 }, robustez: { R: 0.8 }, utilidad: { confianza: 4 } });
  assert.deepEqual(r, { error: 0.5, tiempo: 0.75, robustez: 0.8, utilidad: 0.8 });
});

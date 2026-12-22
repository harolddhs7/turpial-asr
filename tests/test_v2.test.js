// TURPIAL-Core v2 · horas efectivas con rendimiento decreciente: calibración, verificación ×2 y validación por rondas
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const cargar = require('./cargar'), T = cargar(), { raiz } = cargar;
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const guardado = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', 'validacion_trl4.json'), 'utf8'));
const V = require(path.join(raiz, 'scripts', 'validacion_trl4.js'));
const q = T.controles();

test('γ sale solo de la ronda 1 del gronings (33,2 → 28,6 %) y vale 0,185', () => {
  const g = T.defaults('v2').gamma;
  assert.ok(Math.abs(g - 0.1854) < 5e-4, `γ = ${g}`);
  assert.ok(Math.abs(T.rondaV2(0.4, 2.8, 1, Object.assign({}, T.GRONINGS, { gamma: g })) - 28.6) < 1e-6);
});
test('v2 con la compuerta cerrada es la ley de potencia y con γ = 1 suma las horas', () => {
  const p = T.defaults('v2');
  assert.ok(Math.abs(T.rondaV2(10, p.U, 0, p) - T.H(10, p)) < 1e-12);
  assert.ok(Math.abs(T.horasEfectivas(10, 100, 1, 1) - 110) < 1e-12);
});
test('v2: el despegue y el apagado analíticos coinciden con los numéricos (error < 1 %) y no cambian con el doble de transitorio', () => {
  const x = M7.verificacionX2('v2', q);
  assert.equal(x.filas.length, 2); assert.ok(x.err_max < 0.01, `error ${x.err_max}`); assert.ok(x.artefacto); assert.ok(x.pasa);
});
test('v2: la derivada analítica coincide con la numérica', () => {
  const mv = T.REGISTRY.v2, p = T.defaults('v2'), qq = Object.assign({}, q, { D: 10.4 });
  for (const e of [36, 38, 40, 42]) { const h = 1e-5, num = (mv.f(e + h, qq, p) - mv.f(e - h, qq, p)) / (2 * h); assert.ok(Math.abs(num - mv.dfde(e, qq, p)) < 1e-5, `e = ${e}`); }
});
test('criterio 1 del preregistro: v1 no predice las rondas 2 y 3 (más de 2 pp) y v2 sí (2 pp o menos)', () => {
  const c = V.criterio_1_prediccion;
  assert.ok(c.v1.mae_pp > 2 && !c.v1.pasa, `v1 ${c.v1.mae_pp}`);
  assert.ok(c.v2.mae_pp <= 2 && c.v2.pasa, `v2 ${c.v2.mae_pp}`);
  assert.ok(c.v2.replicas.every(r => r.mae_rondas_2_y_3_pp <= 2), 'las réplicas en desarrollo y fuera de dominio también');
});
test('el mismo γ predice los experimentos de una ronda en las otras tres lenguas con menos de 2 pp cada uno', () => {
  const u = V.v2_una_ronda;
  assert.equal(u.otras_lenguas.n, 9); assert.ok(u.otras_lenguas.max_pp < 2 && u.otras_lenguas.mae_pp < 1);
  assert.ok(u.desarrollo.mae_pp < 1);
  assert.equal(u.acuerdo_decision.prueba.coinciden, 12);
});
test('robustez de v2 con ±20 %: R ≥ 0,9 con la misma conclusión con la que v1 da 0,69', () => {
  const r = V.criterio_2_robustez.parametros_mas_menos_20;
  assert.ok(r.v2.R >= 0.9, `R v2 = ${r.v2.R}`); assert.ok(r.v1.R < 0.7);
});
test('el criterio de los seis ajustes se informa como no cumplido: el umbral solo existe en náhuatl y mixteco', () => {
  const s = V.criterio_2_robustez.seis_ajustes_preregistrados;
  assert.ok(!s.pasa_v2 && s.v2.R < 0.9);
  for (const k of ['nahuatl', 'mixteco']) assert.equal(s.v2.por_ajuste[k].pasan, s.v2.por_ajuste[k].total);
});
test('validacion_trl4.json está al día con scripts/validacion_trl4.js', () => { assert.deepEqual(guardado, JSON.parse(JSON.stringify(V))); });

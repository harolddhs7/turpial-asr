// M11 · Control (lazo cerrado) y análisis de sensibilidad pedidos en la Ficha T3
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const cargar = require('./cargar'), T = cargar(), { raiz } = cargar;
require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const C = require(path.join(raiz, 'p3_dashboard', 'modules', 'm11_control.js'));
const leer = n => JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', n), 'utf8'));
const ctlGuardado = leer('control.json'), senGuardado = leer('sensibilidad.json');
const CTL = require(path.join(raiz, 'scripts', 'control.js')), SEN = require(path.join(raiz, 'scripts', 'sensibilidad.js'));
const q = T.controles(), p = T.defaults('v2');

test('lazo cerrado nominal: llega a la meta sin pasarse más de un lote mínimo', () => {
  const c = C.lazoCerrado(q, p), g = C.ganancia(q, p);
  assert.ok(c.alcanzo && c.e <= C.DEF.meta); assert.ok(c.D - g.D_meta < C.DEF.dMin + 0.05, `${c.D} frente a ${g.D_meta}`);
});
test('estabilidad: el valor propio medido cerca del punto fijo es 1 − kr', () => {
  for (const v of CTL.estabilidad.valor_propio_medido) assert.ok(Math.abs(v.medido - v.previsto) < 0.02, JSON.stringify(v));
});
test('con parámetros ±20 % el lazo cerrado llega a la meta en al menos 90 % de los casos y el plan fijo no', () => {
  const e = CTL.escenarios.find(x => x.clave === 'parametros');
  assert.ok(e.R_cerrado >= 0.9, `cerrado ${e.R_cerrado}`); assert.ok(e.R_abierto < 0.7, `abierto ${e.R_abierto}`);
});
test('el lazo cerrado aguanta ruido, retardo, contaminación no modelada y lotes distintos (R ≥ 0,9)', () => {
  for (const e of CTL.escenarios) assert.ok(e.R_cerrado >= 0.9, `${e.clave}: ${e.R_cerrado}`);
});
test('regla de apagado: con contaminación fuerte el lazo se apaga y el error no queda peor que sin lazo', () => {
  const pc = Object.assign({}, p), o = { kappaD: 0.6 }, c = C.lazoCerrado(q, pc, o);
  assert.ok(c.lazo_apagado, 'debió apagarse'); assert.ok(c.alcanzo);
  const sin = T.M7.horasSinLazo(C.DEF.meta, pc); assert.ok(c.D <= sin + C.DEF.dMax, `${c.D} h frente a ${sin} h sin lazo`);
});
test('FPIC: con N > |f′(e*)| − 1 desaparece la oscilación de v0', () => {
  const f = C.fpic('v0', Object.assign({}, q, { D: 60, theta: 25.3, s: 0.3 }));
  assert.ok(Math.abs(f.derivada) > 1 && f.amplitud_abierto > 0.5, 'el punto fijo debe ser inestable sin control');
  assert.ok(f.N > f.N_minimo && Math.abs(f.valor_propio_cerrado) < 1 && f.amplitud_cerrado < 1e-3);
});
test('sensibilidad: en v1 fallan 65 de 200 y todos porque el lazo no baja el error 2 pp; en v2 fallan menos de 20', () => {
  const v1 = SEN.versiones.v1.hipercubo_publicado, v2 = SEN.versiones.v2.hipercubo_publicado;
  assert.equal(v1.fallan, 65); assert.deepEqual(Object.keys(v1.motivos), ['el lazo nunca baja el error 2 pp']);
  assert.ok(v2.fallan < 20, `v2 falla ${v2.fallan}`);
  assert.equal(v1.alfa_c_kappa[0].fallan, v1.alfa_c_kappa[0].casos, 'α bajo, c alto y κ alto fallan todos');
});
test('control.json y sensibilidad.json están al día con sus scripts', () => {
  assert.deepEqual(ctlGuardado, JSON.parse(JSON.stringify(CTL))); assert.deepEqual(senGuardado, JSON.parse(JSON.stringify(SEN)));
});

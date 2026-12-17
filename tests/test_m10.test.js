// M10 · Experimentos: lectura de tablas, ajuste de la ley de potencia con piso y versión calibrada
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const cargar = require('./cargar');
const T = cargar();
require(path.join(cargar.raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const M10 = require(path.join(cargar.raiz, 'p3_dashboard', 'modules', 'm10_experimentos.js'));
const puntos = e => e.puntos.map(([D, wer]) => ({ D, wer }));
const ej = clave => M10.EJEMPLOS.find(e => e.clave === clave);
const cerca = (x, y, tol, msg) => assert.ok(Math.abs(x - y) <= tol, `${msg}: ${x} frente a ${y}`);

// Ajustes hechos con lsqcurvefit en MATLAB (MS26_E13_Cerebro/Datos/Ajustes de la ley de potencia.csv)
const MATLAB = { nahuatl: [140.4026, 0.7299, 17.2372, 0.2770], mixteco: [271.5416, 1.0189, 13.2323, 0.1772], gronings: [19.8854, 0.4311, 3.6016, 0.2472] };

test('el ajuste reproduce los de MATLAB en los tres ejemplos publicados', () => {
  for (const [k, [a, alfa, c, rmse]] of Object.entries(MATLAB)) {
    const r = M10.ajustar(puntos(ej(k)));
    assert.ok(r.ok, k);
    cerca(r.a, a, 1e-3 * a, `${k} a`); cerca(r.alfa, alfa, 1e-3, `${k} α`); cerca(r.c, c, 1e-3 * Math.max(1, c), `${k} c`); cerca(r.rmse, rmse, 1e-3, `${k} RMSE`);
  }
});

test('el experimento con que se calibró TURPIAL (náhuatl) devuelve los a, α y c del registro', () => {
  const r = M10.ajustar(puntos(ej('nahuatl'))), P = T.defaults('v1');
  cerca(r.a, P.a, 0.01, 'a'); cerca(r.alfa, P.alfa, 1e-3, 'α'); cerca(r.c, P.c, 0.01, 'c');
});

test('la versión calibrada con el náhuatl decide igual que v1 y no cambia sus ecuaciones', () => {
  const e = ej('nahuatl'), aj = M10.ajustar(puntos(e)), mv = M10.registrarCalibrada(e, aj);
  try {
    assert.equal(mv.f, T.REGISTRY.v1.f, 'usa la misma f de v1');
    assert.equal(mv.ecuaciones, T.REGISTRY.v1.ecuaciones);
    cerca(T.defaults(mv.id).kappa, T.defaults('v1').kappa, 1e-4, 'κ recalibrado');
    const q = T.controles();
    cerca(T.M7.decisionEncender(mv.id, q), T.M7.decisionEncender('v1', q), 0.05, 'encender desde');
    assert.ok(T.opciones().includes(mv.id), 'aparece sola en el registro');
  } finally { M10.quitarVersion(mv.id); }
  assert.ok(!T.opciones().includes('exp-nahuatl'), 'se quita del registro');
  M10.quitarVersion('v1'); assert.ok(T.REGISTRY.v1, 'quitarVersion no borra versiones que no son calibradas');
});

test('lee punto y coma con coma decimal, columna de experimento, fracciones y filas malas', () => {
  const r = M10.leerTabla('experimento;horas;wer\ndesde cero;10;43,3\ndesde cero;20;33,3\ntransferencia;10;0,40\ntransferencia;20;0,30\ntransferencia;x;3');
  assert.deepEqual(r.experimentos.map(e => e.nombre), ['desde cero', 'transferencia']);
  assert.deepEqual(r.experimentos[0].puntos.map(p => [p.D, p.wer]), [[10, 43.3], [20, 33.3]]);
  assert.deepEqual(r.experimentos[1].puntos.map(p => p.wer), [40, 30]);
  assert.equal(r.errores.length, 1); assert.equal(r.errores[0].fila, 6);
  assert.equal(r.avisos.length, 1);
});

test('lee CSV con punto decimal, tabulador, espacios sin encabezado y minutos', () => {
  assert.deepEqual(M10.leerTabla('horas,wer\n10,43.3\n20,33.3').experimentos[0].puntos.map(p => p.wer), [43.3, 33.3]);
  assert.deepEqual(M10.leerTabla('10\t43,3\n20\t33,3').experimentos[0].puntos.map(p => p.D), [10, 20]);
  assert.deepEqual(M10.leerTabla('10 43.3\n20 33.3\n50 24.9').experimentos[0].puntos.length, 3);
  const m = M10.leerTabla('minutos;wer\n24;33,2\n48;25,2');
  assert.deepEqual(m.experimentos[0].puntos.map(p => p.D), [0.4, 0.8]); assert.equal(m.avisos.length, 1);
  assert.equal(M10.leerTabla('').errores.length, 1);
  assert.equal(M10.leerTabla('solo texto\notra cosa').errores.length, 1);
});

test('con el piso fijo basta con 2 puntos, y un piso imposible se rechaza', () => {
  const P = [{ D: 10, wer: 43.3 }, { D: 120, wer: 21.7 }];
  assert.equal(M10.ajustar(P).ok, false);
  const r = M10.ajustar(P, { cFijo: 17.24 }); assert.ok(r.ok && r.cFijo); cerca(r.c, 17.24, 1e-12, 'c fijo');
  assert.equal(M10.ajustar(P, { cFijo: 30 }).ok, false);
});

test('el bootstrap es reproducible y su intervalo contiene el valor ajustado', () => {
  const P = puntos(ej('mixteco')), aj = M10.ajustar(P), b1 = M10.bootstrap(P, aj), b2 = M10.bootstrap(P, aj);
  assert.deepEqual(b1, b2);
  for (const k of ['a', 'alfa', 'c']) assert.ok(b1[k][0] <= aj[k] && aj[k] <= b1[k][1], `${k} fuera de su intervalo`);
  assert.ok(M10.diagnostico(aj).length > 0, 'con 4 puntos avisa que c y α se confunden');
});

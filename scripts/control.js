/* Lazo cerrado de TURPIAL‑Core v2 (Ficha T3, sección 8): lazo abierto frente a lazo cerrado con la misma condición
   inicial, la misma perturbación y la misma métrica; estabilidad (punto fijo, valor propio y ganancia); robustez con
   las 200 combinaciones de ±20 %, saturación del lote de horas, ruido y retardo de la medición; y FPIC sobre v0.
   Uso: node scripts/control.js  →  p3_dashboard/data/control.json  */
const fs = require('fs'), path = require('path');
const cargar = require('../tests/cargar'), T = cargar(), { raiz } = cargar;
require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const C = require(path.join(raiz, 'p3_dashboard', 'modules', 'm11_control.js'));
const q = T.controles(), p0 = T.defaults('v2'), r2 = x => x === null || x === undefined ? null : Math.round(x * 100) / 100, r4 = x => Math.round(x * 1e4) / 1e4;
const tres = o => o && { p5: r2(o.p5), p50: r2(o.p50), p95: r2(o.p95) };

const g = C.ganancia(q, p0), nominal = C.lazoCerrado(q, p0), abierto = C.planAbierto(q, p0);
// Valor propio medido: muy cerca de D* y sin tope de lote, el error de horas debe encogerse por (1 − kr) en un ciclo.
// D* se afina por bisección porque la rejilla del oráculo es más gruesa que el paso que se mide
const E = d => C.errorConLazo(d, q, p0), Dfino = (() => { let lo = g.D_meta * 0.97, hi = g.D_meta * 1.01; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; E(m) > C.DEF.meta ? lo = m : hi = m; } return (lo + hi) / 2; })();
const pendFina = (E(Dfino + 1e-3) - E(Dfino - 1e-3)) / 2e-3;
const medirVP = kr => { const D0 = Dfino - 0.02, D1 = D0 + (kr / Math.abs(pendFina)) * (E(D0) - C.DEF.meta); return { kr, previsto: r4(1 - kr), medido: r4((Dfino - D1) / (Dfino - D0)) }; };
// Un caso desfavorable para dibujar: la lengua aprende más lento (α −15 %) y su piso es más alto (c +15 %)
const pMal = Object.assign({}, p0, { alfa: 0.85 * p0.alfa, c: 1.15 * p0.c }), cMal = C.lazoCerrado(q, pMal), aMal = C.planAbierto(q, pMal);
const serie = s => s.serie.map(x => ({ ciclo: x.ciclo, D_h: r2(x.D), error: r2(x.e), lazo: x.lazo }));

const ESC = [
  ['parametros', 'Parámetros con ±20 %', {}],
  ['ruido', 'Además, ruido al medir el error (N = 1000 palabras)', { ruido: true }],
  ['retardo', 'Además, la medición llega un ciclo tarde', { retardo: 1 }],
  ['ruido_y_retardo', 'Ruido y retardo a la vez', { ruido: true, retardo: 1 }],
  ['contaminacion', 'Además, una contaminación que el modelo no tiene (κd = 0,37, la de v1)', { kappaD: 0.37 }],
  ['contaminacion_y_ruido', 'Contaminación y ruido a la vez', { kappaD: 0.37, ruido: true }],
  ['lote_pequeno', 'Lote máximo de media hora por ciclo', { dMax: 0.5 }],
  ['lote_grande', 'Lote máximo de 5 h por ciclo', { dMax: 5 }]
];
const escenarios = ESC.map(([clave, nombre, o]) => {
  const r = C.robustezControl(q, o);
  return { clave, nombre, R_cerrado: r4(r.R_cerrado), R_abierto: r4(r.R_abierto), abierto_se_queda_corto: r.abierto_se_queda_corto, abierto_transcribe_de_mas: r.abierto_transcribe_de_mas,
    error_final_cerrado: tres(r.error_final_cerrado), error_final_abierto: tres(r.error_final_abierto), horas_cerrado: tres(r.horas_cerrado), horas_de_mas_cerrado: tres(r.horas_de_mas_cerrado),
    ahorro_frente_a_sin_lazo_h: tres(r.ahorro_frente_a_sin_lazo_h), ciclos: tres(r.ciclos), rondas: tres(r.rondas), lazo_apagado: r.lazo_apagado };
});
const qF = Object.assign({}, T.controles(), { D: 60, theta: 25.3, s: 0.3 }), f = C.fpic('v0', qF);

const salida = {
  fecha: '2026-12-21', version: 'v2', pedido: 'Ficha T3, sección 8: modelo controlado (lazo cerrado)',
  lazo: {
    variable_controlada: 'Error del reconocedor e (WER), medido en cada ciclo', referencia: `Meta de error e* = ${C.DEF.meta} % (supuesto; la fija quien decide)`,
    perillas: 'Horas que se piden transcribir a mano en cada ciclo y el interruptor del autoentrenamiento',
    perturbaciones: 'Parámetros distintos a los calibrados (a, α, c, U y γ con ±20 %), contaminación no modelada, ruido y retardo de la medición',
    ley: 'D(k+1) = D(k) + sat(K·(y(k) − e*)), con el lote entre 0,25 y 2 h. El lazo se apaga si el error medido sube dos rondas seguidas o queda peor que antes de encenderlo',
    ecuacion_lazo_cerrado: 'D(k+1) = D(k) + K·(E(D(k)) − e*),  E(D) = c + a·[D·(1 + g·U/D)^γ]^(−α)',
    costo: 'Horas de transcripción de la comunidad'
  },
  estabilidad: { punto_fijo_D_h: r2(g.D_meta), pendiente_pp_por_h: r4(g.pendiente_pp_h), ganancia_K_h_por_pp: r4(g.K_h_pp), ganancia_relativa_kr: g.kr, valor_propio: g.valor_propio,
    condicion: 'Estable si 0 < kr < 2, con kr = K·|E′(D*)|. Las horas no se devuelven, así que la perilla satura en cero y el lazo no puede oscilar: lo que se paga por una ganancia alta son horas de más',
    valor_propio_medido: [medirVP(0.25), medirVP(0.5), medirVP(0.75)] },
  nominal: { cerrado: { horas: r2(nominal.D), error: r2(nominal.e), ciclos: nominal.ciclos, rondas: nominal.rondas, serie: serie(nominal) }, abierto: { horas: r2(abierto.D), error: r2(abierto.e), sin_lazo: r2(abierto.e_sin_lazo) } },
  caso_desfavorable: { descripcion: 'α 15 % menor y c 15 % mayor que los calibrados', cerrado: { horas: r2(cMal.D), error: r2(cMal.e), ciclos: cMal.ciclos, serie: serie(cMal) }, abierto: { horas: r2(aMal.D), error: r2(aMal.e) }, horas_sin_lazo: r2(T.M7.horasSinLazo(C.DEF.meta, pMal)) },
  criterio: `Un caso se sostiene si termina con el error en la meta o por debajo, con una tolerancia de ${T.M7.UMBRALES.ayuda_pp} pp, antes de 120 h`,
  escenarios,
  fpic: { descripcion: 'FPIC sobre v0 donde el Atlas muestra oscilación: D = 60 h, θ = 25,3 %, compuerta de ancho s = 0,3 pp', punto_fijo: r4(f.e_fijo), derivada: r4(f.derivada), N_minimo: r4(f.N_minimo), N_usado: f.N,
    valor_propio_abierto: r4(f.valor_propio_abierto), valor_propio_cerrado: r4(f.valor_propio_cerrado), amplitud_abierto_pp: r4(f.amplitud_abierto), amplitud_cerrado_pp: Number(f.amplitud_cerrado.toExponential(2)),
    lectura: 'Con N mayor que |f′(e*)| − 1 la oscilación desaparece. Con compuerta dura (s = 0) la derivada no está acotada y ningún N finito alcanza: primero hay que suavizar la compuerta' }
};
fs.writeFileSync(path.join(raiz, 'p3_dashboard', 'data', 'control.json'), JSON.stringify(salida, null, 1) + '\n');
if (require.main === module) {
  console.log(`ganancia K = ${r4(g.K_h_pp)} h/pp · D* = ${r2(g.D_meta)} h · valor propio`, JSON.stringify(salida.estabilidad.valor_propio_medido));
  console.log(`nominal: cerrado ${r2(nominal.D)} h → ${r2(nominal.e)} % en ${nominal.ciclos} ciclos | desfavorable: cerrado ${r2(cMal.D)} h → ${r2(cMal.e)} %, abierto ${r2(aMal.D)} h → ${r2(aMal.e)} %`);
  for (const e of escenarios) console.log(`${e.clave.padEnd(22)} R cerrado ${e.R_cerrado} · R abierto ${e.R_abierto} · horas de más p50 ${e.horas_de_mas_cerrado.p50} · ahorro p50 ${e.ahorro_frente_a_sin_lazo_h.p50} h · apagados ${e.lazo_apagado}`);
  console.log(`FPIC v0: f′ = ${r4(f.derivada)} · N mínimo ${r4(f.N_minimo)} · amplitud ${r4(f.amplitud_abierto)} → ${f.amplitud_cerrado.toExponential(1)} pp`);
}
module.exports = salida;

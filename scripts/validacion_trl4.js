/* Validación del hito TRL 4 contra Bartelds et al. (2023), con el protocolo preregistrado el 14‑dic‑2026
   (p1_modelo/preregistro_TRL4.md, etiqueta git preregistro-trl4). El preregistro no se toca: aquí se corre tal cual
   para v1 y, como v1 falla, se repite sin cambiar datos ni criterios para v2 (desviación registrada en el preregistro).
   Criterio 1 · Predicción: calibrar con la ronda 1 y predecir las rondas 2 y 3 (MAE ≤ 2 pp).
   Criterio 2 · Robustez: misma conclusión y mismo umbral de 2 pp con los seis ajustes publicados como conjuntos (R ≥ 0,9).
   Además, para v2: réplicas en desarrollo y fuera de dominio, los experimentos de una ronda en cuatro lenguas,
   otro modelo de base (preentrenamiento continuo) y el acuerdo de la decisión «¿ayuda al menos 2 pp?».
   Uso: node scripts/validacion_trl4.js  →  p3_dashboard/data/validacion_trl4.json  */
const fs = require('fs'), path = require('path');
const cargar = require('../tests/cargar'), T = cargar(), { raiz } = cargar;
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
require(path.join(raiz, 'p3_dashboard', 'modules', 'm10_experimentos.js'));
const B = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'literatura', 'Bartelds2023_autoentrenamiento.json'), 'utf8'));
const r2 = x => x === null ? null : Math.round(x * 100) / 100, r4 = x => Math.round(x * 1e4) / 1e4;
const mae = a => a.reduce((s, x) => s + Math.abs(x), 0) / a.length, maxAbs = a => Math.max(...a.map(Math.abs));
const DH = B.horas_transcritas, U1 = B.horas_autoetiquetadas_una_ronda, UR = B.rondas.horas_autoetiquetadas_acumuladas, D0 = B.rondas.horas_transcritas;
// Ley de potencia sin lazo de cada serie: el mismo ajuste por mínimos cuadrados de M10 (reproduce los de MATLAB del Cerebro)
const ley = base => { const r = T.M10.ajustar(DH.map((D, i) => ({ D, wer: base[i] }))); return { a: r.a, alfa: r.alfa, c: r.c }; };

/* ---------- v1, tal como se preregistró ---------- */
const GR = T.GRONINGS, OBS = B.rondas.prueba.wer, PHI = 0.60;
const pV1 = Object.assign({}, T.defaults('v1'), GR, { phi: PHI });
const F1 = (e, U, k) => T.ronda(e, D0, 1e9, 0, Object.assign({}, pV1, { U, kappa: k }));   // compuerta abierta (g = 1)
let lo = -5, hi = 5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (F1(OBS[0], UR[0], m) > OBS[1]) hi = m; else lo = m; }
const kappa1 = (lo + hi) / 2, predV1 = [OBS[0]]; for (let n = 0; n < 3; n++) predV1.push(F1(predV1[n], UR[n], kappa1));
const filasRondas = pred => OBS.map((o, n) => ({ ronda: n, U_h: n ? UR[n - 1] : 0, observado: o, predicho: r2(pred[n]), error_pp: r2(pred[n] - o), uso: ['condición inicial', 'calibra', 'reservada', 'reservada'][n] }));
const maeV1 = mae([predV1[2] - OBS[2], predV1[3] - OBS[3]]);

/* ---------- v2: γ calibrado solo con la ronda 1 ---------- */
const gamma = T.calibrarGamma(GR, D0, UR[0], OBS[1]);
const e2 = (D, U, l, g = gamma) => T.rondaV2(D, U, 1, Object.assign({}, l, { gamma: g }));
const predV2 = [OBS[0], ...UR.map(U => e2(D0, U, GR))], maeV2 = mae([predV2[2] - OBS[2], predV2[3] - OBS[3]]);
// Réplicas de las rondas con el mismo γ: conjunto de desarrollo y prueba fuera de dominio
const replica = (nombre, s, base) => { const l = ley(base), p = UR.map(U => e2(D0, U, l)), err = p.map((x, i) => x - s.wer[i + 1]); return { conjunto: nombre, figura: s.figura, pagina: s.pagina, observado: s.wer.slice(1), predicho: p.map(r2), error_pp: err.map(r2), mae_rondas_2_y_3_pp: r2(mae(err.slice(1))) }; };
const replicas = [replica('desarrollo', B.rondas.desarrollo, B.una_ronda.desarrollo.lenguas.gronings.base), replica('fuera de dominio', B.rondas.fuera_de_dominio, B.rondas.fuera_de_dominio.base)];
// Experimentos de una ronda (24, 48 y 96 min transcritos más el resto autoetiquetado), con el mismo γ
function unaRonda(conj) {
  const filas = [];
  for (const [k, l] of Object.entries(conj.lenguas)) { const p = ley(l.base); l.st.forEach((obs, i) => {
    const sin = p.c + p.a * Math.pow(DH[i], -p.alfa), pred = e2(DH[i], U1[i], p);
    filas.push({ lengua: l.nombre, clave: k, D_h: DH[i], U_h: U1[i], sin_lazo: l.base[i], observado: obs, predicho: r2(pred), error_pp: r2(pred - obs), gana_observado_pp: r2(l.base[i] - obs), gana_predicho_pp: r2(sin - pred) }); }); }
  return filas;
}
const calibra = f => f.clave === 'gronings' && f.D_h === D0;
const prueba = unaRonda(B.una_ronda.prueba), desarrollo = unaRonda(B.una_ronda.desarrollo), otroBase = [...unaRonda(B.una_ronda.preentrenado_prueba), ...unaRonda(B.una_ronda.preentrenado_desarrollo)];
const fuera = prueba.filter(f => !calibra(f)), otras = prueba.filter(f => f.clave !== 'gronings');
const acuerdo = f => (f.gana_observado_pp >= M7.UMBRALES.ayuda_pp) === (f.gana_predicho_pp >= M7.UMBRALES.ayuda_pp);
// γ que saldría con cada lengua por separado (mínimos cuadrados con sus tres experimentos): qué tanto se transfiere
const gammaDe = l => { const p = ley(l.base); let b = null; for (let g = 0; g <= 0.6; g += 0.0005) { const s = l.st.reduce((t, o, i) => t + (e2(DH[i], U1[i], p, g) - o) ** 2, 0); if (!b || s < b.s) b = { g, s }; } return r4(b.g); };
const gammaPorLengua = Object.fromEntries(Object.entries(B.una_ronda.prueba.lenguas).map(([k, l]) => [k, gammaDe(l)]));

/* ---------- Criterio 2 · robustez con los rangos del preregistro ---------- */
const AJUSTES = [['nahuatl', 'Náhuatl de Puebla (Shi et al., 2021)', 140.4026, 0.7299, 17.2372], ['mixteco', 'Mixteco de Yoloxóchitl (Shi et al., 2021)', 271.5416, 1.0189, 13.2323],
  ['gronings', 'Gronings (Bartelds et al., 2023)', 19.8854, 0.4311, 3.6016], ['frison', 'Frisón occidental (Bartelds et al., 2023)', 32.3223, 0.3027, 3.1749],
  ['besemah', 'Besemah (Bartelds et al., 2023)', 17.4349, 0.5620, 22.5255], ['nasal', 'Nasal (Bartelds et al., 2023)', 16.5476, 0.5247, 32.3286]];
const q = T.controles(), NC = 200, sostiene = d => d !== null && d > 3 && d < 120;
function robustezPreregistrada(id, extra) {
  const H = M7.hipercubo(NC, 4, M7.prng(2026)), base = T.defaults(id), por = {}; let pasan = 0;
  AJUSTES.forEach(([k, nombre]) => { por[k] = { nombre, pasan: 0, total: 0, desde_el_inicio: 0, nunca: 0 }; });
  for (const u of H) {
    const [k, , a, alfa, c] = AJUSTES[Math.min(5, Math.floor(u[0] * 6))];
    const p = Object.assign({}, base, { a, alfa, c, U: 80 + 40 * u[2] }, extra(u)), d = M7.decisionEncender(id, q, { p, n: 300, ntr: 800 });
    por[k].total++; if (sostiene(d)) { por[k].pasan++; pasan++; } else if (d === null) por[k].nunca++; else por[k].desde_el_inicio++;
  }
  const num = M7.robustez(id, q, { histeresis: false, N: 1 }).familias, nOk = num['numérico'].ok + num['ida y vuelta'].ok, nTot = num['numérico'].total + num['ida y vuelta'].total;
  return { R: r4((pasan + nOk) / (NC + nTot)), N: NC + nTot, casos_parametros: { pasan, total: NC }, casos_numericos: { pasan: nOk, total: nTot }, por_ajuste: por };
}
const robV1 = robustezPreregistrada('v1', u => ({ phi: 0.48 + 0.24 * u[1], kappa: kappa1 * (0.8 + 0.4 * u[3]) }));
const robV2 = robustezPreregistrada('v2', u => ({ gamma: gamma * (0.8 + 0.4 * u[3]) }));
const rob20 = id => { const r = M7.robustez(id, q, { histeresis: false }); return { R: r4(r.R), N: r.N, familias: r.familias }; };
const R20 = { v1: rob20('v1'), v2: rob20('v2') };

const c1 = { v1: maeV1 <= 2, v2: maeV2 <= 2 }, nAc = prueba.filter(acuerdo).length, nAcDev = desarrollo.filter(acuerdo).length;
const salida = {
  fecha: '2026-12-21', preregistro: 'p1_modelo/preregistro_TRL4.md (14-dic-2026, etiqueta git preregistro-trl4)',
  fuente: { cita: B.cita, datos: 'p3_dashboard/literatura/Bartelds2023_autoentrenamiento.json', metodo: 'Autoentrenamiento iterativo estándar, sin filtro de confianza (§1, p. 716, y §4.1, p. 718). Las rondas acumulan el audio autoetiquetado: 168, 336 y 672 min sobre 24 min transcritos' },
  criterio_1_prediccion: {
    criterio: 'Calibrar con la ronda 1 y predecir las rondas 2 y 3 del conjunto de prueba con un error absoluto medio de 2 pp o menos',
    v1: { calibrado: { kappa: r4(kappa1), phi: PHI }, rondas: filasRondas(predV1), mae_pp: r2(maeV1), pasa: c1.v1,
      lectura: 'v1 suma el audio autoetiquetado a las horas transcritas y predice más mejora de la que se observa. La fuente describe ese rendimiento decreciente (p. 722).' },
    v2: { calibrado: { gamma: r4(gamma) }, rondas: filasRondas(predV2), mae_pp: r2(maeV2), pasa: c1.v2, replicas,
      lectura: 'v2, con un solo parámetro calibrado en la ronda 1, predice las rondas 2 y 3. El mismo γ predice las rondas en el conjunto de desarrollo y en la prueba fuera de dominio.' }
  },
  v2_una_ronda: {
    descripcion: 'Con el γ de la ronda 1, sin recalibrar: experimentos de una ronda con 24, 48 y 96 min transcritos en cuatro lenguas (figura 3), su réplica en desarrollo (figura 6) y otro modelo de base (figuras 4 y 7)',
    prueba: { filas: prueba, mae_pp: r2(mae(fuera.map(f => f.error_pp))), max_pp: r2(maxAbs(fuera.map(f => f.error_pp))), n: fuera.length, nota: 'El experimento de 24 min del gronings es el dato de calibración y no cuenta' },
    otras_lenguas: { mae_pp: r2(mae(otras.map(f => f.error_pp))), max_pp: r2(maxAbs(otras.map(f => f.error_pp))), n: otras.length },
    desarrollo: { filas: desarrollo, mae_pp: r2(mae(desarrollo.map(f => f.error_pp))), max_pp: r2(maxAbs(desarrollo.map(f => f.error_pp))), n: desarrollo.length },
    otro_modelo_base: { filas: otroBase, mae_pp: r2(mae(otroBase.map(f => f.error_pp))), max_pp: r2(maxAbs(otroBase.map(f => f.error_pp))), n: otroBase.length },
    gamma_por_lengua: gammaPorLengua,
    acuerdo_decision: { pregunta: `¿El lazo baja el error al menos ${M7.UMBRALES.ayuda_pp} pp?`, prueba: { coinciden: nAc, total: prueba.length }, desarrollo: { coinciden: nAcDev, total: desarrollo.length } }
  },
  criterio_2_robustez: {
    criterio: 'R ≥ 0,9 con la misma conclusión y el mismo umbral de 2 pp',
    conclusion: M7.CONCLUSION,
    parametros_mas_menos_20: { descripcion: '13 casos numéricos y 200 combinaciones de los parámetros de la versión con ±20 % por hipercubo latino (semilla 2026); es el R de metricas.json', v1: R20.v1, v2: R20.v2, pasa_v2: R20.v2.R >= 0.9 },
    seis_ajustes_preregistrados: { descripcion: 'a, α y c como conjuntos completos de los seis ajustes publicados, U en [80; 120] h y el parámetro del lazo con ±20 % (en v1 además φ en [0,48; 0,72])', v1: robV1, v2: robV2, pasa_v2: robV2.R >= 0.9,
      lectura: 'El umbral de horas existe en los dos reconocedores entrenados desde cero (náhuatl y mixteco). En los cuatro que parten de un modelo preentrenado, el lazo ayuda desde antes de las 3 h o no llega a 2 pp, así que no hay un umbral dentro de 3 a 120 h. La fuente lo confirma: el autoentrenamiento ayudó desde 24 min en las cuatro lenguas.' }
  },
  resumen: {
    prediccion_por_rondas: c1.v2 ? 'cumple con v2' : 'no cumple', robustez_parametros: R20.v2.R >= 0.9 ? 'cumple con v2' : 'no cumple', robustez_seis_ajustes: robV2.R >= 0.9 ? 'cumple' : 'no cumple en su forma literal',
    desviaciones: ['El modelo validado es v2 y no v1: v1 falló el criterio 1 y v2 se formuló después de ver ese resultado, con los mismos datos, la misma ronda de calibración y el mismo criterio', 'El criterio 2 con los seis ajustes no se cumple: la conclusión del umbral de horas vale para reconocedores entrenados desde cero y no para los preentrenados']
  }
};
fs.writeFileSync(path.join(raiz, 'p3_dashboard', 'data', 'validacion_trl4.json'), JSON.stringify(salida, null, 1) + '\n');
if (require.main === module) {
  console.log(`v1 · κ = ${r4(kappa1)} · MAE rondas 2 y 3 = ${r2(maeV1)} pp · ${c1.v1 ? 'pasa' : 'no pasa'}`);
  console.log(`v2 · γ = ${r4(gamma)} · MAE rondas 2 y 3 = ${r2(maeV2)} pp · ${c1.v2 ? 'pasa' : 'no pasa'} · réplicas: ${replicas.map(x => `${x.conjunto} ${x.mae_rondas_2_y_3_pp}`).join(', ')} pp`);
  console.log(`v2 · una ronda: prueba ${salida.v2_una_ronda.prueba.mae_pp} pp (máx ${salida.v2_una_ronda.prueba.max_pp}) · otras lenguas ${salida.v2_una_ronda.otras_lenguas.mae_pp} · desarrollo ${salida.v2_una_ronda.desarrollo.mae_pp} · otro modelo ${salida.v2_una_ronda.otro_modelo_base.mae_pp} (máx ${salida.v2_una_ronda.otro_modelo_base.max_pp}) · acuerdo ${nAc}/12 y ${nAcDev}/12`);
  console.log(`R ±20 %: v1 ${R20.v1.R} · v2 ${R20.v2.R} | R seis ajustes: v1 ${robV1.R} · v2 ${robV2.R}`, JSON.stringify(Object.fromEntries(Object.entries(robV2.por_ajuste).map(([k, v]) => [k, `${v.pasan}/${v.total}`]))));
}
module.exports = salida;

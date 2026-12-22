/* Análisis de sensibilidad pedido por el LLM Council de la Feria (Ficha T3, 19‑dic‑2026):
   «corre el análisis de sensibilidad de a, α, c, κ y θ con ±20 %, identifica cuáles fallan en los 65 casos de 200».
   Se hace para v1 (la versión del pitch, donde están los 65 casos) y para v2 (la que pasó la validación por rondas).
   1. Uno a la vez: cada parámetro a −20 % y +20 % y su efecto sobre el despegue y el apagado.
   2. Las 200 combinaciones de la robustez publicada (hipercubo latino, semilla 2026): cuáles fallan y por qué.
   3. Otras 200 combinaciones que incluyen la compuerta θ, la perilla que nombra el Council.
   Uso: node scripts/sensibilidad.js  →  p3_dashboard/data/sensibilidad.json  */
const fs = require('fs'), path = require('path');
const cargar = require('../tests/cargar'), T = cargar(), { raiz } = cargar;
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const q0 = T.controles(), r2 = x => x === null ? null : Math.round(x * 100) / 100;
const NOMBRES = { a: 'a · escala de la ley de potencia', alfa: 'α · qué tan rápido baja el error', c: 'c · piso del error', kappa: 'κ · contaminación', gamma: 'γ · rendimiento del audio autoetiquetado', theta: 'θ · compuerta', U: 'U · horas sin transcribir', phi: 'φ · valor de una hora autoetiquetada' };
const ORDEN = ['a', 'alfa', 'c', 'U', 'phi', 'kappa', 'gamma'];
const sostiene = d => d !== null && d > 3 && d < 120;

function analizar(ID) {
  const mv = T.REGISTRY[ID], p0 = T.defaults(ID), claves = ORDEN.filter(k => k in mv.params);
  const decision = (p, q) => { const enc = M7.decisionEncender(ID, q, { p, n: 300, ntr: 800 }); return { enc, apa: enc === null ? null : M7.decisionApagar(ID, q, { p, n: 300, ntr: 800, enc }) }; };
  // Lo más que el lazo llega a bajar el error frente a no encenderlo (pp); la conclusión exige 2 pp
  const ayudaMaxima = (p, q) => { let m = -Infinity; for (const D of M7.rejilla(120)) { const h = mv.referencia(D, p); let e = h; for (let i = 0; i < 800; i++) e = mv.f(e, Object.assign({}, q, { D }), p); m = Math.max(m, h - e); } return m; };
  const mover = (k, f) => { const p = Object.assign({}, p0), q = Object.assign({}, q0); if (k === 'theta') q.theta = q0.theta * f; else p[k] = p0[k] * f; return { p, q }; };
  const base = decision(p0, q0);
  // 1. Uno a la vez
  const uno = [...claves, 'theta'].map(k => {
    const fila = { parametro: k, nombre: NOMBRES[k], nominal: r2(k === 'theta' ? q0.theta : p0[k]) };
    for (const [et, f] of [['menos20', 0.8], ['mas20', 1.2]]) { const { p, q } = mover(k, f), d = decision(p, q); fila[et] = { encender_h: r2(d.enc), apagar_h: r2(d.apa) }; }
    const v = [fila.menos20.encender_h, fila.mas20.encender_h];
    fila.deja_de_ayudar = v.includes(null); fila.rango_encender_h = fila.deja_de_ayudar ? null : r2(Math.abs(v[1] - v[0]));
    return fila;
  }).sort((x, y) => (y.deja_de_ayudar - x.deja_de_ayudar) || ((y.rango_encender_h || 0) - (x.rango_encender_h || 0)));
  // 2 y 3. Hipercubos: tasa de falla en la mitad baja y en la mitad alta de cada parámetro
  function hipercubo(ks) {
    const H = M7.hipercubo(200, ks.length, M7.prng(2026));
    const casos = H.map(u => { const p = Object.assign({}, p0), q = Object.assign({}, q0); ks.forEach((k, j) => { const f = 0.8 + 0.4 * u[j]; if (k === 'theta') q.theta = q0.theta * f; else p[k] = p0[k] * f; });
      const d = M7.decisionEncender(ID, q, { p, n: 300, ntr: 800 }), ok = sostiene(d); return { u, p, q, enc: d, ok, motivo: ok ? null : d === null ? 'el lazo nunca baja el error 2 pp' : d <= 3 ? 'ayuda desde las 3 h, sin umbral' : 'umbral después de 120 h' }; });
    const fallan = casos.filter(c => !c.ok), motivos = {}; fallan.forEach(c => { motivos[c.motivo] = (motivos[c.motivo] || 0) + 1; c.ayuda = ayudaMaxima(c.p, c.q); });
    const t = g => g.length ? g.filter(c => !c.ok).length / g.length : 0;
    const mitades = Object.fromEntries(ks.map((k, j) => { const b = t(casos.filter(c => c.u[j] < 0.5)), a = t(casos.filter(c => c.u[j] >= 0.5)); return [k, { falla_si_bajo: r2(b), falla_si_alto: r2(a), diferencia: r2(a - b) }]; }));
    const enc = casos.filter(c => c.ok).map(c => c.enc).sort((x, y) => x - y), pct = k => enc.length ? r2(enc[Math.min(enc.length - 1, Math.floor(k * enc.length))]) : null;
    const ay = fallan.map(c => c.ayuda).sort((x, y) => x - y);
    return { casos, res: { parametros: ks, pasan: casos.length - fallan.length, fallan: fallan.length, motivos, ayuda_maxima_en_los_que_fallan_pp: ay.length ? { p50: r2(ay[Math.floor(ay.length / 2)]), max: r2(ay[ay.length - 1]) } : null, encender_h_en_los_que_pasan: { p5: pct(0.05), p50: pct(0.5), p95: pct(0.95) }, tasa_de_falla_por_mitad: mitades } };
  }
  const pub = hipercubo(claves), lazo = claves.includes('kappa') ? 'kappa' : 'gamma', conTheta = hipercubo(['a', 'alfa', 'c', lazo, 'theta']);
  const out = { nominal: { encender_h: r2(base.enc), apagar_h: r2(base.apa) }, uno_a_la_vez: uno, hipercubo_publicado: Object.assign({ descripcion: `200 combinaciones de ${claves.join(', ')} con ±20 %, semilla 2026: las mismas de metricas.json` }, pub.res), hipercubo_con_compuerta: Object.assign({ descripcion: '200 combinaciones de los parámetros que nombra el Council, con la compuerta θ entre 29,6 y 44,4 %' }, conTheta.res) };
  if (lazo === 'kappa') {   // en v1 las fallas se concentran en α bajo, c alto y κ alto: tabla de las ocho combinaciones de mitades
    const j = k => claves.indexOf(k), celdas = [];
    for (const ab of [0, 1]) for (const cb of [0, 1]) for (const kb of [0, 1]) { const g = pub.casos.filter(c => (c.u[j('alfa')] >= 0.5) === !!ab && (c.u[j('c')] >= 0.5) === !!cb && (c.u[j('kappa')] >= 0.5) === !!kb); celdas.push({ alfa: ab ? 'alto' : 'bajo', c: cb ? 'alto' : 'bajo', kappa: kb ? 'alto' : 'bajo', casos: g.length, fallan: g.filter(x => !x.ok).length }); }
    out.hipercubo_publicado.alfa_c_kappa = celdas.sort((x, y) => y.fallan / y.casos - x.fallan / x.casos);
  }
  return out;
}
const salida = { fecha: '2026-12-21', pedido: 'Ficha T3, LLM Council: sensibilidad de a, α, c, κ y θ con ±20 % e identificar los 65 casos de 200 que fallan',
  conclusion_evaluada: M7.CONCLUSION, criterio: 'Un caso pasa si existe un despegue entre 3 y 120 h desde el que el lazo baja el error al menos 2 pp', versiones: { v1: analizar('v1'), v2: analizar('v2') } };
fs.writeFileSync(path.join(raiz, 'p3_dashboard', 'data', 'sensibilidad.json'), JSON.stringify(salida, null, 1) + '\n');
if (require.main === module) for (const [id, v] of Object.entries(salida.versiones)) {
  console.log(`${id} · nominal ${v.nominal.encender_h} / ${v.nominal.apagar_h} h · hipercubo: fallan ${v.hipercubo_publicado.fallan} de 200`, JSON.stringify(v.hipercubo_publicado.motivos), '· con θ: fallan', v.hipercubo_con_compuerta.fallan);
  for (const t of v.uno_a_la_vez) console.log('   ', t.parametro.padEnd(6), '−20 %:', JSON.stringify(t.menos20), '+20 %:', JSON.stringify(t.mas20));
  console.log('    mitades', JSON.stringify(v.hipercubo_publicado.tasa_de_falla_por_mitad)); console.log('    con θ  ', JSON.stringify(v.hipercubo_con_compuerta.tasa_de_falla_por_mitad), JSON.stringify(v.hipercubo_con_compuerta.encender_h_en_los_que_pasan));
}
module.exports = salida;

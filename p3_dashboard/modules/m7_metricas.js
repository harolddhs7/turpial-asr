/* M7 · Métricas de desempeño (P3.4): error, tiempo de cómputo, robustez y utilidad.
 * Funciones puras. Las usan la Lente (tabla, radar y semáforos), scripts/calcular_metricas.js (que escribe
 * data/metricas.json) y las pruebas. Ningún valor de métrica se escribe a mano. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const ahora = () => (raiz.performance && raiz.performance.now) ? raiz.performance.now() : Date.now();

  // ayuda_pp: el lazo «despega» si baja el WER al menos 2 pp, más que el error de medirlo con 1000 palabras (√(43·57/1000) ≈ 1,6 pp)
  const UMBRALES = { error: 0.01, tiempo_s: 1, robustez_verde: 0.9, robustez_ambar: 0.7, ayuda_pp: 2 };
  const CONCLUSION = 'Existe un umbral de horas, dentro de 3 a 120 h, a partir del cual el lazo de autoentrenamiento ayuda';

  /* ---------- Error: verificación ×2 (fold analítico frente al salto numérico de ida y vuelta) ---------- */
  // Por pasos: entrega la fracción hecha (0 a 1) y al final el resultado. El segundo barrido tiene el doble de
  // transitorio, por eso pesa 2/3 del trabajo. La Lente la corre en segundo plano con barra de progreso.
  function* escalar(g, a, w) { let r = g.next(); while (!r.done) { yield a + w * r.value; r = g.next(); } return r.value; }
  // Versiones de una sola rama (sin folds, como v2): se verifican el despegue y el apagado por dos vías.
  // Analítica: el punto fijo es la raíz de F(e) = e y las horas donde la ayuda cruza ayuda_pp salen por bisección.
  // Numérica: se itera el mapa sobre una rejilla de horas, con el transitorio normal y con el doble.
  function puntoFijo(id, q, p) {
    const mv = T.REGISTRY[id]; let lo = p.c, hi = 100;
    for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; (mv.f(m, q, p) - m > 0) ? lo = m : hi = m; }
    return (lo + hi) / 2;
  }
  function umbralesAnaliticos(id, q, p = T.defaults(id)) {
    const mv = T.REGISTRY[id], qq = Object.assign({}, q), D = rejilla(400), cr = [];
    const ayuda = d => { qq.D = d; return mv.referencia(d, p) - puntoFijo(id, qq, p) - UMBRALES.ayuda_pp; };
    let ant = ayuda(D[0]);
    for (let j = 1; j < D.length; j++) {
      const act = ayuda(D[j]);
      if (ant * act < 0) { let lo = D[j - 1], hi = D[j], flo = ant; for (let k = 0; k < 60; k++) { const m = Math.sqrt(lo * hi), fm = ayuda(m); if (fm * flo > 0) { lo = m; flo = fm; } else hi = m; } cr.push({ D: Math.sqrt(lo * hi), sube: act > 0 }); }
      ant = act;
    }
    const enc = cr.find(x => x.sube), apa = enc ? cr.find(x => !x.sube && x.D > enc.D) : null;
    return { encender: enc ? enc.D : null, apagar: apa ? apa.D : null };
  }
  function* umbralesX2PorPasos(id, q, opc = {}) {
    const mv = T.REGISTRY[id];
    if (!mv.lazo) return { id, pasa: false, filas: [], err_max: NaN };
    const n = opc.n || 1500, ntr = opc.ntr || 800, an = umbralesAnaliticos(id, q);
    if (an.encender === null) return { id, pasa: false, filas: [], err_max: NaN };
    yield 0;
    const enc = decisionEncender(id, q, { n, ntr }); yield 0.2;
    const apa = enc === null ? null : decisionApagar(id, q, { n, ntr, enc }); yield 0.4;
    const enc2 = decisionEncender(id, q, { n, ntr: 2 * ntr }); yield 0.7;
    const apa2 = enc2 === null ? null : decisionApagar(id, q, { n, ntr: 2 * ntr, enc: enc2 });
    const fila = (nombre, a, m, d) => ({ n: nombre, a, m, err: Math.abs(m - a) / a, d });
    const filas = [fila(`Despegue, ${id}`, an.encender, enc, 'iteración del mapa')];
    if (an.apagar !== null && apa !== null) filas.push(fila(`Apagado, ${id}`, an.apagar, apa, 'iteración del mapa'));
    const artefacto = enc2 === enc && apa2 === apa;
    const err_max = Math.max(...filas.map(f => f.err));
    return { id, filas, err_max, artefacto, ida2: enc2, vuelta2: apa2, pasa: err_max < UMBRALES.error && artefacto, tipo: 'umbrales' };
  }
  function* verificacionX2PorPasos(id, q, opc = {}) {
    const n = opc.n || 1500, ntr = opc.ntr || 1500, an = T.foldsAnaliticos(id, q);
    if (an.length < 2) return yield* umbralesX2PorPasos(id, q, opc);
    yield 0;
    const b = yield* escalar(T.barridoPorTramos(id, q, 5, 25, n, ntr, 10), 0, 1 / 3), ida = T.saltoMayor(b.D, b.ida), vuelta = T.saltoMayor(b.D, b.vuelta);
    const b2 = yield* escalar(T.barridoPorTramos(id, q, 5, 25, n, 2 * ntr, 10), 1 / 3, 2 / 3), ida2 = T.saltoMayor(b2.D, b2.ida), vuelta2 = T.saltoMayor(b2.D, b2.vuelta);
    const fila = (nombre, a, m, d) => ({ n: nombre, a, m, err: Math.abs(m - a) / a, d });
    const filas = [fila(`Fold superior, ${id}`, an[1].D, ida, 'salto de ida'), fila(`Fold inferior, ${id}`, an[0].D, vuelta, 'salto de vuelta')];
    const artefacto = Math.abs(ida2 - ida) < 0.02 && Math.abs(vuelta2 - vuelta) < 0.02;
    const err_max = Math.max(filas[0].err, filas[1].err);
    return { id, filas, err_max, artefacto, ida2, vuelta2, pasa: err_max < UMBRALES.error && artefacto };
  }
  const verificacionX2 = (id, q, opc) => T.hastaElFinal(verificacionX2PorPasos(id, q, opc));

  /* ---------- Tiempo: el cálculo que corre la Lente al mover un control ---------- */
  function calculoAlMover(id, q, comp) {
    const mv = T.REGISTRY[id], p = T.defaults(id), h = mv.referencia(q.D, p);
    const r = T.clasificar(id, q);
    T.serie(id, q, h); T.serie(id, q, p.c !== undefined ? p.c + 1 : h);
    T.barrido(id, q, 3, 120, 300, 400, 40);
    if (comp && comp !== id) T.barrido(comp, q, 3, 120, 150, 300, 10);
    for (const otro of T.opciones()) if (otro !== id) T.clasificar(otro, q);
    return r;
  }
  function tiempo(id, q, n = 20, comp) {
    const t = [];
    for (let i = 0; i < n; i++) { const t0 = ahora(); calculoAlMover(id, q, comp); t.push((ahora() - t0) / 1000); }
    const o = t.slice().sort((a, b) => a - b), pct = k => o[Math.min(o.length - 1, Math.ceil(k * o.length) - 1)];
    return { t50_s: (o[(n - 1) >> 1] + o[n >> 1]) / 2, t95_s: pct(0.95), n, muestras_s: t };
  }

  /* ---------- Decisión: horas para encender el lazo y horas para llegar a una meta de WER ---------- */
  const rejilla = (n, Dmin = 3, Dmax = 120) => { const D = []; for (let j = 0; j < n; j++) D.push(Dmin * Math.pow(Dmax / Dmin, j / (n - 1))); return D; };
  function final(id, q, e0, ntr, p) { const mv = T.REGISTRY[id]; let e = e0; for (let i = 0; i < ntr; i++) e = mv.f(e, q, p); return e; }
  // Igual que final, pero corta cuando el error ya no cambia entre rondas (|Δe| < 1e-12). Solo lo usa decisionEncender,
  // que compara con un margen de 2 pp; decisionApagar compara contra h exacto y por eso corre todas las rondas
  function finalCorto(id, q, e0, ntr, p) { const mv = T.REGISTRY[id]; let e = e0; for (let i = 0; i < ntr; i++) { const n = mv.f(e, q, p); if (Math.abs(n - e) < 1e-12) return n; e = n; } return e; }
  // D_enc: primeras horas desde las que el lazo, arrancando con el modelo propio (solo horas transcritas), baja el WER al menos ayuda_pp
  function decisionEncender(id, q, opc = {}) {
    const mv = T.REGISTRY[id]; if (!mv.lazo) return null;
    const p = opc.p || T.defaults(id), n = opc.n || 600, ntr = opc.ntr || 800, de = opc.de || 0, D = rejilla(n);
    for (let j = 0; j < n; j++) { const h = mv.referencia(D[j], p); if (finalCorto(id, Object.assign({}, q, { D: D[j] }), h + de, ntr, p) < h - (opc.ayuda === undefined ? UMBRALES.ayuda_pp : opc.ayuda)) return j === 0 ? 3 : D[j]; }
    return null;
  }
  // D_apagar: primeras horas, después del despegue, desde las que el lazo ya no mejora el WER de solo horas transcritas.
  // En las versiones donde el lazo no contamina (apagar: 'rinde', desde v2) es desde donde ya rinde menos que ayuda_pp
  function decisionApagar(id, q, opc = {}) {
    const mv = T.REGISTRY[id]; if (!mv.lazo) return null;
    // opc.enc: el despegue ya calculado (la Lente lo tiene en caché), para no repetirlo
    const p = opc.p || T.defaults(id), D = rejilla(opc.n || 600), enc = opc.enc !== undefined ? opc.enc : decisionEncender(id, q, opc);
    if (enc === null) return null;
    const margen = mv.apagar === 'rinde' ? UMBRALES.ayuda_pp : 0;
    for (const d of D) { if (d <= enc) continue; const h = mv.referencia(d, p); if (final(id, Object.assign({}, q, { D: d }), h, opc.ntr || 800, p) >= h - margen) return d; }
    return null;
  }
  // Horas transcritas mínimas para llegar a la meta W (con el lazo encendido si la versión lo tiene)
  function horasParaMeta(id, q, W, opc = {}) {
    const mv = T.REGISTRY[id], p = opc.p || T.defaults(id), D = rejilla(opc.n || 2400);
    for (const d of D) { const h = mv.referencia(d, p); const e = mv.lazo ? final(id, Object.assign({}, q, { D: d }), h, opc.ntr || 1500, p) : h; if (e <= W) return d; }
    return null;
  }
  // Ley de potencia propia sin lazo (lo que haría la comunidad sin autoentrenamiento)
  const horasSinLazo = (W, p = T.valores(T.PARAMS)) => W > p.c ? Math.pow(p.a / (W - p.c), 1 / p.alfa) : null;

  /* ---------- Robustez ---------- */
  function prng(semilla) { let s = semilla >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hipercubo(n, k, r) {
    const M = Array.from({ length: n }, () => []);
    for (let j = 0; j < k; j++) { const perm = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const m = Math.floor(r() * (i + 1)); [perm[i], perm[m]] = [perm[m], perm[i]]; } for (let i = 0; i < n; i++) M[i][j] = (perm[i] + r()) / n; }
    return M;
  }
  const sostiene = d => d !== null && d > 3 && d < 120;
  function robustez(id, q, opc = {}) {
    const mv = T.REGISTRY[id];
    if (!mv.lazo) return { R: null, N: 0, motivo: 'No aplica: versión sin lazo; la conclusión trata del lazo de autoentrenamiento' };
    const base = decisionEncender(id, q), casos = [];
    // Artefactos numéricos: transitorio (800 y 1600 rondas), resolución (600 y 1200 valores de D), tres condiciones iniciales
    for (const ntr of [800, 1600]) for (const n of [600, 1200]) for (const de of [0, 2, -2]) {
      const d = decisionEncender(id, q, { ntr, n, de });
      casos.push({ familia: 'numérico', ntr, n, de, D_enc: d, ok: sostiene(d) });
    }
    // Barrido de ida y vuelta: el despegue aparece como salto de bajada en la ida y el lazo ayuda después de él
    const b = T.barrido(id, q, 3, 120, 600, 800, 1), ida = T.saltoMayor(b.D, b.ida), vuelta = T.saltoMayor(b.D, b.vuelta);
    casos.push({ familia: 'ida y vuelta', ida, vuelta, ok: ida > 3.05 && ida < 120 && vuelta <= ida + 1e-9 });
    // Parámetros ±20 % por hipercubo latino
    const claves = opc.claves || ['a', 'alfa', 'c', 'U', 'phi', 'kappa', 'gamma'].filter(k => k in mv.params), N = opc.N || 200, M = hipercubo(N, claves.length, prng(opc.semilla || 2026));
    const p0 = T.defaults(id); let hist = 0; const dl = [], uOk = claves.map(() => 0), uFalla = claves.map(() => 0);
    for (const fila of M) {
      const p = Object.assign({}, p0); claves.forEach((k, j) => { p[k] = p0[k] * (0.8 + 0.4 * fila[j]); });
      const d = decisionEncender(id, q, { p, n: 300, ntr: 800 });
      const ok = sostiene(d); if (ok) dl.push(d);
      claves.forEach((k, j) => { (ok ? uOk : uFalla)[j] += fila[j]; });
      if (opc.histeresis !== false) { const bb = T.barrido(id, q, 3, 120, 300, 600, 1, p), i2 = T.saltoMayor(bb.D, bb.ida), v2 = T.saltoMayor(bb.D, bb.vuelta); if (i2 > v2 * 1.005) hist++; }
      casos.push({ familia: 'parámetros ±20 %', ok });
    }
    const fam = f => { const c = casos.filter(x => x.familia === f); return { ok: c.filter(x => x.ok).length, total: c.length }; };
    dl.sort((x, y) => x - y); const q_ = k => dl.length ? dl[Math.min(dl.length - 1, Math.floor(k * dl.length))] : null;
    const numericos = casos.filter(c => c.familia === 'numérico' && c.D_enc !== null).map(c => c.D_enc);
    return {
      R: casos.filter(c => c.ok).length / casos.length, N: casos.length, conclusion: CONCLUSION, D_enc_nominal: base,
      familias: { 'numérico': fam('numérico'), 'ida y vuelta': fam('ida y vuelta'), 'parámetros ±20 %': fam('parámetros ±20 %') },
      desviacion_numerica_rel: numericos.length ? (Math.max(...numericos) - Math.min(...numericos)) / base : null,
      D_enc_lhs: { p5: q_(0.05), p50: q_(0.5), p95: q_(0.95) },
      histeresis_lhs: opc.histeresis === false ? null : hist / N,
      // Posición media de cada parámetro en su rango ±20 % (0 = −20 %, 1 = +20 %) en los casos que fallan y en los que pasan
      sensibilidad: Object.fromEntries(claves.map((k, j) => { const nf = N - dl.length; return [k, { fallas: nf ? uFalla[j] / nf : null, pasan: dl.length ? uOk[j] / dl.length : null }]; }))
    };
  }

  /* ---------- Semáforos y radar ---------- */
  function semaforo(metrica, m) {
    if (!m) return 'ambar';
    if (metrica === 'error') return m.valor === null ? 'ambar' : m.valor < m.umbral ? 'verde' : 'rojo';
    if (metrica === 'tiempo') return m.t50_s === null ? 'ambar' : m.t50_s < m.umbral_s ? 'verde' : 'rojo';
    if (metrica === 'robustez') return m.R === null ? 'ambar' : m.R >= UMBRALES.robustez_verde ? 'verde' : m.R >= UMBRALES.robustez_ambar ? 'ambar' : 'rojo';
    if (metrica === 'utilidad') return m.confianza === null || m.confianza_simulada ? 'ambar' : m.confianza >= 4 ? 'verde' : 'ambar';
    return 'ambar';
  }
  // Ejes de 0 (malo) a 1 (bueno): error y tiempo invertidos con su umbral, robustez = R, utilidad = confianza/5
  function radar(v) {
    const inv = (x, u) => x === null || x === undefined ? null : 1 - Math.min(1, x / u);
    return { error: inv(v.error.valor, v.error.umbral), tiempo: inv(v.tiempo.t50_s, v.tiempo.umbral_s), robustez: v.robustez.R, utilidad: v.utilidad.confianza === null || v.utilidad.confianza_simulada ? null : v.utilidad.confianza / 5 };   // la confianza simulada no entra al radar
  }

  T.M7 = { UMBRALES, CONCLUSION, verificacionX2, verificacionX2PorPasos, puntoFijo, umbralesAnaliticos, calculoAlMover, tiempo, rejilla, decisionEncender, decisionApagar, horasParaMeta, horasSinLazo, prng, hipercubo, robustez, semaforo, radar };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M7;
})(typeof globalThis !== 'undefined' ? globalThis : this);

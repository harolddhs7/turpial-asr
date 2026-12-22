/* M11 · Control (lazo cerrado), pedido en la Ficha T3 del 19-dic-2026 (sección 8).
 * Variable controlada: el error del reconocedor e (WER), medido en cada ciclo sobre N palabras.
 * Referencia: la meta de error e* que fija quien decide (35 % por defecto, supuesto).
 * Perillas: las horas que se piden transcribir a mano en cada ciclo y el interruptor del autoentrenamiento.
 * Perturbaciones: que la lengua no se porte como la calibración (a, α, c, U y γ con ±20 %), una contaminación
 * que el modelo no tiene (κd), el ruido de medir el error y el retardo de una medición.
 * Ley de control:
 *   horas    D(k+1) = D(k) + sat(K·(y(k) − e*))     y = error medido; sat limita el lote entre dMin y dMax horas
 *   apagado  si el error medido sube dos rondas seguidas, o queda peor que antes de encender el autoentrenamiento,
 *            el lazo se apaga y se sigue solo con horas a mano. «Peor» es más que el margen: 0,2 pp sin ruido de
 *            medición y tres errores estándar del WER cuando se simula el ruido (con dos se apaga de más por error)
 * Funciones puras sobre la planta v2. Las usan la Lente (sección Control), scripts/control.js y las pruebas. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const ID = 'v2';
  const DEF = { meta: 35, kr: 0.5, dMax: 2, dMin: 0.25, D0: 3, Dtope: 120, rondasMax: 12, ciclosMax: 200, tolRonda: 0.05, tolSube: 0.2, kappaD: 0, ruido: false, retardo: 0, semilla: 2026 };
  const opcion = o => Object.assign({}, DEF, o || {});

  // Una ronda de la planta con los parámetros verdaderos p. kd es la contaminación que v2 no modela (el término κ·ρ·e de v1)
  function ronda(e, q, p, kd, lazo) {
    const g = lazo ? T.compuerta(e, q.theta, T.sV1(e, q.N)) : 0, De = T.horasEfectivas(q.D, p.U, g, p.gamma);
    return p.c + (kd ? kd * (1 - q.D / De) * e : 0) + p.a * Math.pow(De, -p.alfa);
  }
  // Rondas de autoentrenamiento con D horas transcritas, hasta que el error se asienta. Con vigilancia aplica la regla de
  // apagado sobre lo que se mide: med(e) devuelve el error medido (igual a e si no se simula el ruido)
  function rondas(D, q, p, o, lazo, vigila, med) {
    const qq = Object.assign({}, q, { D }), e0 = T.H(D, p);
    if (!lazo) return { e0, e: e0, rondas: 0, apagado: false };
    const m = med || (x => x), margen = x => o.ruido ? 3 * T.sV1(x, q.N) : o.tolSube, y0 = m(e0);
    let e = e0, y = y0, sube = 0, n = 0;
    for (; n < o.rondasMax; n++) {
      const s = ronda(e, qq, p, o.kappaD, true), ys = m(s);
      sube = ys > y + margen(s) ? sube + 1 : 0;
      if (vigila && sube >= 2) return { e0, e: e0, rondas: n + 1, apagado: true, motivo: 'el error subió dos rondas seguidas' };
      if (Math.abs(s - e) < o.tolRonda) { e = s; y = ys; n++; break; }
      e = s; y = ys;
    }
    if (vigila && y > y0 + margen(e)) return { e0, e: e0, rondas: n, apagado: true, motivo: 'el autoentrenamiento dejó el error peor que antes de encenderlo' };
    return { e0, e, rondas: n, apagado: false };
  }
  const errorConLazo = (D, q, p, o) => rondas(D, q, p, opcion(o), true, false).e;
  // Menos horas con las que se llega a la meta conociendo los parámetros verdaderos (lo mejor que se podría hacer)
  function oraculo(q, p, o) {
    o = opcion(o); const D = T.M7.rejilla(1200, o.D0, o.Dtope);
    for (const d of D) { const r = rondas(d, q, p, o, true, false); if (Math.min(r.e, r.e0) <= o.meta) return d; }
    return null;
  }
  // Ganancia: K = kr/|E′(D*)|, con E(D) el error asentado del modelo nominal y D* las horas donde E = e*.
  // El lazo linealizado es D(k+1) − D* = (1 − kr)·(D(k) − D*): estable si 0 < kr < 2, sin rebasar si kr ≤ 1
  function ganancia(q, pNom, o) {
    o = opcion(o); const Ds = oraculo(q, pNom, o); if (Ds === null) return null;
    const h = 0.02 * Ds, E = d => errorConLazo(d, q, pNom, Object.assign({}, o, { kappaD: 0 })), pend = (E(Ds + h) - E(Ds - h)) / (2 * h);
    return { D_meta: Ds, pendiente_pp_h: pend, K_h_pp: o.kr / Math.abs(pend), kr: o.kr, valor_propio: 1 - o.kr, estable: o.kr > 0 && o.kr < 2 };
  }
  function normal(r) { const u = Math.max(r(), 1e-12), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  // Lazo cerrado: mide, decide el lote de horas y vigila el autoentrenamiento
  function lazoCerrado(q, p, o) {
    o = opcion(o); const g = o.K ? { K_h_pp: o.K } : ganancia(q, T.defaults(ID), o), r = T.M7.prng(o.semilla), serie = [], medidas = [];
    let D = o.D0, lazo = true, nr = 0, alcanzo = false, motivo = null, e = null;
    for (let k = 0; k < o.ciclosMax; k++) {
      const med = x => x + (o.ruido ? normal(r) * T.sV1(x, q.N) : 0), c = rondas(D, q, p, o, lazo, true, med); nr += c.rondas; e = c.e;
      if (c.apagado) { lazo = false; motivo = c.motivo; }
      const y = med(e); medidas.push(y);
      serie.push({ ciclo: k, D, e, y, lazo: lazo && c.e < c.e0 - 1e-9 });
      if (y <= o.meta) { alcanzo = true; break; }
      const yk = medidas[Math.max(0, medidas.length - 1 - o.retardo)];   // con retardo decide con una medición vieja
      if (D >= o.Dtope) break;
      D = Math.min(o.Dtope, D + Math.min(o.dMax, Math.max(o.dMin, g.K_h_pp * (yk - o.meta))));
    }
    return { D, e, ciclos: serie.length, rondas: nr, alcanzo, lazo_apagado: !lazo, motivo, serie };
  }
  // Plan fijo (lazo abierto): las horas que el modelo nominal dice que bastan, sin medir ni corregir
  function planAbierto(q, p, o) {
    o = opcion(o); const D = o.Dplan || oraculo(q, T.defaults(ID), Object.assign({}, o, { kappaD: 0 })), c = rondas(D, q, p, o, true, false);
    return { D, e: c.e, e_sin_lazo: c.e0, rondas: c.rondas };
  }
  // Las mismas 200 combinaciones de ±20 % de la robustez (hipercubo latino, semilla 2026), con y sin control
  function robustezControl(q, opciones) {
    const o = opcion(opciones), claves = ['a', 'alfa', 'c', 'U', 'gamma'], N = o.N || 200, H = T.M7.hipercubo(N, claves.length, T.M7.prng(2026));
    const p0 = T.defaults(ID), g = ganancia(q, p0, o), Dplan = g.D_meta, tol = T.M7.UMBRALES.ayuda_pp, casos = [];
    H.forEach((fila, i) => {
      const p = Object.assign({}, p0); claves.forEach((k, j) => { p[k] = p0[k] * (0.8 + 0.4 * fila[j]); });
      const oc = Object.assign({}, o, { K: g.K_h_pp, Dplan, semilla: o.semilla + i }), c = lazoCerrado(q, p, oc), a = planAbierto(q, p, oc), ideal = oraculo(q, p, o), sin = T.M7.horasSinLazo(o.meta, p);
      casos.push({ cerrado_ok: c.e <= o.meta + tol && c.D < o.Dtope, abierto_ok: a.e <= o.meta + tol, D_cerrado: c.D, D_abierto: a.D, D_ideal: ideal, D_sin_lazo: sin, e_cerrado: c.e, e_abierto: a.e, ciclos: c.ciclos, rondas: c.rondas, apagado: c.lazo_apagado });
    });
    const ord = a => a.filter(x => x !== null && isFinite(x)).sort((x, y) => x - y), pct = (a, k) => { const s = ord(a); return s.length ? s[Math.min(s.length - 1, Math.floor(k * s.length))] : null; };
    const tres = a => ({ p5: pct(a, 0.05), p50: pct(a, 0.5), p95: pct(a, 0.95) });
    return {
      N, ganancia: g, R_cerrado: casos.filter(c => c.cerrado_ok).length / N, R_abierto: casos.filter(c => c.abierto_ok).length / N,
      abierto_se_queda_corto: casos.filter(c => !c.abierto_ok).length, abierto_transcribe_de_mas: casos.filter(c => c.abierto_ok && c.D_ideal !== null && c.D_abierto > c.D_ideal + 1).length,
      error_final_cerrado: tres(casos.map(c => c.e_cerrado)), error_final_abierto: tres(casos.map(c => c.e_abierto)),
      horas_cerrado: tres(casos.map(c => c.D_cerrado)), horas_de_mas_cerrado: tres(casos.map(c => c.D_ideal === null ? null : c.D_cerrado - c.D_ideal)), horas_de_mas_abierto: tres(casos.filter(c => c.abierto_ok).map(c => c.D_ideal === null ? null : c.D_abierto - c.D_ideal)),
      ahorro_frente_a_sin_lazo_h: tres(casos.map(c => c.D_sin_lazo === null ? null : c.D_sin_lazo - c.D_cerrado)),
      ciclos: tres(casos.map(c => c.ciclos)), rondas: tres(casos.map(c => c.rondas)), lazo_apagado: casos.filter(c => c.apagado).length
    };
  }
  /* FPIC (control por inducción al punto fijo) sobre el mapa de una versión: e(n+1) = (f(e(n)) + N·e*)/(N + 1).
     e* es el punto fijo de f; el valor propio pasa de f′(e*) a f′(e*)/(N + 1), así que estabiliza si N > |f′(e*)| − 1.
     En el lazo equivale a mezclar en cada ronda solo una fracción 1/(N + 1) de las pseudoetiquetas nuevas. */
  function fpic(id, q, p, opc = {}) {
    const mv = T.REGISTRY[id], pp = p || T.defaults(id), eFijo = T.M7.puntoFijo(id, q, pp), d = mv.dfde(eFijo, q, pp), Nmin = Math.max(0, Math.abs(d) - 1);
    const N = opc.N === undefined ? Math.ceil(Nmin + 1e-9) : opc.N, n = opc.n || 60, e0 = opc.e0 === undefined ? eFijo + 1 : opc.e0, abierto = [e0], cerrado = [e0];
    for (let i = 0; i < n; i++) { abierto.push(mv.f(abierto[i], q, pp)); cerrado.push((mv.f(cerrado[i], q, pp) + N * eFijo) / (N + 1)); }
    const amp = s => { const u = s.slice(-20); return Math.max(...u) - Math.min(...u); };
    return { e_fijo: eFijo, derivada: d, N_minimo: Nmin, N, valor_propio_abierto: d, valor_propio_cerrado: d / (N + 1), amplitud_abierto: amp(abierto), amplitud_cerrado: amp(cerrado), abierto, cerrado };
  }
  T.M11 = { ID, DEF, ronda, rondas, errorConLazo, oraculo, ganancia, lazoCerrado, planAbierto, robustezControl, fpic };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M11;
})(typeof globalThis !== 'undefined' ? globalThis : this);

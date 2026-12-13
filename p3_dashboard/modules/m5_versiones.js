/* M5 · Selector y comparador de versiones (P3.2)
 * La lista sale del registro (TURPIAL.opciones()); agregar una versión no toca este módulo.
 * comparar() superpone A y B con los mismos parámetros comunes y la misma condición inicial. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const opciones = () => T.opciones();
  const lineas = id => String(T.REGISTRY[id].ecuaciones).split('\n').map(s => s.trim()).filter(Boolean);
  // Función pura: series de A y B, diferencia máxima y parámetros o controles que solo usa una de las dos
  function comparar(A, B, q, e0, n = 40) {
    const pa = T.defaults(A), pb = T.defaults(B);
    const comunes = Object.keys(pa).filter(k => k in pb);
    const pbc = Object.assign({}, pb); for (const k of comunes) pbc[k] = pa[k];   // mismos valores comunes
    const x0 = e0 === undefined ? T.REGISTRY[A].referencia(q.D, pa) : e0;      // misma condición inicial
    const sa = T.serie(A, q, x0, n, pa), sb = T.serie(B, q, x0, n, pbc);
    let max_abs = 0; for (let i = 0; i < sa.length; i++) max_abs = Math.max(max_abs, Math.abs(sa[i] - sb[i]));
    const ca = T.REGISTRY[A].controles, cb = T.REGISTRY[B].controles;
    return { A, B, x0, sa, sb, max_abs, comunes,
      paramsSoloA: Object.keys(pa).filter(k => !(k in pb)), paramsSoloB: Object.keys(pb).filter(k => !(k in pa)),
      controlesSoloA: ca.filter(k => !cb.includes(k)), controlesSoloB: cb.filter(k => !ca.includes(k)) };
  }
  // Barrido de ida en las horas (3 a 120 h, continuación) para A y B con los mismos parámetros comunes y el mismo arranque
  function compararBarrido(A, B, q, n = 160) {
    const pa = T.defaults(A), pb = T.defaults(B), pbc = Object.assign({}, pb);
    for (const k of Object.keys(pa)) if (k in pb) pbc[k] = pa[k];
    const e0 = T.REGISTRY[A].referencia(3, pa);
    const ba = T.barrido(A, q, 3, 120, n, 400, 1, pa, e0), bb = T.barrido(B, q, 3, 120, n, 400, 1, pbc, e0);
    const ea = ba.ida.map(v => v[0]), eb = bb.ida.map(v => v[0]);
    let max_abs = 0; ea.forEach((x, i) => { max_abs = Math.max(max_abs, Math.abs(x - eb[i])); });
    return { D: ba.D, ea, eb, max_abs };
  }
  function difEcuaciones(A, B) { const la = lineas(A), lb = lineas(B); return { soloA: la.filter(l => !lb.includes(l)), soloB: lb.filter(l => !la.includes(l)), comunes: la.filter(l => lb.includes(l)) }; }
  T.M5 = { opciones, comparar, compararBarrido, difEcuaciones, lineas };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M5;
})(typeof globalThis !== 'undefined' ? globalThis : this);

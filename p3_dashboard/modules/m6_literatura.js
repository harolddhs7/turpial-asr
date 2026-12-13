/* M6 · Contraste con la literatura (P3.3)
 * Las versiones externas son las del registro con tipo «externa». reproducir() corre el test de
 * reproducción: la ecuación publicada, con los parámetros publicados, frente a la curva publicada. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const externas = () => T.opciones().filter(id => T.REGISTRY[id].tipo === 'externa');
  function reproducir(id, datos) {
    const mv = T.REGISTRY[id], p = T.defaults(id);
    const filas = datos.puntos.map(pt => { const calc = mv.normalizado(pt.D, p); return { D: pt.D, publicado: pt.wer_norm, calculado: calc, err_rel: Math.abs(calc - pt.wer_norm) / pt.wer_norm }; });
    const err_max = Math.max.apply(null, filas.map(f => f.err_rel));
    return { id, filas, err_max, tolerancia: datos.tolerancia_rel, pasa: err_max < datos.tolerancia_rel };
  }
  T.M6 = { externas, reproducir };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M6;
})(typeof globalThis !== 'undefined' ? globalThis : this);

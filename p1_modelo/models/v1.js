/* TURPIAL-Core v1 (semver 1.0.0) · Compuerta con ruido de validación
 * Razón científica (CHANGELOG): el Atlas V0 mostró que la dinámica depende del ancho s
 * (flip solo con s < 0,43 pp, adición de período solo con s → 0), y v0 fijaba s = 1 pp
 * sin respaldo. v1 explica s con el error de muestreo del WER medido sobre N palabras. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL;
  // Error estándar binomial del WER medido en N palabras, en puntos porcentuales
  const sV1 = (e, N) => Math.sqrt(Math.max(e, 0) * Math.max(100 - e, 0) / N);
  T.sV1 = sV1;
  T.register({
    id: 'v1', semver: '1.0.0', tipo: 'propia', fecha: '2026-12-13',
    nombre: 'TURPIAL-Core, compuerta con ruido de validación', corto: 'filtro con ruido de validación',
    params: T.PARAMS,
    controles: ['D', 'theta', 'N'],
    ecuaciones: 'Igual a v0, con el ancho de la compuerta ligado al WER medido:\ns(e) = √(e·(100 − e)/N),  N = palabras del conjunto de validación',
    supuestos: [
      'El WER se mide sobre N palabras y su error de muestreo es binomial (palabras independientes)',
      'Ese error de medición es lo que vuelve suave la compuerta',
      'Con palabras agrupadas por frase o por hablante el error real es mayor, así que s(e) es una cota inferior'
    ],
    cambios: 'Cambia una ecuación (salto MAYOR). El ancho de la compuerta deja de ser fijo y sale del tamaño de la validación, que pasa a ser una perilla de la comunidad.',
    fuente: 'Propia; error estándar de una proporción binomial',
    f: (e, q, p) => T.ronda(e, q.D, q.theta, sV1(e, q.N), p),
    dfde: (e, q, p) => {
      const s = sV1(e, q.N), g = T.compuerta(e, q.theta, s), ds = (100 - 2 * e) / (2 * q.N * s);
      const dgde = -g * (1 - g) * (s - (e - q.theta) * ds) / (s * s);
      return T.dRonda(e, q.D, q.theta, s, dgde, p);
    }
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* TURPIAL-Core v0 (semver 0.1.0) · Modelo Semilla del Reporte V0 y del Atlas V0 (7-dic-2026)
 * Equivale a MS26_E13_mapa.m del Atlas. Se registra en p1_modelo/registry.js. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL;
  T.register({
    id: 'v0', semver: '0.1.0', tipo: 'propia', fecha: '2026-12-07',
    nombre: 'Modelo Semilla, compuerta de ancho fijo', corto: 'Modelo Semilla',
    params: T.PARAMS,
    controles: ['D', 'theta', 's'],
    ecuaciones: 'e(n+1) = c + κ·ρ(e)·e(n) + a·De(e)^(−α)\nDe = D + φU·g(e),  ρ = φU·g(e)/De\ng(e) = 1/(1 + exp((e − θ)/s)),  s = 0 ⇒ g = 1 si e < θ',
    supuestos: [
      'Cada ronda reentrena con todo el audio que deja pasar la compuerta',
      'Una fracción κ del error de las pseudoetiquetas pasa al modelo siguiente',
      'El ancho s de la compuerta es un número fijo (1 pp) elegido sin dato que lo respalde'
    ],
    cambios: 'Versión inicial, la del Reporte V0 y el Atlas V0.',
    fuente: 'Reporte V0 y Atlas V0 (MS26_E13_mapa.m), 7-dic-2026',
    f: (e, q, p) => T.ronda(e, q.D, q.theta, q.s, p),
    dfde: (e, q, p) => {
      const g = T.compuerta(e, q.theta, q.s);
      return T.dRonda(e, q.D, q.theta, q.s, -g * (1 - g) / q.s, p);
    }
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

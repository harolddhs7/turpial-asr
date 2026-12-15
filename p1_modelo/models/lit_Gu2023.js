/* lit-Gu2023 · versión externa para el contraste del módulo M6 (P3.3)
 * Gu, Gurunath Shivakumar, Kolehmainen, Gandhe, Rastrow y Bulyko (2023), Interspeech, pp. 471–475.
 * Ecuaciones (5) y (7), pp. 472–473; parámetros publicados D_C = 8,82 y α_D = 0,0146 (p. 473);
 * WER del oráculo 66 % por debajo del de primera pasada (p. 472).
 * Gu no publica WER absolutos (datos internos), así que WER_1P es un [SUPUESTO] de anclaje de unidades. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL;
  const DC = 8.82, aD = 0.0146, ORACULO = 0.34;
  const W1P = T.H(DC, T.valores(T.PARAMS));   // ancla: la ley de potencia propia en D = D_C
  const normalizado = (D, p) => Math.pow(p.DC / D, p.aD);                       // ec. (7)
  const wer = (D, p) => p.W1P * (p.oraculo + (1 - p.oraculo) * normalizado(D, p)); // ec. (5) despejada
  T.register({
    id: 'lit-Gu2023', semver: 'externa', tipo: 'externa', fecha: '2023-08-20',
    nombre: 'Ley de escala del WER contra horas anotadas (Gu et al., 2023)', corto: 'ley publicada, Gu 2023',
    params: {
      DC:      { valor: DC,      unidad: 'h',        min: 0.8 * DC,  max: 1.2 * DC,  simbolo: 'D_C',    nombre: 'Datos críticos',                 fuente: 'Gu et al. (2023), ec. 7, p. 473' },
      aD:      { valor: aD,      unidad: '—',        min: 0.8 * aD,  max: 1.2 * aD,  simbolo: 'α_D',    nombre: 'Exponente de datos',             fuente: 'Gu et al. (2023), p. 473' },
      oraculo: { valor: ORACULO, unidad: '× WER_1P', min: 0.8 * ORACULO, max: 1.2 * ORACULO, simbolo: 'o', nombre: 'WER del oráculo sobre WER de primera pasada', fuente: 'Gu et al. (2023), p. 472: el oráculo es 66 % menor que la primera pasada' },
      W1P:     { valor: W1P,     unidad: '% WER',    min: 0.8 * W1P, max: 1.2 * W1P, simbolo: 'WER_1P', nombre: 'WER de primera pasada',          fuente: '[SUPUESTO] Gu no publica WER absolutos; se ancla a la ley de potencia propia en D = D_C' }
    },
    controles: ['D'], lazo: false,
    ecuaciones: 'WER_norm = (WER_2P − WER_oráculo)/(WER_1P − WER_oráculo)   (ec. 5, p. 472)\nWER_norm = (D_C/D)^α_D   (ec. 7, p. 473)\ne(D) = WER_1P·[o + (1 − o)·(D_C/D)^α_D],  o = 0,34',
    supuestos: [
      'Modelo estático: no tiene lazo, compuerta ni audio sin transcribir',
      'Ajustado con 300 a 95 300 h de datos en inglés para un reescritor de segunda pasada (BERT); los autores advierten que la ley se rompe con muy pocos datos (sección 3.4, p. 473)',
      'WER_1P anclado a la ley de potencia propia en D = D_C (supuesto de unidades, Gu no publica WER absolutos)'
    ],
    cambios: 'Versión externa para el contraste del módulo M6. Parámetros publicados sin recalibrar.',
    fuente: 'Gu et al. (2023), Interspeech, ec. 5 y 7, pp. 472–473',
    cita: 'Gu, Y., Gurunath Shivakumar, P., Kolehmainen, J., Gandhe, A., Rastrow, A., & Bulyko, I. (2023). Scaling laws for discriminative speech recognition rescoring models. En Proceedings of Interspeech 2023 (pp. 471–475). International Speech Communication Association. https://doi.org/10.21437/Interspeech.2023-2128',
    doi: '10.21437/Interspeech.2023-2128',
    dominio: { Dmin: 300, Dmax: 95300 },
    reproduccion: 'gu2023',
    normalizado,
    referencia: wer,
    f: (e, q, p) => wer(q.D, p)
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

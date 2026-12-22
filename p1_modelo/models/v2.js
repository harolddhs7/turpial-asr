/* TURPIAL-Core v2 (semver 2.0.0) · Horas efectivas con rendimiento decreciente
 * Razón científica (CHANGELOG): la validación preregistrada del 14-dic mostró que v1, calibrada con la ronda 1 de
 * Bartelds et al. (2023), predice las rondas 2 y 3 con 4,2 pp de error: suma el audio autoetiquetado a las horas
 * transcritas (De = D + φU) y por eso cree que más audio sin transcribir siempre ayuda igual. Los datos dicen que
 * ese audio rinde cada vez menos y que su valor depende de cuántas horas transcritas lo respaldan.
 * v2 cambia la ecuación de las horas efectivas: De = D·(1 + g·U/D)^γ. Con γ = 1 el audio autoetiquetado valdría
 * igual que el transcrito; con γ = 0 no valdría nada. El término de contaminación κ·ρ·e sale del modelo, porque con
 * los doce experimentos de una ronda su valor ajustado es prácticamente cero (κ = 0,01). */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL;
  // γ se calibra solo con la ronda 1 del gronings (24 min transcritos + 168 min autoetiquetados: 33,2 → 28,6 % de WER),
  // con la ley de potencia del gronings del Cerebro. Es el protocolo del preregistro: lo demás queda para predecir.
  const GRONINGS = { a: 19.8854, alfa: 0.4311, c: 3.6016 };
  function calibrarGamma(ley = GRONINGS, D = 0.4, U = 2.8, wer = 28.6) {
    let lo = 0, hi = 1;
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; (ley.c + ley.a * Math.pow(D * Math.pow(1 + U / D, m), -ley.alfa) > wer) ? lo = m : hi = m; }
    return (lo + hi) / 2;
  }
  const gamma = calibrarGamma();
  // Horas efectivas y una ronda con la fracción g del audio sin transcribir (g = 1: compuerta abierta)
  const horasEfectivas = (D, U, g, gm) => D * Math.pow(1 + g * U / D, gm);
  const rondaV2 = (D, U, g, p) => p.c + p.a * Math.pow(horasEfectivas(D, U, g, p.gamma), -p.alfa);
  const PARAMS = {
    a: T.PARAMS.a, alfa: T.PARAMS.alfa, c: T.PARAMS.c, U: T.PARAMS.U,
    gamma: { valor: gamma, unidad: '—', min: 0.8 * gamma, max: 1.2 * gamma, simbolo: 'γ', nombre: 'Rendimiento del audio autoetiquetado',
      fuente: 'Calibrado con la ronda 1 de Bartelds et al. (2023), figura 5a (gronings: 33,2 → 28,6 %). Con cada lengua por separado sale entre 0,14 y 0,19' }
  };
  Object.assign(T, { calibrarGamma, horasEfectivas, rondaV2, GRONINGS });
  T.register({
    id: 'v2', semver: '2.0.0', tipo: 'propia', fecha: '2026-12-21',
    nombre: 'TURPIAL-Core, horas efectivas con rendimiento decreciente', corto: 'validada con la curva por rondas',
    params: PARAMS,
    controles: ['D', 'theta', 'N'],
    validada: true,   // pasó la validación por rondas: la Lente decide con ella sin promediar con v0 y v1
    apagar: 'rinde',   // el lazo no contamina en v2: conviene apagarlo cuando ya rinde menos que el criterio de 2 pp
    ecuaciones: 'e(n+1) = c + a·De(e)^(−α)\nDe = D·(1 + g(e)·U/D)^γ\ng(e) = 1/(1 + exp((e − θ)/s(e))),  s(e) = √(e·(100 − e)/N)',
    supuestos: [
      'El audio autoetiquetado no se suma a las horas transcritas: las multiplica con rendimiento decreciente (γ < 1)',
      'γ medido en el gronings con un modelo preentrenado (XLS-R) vale para otras lenguas; en frisón, besemah y nasal predice con 0,8 pp de error',
      'No hay evidencia de beneficio cuando el reconocedor de partida tiene más de 59 % de error; la compuerta θ no debe pasar de ahí',
      'La contaminación no aparece como término aparte: con los datos publicados su efecto es indistinguible de cero'
    ],
    cambios: 'Cambia una ecuación (salto MAYOR): De = D·(1 + g·U/D)^γ reemplaza a De = D + φU·g y sale el término κ·ρ·e. Salen φ y κ, entra γ.',
    fuente: 'Propia; calibrada y validada con Bartelds et al. (2023), https://doi.org/10.18653/v1/2023.acl-long.42',
    f: (e, q, p) => rondaV2(q.D, p.U, T.compuerta(e, q.theta, T.sV1(e, q.N)), p),
    dfde: (e, q, p) => {
      const s = T.sV1(e, q.N), g = T.compuerta(e, q.theta, s), ds = (100 - 2 * e) / (2 * q.N * s);
      const dgde = -g * (1 - g) * (s - (e - q.theta) * ds) / (s * s);
      const De = horasEfectivas(q.D, p.U, g, p.gamma), dDe = p.gamma * p.U * Math.pow(1 + g * p.U / q.D, p.gamma - 1);
      return -p.alfa * p.a * Math.pow(De, -p.alfa - 1) * dDe * dgde;
    }
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* TURPIAL-Core · M0 · Registro de versiones del modelo (fuente única)
 *
 * Toda versión del modelo vive aquí: las propias (v0, v1, …) y las externas de la
 * literatura (lit-AutorAño). Agregar una versión es un archivo en models/ y una línea
 * <script> en la Lente; el selector M5 se llena solo con opciones().
 *
 * Lo cargan la Lente TURPIAL (p3_dashboard/lente_turpial.html, script clásico que abre
 * con doble clic), los scripts de scripts/ y las pruebas de tests/ (require en Node).
 */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const REGISTRY = T.REGISTRY = T.REGISTRY || {};

  /* ---------- Parámetros comunes del lazo: valor, unidad, rango y fuente ---------- */
  const PARAMS = {
    a:     { valor: 140.40, unidad: 'pp·h^α', min: 112.32, max: 168.48, simbolo: 'a', nombre: 'Amplitud de la ley de potencia', fuente: 'Ajuste propio de c + a·D^(−α) a la tabla 7 de Shi et al. (2021), náhuatl de Puebla (RMSE 0,277 pp)' },
    alfa:  { valor: 0.730,  unidad: '—',      min: 0.584,  max: 0.876,  simbolo: 'α', nombre: 'Exponente de escala',            fuente: 'Mismo ajuste a Shi et al. (2021)' },
    c:     { valor: 17.24,  unidad: '% WER',  min: 13.79,  max: 20.69,  simbolo: 'c', nombre: 'Piso del error',                 fuente: 'Mismo ajuste a Shi et al. (2021)' },
    U:     { valor: 100,    unidad: 'h',      min: 80,     max: 120,    simbolo: 'U', nombre: 'Audio sin transcribir',          fuente: 'Escenario supuesto (sintético)' },
    phi:   { valor: 0.60,   unidad: '—',      min: 0.48,   max: 0.72,   simbolo: 'φ', nombre: 'Valor de una hora pseudoetiquetada', fuente: 'Kahn et al. (2020)' },
    kappa: { valor: NaN,    unidad: '—',      min: NaN,    max: NaN,    simbolo: 'κ', nombre: 'Fracción del error que se hereda', fuente: 'Calibrado con la reducción del 20,5 % de Bartelds et al. (2023), figura 3 (gronings), con D = 10 h' }
  };

  /* ---------- Controles del tablero (variables de decisión) ---------- */
  const CONTROLES = {
    D:     { valor: 10,   unidad: 'h',        min: 3,   max: 120,  nombre: 'Horas transcritas por personas' },
    theta: { valor: 37,   unidad: '% WER',    min: 20,  max: 50,   nombre: 'Compuerta, WER máximo para aceptar pseudoetiquetas' },
    s:     { valor: 1,    unidad: 'pp',       min: 0,   max: 3,    nombre: 'Ancho de la compuerta' },
    N:     { valor: 1000, unidad: 'palabras', min: 200, max: 5000, nombre: 'Palabras del conjunto de validación' }
  };

  function valores(params) { const p = {}; for (const k in params) p[k] = params[k].valor; return p; }
  function controles() { const q = {}; for (const k in CONTROLES) q[k] = CONTROLES[k].valor; return q; }

  /* ---------- Ecuaciones del lazo (MS26_E13_mapa.m en el Atlas) ---------- */
  // Ley de potencia con piso, sin lazo: WER(D) = c + a·D^(−α)
  function H(D, p) { return p.c + p.a * Math.pow(D, -p.alfa); }
  // Compuerta de confianza: logística de ancho s centrada en θ; s = 0 es un escalón (no suave)
  function compuerta(e, theta, s) { return s <= 0 ? (e < theta ? 1 : 0) : 1 / (1 + Math.exp((e - theta) / s)); }
  // Una ronda del lazo: e(n+1) = c + κ·ρ(e)·e(n) + a·De(e)^(−α), De = D + φU·g(e), ρ = φU·g(e)/De
  function ronda(e, D, theta, s, p) {
    const Ue = p.phi * p.U, g = compuerta(e, theta, s), De = D + Ue * g, rho = Ue * g / De;
    return p.c + p.kappa * rho * e + p.a * Math.pow(De, -p.alfa);
  }
  // Derivada exacta de una ronda respecto de e, dado dg/de (para los folds analíticos)
  function dRonda(e, D, theta, s, dgde, p) {
    const Ue = p.phi * p.U, g = compuerta(e, theta, s), De = D + Ue * g, rho = Ue * g / De;
    const dFdg = p.kappa * e * Ue * D / (De * De) - p.alfa * p.a * Ue * Math.pow(De, -p.alfa - 1);
    return p.kappa * rho + dFdg * dgde;
  }
  // κ tal que, con la compuerta abierta y D = 10 h, el WER baje un 20,5 % frente a la ley de potencia
  function calibrarKappa(p, D = 10, reduccion = 0.205) {
    const Ue = p.phi * p.U;
    const eL = k => (p.c + p.a * Math.pow(D + Ue, -p.alfa)) / (1 - k * Ue / (D + Ue));
    let lo = 0, hi = 0.99;
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; (eL(m) / H(D, p) - (1 - reduccion) > 0) ? hi = m : lo = m; }
    return (lo + hi) / 2;
  }
  PARAMS.kappa.valor = calibrarKappa(valores(PARAMS));
  PARAMS.kappa.min = 0.8 * PARAMS.kappa.valor; PARAMS.kappa.max = 1.2 * PARAMS.kappa.valor;

  /* ---------- Registro ---------- */
  const CAMPOS = ['id', 'semver', 'tipo', 'nombre', 'f', 'params', 'ecuaciones', 'supuestos', 'cambios', 'fuente'];
  function register(mv) {
    for (const k of CAMPOS) if (mv[k] === undefined || mv[k] === null) throw new Error(`Versión ${mv.id || '?'}: falta el campo «${k}»`);
    if (typeof mv.f !== 'function') throw new Error(`Versión ${mv.id}: f debe ser una función f(e, q, p)`);
    if (!['propia', 'externa'].includes(mv.tipo)) throw new Error(`Versión ${mv.id}: tipo debe ser «propia» o «externa»`);
    if (mv.lazo === undefined) mv.lazo = true;
    if (!mv.referencia) mv.referencia = (D, p) => H(D, p);   // lo que predice sin lazo, para la lectura
    if (!mv.controles) mv.controles = ['D', 'theta'];
    REGISTRY[mv.id] = mv;
    return mv;
  }
  function opciones() { return Object.keys(REGISTRY); }
  function defaults(id) { return valores(REGISTRY[id].params); }

  /* ---------- Utilidades numéricas comunes a todas las versiones ---------- */
  const P = (id, p) => p || defaults(id);
  function atractor(id, q, e0, ntr = 1500, nk = 40, p) {
    const mv = REGISTRY[id], pp = P(id, p); let e = e0;
    for (let i = 0; i < ntr; i++) e = mv.f(e, q, pp);
    const v = []; for (let i = 0; i < nk; i++) { e = mv.f(e, q, pp); v.push(e); }
    return v;
  }
  function serie(id, q, e0, n = 40, p) {
    const mv = REGISTRY[id], pp = P(id, p), v = [e0]; let e = e0;
    for (let i = 0; i < n; i++) { e = mv.f(e, q, pp); v.push(e); }
    return v;
  }
  // Barrido de ida y vuelta en D sin reiniciar el modelo (continuación), escala logarítmica
  // Por tramos: cede el control cada 25 valores de D y entrega la fracción hecha, para que la Lente
  // pueda correr los barridos largos sin congelar la página y con barra de progreso
  function* barridoPorTramos(id, q, Dmin, Dmax, n, ntr, nk, p, e0) {
    const mv = REGISTRY[id], pp = P(id, p), D = [], ida = [], vuelta = [];
    for (let j = 0; j < n; j++) D.push(Dmin * Math.pow(Dmax / Dmin, j / (n - 1)));
    let e = e0 === undefined ? mv.referencia(D[0], pp) : e0;
    const tramo = Dj => { const qq = Object.assign({}, q, { D: Dj }); for (let i = 0; i < ntr; i++) e = mv.f(e, qq, pp); const v = []; for (let i = 0; i < nk; i++) { e = mv.f(e, qq, pp); v.push(e); } return v; };
    for (let j = 0; j < n; j++) { ida.push(tramo(D[j])); if (j % 25 === 24) yield (j + 1) / (2 * n); }
    for (let j = n - 1; j >= 0; j--) { vuelta[j] = tramo(D[j]); if (j % 25 === 0) yield (2 * n - j) / (2 * n); }
    return { D, ida, vuelta };
  }
  const hastaElFinal = g => { let r = g.next(); while (!r.done) r = g.next(); return r.value; };
  function barrido(id, q, Dmin, Dmax, n, ntr, nk, p, e0) { return hastaElFinal(barridoPorTramos(id, q, Dmin, Dmax, n, ntr, nk, p, e0)); }
  // D donde ocurre el mayor salto entre valores vecinos del barrido (media geométrica)
  function saltoMayor(D, ramas) {
    let k = 0, m = -1;
    for (let j = 0; j < D.length - 1; j++) { const u = ramas[j], w = ramas[j + 1]; const d = Math.abs(w[w.length - 1] - u[u.length - 1]); if (d > m) { m = d; k = j; } }
    return Math.sqrt(D[k] * D[k + 1]);
  }
  // Régimen en el punto de operación: arranca con el modelo propio (ley de potencia) y con uno mejor (c + 1)
  function clasificar(id, q, p) {
    const mv = REGISTRY[id], pp = P(id, p), h = mv.referencia(q.D, pp);
    const pr = atractor(id, q, h, 1500, 40, pp), o = atractor(id, q, pp.c + 1, 1500, 40, pp);
    const min = Math.min.apply(null, pr), max = Math.max.apply(null, pr);
    const fp = pr[pr.length - 1], fo = o[o.length - 1], r = { fp, fo, h, min, max };
    if (!mv.lazo) return Object.assign(r, { tipo: 'sinlazo' });
    if (max - min > 0.05) return Object.assign(r, { tipo: 'oscila' });
    if (Math.abs(fp - fo) > 0.5) return Object.assign(r, { tipo: 'biestable' });
    if (fp < h - 0.3) return Object.assign(r, { tipo: 'ayuda' });
    if (fp > h + 0.3) return Object.assign(r, { tipo: 'contamina' });
    return Object.assign(r, { tipo: 'apagado' });
  }
  // Folds analíticos: F(e; D) = e y F'(e) = 1, resueltos sobre la curva exacta de puntos fijos.
  // Para cada e, F es decreciente en D, así que D(e) es único y se halla por bisección.
  function foldsAnaliticos(id, q, p, Dmin = 3, Dmax = 120) {
    const mv = REGISTRY[id], pp = P(id, p);
    if (!mv.dfde) return [];
    if (mv.controles.includes('s') && q.s <= 0) return [];
    // Bisección geométrica: a las ~60 vueltas el intervalo ya no se puede partir en doble precisión, y ahí para
    const qq = Object.assign({}, q);
    const Dfijo = e => {
      const h = D => { qq.D = D; return mv.f(e, qq, pp) - e; };
      let lo = 1e-6, hi = 1e7;
      if (h(lo) < 0 || h(hi) > 0) return NaN;
      for (let k = 0; k < 200; k++) { const m = Math.sqrt(lo * hi); if (m <= lo || m >= hi) break; h(m) > 0 ? lo = m : hi = m; }
      return Math.sqrt(lo * hi);
    };
    const d1 = e => { const D = Dfijo(e); return { D, d: isFinite(D) ? mv.dfde(e, Object.assign({}, q, { D }), pp) - 1 : NaN }; };
    // 1200 muestras de e bastan para hallar los cambios de signo: cada fold se refina después con 60 bisecciones
    // (con 6000 muestras da lo mismo hasta la precisión de máquina en 1200 casos del hipercubo de robustez)
    const pts = [];
    for (let i = 0; i <= 1200; i++) { const e = pp.c + 0.01 + (99 - pp.c) * i / 1200, r = d1(e); if (isFinite(r.d)) pts.push(Object.assign({ e }, r)); }
    const f = [];
    for (let i = 0; i < pts.length - 1; i++) {
      if (pts[i].d * pts[i + 1].d >= 0) continue;
      let a = pts[i].e, b = pts[i + 1].e, da = pts[i].d;
      for (let k = 0; k < 60; k++) { const m = (a + b) / 2, dm = d1(m).d; if (dm * da > 0) { a = m; da = dm; } else b = m; }
      const e = (a + b) / 2, D = Dfijo(e);
      if (D >= Dmin && D <= Dmax) f.push({ D, e });
    }
    return f.sort((x, y) => x.D - y.D);
  }

  Object.assign(T, {
    PARAMS, CONTROLES, valores, controles, H, compuerta, ronda, dRonda, calibrarKappa,
    register, opciones, defaults, atractor, serie, barrido, barridoPorTramos, hastaElFinal, saltoMayor, clasificar, foldsAnaliticos
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = T;
})(typeof globalThis !== 'undefined' ? globalThis : this);

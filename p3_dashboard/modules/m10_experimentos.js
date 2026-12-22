/* M10 · Experimentos (los datos de quien usa la Lente)
 * Lee tablas de error contra horas transcritas, ajusta a cada experimento la ley de potencia con piso
 * WER(D) = c + a·D^(−α) con su incertidumbre (bootstrap de residuos) y, si se pide, registra una versión
 * de v1 con esos a, α y c. No cambia ninguna ecuación: la versión calibrada usa la f de v1 con otros valores.
 * Los datos no salen del navegador. Lo usan la Lente y tests/test_m10.test.js. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};

  /* ---------- Lectura de tablas (CSV, punto y coma, tabulador o espacios) ---------- */
  const esNumero = s => /^[-+]?(\d+([.,]\d*)?|[.,]\d+)(e[-+]?\d+)?\s*%?$/i.test(String(s).trim());
  function separador(lineas) {
    const m = lineas.slice(0, 8).join('\n');
    if (m.includes('\t')) return '\t';
    if (m.includes(';')) return ';';
    if (m.includes(',')) {
      // «10,43.3» separa con coma; «10,5 43,3» usa coma decimal y separa con espacios
      return lineas.slice(0, 8).every(l => /^\S+(\s+\S+)+$/.test(l.trim()) && !/,\S*,/.test(l)) ? /\s+/ : ',';
    }
    return /\s+/;
  }
  const limpiar = c => String(c).trim().replace(/^["']|["']$/g, '').trim();
  const aNumero = (s, sep) => { let t = String(s).trim().replace(/%$/, '').trim(); if (sep !== ',') t = t.replace(',', '.'); return Number(t); };

  // Devuelve { experimentos: [{ nombre, puntos: [{ D, wer, fila }] }], errores: [{ fila, texto, motivo }], avisos: [] }
  function leerTabla(texto, opciones = {}) {
    const nombreBase = (opciones.nombre || 'Experimento').trim() || 'Experimento';
    const todas = String(texto || '').split(/\r?\n/).map((t, i) => ({ t: t.trim(), fila: i + 1 })).filter(x => x.t && !x.t.startsWith('#'));
    const res = { experimentos: [], errores: [], avisos: [] };
    if (!todas.length) { res.errores.push({ fila: 0, texto: '', motivo: 'La tabla está vacía' }); return res; }
    const sep = separador(todas.map(x => x.t));
    const celdas = x => x.t.split(sep).map(limpiar);
    let filas = todas.map(x => ({ c: celdas(x), fila: x.fila, texto: x.t }));
    // Encabezado: la primera fila tiene alguna celda que no es número
    let iD = -1, iE = -1, iX = -1, minutos = false;
    const cab = filas[0].c, conCab = cab.some(c => c && !esNumero(c));
    if (conCab) {
      cab.forEach((c, i) => {
        const k = c.toLowerCase();
        if (iD < 0 && /(hora|^d$|^h$|tiempo|minut|^min)/.test(k)) { iD = i; minutos = /minut|^min/.test(k); }
        else if (iE < 0 && /(wer|cer|error|^%|^e$)/.test(k)) iE = i;
        else if (iX < 0 && /(exp|estrateg|serie|corpus|lengua|nombre|condici|modelo|grupo)/.test(k)) iX = i;
      });
      filas = filas.slice(1);
    }
    // Sin encabezado (o sin nombres reconocibles): primera columna numérica = horas, segunda = error, una de texto = experimento
    const muestra = filas.slice(0, 20);
    const numericas = cab.map((_, i) => muestra.length > 0 && muestra.every(f => f.c[i] !== undefined && esNumero(f.c[i])));
    if (iD < 0) iD = numericas.findIndex((v, i) => v && i !== iE);
    if (iE < 0) iE = numericas.findIndex((v, i) => v && i !== iD);
    if (iX < 0) iX = cab.findIndex((_, i) => i !== iD && i !== iE && muestra.some(f => f.c[i] && !esNumero(f.c[i])));
    if (iD < 0 || iE < 0) { res.errores.push({ fila: todas[0].fila, texto: todas[0].t, motivo: 'No encontré dos columnas de números: una de horas y otra de error (WER o CER en %)' }); return res; }
    const grupos = new Map();
    for (const f of filas) {
      const D = aNumero(f.c[iD], sep) / (minutos ? 60 : 1), w = aNumero(f.c[iE], sep);
      if (!Number.isFinite(D) || !Number.isFinite(w)) { res.errores.push({ fila: f.fila, texto: f.texto, motivo: 'no tiene dos números válidos' }); continue; }
      if (D <= 0) { res.errores.push({ fila: f.fila, texto: f.texto, motivo: 'las horas deben ser mayores que 0' }); continue; }
      if (w < 0 || w > 100) { res.errores.push({ fila: f.fila, texto: f.texto, motivo: 'el error debe estar entre 0 y 100 %' }); continue; }
      const nombre = iX >= 0 && f.c[iX] ? f.c[iX] : nombreBase;
      if (!grupos.has(nombre)) grupos.set(nombre, []);
      grupos.get(nombre).push({ D, wer: w, fila: f.fila });
    }
    if (minutos) res.avisos.push('La columna de tiempo está en minutos: se pasó a horas.');
    for (const [nombre, puntos] of grupos) {
      if (puntos.every(p => p.wer <= 1) && puntos.some(p => p.wer > 0)) { puntos.forEach(p => { p.wer *= 100; }); res.avisos.push(`«${nombre}»: el error venía en fracción (0 a 1) y se pasó a porcentaje.`); }
      puntos.sort((x, y) => x.D - y.D);
      res.experimentos.push({ nombre, puntos });
    }
    return res;
  }

  /* ---------- Ajuste de WER(D) = c + a·D^(−α) por mínimos cuadrados en puntos de WER ---------- */
  // Para c y α dados, a sale en forma cerrada; se busca (c, α) en una rejilla y se refina con Nelder–Mead
  const A_MAX_ALFA = 3;
  function sse(P, c, alfa) {
    let sxy = 0, sxx = 0;
    for (const p of P) { const x = Math.pow(p.D, -alfa); sxy += x * (p.wer - c); sxx += x * x; }
    const a = Math.max(1e-9, sxy / sxx);
    let s = 0; for (const p of P) { const r = p.wer - c - a * Math.pow(p.D, -alfa); s += r * r; }
    return { s, a };
  }
  function nelderMead(f, x0, paso, iter = 400) {
    const n = x0.length; let S = [x0.slice()];
    for (let i = 0; i < n; i++) { const x = x0.slice(); x[i] += paso[i]; S.push(x); }
    let F = S.map(f);
    for (let k = 0; k < iter; k++) {
      const o = F.map((v, i) => i).sort((i, j) => F[i] - F[j]); S = o.map(i => S[i]); F = o.map(i => F[i]);
      if (Math.abs(F[n] - F[0]) < 1e-14 * (1 + Math.abs(F[0]))) break;
      const cen = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cen[j] += S[i][j] / n;
      const pt = t => cen.map((c, j) => c + t * (S[n][j] - c));
      const r = pt(-1), fr = f(r);
      if (fr < F[0]) { const e = pt(-2), fe = f(e); if (fe < fr) { S[n] = e; F[n] = fe; } else { S[n] = r; F[n] = fr; } }
      else if (fr < F[n - 1]) { S[n] = r; F[n] = fr; }
      else { const c = pt(0.5), fc = f(c); if (fc < F[n]) { S[n] = c; F[n] = fc; } else { for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, j) => S[0][j] + 0.5 * (v - S[0][j])); F[i] = f(S[i]); } } }
    }
    const i = F.indexOf(Math.min(...F)); return S[i];
  }
  // opciones.cFijo: número para fijar el piso c (si los datos no lo identifican); opciones.rejilla: puntos por eje
  function ajustar(puntos, opciones = {}) {
    const P = puntos.filter(p => p.D > 0 && Number.isFinite(p.wer)), n = P.length, fijo = Number.isFinite(opciones.cFijo);
    const minimo = fijo ? 2 : 3;
    if (n < minimo) return { ok: false, motivo: `Hacen falta al menos ${minimo} puntos${fijo ? '' : ' (o fijar el piso c)'}`, n };
    const wmin = Math.min(...P.map(p => p.wer)), cMax = Math.max(0, wmin - 1e-6), g = opciones.rejilla || 80;
    const cOk = c => Math.min(cMax, Math.max(0, c)), aOk = a => Math.min(A_MAX_ALFA, Math.max(0.01, a));
    if (fijo && opciones.cFijo >= wmin) return { ok: false, motivo: `El piso fijado (${opciones.cFijo}) debe ser menor que el menor error de los datos (${wmin})`, n };
    let mejor = { s: Infinity };
    const cs = fijo ? [opciones.cFijo] : Array.from({ length: g }, (_, i) => cMax * i / (g - 1));
    for (const c of cs) for (let j = 0; j < g; j++) { const al = 0.01 + (A_MAX_ALFA - 0.01) * j / (g - 1), r = sse(P, c, al); if (r.s < mejor.s) mejor = { s: r.s, c, alfa: al }; }
    let c = mejor.c, alfa = mejor.alfa;
    if (fijo) { const x = nelderMead(v => sse(P, c, aOk(v[0])).s, [alfa], [0.05]); alfa = aOk(x[0]); }
    else { const x = nelderMead(v => sse(P, cOk(v[0]), aOk(v[1])).s, [c, alfa], [Math.max(0.1, cMax * 0.05), 0.05]); c = cOk(x[0]); alfa = aOk(x[1]); }
    const r = sse(P, c, alfa), Ds = P.map(p => p.D);
    return { ok: true, a: r.a, alfa, c, cFijo: fijo, rmse: Math.sqrt(r.s / n), n, Dmin: Math.min(...Ds), Dmax: Math.max(...Ds), wmin };
  }
  const predecir = (aj, D) => aj.c + aj.a * Math.pow(D, -aj.alfa);

  // Incertidumbre: bootstrap de residuos con semilla fija (el mismo resultado en cada carga), percentiles 5 y 95
  function bootstrap(puntos, aj, opciones = {}) {
    if (!aj.ok || aj.n < 4) return null;
    const B = opciones.B || 200; let s = (opciones.semilla || 13) >>> 0;
    const azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const res = puntos.map(p => p.wer - predecir(aj, p.D)), muestras = { a: [], alfa: [], c: [] };
    for (let b = 0; b < B; b++) {
      const P = puntos.map(p => ({ D: p.D, wer: Math.min(100, Math.max(0, predecir(aj, p.D) + res[Math.floor(azar() * res.length)])) }));
      const r = ajustar(P, { cFijo: aj.cFijo ? aj.c : undefined, rejilla: 30 });
      if (r.ok) { muestras.a.push(r.a); muestras.alfa.push(r.alfa); muestras.c.push(r.c); }
    }
    const pct = (v, q) => { const o = v.slice().sort((x, y) => x - y), i = (o.length - 1) * q, k = Math.floor(i); return o[k] + (o[Math.min(k + 1, o.length - 1)] - o[k]) * (i - k); };
    const r = {}; for (const k in muestras) r[k] = muestras[k].length ? [pct(muestras[k], 0.05), pct(muestras[k], 0.95)] : null;
    r.B = muestras.a.length; return r;
  }

  // Avisos para quien decide: cuándo el ajuste no alcanza para separar el piso del exponente
  function diagnostico(aj) {
    const av = [];
    if (!aj.ok) return av;
    if (aj.n < 5 && !aj.cFijo) av.push({ nivel: 'ambar', texto: `Solo ${aj.n} puntos para 3 parámetros: el piso c y el exponente α se confunden. Agrega horas o fija c.` });
    if (aj.Dmax / aj.Dmin < 10 && !aj.cFijo) av.push({ nivel: 'ambar', texto: 'Las horas cubren menos de una década (máx/mín < 10): el piso c se identifica mal.' });
    if (!aj.cFijo && aj.c < 0.05) av.push({ nivel: 'ambar', texto: 'El piso quedó en 0: en este rango los datos todavía no muestran saturación.' });
    if (!aj.cFijo && aj.wmin - aj.c < 0.5) av.push({ nivel: 'ambar', texto: 'El piso casi toca el menor error medido: faltan horas para verlo bien.' });
    if (aj.alfa > A_MAX_ALFA - 0.01 || aj.alfa < 0.02) av.push({ nivel: 'rojo', texto: 'El exponente quedó en el borde del rango: revisa los datos.' });
    if (aj.Dmax < 3 || aj.Dmin > 120) av.push({ nivel: 'ambar', texto: 'Los datos quedan fuera de 3 a 120 h, el rango del simulador: ahí el simulador extrapola.' });
    return av;
  }

  /* ---------- Versión calibrada: v1 con los a, α y c del experimento (y κ, que depende de ellos) ---------- */
  function registrarCalibrada(exp, aj, idBase = 'v1') {
    const base = T.REGISTRY[idBase]; if (!base) throw new Error(`No existe la versión base ${idBase}`);
    const params = {}; for (const k in base.params) params[k] = Object.assign({}, base.params[k]);
    const rango = `${aj.n} puntos, de ${+aj.Dmin.toFixed(2)} a ${+aj.Dmax.toFixed(2)} h`;
    const poner = (k, v, fuente) => { params[k].valor = v; params[k].min = 0.8 * v; params[k].max = 1.2 * v; params[k].fuente = fuente; };
    poner('a', aj.a, `Ajuste a «${exp.nombre}» (${rango})`);
    poner('alfa', aj.alfa, `Ajuste a «${exp.nombre}»`);
    poner('c', aj.c, aj.cFijo ? 'Fijado por quien usa la Lente' : `Ajuste a «${exp.nombre}»`);
    const conKappa = 'kappa' in params;   // v0 y v1 tienen κ, que depende de a, α y c; v2 no lo tiene y conserva su γ
    if (conKappa) poner('kappa', T.calibrarKappa(T.valores(params)), 'Recalibrado con la misma reducción del 20,5 % de Bartelds et al. (2023), con los a, α y c de este experimento');
    const id = 'exp-' + exp.clave;
    return T.register(Object.assign({}, base, {
      id, params, calibrada: true, base: idBase, experimento: exp.nombre, fecha: new Date().toISOString().slice(0, 10),
      nombre: `${idBase} con los datos de «${exp.nombre}»`, corto: `${idBase} · ${exp.nombre}`,
      supuestos: base.supuestos.concat(['Los datos cargados son del mismo tipo de reconocedor y miden el WER igual que el conjunto de validación', conKappa ? 'κ conserva la reducción del 20,5 % del gronings con los nuevos a, α y c' : 'γ, medido en el gronings, vale también para este reconocedor']),
      cambios: `No cambia ninguna ecuación de ${idBase}: usa a, α y c ajustados a «${exp.nombre}» (${rango})${conKappa ? ' y recalibra κ' : ' y conserva γ'}.`,
      fuente: `Datos cargados en la Lente: ${exp.cita || 'experimento propio'}`
    }));
  }
  function quitarVersion(id) { if (T.REGISTRY[id] && T.REGISTRY[id].calibrada) delete T.REGISTRY[id]; }

  /* ---------- Ejemplos publicados (los mismos puntos de los ajustes de MATLAB del Cerebro) ---------- */
  // El náhuatl es el experimento con el que se calibró TURPIAL: su ajuste debe dar los a, α y c del registro
  const EJEMPLOS = [
    { clave: 'nahuatl', nombre: 'Náhuatl de Puebla', cita: 'Shi et al. (2021), tabla 7, p. 6 · E2E-Conformer, prueba', calibracion: true, puntos: [[10, 43.3], [20, 33.3], [50, 24.9], [120, 21.7]] },
    { clave: 'mixteco', nombre: 'Mixteco de Yoloxóchitl', cita: 'Shi et al. (2021), tabla 5, p. 6 · E2E-Conformer, prueba', puntos: [[10, 39.2], [20, 26.2], [50, 18.0], [92.46, 16.1]] },
    { clave: 'gronings', nombre: 'Gronings', cita: 'Bartelds et al. (2023), figura 3, p. 6 · XLS-R 317 M sin modelo de lenguaje, prueba', puntos: [[0.4, 33.2], [0.8, 25.2], [1.6, 20.2], [3.2, 15.5]] }
  ];
  // Clave corta y estable para el id de la versión (sin espacios ni tildes)
  const clave = nombre => (String(nombre).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'exp').slice(0, 24);

  T.M10 = { leerTabla, ajustar, predecir, bootstrap, diagnostico, registrarCalibrada, quitarVersion, EJEMPLOS, clave, A_MAX_ALFA };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M10;
})(typeof globalThis !== 'undefined' ? globalThis : this);

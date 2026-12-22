/* Exploración del 21-dic-2026: cuatro formas para las horas efectivas del lazo, calibradas con los experimentos de una
   ronda de Bartelds et al. (2023) y evaluadas en las rondas 2 y 3, que no entran en la calibración. De aquí salió v2 (F4).
   F0 aditiva (la de v1) · F1 saturación · F2 ponderada por la calidad del maestro · F4 potencia: De = D·(1 + U/D)^γ.
   Se conserva para que la comparación del preregistro (sección 5.2) se pueda repetir. Uso: node scripts/exploracion_formas_v2.js */
const path = require('path'), raiz = path.join(__dirname, '..'); const T = require(path.join(raiz, 'tests', 'cargar'))(); require(path.join(raiz, 'p3_dashboard', 'modules', 'm10_experimentos.js'));
const fit = pts => { const r = T.M10.ajustar(pts.map(([D, wer]) => ({ D, wer }))); return [r.a, r.alfa, r.c]; };
const DB = [0.4, 0.8, 1.6, 3.2], DS = [0.4, 0.8, 1.6], US = [2.8, 2.4, 1.6];
const mk = (base, st, it) => ({ p: fit(DB.map((d, i) => [d, base[i]])), base, st, it });
const TEST = { gronings: mk([33.2, 25.2, 20.2, 15.5], [28.6, 23.0, 18.3], [28.1, 26.4]), frison: mk([45.7, 38.2, 30.7, 26.1], [42.8, 35.2, 28.9]), besemah: mk([51.7, 42.3, 35.9, 31.6], [47.1, 39.8, 35.9]), nasal: mk([59.1, 50.9, 45.3, 41.3], [55.2, 48.5, 43.7]) };
const DEV = { gronings: mk([30.5, 24.4, 19.5, 15.6], [27.3, 21.6, 17.8], [27.7, 25.7]), frison: mk([45.5, 37.8, 30.5, 26.3], [42.3, 35.3, 29.4]), besemah: mk([49.0, 40.2, 34.0, 30.1], [44.2, 37.1, 33.9]), nasal: mk([55.5, 48.0, 42.4, 38.4], [51.7, 46.3, 40.7]) };
const OOD = { gronings: { p: fit(DB.map((d, i) => [d, [43.1, 34.8, 31.7, 27.1][i]])), base: [43.1], st: [38.3], it: [37.5, 36.2] } };
console.log('ajustes test', Object.fromEntries(Object.entries(TEST).map(([k, v]) => [k, v.p.map(x => +x.toFixed(3))])));
// formas: th = parámetros
const FORMAS = {
  F0: { n: 2, De: (D, U, q, th) => D + th[0] * U, k: th => th[1] },
  F1: { n: 3, De: (D, U, q, th) => D + th[0] * U * (th[2] * D) / (th[2] * D + U), k: th => th[1] },           // saturación: el fondo aporta a lo sumo φ·m·D
  F2: { n: 3, De: (D, U, q, th) => D + th[0] * Math.pow(Math.max(0, 1 - q / 100), th[2]) * U, k: th => th[1] }, // calidad: vale menos cuanto peor el maestro
  F4: { n: 3, De: (D, U, q, th) => D * Math.pow(1 + U / D, th[0] * (1)) * 1 + 0 * th[2], k: th => th[1] },      // potencia: De = D(1+U/D)^γ
};
const ronda = (f, D, U, q, p, th) => { const De = f.De(D, U, q, th), rho = Math.max(0, (De - D) / De); return p[2] + f.k(th) * rho * q + p[0] * Math.pow(De, -p[1]); };
const res1 = (f, S, th) => Object.values(S).flatMap(l => l.st.map((y, i) => ronda(f, DS[i], US[i], l.base[i], l.p, th) - y));
function iter(f, l, th) { const e1 = ronda(f, 0.4, 2.8, l.base[0], l.p, th); const q2 = (2.8 * l.base[0] + 2.8 * e1) / 5.6, e2 = ronda(f, 0.4, 5.6, q2, l.p, th); const q3 = (2.8 * l.base[0] + 2.8 * e1 + 5.6 * e2) / 11.2, e3 = ronda(f, 0.4, 11.2, q3, l.p, th); return [e1, e2, e3]; }
// Nelder–Mead simple con reinicios
function nm(fn, x0) { let n = x0.length, s = [x0, ...x0.map((_, i) => x0.map((v, j) => j === i ? v * 1.3 + 0.05 : v))].map(x => ({ x, f: fn(x) }));
  for (let it = 0; it < 4000; it++) { s.sort((a, b) => a.f - b.f); const c = s[0].x.map((_, j) => s.slice(0, n).reduce((t, v) => t + v.x[j], 0) / n), w = s[n];
    const pt = t => c.map((v, j) => v + t * (w.x[j] - v)); let r = pt(-1), fr = fn(r);
    if (fr < s[0].f) { const e = pt(-2), fe = fn(e); s[n] = fe < fr ? { x: e, f: fe } : { x: r, f: fr }; }
    else if (fr < s[n - 1].f) s[n] = { x: r, f: fr };
    else { const k = pt(0.5), fk = fn(k); if (fk < w.f) s[n] = { x: k, f: fk }; else s = s.map((v, i) => i ? { x: v.x.map((u, j) => s[0].x[j] + 0.5 * (u - s[0].x[j])), f: 0 } : v).map((v, i) => i ? { x: v.x, f: fn(v.x) } : v); } }
  s.sort((a, b) => a.f - b.f); return s[0]; }
const mae = a => a.reduce((s, x) => s + Math.abs(x), 0) / a.length, mx = a => Math.max(...a.map(Math.abs)), f2 = a => a.map(x => x.toFixed(2)).join(' ');
for (const [nom, f] of Object.entries(FORMAS)) for (const [calNom, cal] of [['solo gronings (3)', { g: TEST.gronings }], ['4 lenguas (12)', TEST]]) {
  let best = null; for (const x0 of [[0.2, 0.2, 5], [0.6, 0.4, 2], [1, 0.1, 10], [0.1, 0.5, 20], [2, 0.3, 1]]) { const pen = th => th.some(v => v < 0) || th[1] > 1.5 ? 1e9 : res1(f, cal, th).reduce((s, x) => s + x * x, 0); const b = nm(pen, x0.slice(0, f.n)); if (!best || b.f < best.f) best = b; }
  const th = best.x, r = res1(f, TEST, th), rd = res1(f, DEV, th), it = iter(f, TEST.gronings, th), itd = iter(f, DEV.gronings, th), ito = iter(f, OOD.gronings, th);
  console.log(`\n${nom} calibrado con ${calNom}: θ = [${th.map(x => x.toFixed(3)).join(', ')}]`);
  console.log('  1 ronda test : MAE', mae(r).toFixed(2), 'máx', mx(r).toFixed(2), '| otras 3 lenguas MAE', mae(r.slice(3)).toFixed(2), '| dev MAE', mae(rd).toFixed(2));
  console.log('  rondas test  :', f2(it), 'obs 28.6 28.1 26.4 → err r2 r3', f2([it[1] - 28.1, it[2] - 26.4]), 'MAE', mae([it[1] - 28.1, it[2] - 26.4]).toFixed(2));
  console.log('  rondas dev   :', f2(itd), 'obs 27.3 27.7 25.7 → MAE r2 r3', mae([itd[1] - 27.7, itd[2] - 25.7]).toFixed(2));
  console.log('  rondas OOD   :', f2(ito), 'obs 38.3 37.5 36.2 → MAE r2 r3', mae([ito[1] - 37.5, ito[2] - 36.2]).toFixed(2));
}

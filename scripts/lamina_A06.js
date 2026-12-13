#!/usr/bin/env node
/* Atlas TURPIAL · lámina A06 · v1 frente a v0: folds con histéresis y su verificación ×2.
 * Escribe p2_atlas/laminas/A06_folds_v0_v1.svg. Uso: node scripts/lamina_A06.js */
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const T = require(path.join(raiz, 'tests', 'cargar.js'))();
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const q = T.controles(), W = 1200, H = 640, m = { l: 96, r: 40, t: 118, b: 96 }, Dmin = 6, Dmax = 20;
const X = D => m.l + Math.log(D / Dmin) / Math.log(Dmax / Dmin) * (W - m.l - m.r), Y = e => H - m.b - (e - 30) / 25 * (H - m.t - m.b);
const f = (x, d) => x.toFixed(d).replace('.', ',');
const COL = { v0: '#1B1917', v1: '#2A7DB8' }, COLV = { v0: '#7A5600', v1: '#7C6BB0' };
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Plus Jakarta Sans, Helvetica, Arial, sans-serif"><rect width="${W}" height="${H}" fill="#FFFDF5"/><defs><clipPath id="marco"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath></defs>
<text x="${m.l}" y="40" font-size="26" font-weight="700" fill="#1B1917">Atlas TURPIAL · A06 · folds de v0 y v1 verificados ×2</text>`;
const ver = { v0: M7.verificacionX2('v0', q), v1: M7.verificacionX2('v1', q) };
s += `<text x="${m.l}" y="68" font-size="16" fill="#5C5750">Silla-nodo con histéresis del despegue (codim 1, suave) en D · θ = 37 %, v0 con s = 1 pp y v1 con s(e) = √(e(100 − e)/N), N = 1000 palabras.</text>
<text x="${m.l}" y="92" font-size="16" fill="#5C5750">Líneas verticales: folds analíticos (F = e, F′ = 1). Frente al barrido numérico, error máximo v0 ${f(100 * ver.v0.err_max, 3)} % y v1 ${f(100 * ver.v1.err_max, 3)} %.</text>`;
for (const e of [30, 35, 40, 45, 50, 55]) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(e)}" y2="${Y(e)}" stroke="#15181C" stroke-opacity=".09"/><text x="${m.l - 12}" y="${Y(e) + 5}" font-size="15" text-anchor="end" fill="#5C5750">${e}</text>`;
for (const D of [6, 8, 10, 12, 15, 20]) s += `<line x1="${X(D)}" x2="${X(D)}" y1="${m.t}" y2="${H - m.b}" stroke="#15181C" stroke-opacity=".09"/><text x="${X(D)}" y="${H - m.b + 26}" font-size="15" text-anchor="middle" fill="#5C5750">${D}</text>`;
for (const id of ['v0', 'v1']) {
  const fo = T.foldsAnaliticos(id, q);
  s += `<rect x="${X(fo[0].D)}" y="${m.t}" width="${X(fo[1].D) - X(fo[0].D)}" height="${H - m.t - m.b}" fill="${COL[id]}" fill-opacity=".06"/>`;
  fo.forEach((p, k) => { s += `<line x1="${X(p.D)}" x2="${X(p.D)}" y1="${m.t}" y2="${H - m.b}" stroke="${COL[id]}" stroke-width="2" stroke-dasharray="${id === 'v0' ? '0' : '7 5'}"/><circle cx="${X(p.D)}" cy="${Y(p.e)}" r="7" fill="${COL[id]}" stroke="#FFFDF5" stroke-width="2"/>`; });
  s += `<text x="${X(fo[1].D) + 8}" y="${id === 'v0' ? m.t + 22 : m.t + 46}" font-size="15" font-weight="700" fill="${COL[id]}">${id}: ${f(fo[0].D, 3)} h y ${f(fo[1].D, 3)} h</text>`;
  const b = T.barrido(id, q, Dmin, Dmax, 400, 1500, 1);
  const d = (r) => b.D.map((D, j) => (j ? 'L' : 'M') + X(D).toFixed(1) + ' ' + Y(r[j][0]).toFixed(1)).join('');
  s += `<g clip-path="url(#marco)"><path d="${d(b.ida)}" fill="none" stroke="${COL[id]}" stroke-width="3.2"/><path d="${d(b.vuelta)}" fill="none" stroke="${COLV[id]}" stroke-width="3.2" stroke-dasharray="9 6"/></g>`;
}
const ley = [['v0, ida', COL.v0, '0'], ['v0, vuelta', COLV.v0, '9 6'], ['v1, ida', COL.v1, '0'], ['v1, vuelta', COLV.v1, '9 6']];
ley.forEach(([t, c, da], k) => { const x = W - m.r - 200, y = m.t + 110 + k * 26; s += `<line x1="${x}" x2="${x + 34}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="3.2" stroke-dasharray="${da}"/><text x="${x + 44}" y="${y + 5}" font-size="15" fill="#1B1917">${t}</text>`; });
s += `<text x="${(m.l + W - m.r) / 2}" y="${H - 44}" font-size="17" font-weight="600" text-anchor="middle" fill="#1B1917">D · horas transcritas por personas (escala logarítmica)</text>
<text x="30" y="${(m.t + H - m.b) / 2}" font-size="17" font-weight="600" text-anchor="middle" fill="#1B1917" transform="rotate(-90 30 ${(m.t + H - m.b) / 2})">WER al que llega el lazo (%)</text>
<text x="${m.l}" y="${H - 14}" font-size="14" fill="#5C5750">Lectura: con la validación de 1000 palabras la zona biestable se angosta de ${f(T.foldsAnaliticos('v0', q)[1].D - T.foldsAnaliticos('v0', q)[0].D, 2)} h a ${f(T.foldsAnaliticos('v1', q)[1].D - T.foldsAnaliticos('v1', q)[0].D, 2)} h y el despegue llega antes.</text>
<text x="${W - m.r}" y="${H - 14}" font-size="13" text-anchor="end" fill="#5C5750">TURPIAL · scripts/lamina_A06.js</text></svg>`;
fs.writeFileSync(path.join(raiz, 'p2_atlas', 'laminas', 'A06_folds_v0_v1.svg'), s);
console.log('A06 lista · error v0', (100 * ver.v0.err_max).toFixed(3), '% · v1', (100 * ver.v1.err_max).toFixed(3), '%');

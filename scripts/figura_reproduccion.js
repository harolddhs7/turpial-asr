#!/usr/bin/env node
/* Figura del test de reproducción de lit-Gu2023: ec. (7) con los parámetros publicados frente a la
 * figura 3(a) digitalizada. Escribe p3_dashboard/literatura/reproduccion_fig.svg (colores del Design System).
 * Uso: node scripts/figura_reproduccion.js */
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const T = require(path.join(raiz, 'tests', 'cargar.js'))();
require(path.join(raiz, 'p3_dashboard', 'modules', 'm6_literatura.js'));
const lit = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'literatura', 'gu2023.json'), 'utf8'));
const mv = T.REGISTRY['lit-Gu2023'], p = T.defaults('lit-Gu2023'), rep = T.M6.reproducir('lit-Gu2023', lit);
const W = 900, H = 540, m = { l: 96, r: 40, t: 100, b: 92 };
const X = D => m.l + (Math.log10(D) - 2) / 3 * (W - m.l - m.r), Y = v => H - m.b - (v - 0.86) / 0.10 * (H - m.t - m.b);
const f = (x, d) => x.toFixed(d).replace('.', ',');
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Plus Jakarta Sans, Helvetica, Arial, sans-serif">
<rect width="${W}" height="${H}" fill="#FFFDF5"/>
<text x="${m.l}" y="34" font-size="22" font-weight="700" fill="#1B1917">Test de reproducción · lit-Gu2023</text>
<text x="${m.l}" y="58" font-size="14.5" fill="#5C5750">Ec. (7) de Gu et al. (2023) con los parámetros publicados, D_C = 8,82 h y α_D = 0,0146,</text>
<text x="${m.l}" y="78" font-size="14.5" fill="#5C5750">frente a la figura 3(a), p. 473, digitalizada desde el PDF. Error relativo máximo ${f(100 * rep.err_max, 3)} % (tolerancia 0,1 %).</text>`;
for (const v of [0.86, 0.88, 0.90, 0.92, 0.94, 0.96]) s += `<line x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="#15181C" stroke-opacity=".09"/><text x="${m.l - 12}" y="${Y(v) + 5}" font-size="15" text-anchor="end" fill="#5C5750">${f(v, 2)}</text>`;
for (const k of [2, 3, 4, 5]) s += `<line x1="${X(10 ** k)}" x2="${X(10 ** k)}" y1="${m.t}" y2="${H - m.b}" stroke="#15181C" stroke-opacity=".09"/><text x="${X(10 ** k)}" y="${H - m.b + 26}" font-size="15" text-anchor="middle" fill="#5C5750">10${'⁰¹²³⁴⁵'[k]}</text>`;
let d = ''; for (let i = 0; i <= 120; i++) { const D = 100 * 1000 ** (i / 120); d += (i ? 'L' : 'M') + X(D).toFixed(1) + ' ' + Y(mv.normalizado(D, p)).toFixed(1); }
s += `<path d="${d}" fill="none" stroke="#1B1917" stroke-width="3"/>`;
for (const q of lit.puntos) s += `<circle cx="${X(q.D)}" cy="${Y(q.wer_norm)}" r="8" fill="#2A7DB8" stroke="#FFFDF5" stroke-width="2.5"/>`;
s += `<text x="${(m.l + W - m.r) / 2}" y="${H - 34}" font-size="16" font-weight="600" text-anchor="middle" fill="#1B1917">D · horas de entrenamiento con anotación humana (escala logarítmica)</text>
<text x="26" y="${(m.t + H - m.b) / 2}" font-size="16" font-weight="600" text-anchor="middle" fill="#1B1917" transform="rotate(-90 26 ${(m.t + H - m.b) / 2})">WER normalizado</text>
<line x1="${W - 330}" x2="${W - 300}" y1="${m.t + 20}" y2="${m.t + 20}" stroke="#1B1917" stroke-width="3"/><text x="${W - 292}" y="${m.t + 25}" font-size="14" fill="#1B1917">ec. (7), parámetros publicados</text>
<circle cx="${W - 315}" cy="${m.t + 46}" r="7" fill="#2A7DB8"/><text x="${W - 292}" y="${m.t + 51}" font-size="14" fill="#1B1917">figura 3(a), digitalizada</text>
<text x="${W - m.r}" y="${H - 10}" font-size="12" text-anchor="end" fill="#5C5750">TURPIAL · Lente TURPIAL M6 · scripts/figura_reproduccion.js</text></svg>`;
const out = path.join(raiz, 'p3_dashboard', 'literatura', 'reproduccion_fig.svg');
fs.writeFileSync(out, s); console.log('figura:', path.relative(raiz, out), '· error máximo', (100 * rep.err_max).toFixed(3), '%');

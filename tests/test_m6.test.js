// P3.3 · Contraste con la literatura (I3): versión externa con cita completa y test de reproducción
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const cargar = require('./cargar'), T = cargar(), { raiz } = cargar;
const M6 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm6_literatura.js'));
const lit = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'literatura', 'gu2023.json'), 'utf8'));

test('hay al menos una versión externa lit-AutorAño en el registro', () => {
  assert.ok(M6.externas().includes('lit-Gu2023'));
});

test('test de reproducción: la ec. (7) reproduce la figura 3(a) de Gu et al. (2023) con error menor que 0,1 %', () => {
  const r = M6.reproducir('lit-Gu2023', lit);
  assert.equal(r.filas.length, 6);
  assert.ok(r.pasa, `error relativo máximo ${(100 * r.err_max).toFixed(3)} %`);
});

test('los parámetros publicados no se recalibraron (D_C = 8,82, α_D = 0,0146, oráculo = 0,34)', () => {
  const p = T.defaults('lit-Gu2023');
  assert.equal(p.DC, 8.82); assert.equal(p.aD, 0.0146); assert.equal(p.oraculo, 0.34);
  assert.ok(/SUPUESTO/.test(T.REGISTRY['lit-Gu2023'].params.W1P.fuente), 'el anclaje WER_1P debe declararse como supuesto');
});

test('la cita es la misma en M6, referencia.bib y CITATION.cff (mismo DOI)', () => {
  const mv = T.REGISTRY['lit-Gu2023'], doi = mv.doi;
  assert.ok(mv.cita.includes('https://doi.org/' + doi));
  assert.ok(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'literatura', 'referencia.bib'), 'utf8').includes(`doi       = {${doi}}`));
  assert.ok(fs.readFileSync(path.join(raiz, 'CITATION.cff'), 'utf8').includes(`doi: "${doi}"`));
});

test('tabla de equivalencias y frase de régimen completas', () => {
  assert.ok(lit.equivalencias.length >= 5 && lit.equivalencias.every(f => f.length === 5 && f.every(c => c.length > 0)));
  assert.ok(lit.regimen.length > 80);
});

test('datos.js está al día con literatura/gu2023.json', () => {
  const s = fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', 'datos.js'), 'utf8');
  assert.deepEqual(JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)).literatura.gu2023, lit);
});

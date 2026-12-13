// P3.5 · Roadmap TRL (I5): nivel actual con evidencia enlazada que existe y dos hitos completos
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { raiz } = require('./cargar');
const M8 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm8_trl.js'));
const trl = JSON.parse(fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', 'trl.json'), 'utf8'));

test('trl.json cumple las reglas del auditor: acumulativa, enlazada y con dos hitos completos', () => {
  assert.deepEqual(M8.validarTRL(trl, rel => fs.existsSync(path.join(raiz, rel))), []);
});

test('los seis niveles de la escala del curso están en trl.json', () => {
  assert.deepEqual(trl.niveles.map(n => n.trl), [1, 2, 3, 4, 5, 6]);
});

test('el validador detecta un enlace roto y un hito sin fecha (prueba del propio validador)', () => {
  const malo = JSON.parse(JSON.stringify(trl));
  malo.niveles[0].evidencia = [{ texto: 'no existe', enlace: 'no/existe.md' }];
  malo.hitos[0].fecha = 'pronto';
  const e = M8.validarTRL(malo, rel => fs.existsSync(path.join(raiz, rel)));
  assert.ok(e.some(x => x.includes('enlace roto')) && e.some(x => x.includes('fecha')));
});

test('datos.js está al día con trl.json', () => {
  const s = fs.readFileSync(path.join(raiz, 'p3_dashboard', 'data', 'datos.js'), 'utf8');
  assert.deepEqual(JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)).trl, trl);
});

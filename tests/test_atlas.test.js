// P2 · Atlas TURPIAL: cada lámina tiene ID, versión, script que la reproduce, valor crítico, verificación y lectura
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path');
const { raiz } = require('./cargar');
const dir = path.join(raiz, 'p2_atlas'), atlas = JSON.parse(fs.readFileSync(path.join(dir, 'atlas.json'), 'utf8'));

test('cada lámina del índice existe y tiene todos sus campos', () => {
  assert.ok(atlas.laminas.length >= 6);
  for (const l of atlas.laminas) {
    for (const k of ['id', 'archivo', 'version_modelo', 'script', 'fenomeno', 'tipo', 'parametro', 'valor_critico', 'verificacion', 'lectura']) assert.ok(String(l[k] || '').length > 0, `${l.id}: falta ${k}`);
    assert.ok(fs.existsSync(path.join(dir, l.archivo)), `${l.id}: no existe ${l.archivo}`);
    assert.ok(fs.existsSync(path.join(dir, l.script)), `${l.id}: no existe ${l.script}`);
  }
});

test('la verificación MATLAB del Atlas V0 registra solo pruebas que pasan', () => {
  const v = fs.readFileSync(path.join(dir, 'datos', 'MS26_E13_verificacion.txt'), 'utf8');
  assert.ok(!/FALLA/.test(v)); assert.ok((v.match(/PASA/g) || []).length >= 12);
});

// Carga el registro y todas las versiones en el mismo orden que la Lente
const path = require('path');
const raiz = path.join(__dirname, '..');
module.exports = function cargar() {
  const T = require(path.join(raiz, 'p1_modelo', 'registry.js'));
  const fs = require('fs');
  const dir = path.join(raiz, 'p1_modelo', 'models');
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js')).sort()) require(path.join(dir, f));
  return T;
};
module.exports.raiz = raiz;

#!/usr/bin/env node
/* Empaqueta los JSON de p3_dashboard/data/ y p3_dashboard/literatura/ en p3_dashboard/data/datos.js.
 * Hace falta porque Chrome no deja leer archivos JSON cuando la Lente se abre con doble clic (file://).
 * Uso: node scripts/construir_datos.js   (después de editar identidad.json o trl.json) */
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..', 'p3_dashboard');
const leer = rel => { const r = path.join(dir, rel); return fs.existsSync(r) ? JSON.parse(fs.readFileSync(r, 'utf8')) : null; };
function construir() {
  const datos = { identidad: leer('data/identidad.json'), metricas: leer('data/metricas.json'), trl: leer('data/trl.json'), atlas: leer('../p2_atlas/atlas.json'),
    validacion: leer('data/validacion_trl4.json'), sensibilidad: leer('data/sensibilidad.json'), control: leer('data/control.json'), literatura: {} };
  const lit = path.join(dir, 'literatura');
  if (fs.existsSync(lit)) for (const f of fs.readdirSync(lit).filter(n => n.endsWith('.json')).sort())
    datos.literatura[f.replace(/\.json$/, '')] = JSON.parse(fs.readFileSync(path.join(lit, f), 'utf8'));
  const txt = '/* Generado por scripts/construir_datos.js a partir de data/*.json y literatura/*.json. No se edita a mano. */\n'
    + 'window.TURPIAL_DATOS = ' + JSON.stringify(datos, null, 1) + ';\n';
  fs.writeFileSync(path.join(dir, 'data', 'datos.js'), txt);
  return datos;
}
if (require.main === module) { const d = construir(); console.log('datos.js listo con:', Object.keys(d).filter(k => d[k] && (k !== 'literatura' || Object.keys(d[k]).length)).join(', ')); }
module.exports = { construir };

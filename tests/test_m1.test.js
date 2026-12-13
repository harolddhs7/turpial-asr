// P3.1 · Identidad y propósito (I1): la cabecera se lee de identidad.json
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
const { raiz } = require('./cargar');
const M1 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm1_identidad.js'));
const leerJSON = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const identidad = leerJSON(path.join(raiz, 'p3_dashboard', 'data', 'identidad.json'));
const leerBundle = dir => { const s = fs.readFileSync(path.join(dir, 'p3_dashboard', 'data', 'datos.js'), 'utf8'); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); };

test('identidad.json tiene todos los campos de la cabecera', () => {
  assert.deepEqual(M1.validarIdentidad(identidad), []);
});

test('datos.js está al día con identidad.json (si falla: node scripts/construir_datos.js)', () => {
  assert.deepEqual(leerBundle(raiz).identidad, identidad);
});

test('el HTML de la cabecera no trae el usuario, la decisión ni el propósito escritos a mano', () => {
  const html = fs.readFileSync(path.join(raiz, 'p3_dashboard', 'lente_turpial.html'), 'utf8');
  const cab = html.slice(html.indexOf('<header'), html.indexOf('</header>'));
  for (const k of ['usuario_corto', 'decision_corta', 'proposito', 'dashboard']) assert.ok(!cab.includes(identidad[k]), `«${k}» está escrito a mano en la cabecera`);
});

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
test('si cambia el nombre en identidad.json, cambia en pantalla sin tocar el código', { skip: !fs.existsSync(CHROME) && 'Chrome no está instalado' }, () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'turpial-m1-'));
  try {
    fs.cpSync(raiz, tmp, { recursive: true, filter: s => !/[\\/]\.git$/.test(s) });
    const f = path.join(tmp, 'p3_dashboard', 'data', 'identidad.json'), id = leerJSON(f);
    id.dashboard = 'Lente PRUEBA-M1'; fs.writeFileSync(f, JSON.stringify(id, null, 2));
    execFileSync(process.execPath, [path.join(tmp, 'scripts', 'construir_datos.js')]);
    const dom = execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom', 'file://' + path.join(tmp, 'p3_dashboard', 'lente_turpial.html')], { encoding: 'utf8', maxBuffer: 64e6, stdio: ['ignore', 'pipe', 'ignore'] });
    const cab = dom.slice(dom.indexOf('<header'), dom.indexOf('</header>'));
    assert.ok(cab.includes('Lente PRUEBA-M1'), 'el nombre nuevo no aparece en la cabecera');
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

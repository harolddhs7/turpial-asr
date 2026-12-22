#!/usr/bin/env node
/* Calcula las cuatro métricas del P3 (error, tiempo, robustez y utilidad) para cada versión del registro
 * y las guarda en p3_dashboard/data/metricas.json. Es el único que escribe ese archivo.
 * Uso: node scripts/calcular_metricas.js   (tarda menos de un minuto) */
const fs = require('fs'), path = require('path'), os = require('os'), { execSync } = require('child_process');
const raiz = path.join(__dirname, '..');
const T = require(path.join(raiz, 'tests', 'cargar.js'))();
require(path.join(raiz, 'p3_dashboard', 'modules', 'm6_literatura.js'));
const M7 = require(path.join(raiz, 'p3_dashboard', 'modules', 'm7_metricas.js'));
const lit = id => { const f = path.join(raiz, 'p3_dashboard', 'literatura', T.REGISTRY[id].reproduccion + '.json'); return JSON.parse(fs.readFileSync(f, 'utf8')); };
const sh = c => { try { return execSync(c, { encoding: 'utf8' }).trim(); } catch (e) { return '?'; } };
const equipo = `${sh('sysctl -n hw.model')} · ${sh('sysctl -n machdep.cpu.brand_string')} · ${Math.round(os.totalmem() / 2 ** 30)} GB · macOS ${sh('sw_vers -productVersion')} · Node ${process.version} (motor V8, el mismo de Chrome)`;

const q = T.controles();                       // punto de operación nominal: D = 10 h, θ = 37 %, s = 1 pp, N = 1000
const META = 35;                               // [SUPUESTO] meta de WER para la utilidad; se acuerda con la comunidad
const ENTREVISTA = path.join(raiz, 'p3_dashboard', 'data', 'entrevista_utilidad.json');
const ent = fs.existsSync(ENTREVISTA) ? JSON.parse(fs.readFileSync(ENTREVISTA, 'utf8')) : null;
const r2 = x => x === null ? null : Math.round(x * 100) / 100, r5 = x => x === null ? null : Math.round(x * 1e5) / 1e5;

// Decisiones de cada versión (unidad del caso: horas transcritas por personas)
const dec = {};
for (const id of T.opciones()) dec[id] = { D_encender: r2(M7.decisionEncender(id, q)), D_apagar: r2(M7.decisionApagar(id, q)), horas_meta: r2(M7.horasParaMeta(id, q, META)) };
const sinLazo = r2(M7.horasSinLazo(META));
const sens = {}; for (const W of [30, 35, 40]) { sens[W] = { sin_lazo: r2(M7.horasSinLazo(W)) }; for (const id of T.opciones()) sens[W][id] = r2(M7.horasParaMeta(id, q, W)); }

const versiones = {};
for (const id of T.opciones()) {
  const mv = T.REGISTRY[id], v = {};
  console.log('·', id);
  // Error
  if (mv.dfde) { const x = M7.verificacionX2(id, q); v.error = { valor: r5(x.err_max), umbral: M7.UMBRALES.error, def: x.tipo === 'umbrales' ? 'Error relativo de las horas de despegue y de apagado halladas iterando el mapa (1500 valores de D) frente a las analíticas (raíz de F(e) = e y bisección en D), el mayor de los dos' : 'Error relativo del fold numérico (salto del barrido de ida y vuelta, 1500 valores de D) frente al analítico (F = e y F′ = 1), el mayor de los dos folds', detalle: x.filas.map(f => ({ prueba: f.n, analitico_h: r5(f.a), numerico_h: r5(f.m), err_rel: r5(f.err) })), script: 'tests/test_verificacion_x2.test.js' }; }
  else if (mv.reproduccion) { const x = T.M6.reproducir(id, lit(id)); v.error = { valor: r5(x.err_max), umbral: M7.UMBRALES.error, def: 'Error relativo máximo del test de reproducción: ecuación publicada frente a la curva publicada', script: 'tests/test_m6.test.js' }; }
  else v.error = { valor: null, umbral: M7.UMBRALES.error, def: 'Sin referencia analítica ni publicada', script: null };
  // Tiempo
  const t = M7.tiempo(id, q, 20, id === 'v0' ? 'v1' : 'v0');
  v.tiempo = { t50_s: r5(t.t50_s), t95_s: r5(t.t95_s), n: 20, umbral_s: M7.UMBRALES.tiempo_s, def: 'Mediana y percentil 95 de 20 corridas del cálculo que la Lente hace al mover un control: régimen, dos series, barrido de 300 valores de D, comparación y tabla de versiones', script: 'scripts/calcular_metricas.js' };
  // Robustez
  const rb = M7.robustez(id, q);
  v.robustez = rb.R === null ? { R: null, N: 0, def: rb.motivo } : { R: r5(rb.R), N: rb.N, conclusion: rb.conclusion, familias: rb.familias, desviacion_numerica_rel: r5(rb.desviacion_numerica_rel), D_enc_lhs_h: { p5: r2(rb.D_enc_lhs.p5), p50: r2(rb.D_enc_lhs.p50), p95: r2(rb.D_enc_lhs.p95) }, histeresis_lhs: r5(rb.histeresis_lhs), sensibilidad: Object.fromEntries(Object.entries(rb.sensibilidad).map(([k, x]) => [k, { fallas: r2(x.fallas), pasan: r2(x.pasan) }])), umbral_verde: M7.UMBRALES.robustez_verde, umbral_ambar: M7.UMBRALES.robustez_ambar, def: 'Fracción de casos en que se sostiene la conclusión: 12 de artefactos numéricos (transitorio 800 y 1600 rondas, resolución 600 y 1200 valores de D, condición inicial con 0 y ±2 pp), 1 de barrido de ida y vuelta y 200 de parámetros ' + ['a', 'alfa', 'c', 'U', 'phi', 'kappa', 'gamma'].filter(k => k in mv.params).map(k => mv.params[k].simbolo).join(', ').replace(/, ([^,]*)$/, ' y $1') + ' con ±20 % por hipercubo latino (semilla 2026)', script: 'tests/test_robustez.test.js (R completo) y tests/test_artefactos.test.js (casos numéricos)' };
  // Utilidad
  const u = { decision: dec[id], meta_wer: META, meta_es_supuesto: true, unidad: 'horas transcritas por personas', def: 'Si la decisión recomendada cambia entre versiones o frente a no usar el lazo, y cuántas horas transcritas de más costaría equivocarse (arrepentimiento)', script: 'scripts/calcular_metricas.js' };
  if (mv.lazo) {
    u.frente_a_sin_lazo = { horas_sin_lazo: sinLazo, horas_con_version: dec[id].horas_meta, cambia_decision: dec[id].horas_meta !== null && Math.abs(sinLazo - dec[id].horas_meta) >= 1 ? 1 : 0, arrepentimiento_h: dec[id].horas_meta === null ? null : r2(sinLazo - dec[id].horas_meta) };
    const otra = id === 'v1' ? 'v0' : 'v1';
    u.frente_a_otra_version = { otra, D_encender_otra: dec[otra].D_encender, cambia_decision: Math.abs(dec[id].D_encender - dec[otra].D_encender) >= 0.5 ? 1 : 0, arrepentimiento_h: r2(Math.abs(dec[id].D_encender - dec[otra].D_encender)) };
    const ext = T.opciones().filter(x => T.REGISTRY[x].tipo === 'externa')[0];
    if (ext) u.frente_a_literatura = { lit: ext, horas_meta_lit: dec[ext].horas_meta, cambia_decision: dec[ext].horas_meta === dec[id].horas_meta ? 0 : 1, nota: `${ext} no llega a la meta dentro de 120 h y está fuera de su dominio por debajo de 300 h` };
  } else u.nota = 'Versión sin lazo: no recomienda cuándo encender el autoentrenamiento';
  u.confianza = ent && mv.lazo ? ent.confianza_media : null;   // la entrevista evalúa las decisiones con el lazo; lit no se usó para decidir
  u.confianza_simulada = ent && mv.lazo ? true : null;
  u.confianza_fuente = ent ? 'Entrevista simulada con IA (P-DB-12) en p3_dashboard/data/entrevista_utilidad.json; se verifica con la persona real' : 'Por calcular: falta la entrevista P-DB-12';
  u.tiempo_decidir_min = ent ? ent.tiempo_para_decidir_min : null;
  v.utilidad = u;
  v.semaforos = { error: M7.semaforo('error', v.error), tiempo: M7.semaforo('tiempo', v.tiempo), robustez: M7.semaforo('robustez', v.robustez), utilidad: M7.semaforo('utilidad', v.utilidad) };
  v.radar = M7.radar(v);
  versiones[id] = v;
}
const salida = { fecha: new Date().toISOString().slice(0, 10), equipo, script: 'scripts/calcular_metricas.js', punto_operacion: q, umbrales: M7.UMBRALES, meta_wer_supuesto: META, sensibilidad_meta: sens, versiones };
fs.writeFileSync(path.join(raiz, 'p3_dashboard', 'data', 'metricas.json'), JSON.stringify(salida, null, 1) + '\n');
require(path.join(raiz, 'scripts', 'construir_datos.js')).construir();
console.log('metricas.json listo ·', Object.entries(versiones).map(([k, v]) => `${k}: ${Object.values(v.semaforos).join('/')}`).join(' · '));

/* M1 · Cabecera de Identidad y Propósito (P3.1)
 * Todo lo que muestra sale de data/identidad.json, del registro, de data/trl.json y del resultado de las pruebas. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const CAMPOS = ['paquete', 'dashboard', 'modelo', 'release_tablero', 'usuario', 'usuario_corto', 'decision', 'decision_corta', 'decision_frase', 'proposito', 'respaldo', 'autor', 'sigla'];
  function validarIdentidad(id) { return CAMPOS.filter(k => !id || id[k] === undefined || String(id[k]).trim() === ''); }
  const lineaCabecera = id => `Para ${id.usuario_corto} · decide ${id.decision_corta}`;
  const fraseDecision = id => { const f = id.decision_frase; return `${f.quien} ${f.decide}, ${f.horizonte}, moviendo ${f.control} y mirando ${f.salida}. Si se equivoca, ${f.consecuencia}.`; };
  function pintarM1(doc, id, trl) {
    const $ = k => doc.getElementById(k);
    doc.title = `${id.dashboard} · ${id.paquete}`;
    $('m1Dashboard').textContent = id.dashboard;
    $('m1Linea').textContent = lineaCabecera(id);
    $('m1Proposito').textContent = id.proposito;
    $('m1Decision').textContent = fraseDecision(id);
    $('insTablero').textContent = `tablero v${id.release_tablero}`;
    const t = $('insTRL');
    if (trl && Number.isFinite(trl.actual)) { t.textContent = `TRL ${trl.actual}`; t.className = 'insignia'; t.title = 'Ver la evidencia en el Roadmap TRL (M8)'; }
    else { t.textContent = 'TRL por declarar'; t.className = 'insignia aviso'; t.title = 'trl.json todavía no existe'; }
    $('pieIdentidad').textContent = `${id.dashboard} · ${id.modelo} · tablero v${id.release_tablero} · ${id.autor} · ${id.institucion}`;
    $('pieRespaldo').textContent = id.respaldo;
  }
  T.M1 = { CAMPOS, validarIdentidad, lineaCabecera, fraseDecision, pintarM1 };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M1;
})(typeof globalThis !== 'undefined' ? globalThis : this);

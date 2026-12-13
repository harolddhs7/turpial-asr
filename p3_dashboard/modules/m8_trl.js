/* M8 · Roadmap TRL (P3.5): nivel actual con evidencia enlazada y los dos hitos siguientes.
 * Lee data/trl.json. validarTRL aplica las tres reglas del auditor: acumulativa, enlazada y con hitos completos. */
(function (raiz) {
  'use strict';
  const T = raiz.TURPIAL = raiz.TURPIAL || {};
  const ESCALA = [
    [1, 'Principios básicos', 'El fenómeno y la Pregunta Faro están formulados'],
    [2, 'Concepto formulado', 'Modelo Semilla con ecuaciones y supuestos'],
    [3, 'Prueba de concepto', 'Atlas verificado ×2 (analítico y numérico)'],
    [4, 'Validación en laboratorio', 'Contraste con literatura o datos sintéticos; métricas'],
    [5, 'Validación en entorno relevante', 'Datos reales del caso; calibración'],
    [6, 'Prototipo demostrado', 'Sombra digital: el tablero se alimenta con datos del caso']
  ];
  const CAMPOS_HITO = ['trl', 'entregable', 'criterio', 'fecha', 'riesgo', 'recurso'];
  const sinAncla = e => String(e).split('#')[0];
  // existe(ruta relativa al repositorio) → booleano; en Node se pasa fs.existsSync, en el navegador no se valida
  function validarTRL(trl, existe) {
    const err = [];
    if (!trl || !Number.isInteger(trl.actual)) return ['falta el TRL actual'];
    for (const n of trl.niveles || []) {
      if (n.trl <= trl.actual) {
        if (n.estado !== 'cumplido') err.push(`TRL ${n.trl} está por debajo del actual y no figura como cumplido`);
        if (!n.evidencia || !n.evidencia.length) err.push(`TRL ${n.trl} no enlaza evidencia`);
      }
      for (const ev of n.evidencia || []) if (existe && !existe(sinAncla(ev.enlace))) err.push(`enlace roto en TRL ${n.trl}: ${ev.enlace}`);
    }
    if (!trl.hitos || trl.hitos.length !== 2) err.push('debe haber exactamente dos hitos');
    for (const h of trl.hitos || []) {
      for (const k of CAMPOS_HITO) if (h[k] === undefined || String(h[k]).trim() === '') err.push(`hito TRL ${h.trl}: falta ${k}`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(h.fecha || '') || (trl.fecha && h.fecha <= trl.fecha)) err.push(`hito TRL ${h.trl}: fecha concreta y futura`);
      if (h.trl <= trl.actual) err.push(`hito TRL ${h.trl}: debe estar por encima del actual`);
    }
    return err;
  }
  T.M8 = { ESCALA, CAMPOS_HITO, validarTRL, sinAncla };
  if (typeof module !== 'undefined' && module.exports) module.exports = T.M8;
})(typeof globalThis !== 'undefined' ? globalThis : this);

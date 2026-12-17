/* Generado por scripts/construir_datos.js a partir de data/*.json y literatura/*.json. No se edita a mano. */
window.TURPIAL_DATOS = {
 "identidad": {
  "paquete": "TURPIAL",
  "significado_es": "Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas",
  "significado_en": "Threshold-gated Unlabeled Retraining with Pseudo-labels for Indigenous Audio Learning",
  "dashboard": "Lente TURPIAL",
  "modelo": "TURPIAL-Core",
  "release_tablero": "1.0.0-rc.3",
  "pregunta": "¿Cuántas horas transcribir a mano antes de encender el autoentrenamiento, y cuándo apagarlo?",
  "usuario": "El equipo de documentación lingüística y la comunidad ikun",
  "usuario_corto": "la comunidad ikun y su equipo de documentación",
  "decision": "Cuántas horas transcribir a mano antes de encender el autoentrenamiento y qué tan exigente hacer la compuerta de confianza",
  "decision_corta": "cuántas horas transcribir antes de encender el autoentrenamiento y qué compuerta usar",
  "decision_frase": {
   "quien": "El equipo de documentación lingüística, con la autoridad comunitaria ikun",
   "decide": "decide cuántas horas transcribir a mano antes de encender el autoentrenamiento y qué tan exigente hacer la compuerta",
   "horizonte": "en cada ronda de grabación y transcripción",
   "control": "las horas transcritas D y la compuerta θ (módulo M2)",
   "salida": "el WER al que llega el lazo y la lectura de régimen (módulos M3 y M4)",
   "consecuencia": "si enciende antes del despegue el lazo no ayuda; si deja la compuerta laxa con muchas horas el lazo contamina y el WER sube; si espera de más transcribe horas que el lazo podía ahorrar"
  },
  "proposito": "TURPIAL muestra desde cuántas horas transcritas el autoentrenamiento baja el error y desde cuántas lo sube. A diferencia de la ley de potencia, modela la compuerta. Lo sabremos cuando prediga la curva publicada por rondas.",
  "respaldo": "un paquete M&S 2026-II · PROTOPIA",
  "autor": "E13 · Harold Hernández",
  "institucion": "Maestría en Ingeniería, Universidad del Magdalena",
  "sigla": {
   "es": [
    [
     "T",
     "Transcripción",
     "con"
    ],
    [
     "U",
     "Umbral",
     "de"
    ],
    [
     "R",
     "Reentrenamiento",
     "por"
    ],
    [
     "P",
     "Pseudoetiquetas",
     "e"
    ],
    [
     "I",
     "Inferencia",
     "para el"
    ],
    [
     "A",
     "Autoentrenamiento",
     "en"
    ],
    [
     "L",
     "Lenguas",
     ""
    ]
   ],
   "en": [
    [
     "T",
     "Threshold-gated",
     ""
    ],
    [
     "U",
     "Unlabeled",
     ""
    ],
    [
     "R",
     "Retraining",
     "with"
    ],
    [
     "P",
     "Pseudo-labels",
     "for"
    ],
    [
     "I",
     "Indigenous",
     ""
    ],
    [
     "A",
     "Audio",
     ""
    ],
    [
     "L",
     "Learning",
     ""
    ]
   ]
  },
  "credito": {
   "cita": "Hernández Solórzano, H. D. (2026). TURPIAL: lazo de autoentrenamiento con compuerta de confianza para reconocimiento de voz en lenguas de tradición oral (versión de la release del tablero) [Software]. Universidad del Magdalena. https://doi.org/10.5281/zenodo.25343769",
   "licencia": "Código MIT. Textos, figuras y láminas CC BY 4.0. Tipografías SIL OFL 1.1",
   "doi": "10.5281/zenodo.25343769",
   "doi_plan": "Hecho el 17-dic-2026: DOI de concepto 10.5281/zenodo.25343769 (todas las versiones) y 10.5281/zenodo.25343770 para la versión 1.0.0-rc.3, archivadas en Zenodo desde el repositorio público turpial-asr.",
   "repositorio": "Público en https://github.com/harolddhs7/turpial-asr, con una etiqueta por release (v0.1.0 a v1.0.0-rc.3). La Lente en línea: https://harolddhs7.github.io/turpial-asr/",
   "soberania": "Solo datos publicados de otras lenguas y escenarios declarados. Ningún audio, transcripción ni dato personal de la comunidad ikun. Datos futuros solo con consentimiento libre, previo e informado y bajo los principios CARE",
   "uso_ia": "Para el P3 usé Claude (Claude Code, de Anthropic) como codirector técnico y Stitch (Google) para la ilustración del ave. Yo decidí el caso, el Modelo Semilla, el nombre TURPIAL y el pedido de 60 HMP. La IA propuso la versión v1, el modelo lit‑Gu2023, el criterio de despegue de 2 pp y los textos de P4, y yo los revisé y acepté. Delegué el código, las pruebas, los scripts de métricas y la digitalización de la figura de Gu et al. Lo delegado se verificó con las pruebas de npm test, con la reproducción de la figura publicada (error de 0,058 %), con cada DOI en Crossref y con los folds del Atlas en MATLAB. La entrevista de utilidad, la auditoría TRL, el Shark Capital y cuatro pruebas del tablero (uso, accesibilidad, rendimiento y aspecto) se hicieron con agentes de IA, y la entrevista se repetirá con personas reales.",
   "p4": [
    [
     "Resumen de ponencia (250 palabras) para AmericasNLP 2027",
     "p4_ciencia_abierta/ponencia.md"
    ],
    [
     "Plan de artículo IMRyD",
     "p4_ciencia_abierta/plan_articulo.md"
    ],
    [
     "Divulgación: El turpial que aprende a cantar solo",
     "p4_ciencia_abierta/divulgacion/post_el_turpial_que_aprende_solo.md"
    ],
    [
     "Datos y soberanía",
     "p4_ciencia_abierta/datos_y_soberania.md"
    ],
    [
     "Plan de repositorio y DOI",
     "p4_ciencia_abierta/plan_doi.md"
    ],
    [
     "Cómo citar (CITATION.cff)",
     "CITATION.cff"
    ],
    [
     "Licencias",
     "LICENSE"
    ]
   ]
  }
 },
 "metricas": {
  "fecha": "2026-12-13",
  "equipo": "Mac16,12 · Apple M4 · 16 GB · macOS 26.6.2 · Node v24.21.0 (motor V8, el mismo de Chrome)",
  "script": "scripts/calcular_metricas.js",
  "punto_operacion": {
   "D": 10,
   "theta": 37,
   "s": 1,
   "N": 1000
  },
  "umbrales": {
   "error": 0.01,
   "tiempo_s": 1,
   "robustez_verde": 0.9,
   "robustez_ambar": 0.7,
   "ayuda_pp": 2
  },
  "meta_wer_supuesto": 35,
  "sensibilidad_meta": {
   "30": {
    "sin_lazo": 26.71,
    "lit-Gu2023": null,
    "v0": 29.21,
    "v1": 29.21
   },
   "35": {
    "sin_lazo": 16.98,
    "lit-Gu2023": null,
    "v0": 11.9,
    "v1": 10.93
   },
   "40": {
    "sin_lazo": 12.09,
    "lit-Gu2023": null,
    "v0": 11.73,
    "v1": 10.92
   }
  },
  "versiones": {
   "lit-Gu2023": {
    "error": {
     "valor": 0.00058,
     "umbral": 0.01,
     "def": "Error relativo máximo del test de reproducción: ecuación publicada frente a la curva publicada",
     "script": "tests/test_m6.test.js"
    },
    "tiempo": {
     "t50_s": 0.00772,
     "t95_s": 0.00822,
     "n": 20,
     "umbral_s": 1,
     "def": "Mediana y percentil 95 de 20 corridas del cálculo que la Lente hace al mover un control: régimen, dos series, barrido de 300 valores de D, comparación y tabla de versiones",
     "script": "scripts/calcular_metricas.js"
    },
    "robustez": {
     "R": null,
     "N": 0,
     "def": "No aplica: versión sin lazo; la conclusión trata del lazo de autoentrenamiento"
    },
    "utilidad": {
     "decision": {
      "D_encender": null,
      "D_apagar": null,
      "horas_meta": null
     },
     "meta_wer": 35,
     "meta_es_supuesto": true,
     "unidad": "horas transcritas por personas",
     "def": "Si la decisión recomendada cambia entre versiones o frente a no usar el lazo, y cuántas horas transcritas de más costaría equivocarse (arrepentimiento)",
     "script": "scripts/calcular_metricas.js",
     "nota": "Versión sin lazo: no recomienda cuándo encender el autoentrenamiento",
     "confianza": null,
     "confianza_simulada": null,
     "confianza_fuente": "Entrevista simulada con IA (P-DB-12) en p3_dashboard/data/entrevista_utilidad.json; se verifica con la persona real",
     "tiempo_decidir_min": 30
    },
    "semaforos": {
     "error": "verde",
     "tiempo": "verde",
     "robustez": "ambar",
     "utilidad": "ambar"
    },
    "radar": {
     "error": 0.942,
     "tiempo": 0.99228,
     "robustez": null,
     "utilidad": null
    }
   },
   "v0": {
    "error": {
     "valor": 0.00046,
     "umbral": 0.01,
     "def": "Error relativo del fold numérico (salto del barrido de ida y vuelta, 1500 valores de D) frente al analítico (F = e y F′ = 1), el mayor de los dos folds",
     "detalle": [
      {
       "prueba": "Fold superior, v0",
       "analitico_h": 11.89394,
       "numerico_h": 11.89871,
       "err_rel": 0.0004
      },
      {
       "prueba": "Fold inferior, v0",
       "analitico_h": 9.12134,
       "numerico_h": 9.11716,
       "err_rel": 0.00046
      }
     ],
     "script": "tests/test_verificacion_x2.test.js"
    },
    "tiempo": {
     "t50_s": 0.01775,
     "t95_s": 0.01838,
     "n": 20,
     "umbral_s": 1,
     "def": "Mediana y percentil 95 de 20 corridas del cálculo que la Lente hace al mover un control: régimen, dos series, barrido de 300 valores de D, comparación y tabla de versiones",
     "script": "scripts/calcular_metricas.js"
    },
    "robustez": {
     "R": 0.69484,
     "N": 213,
     "conclusion": "Existe un umbral de horas, dentro de 3 a 120 h, a partir del cual el lazo de autoentrenamiento ayuda",
     "familias": {
      "numérico": {
       "ok": 12,
       "total": 12
      },
      "ida y vuelta": {
       "ok": 1,
       "total": 1
      },
      "parámetros ±20 %": {
       "ok": 135,
       "total": 200
      }
     },
     "desviacion_numerica_rel": 0.01337,
     "D_enc_lhs_h": {
      "p5": 6.53,
      "p50": 10.43,
      "p95": 17.95
     },
     "histeresis_lhs": 0.39,
     "sensibilidad": {
      "a": {
       "fallas": 0.52,
       "pasan": 0.49
      },
      "alfa": {
       "fallas": 0.31,
       "pasan": 0.59
      },
      "c": {
       "fallas": 0.68,
       "pasan": 0.41
      },
      "U": {
       "fallas": 0.43,
       "pasan": 0.53
      },
      "phi": {
       "fallas": 0.51,
       "pasan": 0.49
      },
      "kappa": {
       "fallas": 0.66,
       "pasan": 0.42
      }
     },
     "umbral_verde": 0.9,
     "umbral_ambar": 0.7,
     "def": "Fracción de casos en que se sostiene la conclusión: 12 de artefactos numéricos (transitorio 800 y 1600 rondas, resolución 600 y 1200 valores de D, condición inicial con 0 y ±2 pp), 1 de barrido de ida y vuelta y 200 de parámetros a, α, c, U, φ y κ con ±20 % por hipercubo latino (semilla 2026)",
     "script": "tests/test_robustez.test.js (R completo) y tests/test_artefactos.test.js (casos numéricos)"
    },
    "utilidad": {
     "decision": {
      "D_encender": 11.92,
      "D_apagar": 24.5,
      "horas_meta": 11.9
     },
     "meta_wer": 35,
     "meta_es_supuesto": true,
     "unidad": "horas transcritas por personas",
     "def": "Si la decisión recomendada cambia entre versiones o frente a no usar el lazo, y cuántas horas transcritas de más costaría equivocarse (arrepentimiento)",
     "script": "scripts/calcular_metricas.js",
     "frente_a_sin_lazo": {
      "horas_sin_lazo": 16.98,
      "horas_con_version": 11.9,
      "cambia_decision": 1,
      "arrepentimiento_h": 5.08
     },
     "frente_a_otra_version": {
      "otra": "v1",
      "D_encender_otra": 10.93,
      "cambia_decision": 1,
      "arrepentimiento_h": 0.99
     },
     "frente_a_literatura": {
      "lit": "lit-Gu2023",
      "horas_meta_lit": null,
      "cambia_decision": 1,
      "nota": "lit-Gu2023 no llega a la meta dentro de 120 h y está fuera de su dominio por debajo de 300 h"
     },
     "confianza": 3.7,
     "confianza_simulada": true,
     "confianza_fuente": "Entrevista simulada con IA (P-DB-12) en p3_dashboard/data/entrevista_utilidad.json; se verifica con la persona real",
     "tiempo_decidir_min": 30
    },
    "semaforos": {
     "error": "verde",
     "tiempo": "verde",
     "robustez": "rojo",
     "utilidad": "ambar"
    },
    "radar": {
     "error": 0.954,
     "tiempo": 0.98225,
     "robustez": 0.69484,
     "utilidad": null
    }
   },
   "v1": {
    "error": {
     "valor": 0.00022,
     "umbral": 0.01,
     "def": "Error relativo del fold numérico (salto del barrido de ida y vuelta, 1500 valores de D) frente al analítico (F = e y F′ = 1), el mayor de los dos folds",
     "detalle": [
      {
       "prueba": "Fold superior, v1",
       "analitico_h": 10.9169,
       "numerico_h": 10.91935,
       "err_rel": 0.00022
      },
      {
       "prueba": "Fold inferior, v1",
       "analitico_h": 9.91528,
       "numerico_h": 9.91358,
       "err_rel": 0.00017
      }
     ],
     "script": "tests/test_verificacion_x2.test.js"
    },
    "tiempo": {
     "t50_s": 0.01908,
     "t95_s": 0.01963,
     "n": 20,
     "umbral_s": 1,
     "def": "Mediana y percentil 95 de 20 corridas del cálculo que la Lente hace al mover un control: régimen, dos series, barrido de 300 valores de D, comparación y tabla de versiones",
     "script": "scripts/calcular_metricas.js"
    },
    "robustez": {
     "R": 0.69484,
     "N": 213,
     "conclusion": "Existe un umbral de horas, dentro de 3 a 120 h, a partir del cual el lazo de autoentrenamiento ayuda",
     "familias": {
      "numérico": {
       "ok": 12,
       "total": 12
      },
      "ida y vuelta": {
       "ok": 1,
       "total": 1
      },
      "parámetros ±20 %": {
       "ok": 135,
       "total": 200
      }
     },
     "desviacion_numerica_rel": 0.00108,
     "D_enc_lhs_h": {
      "p5": 5.77,
      "p50": 9.33,
      "p95": 17.08
     },
     "histeresis_lhs": 0.305,
     "sensibilidad": {
      "a": {
       "fallas": 0.51,
       "pasan": 0.49
      },
      "alfa": {
       "fallas": 0.3,
       "pasan": 0.6
      },
      "c": {
       "fallas": 0.69,
       "pasan": 0.41
      },
      "U": {
       "fallas": 0.42,
       "pasan": 0.54
      },
      "phi": {
       "fallas": 0.5,
       "pasan": 0.5
      },
      "kappa": {
       "fallas": 0.65,
       "pasan": 0.43
      }
     },
     "umbral_verde": 0.9,
     "umbral_ambar": 0.7,
     "def": "Fracción de casos en que se sostiene la conclusión: 12 de artefactos numéricos (transitorio 800 y 1600 rondas, resolución 600 y 1200 valores de D, condición inicial con 0 y ±2 pp), 1 de barrido de ida y vuelta y 200 de parámetros a, α, c, U, φ y κ con ±20 % por hipercubo latino (semilla 2026)",
     "script": "tests/test_robustez.test.js (R completo) y tests/test_artefactos.test.js (casos numéricos)"
    },
    "utilidad": {
     "decision": {
      "D_encender": 10.93,
      "D_apagar": 24.5,
      "horas_meta": 10.93
     },
     "meta_wer": 35,
     "meta_es_supuesto": true,
     "unidad": "horas transcritas por personas",
     "def": "Si la decisión recomendada cambia entre versiones o frente a no usar el lazo, y cuántas horas transcritas de más costaría equivocarse (arrepentimiento)",
     "script": "scripts/calcular_metricas.js",
     "frente_a_sin_lazo": {
      "horas_sin_lazo": 16.98,
      "horas_con_version": 10.93,
      "cambia_decision": 1,
      "arrepentimiento_h": 6.05
     },
     "frente_a_otra_version": {
      "otra": "v0",
      "D_encender_otra": 11.92,
      "cambia_decision": 1,
      "arrepentimiento_h": 0.99
     },
     "frente_a_literatura": {
      "lit": "lit-Gu2023",
      "horas_meta_lit": null,
      "cambia_decision": 1,
      "nota": "lit-Gu2023 no llega a la meta dentro de 120 h y está fuera de su dominio por debajo de 300 h"
     },
     "confianza": 3.7,
     "confianza_simulada": true,
     "confianza_fuente": "Entrevista simulada con IA (P-DB-12) en p3_dashboard/data/entrevista_utilidad.json; se verifica con la persona real",
     "tiempo_decidir_min": 30
    },
    "semaforos": {
     "error": "verde",
     "tiempo": "verde",
     "robustez": "rojo",
     "utilidad": "ambar"
    },
    "radar": {
     "error": 0.978,
     "tiempo": 0.98092,
     "robustez": 0.69484,
     "utilidad": null
    }
   }
  }
 },
 "trl": {
  "actual": 3,
  "fecha": "2026-12-13",
  "auditoria": "TRL 3: el Modelo Semilla y el Atlas verificado ×2 están completos y enlazados; TRL 4 queda parcial porque la robustez es R = 0,69 frente al umbral de 0,9, lit‑Gu2023 no tiene robustez ni utilidad calculadas y la dinámica del lazo no se ha contrastado con ninguna curva publicada de WER por ronda.",
  "niveles": [
   {
    "trl": 1,
    "nombre": "Principios básicos",
    "estado": "cumplido",
    "evidencia": [
     {
      "texto": "Pregunta Faro: cuántas horas transcribir a mano antes de encender el autoentrenamiento y desde cuántas empieza a dañar, para el equipo de documentación ikun",
      "enlace": "README.md"
     },
     {
      "texto": "Decisión en una frase (quién, horizonte, control, salida y consecuencia) y propósito de la Tarjeta IP",
      "enlace": "p3_dashboard/data/identidad.json"
     }
    ],
    "falta": "Nada."
   },
   {
    "trl": 2,
    "nombre": "Concepto formulado",
    "estado": "cumplido",
    "evidencia": [
     {
      "texto": "Ecuaciones del lazo y parámetros con valor, unidad, rango y fuente (M0)",
      "enlace": "p1_modelo/registry.js"
     },
     {
      "texto": "Modelo Semilla v0 (0.1.0) con ecuaciones y supuestos",
      "enlace": "p1_modelo/models/v0.js"
     },
     {
      "texto": "v1 (1.0.0): el ancho de la compuerta sale del error de medir el WER con N palabras, con su razón científica",
      "enlace": "p1_modelo/models/v1.js"
     },
     {
      "texto": "Nueve supuestos con su efecto si fallan, cómo se ponen a prueba y qué versión o hito los atiende",
      "enlace": "p1_modelo/supuestos.md"
     },
     {
      "texto": "Roadmap de v0 a v3 con la razón de cada versión",
      "enlace": "p1_modelo/roadmap.md"
     },
     {
      "texto": "Registro sano: ficha completa de cada versión y κ = 0,3699",
      "enlace": "tests/test_registro.test.js"
     }
    ],
    "falta": "Nada."
   },
   {
    "trl": 3,
    "nombre": "Prueba de concepto",
    "estado": "cumplido",
    "evidencia": [
     {
      "texto": "Índice del Atlas: láminas A01 a A06 con ID, versión, script, valor crítico, verificación y lectura",
      "enlace": "p2_atlas/atlas.json"
     },
     {
      "texto": "Verificación MATLAB del Atlas V0 (7‑dic‑2026): 14 pruebas que pasan; folds analíticos frente a numéricos con error de 0,10 % y 0,04 %",
      "enlace": "p2_atlas/datos/MS26_E13_verificacion.txt"
     },
     {
      "texto": "Segunda implementación: v0 en JavaScript reproduce los folds del Atlas MATLAB (9,121 h y 11,894 h)",
      "enlace": "tests/test_registro.test.js"
     },
     {
      "texto": "Folds analíticos frente a numéricos de v0 y v1: error de 0,046 % y 0,022 %, sin cambio con el doble de transitorio",
      "enlace": "tests/test_verificacion_x2.test.js"
     },
     {
      "texto": "Pruebas contra artefactos: transitorio, resolución, tres condiciones iniciales e ida y vuelta",
      "enlace": "tests/test_artefactos.test.js"
     },
     {
      "texto": "Lámina A06: folds de v0 y v1 verificados ×2",
      "enlace": "p2_atlas/laminas/A06_folds_v0_v1.png"
     }
    ],
    "falta": "Nada."
   },
   {
    "trl": 4,
    "nombre": "Validación en laboratorio",
    "estado": "parcial",
    "evidencia": [
     {
      "texto": "Versión externa lit‑Gu2023 (Gu et al., 2023, Interspeech, ec. 5 y 7, DOI 10.21437/Interspeech.2023-2128) con los parámetros publicados sin recalibrar",
      "enlace": "p1_modelo/models/lit_Gu2023.js"
     },
     {
      "texto": "Test de reproducción contra la figura 3(a) digitalizada (error máximo 0,058 %), tabla de equivalencias y régimen",
      "enlace": "p3_dashboard/literatura/equivalencias.md"
     },
     {
      "texto": "Prueba del contraste con la literatura",
      "enlace": "tests/test_m6.test.js"
     },
     {
      "texto": "Métricas por script: error y tiempo en verde; robustez R = 0,69 en rojo para v0 y v1; utilidad en ámbar; robustez y utilidad de lit‑Gu2023 en null",
      "enlace": "p3_dashboard/data/metricas.json"
     },
     {
      "texto": "Prueba de las métricas: el error y la decisión guardados coinciden con un nuevo cálculo",
      "enlace": "tests/test_m7.test.js"
     },
     {
      "texto": "Entrevista de utilidad simulada con IA, no con la persona real",
      "enlace": "p3_dashboard/data/entrevista_utilidad.json"
     },
     {
      "texto": "Prueba que recalcula R completo (213 casos, semilla 2026) y lo compara con metricas.json",
      "enlace": "tests/test_robustez.test.js"
     }
    ],
    "falta": "R ≥ 0,9 en v0 y v1: hoy es 0,69, porque pasan los 13 casos numéricos pero fallan 65 de 200 combinaciones de parámetros ±20 % (α bajo, c alto, κ alto). Robustez y utilidad calculadas para lit‑Gu2023, que hoy están en null. Contraste de la dinámica del lazo con una curva publicada de WER por ronda de autoentrenamiento, que supuestos.md (S2) asigna a este hito; el test de Gu solo prueba que la ley de Gu quedó bien implementada, y Gu no tiene lazo. κ calibrado con más de un dato (hoy uno solo, del gronings). La confianza de la utilidad sigue simulada."
   },
   {
    "trl": 5,
    "nombre": "Validación en entorno relevante",
    "estado": "pendiente",
    "evidencia": [],
    "falta": "Datos reales del ikun, usados solo con consentimiento libre, previo e informado de la comunidad: a, α y c ajustados con al menos cuatro tamaños de D que cubran un orden de magnitud de horas; κ con dos rondas reales, con y sin autoentrenamiento, sobre la misma validación; U con el inventario real de audio; error del WER por remuestreo de frases; una predicción registrada antes de correr la ronda y comparada con el WER medido. Hoy el paquete no tiene ningún dato del ikun."
   },
   {
    "trl": 6,
    "nombre": "Prototipo demostrado",
    "estado": "pendiente",
    "evidencia": [],
    "falta": "Sombra digital: la Lente se alimenta con el WER medido en cada ronda real del equipo de documentación, actualiza el estado y los parámetros y compara lo predicho con lo medido, sin publicar audios ni transcripciones. Requiere antes TRL 4 y TRL 5."
   }
  ],
  "hitos": [
   {
    "trl": 4,
    "entregable": "TURPIAL‑Core contrastado con una curva publicada de WER por ronda de autoentrenamiento: κ recalibrado con más de un punto y validado con rondas que no se usaron para calibrar; rangos de a, α, c, φ y κ tomados de datos publicados y escritos en supuestos.md antes de recalcular; metricas.json recalculado con las cuatro métricas para v0, v1 y lit‑Gu2023.",
    "criterio": "Lo comprueba el profesor en la due diligence con npm test en verde sobre el código etiquetado: (1) R ≥ 0,9 en v0 y v1 con la misma conclusión (desde un umbral entre 3 y 120 h el lazo baja el WER al menos 2 pp), sobre los rangos fijados antes del cálculo, informando también el R con ±20 %; (2) las cuatro métricas con valor numérico para v0, v1 y lit‑Gu2023, sin null; (3) TURPIAL predice al menos dos rondas que no se usaron para calibrar κ, de una curva publicada con tres rondas o más, con error absoluto medio de 2 pp o menos (la prueba test_robustez, que ya existe, debe seguir reproduciendo el R de metricas.json con diferencia menor que 0,001). Datos: solo publicados (Shi et al., 2021; Bartelds et al., 2023; la fuente de la curva por rondas) y U = 100 h como escenario sintético.",
    "fecha": "2026-12-22",
    "riesgo": "Que no exista una curva publicada de WER por ronda con tres rondas o más en régimen de pocos recursos, o que con rangos justificados R siga por debajo de 0,9, porque las fallas vienen de la calibración (α bajo, c alto, κ alto) y no de la numérica. El calendario aprieta: Paquete v1 el 17‑dic y Feria el 19‑dic.",
    "plan_b": "Si no hay una curva publicada útil, contrastar con datos sintéticos de una microsimulación por enunciado (cada enunciado con su propio WER y la compuerta aplicada uno a uno), escrita aparte del registro y con el mismo umbral de 2 pp; eso pone a prueba la aproximación de un solo estado, no los parámetros. Si R sigue por debajo de 0,9, no se declara TRL 4: el 22‑dic se presenta TRL 3 con el mapa de la región que falla y la conclusión condicionada a esa región, y el hito pasa a la tesis con fecha nueva.",
    "recurso": "10 HMP de los 60 que se piden en la Feria: un mentor en reconocimiento de voz que revise la curva elegida y los rangos antes de recalcular. Datos solo publicados; ningún dato del ikun."
   },
   {
    "trl": 5,
    "entregable": "TURPIAL‑Core calibrado con datos del ikun bajo control de la comunidad: a, α y c ajustados con cuatro tamaños de D que cubran un orden de magnitud de horas (por ejemplo 2, 4, 8 y 20 h); κ con dos rondas reales, con y sin autoentrenamiento, sobre la misma validación; U con el inventario real de audio; error del WER por remuestreo de frases; acuerdo de consentimiento y de uso de datos. Solo se publican WER agregados, nunca audios ni transcripciones.",
    "criterio": "Lo revisan el asesor del proyecto y la persona que designe el equipo de documentación de la comunidad: (1) consentimiento libre, previo e informado documentado antes de usar cualquier audio; (2) c + a·D^(−α) ajustada con tres tamaños de D predice el cuarto dentro de ±2 pp; (3) el WER de la ronda con autoentrenamiento, predicho y registrado antes de correrla, cae dentro de ±2 pp del medido; (4) R ≥ 0,9 recalculado con los intervalos de confianza de los parámetros calibrados en lugar de ±20 %. Datos: audio y transcripciones del ikun, guardados fuera del repositorio y bajo control de la comunidad.",
    "fecha": "2027-05-28",
    "riesgo": "La fecha es una propuesta y depende de la comunidad: supone que la autoridad comunitaria y el equipo de documentación otorgan el consentimiento a más tardar el 15‑mar‑2027, fecha propuesta por el estudiante y no fijada por la comunidad. El riesgo principal es que el consentimiento no llegue, llegue más tarde o llegue con condiciones que impidan entrenar fuera de su control; también, que no haya horas transcritas suficientes para cuatro tamaños que cubran un orden de magnitud.",
    "plan_b": "Si el consentimiento llega más tarde, el hito se corre las mismas semanas. Si solo se permite entrenar dentro de la comunidad, el entrenamiento corre en un equipo bajo su control y solo salen WER agregados. Si no hay consentimiento, no se declara TRL 5: se repite el protocolo con un corpus abierto de otra lengua de pocos recursos cuya licencia lo permita (por ejemplo, los corpus de náhuatl o mixteco asociados a Shi et al., 2021, una vez confirmada su licencia), lo que refuerza TRL 4 pero no sube a TRL 5.",
    "recurso": "50 HMP de los 60: cerca de 20 con un mentor en ética y soberanía de datos para el protocolo de consentimiento y el acuerdo de uso, y cerca de 30 con un mentor en reconocimiento de voz para las rondas de entrenamiento. Datos del ikun solo con consentimiento libre, previo e informado, y cómputo con GPU para entrenar."
   }
  ]
 },
 "atlas": {
  "nombre": "Atlas TURPIAL",
  "version_atlas": "v1 (migrado del Atlas V0 del 9-dic-2026 y ampliado con A06)",
  "como_reproducir": "A01 a A05: abrir MATLAB R2023b o posterior en p2_atlas/matlab/ y correr MS26_E13_correr_todo (deja figuras/ y datos/ junto a los scripts). A06: node scripts/lamina_A06.js. Las verificaciones de v0 y v1 también corren con npm test.",
  "laminas": [
   {
    "id": "A01",
    "archivo": "laminas/A01_fold_histeresis_v0.png",
    "version_modelo": "v0",
    "script": "matlab/MS26_E13_Atlas_codim1.m",
    "fenomeno": "Silla-nodo (fold) con histéresis del despegue",
    "tipo": "codim 1, suave",
    "parametro": "D (horas transcritas)",
    "valor_critico": "folds en D = 9,121 h y 11,894 h (θ = 37 %, s = 1 pp)",
    "verificacion": "Analítico 11,894 h frente a salto de ida 11,882 h (0,10 %) y 9,121 h frente a 9,118 h (0,04 %) en MATLAB; 0,04 % y 0,05 % en la Lente",
    "lectura": "Entre 9,1 y 11,9 h el resultado depende del modelo con que se arranque; desde 11,9 h el lazo despega solo con las horas propias"
   },
   {
    "id": "A02",
    "archivo": "laminas/A02_compuerta_dura_v0.png",
    "version_modelo": "v0",
    "script": "matlab/MS26_E13_Atlas_nosuave.m",
    "fenomeno": "Colisión con el borde de la compuerta dura (s = 0)",
    "tipo": "codim 1, no suave",
    "parametro": "D (horas transcritas)",
    "valor_critico": "umbrales de forma cerrada H(D), e_L*(D) y θ_k",
    "verificacion": "99,98 % de la malla 160 × 160 coincide con las fórmulas cerradas; sin dependencia del empate e = θ (prueba P2)",
    "lectura": "Con una compuerta de sí o no el lazo salta de golpe; no hay transición gradual que avise"
   },
   {
    "id": "A03",
    "archivo": "laminas/A03_cuspide_v0.png",
    "version_modelo": "v0",
    "script": "matlab/MS26_E13_Atlas_codim2.m",
    "fenomeno": "Cúspide en el plano (D, θ)",
    "tipo": "codim 2, suave",
    "parametro": "D y θ",
    "valor_critico": "cúspide en D = 15,1 h y θ = 34,4 %",
    "verificacion": "Curvas analíticas de fold superpuestas al barrido del plano; 20 condiciones iniciales por punto (prueba V4)",
    "lectura": "Con una compuerta más exigente que 34,4 % la histéresis desaparece y el despegue es gradual"
   },
   {
    "id": "A04",
    "archivo": "laminas/A04_adicion_periodo_v0.png",
    "version_modelo": "v0",
    "script": "matlab/MS26_E13_Atlas_nosuave.m",
    "fenomeno": "Encuentro de bordes, adición de período 2 a 7, flip y franja caótica",
    "tipo": "codim 2, no suave",
    "parametro": "θ y s",
    "valor_critico": "encuentro de bordes D_x = 24,4 h, θ_x = 30,9 %; flip si s < 0,43 pp; λ = +0,39 en θ = 26,265 %, s = 0,04 pp",
    "verificacion": "Flip analítico θ = 24,0097 % frente a 24,0080 % numérico (0,0017 pp); transitorio largo detectado y corregido con 15 000 rondas (prueba P3)",
    "lectura": "Con una compuerta casi dura el lazo puede oscilar entre rondas; pasado el encuentro de bordes deja de ayudar y contamina"
   },
   {
    "id": "A05",
    "archivo": "laminas/A05_galeria_v0.png",
    "version_modelo": "v0",
    "script": "matlab/MS26_E13_Atlas_galeria.m",
    "fenomeno": "Galería de seis regímenes por ronda",
    "tipo": "series temporales",
    "parametro": "D, θ y s",
    "valor_critico": "un escenario por régimen (ayuda, biestable, contamina, oscila, apagado, caos)",
    "verificacion": "Todos los WER simulados dentro de [c, 100] % (prueba P4)",
    "lectura": "Cada régimen se ve como una historia de rondas que la comunidad puede reconocer"
   },
   {
    "id": "A06",
    "archivo": "laminas/A06_folds_v0_v1.png",
    "version_modelo": "v0 y v1",
    "script": "../scripts/lamina_A06.js",
    "fenomeno": "Silla-nodo con histéresis en v1 (compuerta con ruido de validación) frente a v0",
    "tipo": "codim 1, suave",
    "parametro": "D (horas transcritas)",
    "valor_critico": "v1: folds en D = 9,915 h y 10,917 h con N = 1000 palabras",
    "verificacion": "Analítico frente a numérico: error 0,022 % en v1 y 0,046 % en v0 (tests/test_verificacion_x2.test.js)",
    "lectura": "Con una validación de 1000 palabras la zona en que el resultado depende del arranque se angosta a 1 h y el despegue llega casi 1 h antes"
   }
  ],
  "pruebas_contra_artefactos": "Atlas V0: tolerancia 1e-7 frente a 1e-10 y doble de iteraciones (P1), borde movido 1e-9 pp (P2), transitorio largo (P3) y rango físico (P4), todas en datos/MS26_E13_verificacion.txt. TURPIAL: tests/test_artefactos.test.js (transitorio, resolución, condiciones iniciales e ida y vuelta)."
 },
 "literatura": {
  "gu2023": {
   "id": "lit-Gu2023",
   "figura": "Figura 3(a), p. 473: líneas punteadas, que los autores declaran como la predicción de la ecuación (7). Son las mismas de la figura 2(a), p. 472",
   "metodo": "Digitalización vectorial con scripts/digitalizar_gu2023.py: pdftocairo convierte la página 3 del PDF a SVG, el eje y logarítmico se calibra con sus seis marcas mayores (0,75 a 1,0) por mínimos cuadrados y cada línea se convierte a WER_norm. Horas según la leyenda de la figura",
   "calibracion": {
    "A": 253.4376272616795,
    "B": 1740.3609118038673,
    "residuo_max_marcas": 0.0021256600538350767
   },
   "tolerancia_rel": 0.001,
   "puntos": [
    {
     "D": 300,
     "wer_norm": 0.950368
    },
    {
     "D": 900,
     "wer_norm": 0.934526
    },
    {
     "D": 2900,
     "wer_norm": 0.918947
    },
    {
     "D": 9100,
     "wer_norm": 0.903629
    },
    {
     "D": 28800,
     "wer_norm": 0.888566
    },
    {
     "D": 95300,
     "wer_norm": 0.873183
    }
   ],
   "equivalencias": [
    [
     "D, datos de entrenamiento con anotación humana",
     "h (300 a 95 300)",
     "D, horas transcritas por personas",
     "h (3 a 120)",
     "Una hora anotada para el reescritor vale como una hora transcrita para el modelo acústico. Es un supuesto fuerte, porque son etapas distintas del sistema"
    ],
    [
     "WER_2P, WER después de la segunda pasada",
     "%",
     "e, WER del reconocedor",
     "%",
     "El WER final del sistema"
    ],
    [
     "WER_oráculo = 0,34·WER_1P",
     "%",
     "c, piso del error",
     "%",
     "El mejor resultado posible del n-best hace de piso. Gu lo fija por construcción; TURPIAL lo ajusta a datos (17,24 %)"
    ],
    [
     "α_D = 0,0146",
     "—",
     "α = 0,730",
     "—",
     "El mismo papel de exponente de los datos. En Gu es 50 veces menor, propio del régimen de alto recurso y de un reescritor que satura"
    ],
    [
     "D_C = 8,82",
     "h",
     "Ancla de WER_1P",
     "h",
     "Horas en que el error reducible normalizado vale 1. Se usa para anclar las unidades: WER_1P = c + a·D_C^(−α)"
    ],
    [
     "D_T = k·D^α·N^β, datos efectivos por preentrenamiento (ec. 8)",
     "h",
     "φU·g(e), datos efectivos por pseudoetiquetas dentro de De",
     "h",
     "Analogía de estructura: los dos suman datos efectivos que entran en la misma ley. Los mecanismos son distintos"
    ],
    [
     "Sin equivalente",
     "—",
     "U, φ, κ, θ, s, g (lazo y compuerta)",
     "—",
     "Gu no tiene audio sin transcribir, compuerta ni autoentrenamiento"
    ]
   ],
   "regimen": "Con cientos de horas anotadas o más, y sin audio sin transcribir, conviene lit-Gu2023: está ajustada con datos de 300 a 95 300 h y su exponente dice que ahí cada hora extra casi no mueve el WER. Por debajo de unas 120 h y con audio sin transcribir, solo TURPIAL dice algo, porque Gu no tiene lazo ni compuerta y no puede decir cuándo encender el autoentrenamiento; además, los autores advierten que su ley se rompe con muy pocos datos (sección 3.4, p. 473).",
   "respaldo": {
    "cita": "Droppo, J., & Elibol, O. (2021). Scaling laws for acoustic models. En Proceedings of Interspeech 2021 (pp. 2576–2580). ISCA. https://doi.org/10.21437/Interspeech.2021-1644",
    "motivo": "Evaluado y no implementado. Publica ecuaciones y parámetros (ec. 3, pp. 2577–2578) y siete cifras del texto se reproducen con error menor que 0,5 %, pero mide la pérdida L1 del preentrenamiento sobre horas sin transcribir, no el WER, así que no se puede superponer en las mismas unidades"
   },
   "busqueda": {
    "scopus": "TITLE-ABS-KEY((\"speech recognition\" OR ASR) AND (\"scaling law*\" OR \"power law\" OR \"learning curve*\") AND (\"word error rate\" OR WER OR CER) AND (\"training data\" OR hours))",
    "scopus_profesor": "TITLE-ABS-KEY((\"low-resource\" AND \"speech recognition\") AND (\"self-training\" OR \"pseudo-label*\") AND (WER OR scaling))",
    "wos": "TS=((\"speech recognition\" OR ASR) AND (\"scaling law*\" OR \"power law\" OR \"learning curve*\") AND (WER OR \"word error rate\") AND (\"training data\" OR hours))",
    "nota": "Búsqueda hecha en la web, Crossref y el archivo de ISCA el 13-dic-2026. Las cadenas de Scopus y Web of Science quedan para correrlas con el acceso de la universidad. No se encontró un modelo dinámico del autoentrenamiento en ASR con ecuaciones y parámetros publicados"
   }
  }
 }
};

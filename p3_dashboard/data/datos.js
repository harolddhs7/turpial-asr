/* Generado por scripts/construir_datos.js a partir de data/*.json y literatura/*.json. No se edita a mano. */
window.TURPIAL_DATOS = {
 "identidad": {
  "paquete": "TURPIAL",
  "significado_es": "Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas",
  "significado_en": "Threshold-gated Unlabeled Retraining with Pseudo-labels for Indigenous Audio Learning",
  "dashboard": "Lente TURPIAL",
  "modelo": "TURPIAL-Core",
  "release_tablero": "1.0.0",
  "pregunta": "¿Cuántas horas transcribir a mano antes de encender el autoentrenamiento, y cuándo apagarlo?",
  "usuario": "El equipo de documentación lingüística y la comunidad ikun",
  "usuario_corto": "la comunidad ikun y su equipo de documentación",
  "decision": "Cuántas horas transcribir a mano antes de encender el autoentrenamiento, cuándo apagarlo y cuánto transcribir en cada ciclo",
  "decision_corta": "cuántas horas transcribir antes de encender el autoentrenamiento y cuándo apagarlo",
  "decision_frase": {
   "quien": "El equipo de documentación lingüística, con la autoridad comunitaria ikun",
   "decide": "decide cuántas horas transcribir a mano antes de encender el autoentrenamiento, cuándo apagarlo y cuánto transcribir en el siguiente lote",
   "horizonte": "en cada ciclo de grabación, transcripción y medición del error",
   "control": "las horas transcritas D, la compuerta θ (módulo M2) y el lote de cada ciclo (módulo M11)",
   "salida": "el WER al que llega el lazo y la lectura de régimen (módulos M3 y M4)",
   "consecuencia": "si enciende antes del despegue el lazo no ayuda; si lo deja encendido cuando ya rinde menos de 2 puntos gasta cómputo sin ganar nada medible; si fija las horas de antemano y la lengua no se porta como la calibración, se queda corto o transcribe de más"
  },
  "proposito": "TURPIAL muestra desde cuántas horas transcritas el autoentrenamiento baja el error y desde cuántas deja de rendir. A diferencia de la ley de potencia, modela el lazo y su compuerta. Su versión v2 predice la curva publicada por rondas con medio punto de error.",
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
   "repositorio": "Público en https://github.com/harolddhs7/turpial-asr, con una etiqueta por release (v0.1.0 a v1.0.0). La Lente en línea: https://harolddhs7.github.io/turpial-asr/",
   "soberania": "Solo datos publicados de otras lenguas y escenarios declarados. Ningún audio, transcripción ni dato personal de la comunidad ikun, y ninguna persona de la comunidad ha participado todavía. Datos futuros solo con consentimiento libre, previo e informado, según el protocolo propuesto, y bajo los principios CARE",
   "uso_ia": "Usé Claude (Claude Code, de Anthropic) como codirector técnico y Stitch (Google) para la ilustración del ave. Yo decidí el caso, el Modelo Semilla, el nombre TURPIAL y el pedido de 60 HMP. La IA propuso las versiones v1 y v2, el modelo lit‑Gu2023, el criterio de 2 pp, la ley de control y los textos de P4, y yo los revisé y acepté. Delegué el código, las pruebas, los scripts y la digitalización de la figura de Gu et al. Lo delegado se verificó con npm test, con la reproducción de la figura publicada (0,058 %), con cada DOI en Crossref, con los folds del Atlas en MATLAB y con la validación preregistrada, que v1 no pasó y quedó declarado. La entrevista de utilidad, la auditoría TRL, el Shark Capital y las pruebas del tablero se hicieron con agentes de IA, y la entrevista se repetirá con personas reales.",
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
     "Protocolo de consentimiento (propuesta sin firmar)",
     "p4_ciencia_abierta/protocolo_consentimiento.md"
    ],
    [
     "Tabla única de umbrales y cifras",
     "p1_modelo/umbrales.md"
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
  "fecha": "2026-12-21",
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
    "v1": 29.21,
    "v2": 19.05
   },
   "35": {
    "sin_lazo": 16.98,
    "lit-Gu2023": null,
    "v0": 11.9,
    "v1": 10.93,
    "v2": 11.61
   },
   "40": {
    "sin_lazo": 12.09,
    "lit-Gu2023": null,
    "v0": 11.73,
    "v1": 10.92,
    "v2": 10.46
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
     "t50_s": 0.00849,
     "t95_s": 0.00877,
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
     "tiempo": 0.99151,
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
     "t50_s": 0.01913,
     "t95_s": 0.02144,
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
     "tiempo": 0.98087,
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
     "t50_s": 0.02071,
     "t95_s": 0.02115,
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
     "tiempo": 0.97929,
     "robustez": 0.69484,
     "utilidad": null
    }
   },
   "v2": {
    "error": {
     "valor": 0.00095,
     "umbral": 0.01,
     "def": "Error relativo de las horas de despegue y de apagado halladas iterando el mapa (1500 valores de D) frente a las analíticas (raíz de F(e) = e y bisección en D), el mayor de los dos",
     "detalle": [
      {
       "prueba": "Despegue, v2",
       "analitico_h": 10.39087,
       "numerico_h": 10.3954,
       "err_rel": 0.00044
      },
      {
       "prueba": "Apagado, v2",
       "analitico_h": 31.35457,
       "numerico_h": 31.38421,
       "err_rel": 0.00095
      }
     ],
     "script": "tests/test_verificacion_x2.test.js"
    },
    "tiempo": {
     "t50_s": 0.02731,
     "t95_s": 0.02771,
     "n": 20,
     "umbral_s": 1,
     "def": "Mediana y percentil 95 de 20 corridas del cálculo que la Lente hace al mover un control: régimen, dos series, barrido de 300 valores de D, comparación y tabla de versiones",
     "script": "scripts/calcular_metricas.js"
    },
    "robustez": {
     "R": 0.98592,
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
       "ok": 197,
       "total": 200
      }
     },
     "desviacion_numerica_rel": 0.00104,
     "D_enc_lhs_h": {
      "p5": 6.21,
      "p50": 10.69,
      "p95": 20.81
     },
     "histeresis_lhs": 0.41,
     "sensibilidad": {
      "a": {
       "fallas": 0.8,
       "pasan": 0.5
      },
      "alfa": {
       "fallas": 0.04,
       "pasan": 0.51
      },
      "c": {
       "fallas": 0.74,
       "pasan": 0.5
      },
      "U": {
       "fallas": 0.4,
       "pasan": 0.5
      },
      "gamma": {
       "fallas": 0.01,
       "pasan": 0.51
      }
     },
     "umbral_verde": 0.9,
     "umbral_ambar": 0.7,
     "def": "Fracción de casos en que se sostiene la conclusión: 12 de artefactos numéricos (transitorio 800 y 1600 rondas, resolución 600 y 1200 valores de D, condición inicial con 0 y ±2 pp), 1 de barrido de ida y vuelta y 200 de parámetros a, α, c, U y γ con ±20 % por hipercubo latino (semilla 2026)",
     "script": "tests/test_robustez.test.js (R completo) y tests/test_artefactos.test.js (casos numéricos)"
    },
    "utilidad": {
     "decision": {
      "D_encender": 10.41,
      "D_apagar": 31.54,
      "horas_meta": 11.61
     },
     "meta_wer": 35,
     "meta_es_supuesto": true,
     "unidad": "horas transcritas por personas",
     "def": "Si la decisión recomendada cambia entre versiones o frente a no usar el lazo, y cuántas horas transcritas de más costaría equivocarse (arrepentimiento)",
     "script": "scripts/calcular_metricas.js",
     "frente_a_sin_lazo": {
      "horas_sin_lazo": 16.98,
      "horas_con_version": 11.61,
      "cambia_decision": 1,
      "arrepentimiento_h": 5.37
     },
     "frente_a_otra_version": {
      "otra": "v1",
      "D_encender_otra": 10.93,
      "cambia_decision": 1,
      "arrepentimiento_h": 0.52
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
     "robustez": "verde",
     "utilidad": "ambar"
    },
    "radar": {
     "error": 0.905,
     "tiempo": 0.97269,
     "robustez": 0.98592,
     "utilidad": null
    }
   }
  }
 },
 "trl": {
  "actual": 4,
  "fecha": "2026-12-21",
  "auditoria": "TRL 4 con salvedades declaradas. El 21‑dic se corrió la validación preregistrada el 14‑dic: v1 no predijo las rondas 2 y 3 de Bartelds et al. (2023), con 4,17 pp de error, y v2, formulada después de ver ese resultado, sí las predice, con 0,48 pp. El mismo parámetro predice las rondas en el conjunto de desarrollo (1,26 pp) y fuera de dominio (0,13 pp) y once experimentos de una ronda en cuatro lenguas (0,71 pp). Las cuatro métricas de v2 salen de un script y la robustez con parámetros ±20 % es R = 0,99. Salvedades: con los seis ajustes publicados del preregistro R es 0,38, porque el umbral de horas solo existe en reconocedores entrenados desde cero; toda la validación viene de una sola fuente, con un modelo preentrenado y menos de 4 h transcritas; y la utilidad sigue con una entrevista simulada. Con el criterio más estricto que se escribió el 13‑dic (R ≥ 0,9 con los rangos del preregistro) el hito no se cumple en su forma literal. Se declara TRL 4 porque la escala del curso pide contraste con la literatura y métricas, y la due diligence de la Ficha T3 pide la validación por rondas y R ≥ 0,9. La decisión final es del profesor.",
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
      "texto": "Doce supuestos con su efecto si fallan, cómo se ponen a prueba y su estado después de la validación",
      "enlace": "p1_modelo/supuestos.md"
     },
     {
      "texto": "Roadmap de v0 a v3 con la razón de cada versión, incluida v2.1 con lazo cerrado",
      "enlace": "p1_modelo/roadmap.md"
     },
     {
      "texto": "Registro sano: ficha completa de cada versión y κ = 0,3699",
      "enlace": "tests/test_registro.test.js"
     },
     {
      "texto": "v2 (2.0.0): horas efectivas con rendimiento decreciente, De = D·(1 + g·U/D)^γ, con su razón científica",
      "enlace": "p1_modelo/models/v2.js"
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
     },
     {
      "texto": "v2 verificada ×2: despegue y apagado analíticos frente a numéricos con error de 0,095 %, sin cambio con el doble de transitorio",
      "enlace": "tests/test_v2.test.js"
     }
    ],
    "falta": "Nada."
   },
   {
    "trl": 4,
    "nombre": "Validación en laboratorio",
    "estado": "cumplido",
    "evidencia": [
     {
      "texto": "Validación por rondas contra Bartelds et al. (2023): v1 no pasa (4,17 pp) y v2 pasa (0,48 pp), con réplicas en desarrollo y fuera de dominio",
      "enlace": "p3_dashboard/data/validacion_trl4.json"
     },
     {
      "texto": "Preregistro del 14‑dic con sus resultados y las dos desviaciones declaradas el 21‑dic",
      "enlace": "p1_modelo/preregistro_TRL4.md"
     },
     {
      "texto": "Datos publicados usados en la validación, con figura y página de cada serie",
      "enlace": "p3_dashboard/literatura/Bartelds2023_autoentrenamiento.json"
     },
     {
      "texto": "Prueba que repite la validación: criterio 1, once experimentos de una ronda en cuatro lenguas, acuerdo de la decisión y las dos robusteces",
      "enlace": "tests/test_v2.test.js"
     },
     {
      "texto": "Métricas por script: v2 con error, tiempo y robustez en verde (R = 0,99) y utilidad en ámbar",
      "enlace": "p3_dashboard/data/metricas.json"
     },
     {
      "texto": "Análisis de sensibilidad del despegue y de los 65 casos que fallaban en v1",
      "enlace": "p3_dashboard/data/sensibilidad.json"
     },
     {
      "texto": "Lazo cerrado sobre v2: estabilidad, lazo abierto frente a cerrado y robustez con ruido, retardo y contaminación",
      "enlace": "p3_dashboard/data/control.json"
     },
     {
      "texto": "Prueba del lazo cerrado y de la sensibilidad",
      "enlace": "tests/test_control.test.js"
     },
     {
      "texto": "Tabla única de umbrales y cifras",
      "enlace": "p1_modelo/umbrales.md"
     },
     {
      "texto": "Versión externa lit‑Gu2023 (Gu et al., 2023, DOI 10.21437/Interspeech.2023-2128), reproducida con error máximo de 0,058 %",
      "enlace": "p3_dashboard/literatura/equivalencias.md"
     },
     {
      "texto": "Prueba que recalcula R completo de v0 y v1 (213 casos, semilla 2026) y lo compara con metricas.json",
      "enlace": "tests/test_robustez.test.js"
     },
     {
      "texto": "Entrevista de utilidad simulada con IA, no con la persona real",
      "enlace": "p3_dashboard/data/entrevista_utilidad.json"
     }
    ],
    "falta": "Salvedades que quedan abiertas. Robustez con los seis ajustes publicados: R = 0,38, porque el umbral de horas no existe en los cuatro reconocedores preentrenados; la conclusión queda condicionada a reconocedores entrenados desde cero. Una segunda fuente publicada por rondas, de preferencia con un modelo entrenado desde cero y más de 4 h transcritas (supuesto S11). Robustez y utilidad de lit‑Gu2023 no aplican, porque no tiene lazo. La confianza de la utilidad sigue simulada."
   },
   {
    "trl": 5,
    "nombre": "Validación en entorno relevante",
    "estado": "pendiente",
    "evidencia": [],
    "falta": "Datos reales del ikun, usados solo con consentimiento libre, previo e informado de la comunidad: a, α y c ajustados con al menos cuatro tamaños de D que cubran un orden de magnitud de horas; γ con dos rondas reales, con y sin autoentrenamiento, sobre la misma validación; U con el inventario real de audio; error del WER por remuestreo de frases; una predicción registrada antes de correr la ronda y comparada con el WER medido. Hoy el paquete no tiene ningún dato del ikun y el protocolo de consentimiento es una propuesta sin firmar."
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
    "trl": 5,
    "entregable": "TURPIAL‑Core calibrado con datos del ikun bajo control de la comunidad: protocolo de consentimiento firmado; a, α y c ajustados con cuatro tamaños de D que cubran un orden de magnitud de horas (por ejemplo 2, 4, 8 y 20 h); γ con dos rondas reales, con y sin autoentrenamiento, sobre la misma validación; U con el inventario real de audio; error del WER por remuestreo de frases. Solo se publican WER agregados, nunca audios ni transcripciones.",
    "criterio": "Lo revisan el asesor del proyecto y la persona que designe el equipo de documentación de la comunidad: (1) consentimiento libre, previo e informado firmado antes de usar cualquier audio, según p4_ciencia_abierta/protocolo_consentimiento.md; (2) c + a·D^(−α) ajustada con tres tamaños de D predice el cuarto dentro de ±2 pp; (3) el WER de la ronda con autoentrenamiento, predicho y registrado antes de correrla, cae dentro de ±2 pp del medido; (4) R ≥ 0,9 recalculado con los intervalos de confianza de los parámetros calibrados en lugar de ±20 %; (5) el lazo cerrado de M11 llega a la meta que fije la comunidad sin transcribir más de 2 h por encima de lo necesario.",
    "fecha": "2027-05-28",
    "riesgo": "La fecha es una propuesta y depende de la comunidad: supone que la autoridad comunitaria y el equipo de documentación otorgan el consentimiento a más tardar el 15‑mar‑2027, fecha propuesta por el estudiante y no fijada por la comunidad. El riesgo principal es que el consentimiento no llegue, llegue más tarde o llegue con condiciones que impidan entrenar fuera de su control; también, que no haya horas transcritas suficientes para cuatro tamaños que cubran un orden de magnitud.",
    "plan_b": "Si el consentimiento llega más tarde, el hito se corre las mismas semanas. Si solo se permite entrenar dentro de la comunidad, el entrenamiento corre en un equipo bajo su control y solo salen WER agregados. Si no hay consentimiento, no se declara TRL 5: se repite el protocolo con un corpus abierto de otra lengua de pocos recursos cuya licencia lo permita (por ejemplo, los corpus de náhuatl o mixteco asociados a Shi et al., 2021, una vez confirmada su licencia), lo que refuerza TRL 4 pero no sube a TRL 5.",
    "recurso": "Las 60 HMP del pedido, por tramos, como propuso el Chair del Council. 10 HMP para cerrar las salvedades del TRL 4 con un mentor en reconocimiento de voz: repetir la validación con una segunda fuente publicada. 50 HMP condicionadas a tres cosas: R ≥ 0,9, que v2 ya cumple con ±20 %; el protocolo de consentimiento firmado por la comunidad; y el plan de datos del ikun con fecha. De esas, cerca de 20 con un mentor en ética y soberanía de datos y cerca de 30 con un mentor en reconocimiento de voz, más cómputo con GPU."
   },
   {
    "trl": 6,
    "entregable": "Sombra digital: la Lente recibe el WER medido en cada ciclo real del equipo de documentación, corre el lazo cerrado de M11 con esas mediciones, propone el siguiente lote de transcripción y compara lo predicho con lo medido. No publica audios ni transcripciones.",
    "criterio": "Lo revisa el equipo de documentación: (1) al menos tres ciclos reales seguidos con la medición cargada en la Lente; (2) el error predicho antes de cada ciclo cae dentro de ±2 pp del medido en dos de tres; (3) la regla de apagado se ejecuta tal como está escrita cuando corresponde; (4) el equipo llega a su meta con un máximo de 2 h transcritas de más frente a lo que resulte necesario.",
    "fecha": "2027-11-26",
    "riesgo": "Depende por completo del TRL 5 y de que la comunidad quiera seguir. La fecha es una propuesta del estudiante. Tres ciclos pueden no alcanzar si el equipo transcribe despacio o si cambia de prioridades.",
    "plan_b": "Si no hay ciclos reales suficientes, la sombra digital se ensaya con un corpus abierto de otra lengua cuya licencia lo permita, cortado en lotes para imitar los ciclos. Eso prepara la herramienta, pero no sube a TRL 6.",
    "recurso": "Fuera del pedido de 60 HMP de la Feria. Se estima y se pide después de cerrar el TRL 5."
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
 "validacion": {
  "fecha": "2026-12-21",
  "preregistro": "p1_modelo/preregistro_TRL4.md (14-dic-2026, etiqueta git preregistro-trl4)",
  "fuente": {
   "cita": "Bartelds, M., San, N., McDonnell, B., Jurafsky, D., & Wieling, M. (2023). Making more of little data: Improving low-resource automatic speech recognition using data augmentation. En Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Vol. 1, pp. 715–729). ACL. https://doi.org/10.18653/v1/2023.acl-long.42",
   "datos": "p3_dashboard/literatura/Bartelds2023_autoentrenamiento.json",
   "metodo": "Autoentrenamiento iterativo estándar, sin filtro de confianza (§1, p. 716, y §4.1, p. 718). Las rondas acumulan el audio autoetiquetado: 168, 336 y 672 min sobre 24 min transcritos"
  },
  "criterio_1_prediccion": {
   "criterio": "Calibrar con la ronda 1 y predecir las rondas 2 y 3 del conjunto de prueba con un error absoluto medio de 2 pp o menos",
   "v1": {
    "calibrado": {
     "kappa": 0.3914,
     "phi": 0.6
    },
    "rondas": [
     {
      "ronda": 0,
      "U_h": 0,
      "observado": 33.2,
      "predicho": 33.2,
      "error_pp": 0,
      "uso": "condición inicial"
     },
     {
      "ronda": 1,
      "U_h": 2.8,
      "observado": 28.6,
      "predicho": 28.6,
      "error_pp": 0,
      "uso": "calibra"
     },
     {
      "ronda": 2,
      "U_h": 5.6,
      "observado": 28.1,
      "predicho": 24.84,
      "error_pp": -3.26,
      "uso": "reservada"
     },
     {
      "ronda": 3,
      "U_h": 11.2,
      "observado": 26.4,
      "predicho": 21.31,
      "error_pp": -5.09,
      "uso": "reservada"
     }
    ],
    "mae_pp": 4.17,
    "pasa": false,
    "lectura": "v1 suma el audio autoetiquetado a las horas transcritas y predice más mejora de la que se observa. La fuente describe ese rendimiento decreciente (p. 722)."
   },
   "v2": {
    "calibrado": {
     "gamma": 0.1854
    },
    "rondas": [
     {
      "ronda": 0,
      "U_h": 0,
      "observado": 33.2,
      "predicho": 33.2,
      "error_pp": 0,
      "uso": "condición inicial"
     },
     {
      "ronda": 1,
      "U_h": 2.8,
      "observado": 28.6,
      "predicho": 28.6,
      "error_pp": 0,
      "uso": "calibra"
     },
     {
      "ronda": 2,
      "U_h": 5.6,
      "observado": 28.1,
      "predicho": 27.38,
      "error_pp": -0.72,
      "uso": "reservada"
     },
     {
      "ronda": 3,
      "U_h": 11.2,
      "observado": 26.4,
      "predicho": 26.16,
      "error_pp": -0.24,
      "uso": "reservada"
     }
    ],
    "mae_pp": 0.48,
    "pasa": true,
    "replicas": [
     {
      "conjunto": "desarrollo",
      "figura": "8",
      "pagina": 727,
      "observado": [
       27.3,
       27.7,
       25.7
      ],
      "predicho": [
       26.94,
       25.94,
       24.94
      ],
      "error_pp": [
       -0.36,
       -1.76,
       -0.76
      ],
      "mae_rondas_2_y_3_pp": 1.26
     },
     {
      "conjunto": "fuera de dominio",
      "figura": "5b",
      "pagina": 722,
      "observado": [
       38.3,
       37.5,
       36.2
      ],
      "predicho": [
       38.44,
       37.28,
       36.15
      ],
      "error_pp": [
       0.14,
       -0.22,
       -0.05
      ],
      "mae_rondas_2_y_3_pp": 0.13
     }
    ],
    "lectura": "v2, con un solo parámetro calibrado en la ronda 1, predice las rondas 2 y 3. El mismo γ predice las rondas en el conjunto de desarrollo y en la prueba fuera de dominio."
   }
  },
  "v2_una_ronda": {
   "descripcion": "Con el γ de la ronda 1, sin recalibrar: experimentos de una ronda con 24, 48 y 96 min transcritos en cuatro lenguas (figura 3), su réplica en desarrollo (figura 6) y otro modelo de base (figuras 4 y 7)",
   "prueba": {
    "filas": [
     {
      "lengua": "Gronings",
      "clave": "gronings",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 33.2,
      "observado": 28.6,
      "predicho": 28.6,
      "error_pp": 0,
      "gana_observado_pp": 4.6,
      "gana_predicho_pp": 4.52
     },
     {
      "lengua": "Gronings",
      "clave": "gronings",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 25.2,
      "observado": 23,
      "predicho": 23.2,
      "error_pp": 0.2,
      "gana_observado_pp": 2.2,
      "gana_predicho_pp": 2.3
     },
     {
      "lengua": "Gronings",
      "clave": "gronings",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 20.2,
      "observado": 18.3,
      "predicho": 18.96,
      "error_pp": 0.66,
      "gana_observado_pp": 1.9,
      "gana_predicho_pp": 0.88
     },
     {
      "lengua": "Frisón occidental",
      "clave": "frison",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 45.7,
      "observado": 42.8,
      "predicho": 41.13,
      "error_pp": -1.67,
      "gana_observado_pp": 2.9,
      "gana_predicho_pp": 4.7
     },
     {
      "lengua": "Frisón occidental",
      "clave": "frison",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 38.2,
      "observado": 35.2,
      "predicho": 35.17,
      "error_pp": -0.03,
      "gana_observado_pp": 3,
      "gana_predicho_pp": 2.59
     },
     {
      "lengua": "Frisón occidental",
      "clave": "frison",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 30.7,
      "observado": 28.9,
      "predicho": 30.14,
      "error_pp": 1.24,
      "gana_observado_pp": 1.8,
      "gana_predicho_pp": 1.07
     },
     {
      "lengua": "Besemah",
      "clave": "besemah",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 51.7,
      "observado": 47.1,
      "predicho": 46.02,
      "error_pp": -1.08,
      "gana_observado_pp": 4.6,
      "gana_predicho_pp": 5.68
     },
     {
      "lengua": "Besemah",
      "clave": "besemah",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 42.3,
      "observado": 39.8,
      "predicho": 39.63,
      "error_pp": -0.17,
      "gana_observado_pp": 2.5,
      "gana_predicho_pp": 2.66
     },
     {
      "lengua": "Besemah",
      "clave": "besemah",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 35.9,
      "observado": 35.9,
      "predicho": 34.98,
      "error_pp": -0.92,
      "gana_observado_pp": 0,
      "gana_predicho_pp": 0.93
     },
     {
      "lengua": "Nasal",
      "clave": "nasal",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 59.1,
      "observado": 55.2,
      "predicho": 54.19,
      "error_pp": -1.01,
      "gana_observado_pp": 3.9,
      "gana_predicho_pp": 4.9
     },
     {
      "lengua": "Nasal",
      "clave": "nasal",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 50.9,
      "observado": 48.5,
      "predicho": 48.58,
      "error_pp": 0.08,
      "gana_observado_pp": 2.4,
      "gana_predicho_pp": 2.35
     },
     {
      "lengua": "Nasal",
      "clave": "nasal",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 45.3,
      "observado": 43.7,
      "predicho": 44.42,
      "error_pp": 0.72,
      "gana_observado_pp": 1.6,
      "gana_predicho_pp": 0.84
     }
    ],
    "mae_pp": 0.71,
    "max_pp": 1.67,
    "n": 11,
    "nota": "El experimento de 24 min del gronings es el dato de calibración y no cuenta"
   },
   "otras_lenguas": {
    "mae_pp": 0.77,
    "max_pp": 1.67,
    "n": 9
   },
   "desarrollo": {
    "filas": [
     {
      "lengua": "Gronings",
      "clave": "gronings",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 30.5,
      "observado": 27.3,
      "predicho": 26.94,
      "error_pp": -0.36,
      "gana_observado_pp": 3.2,
      "gana_predicho_pp": 3.57
     },
     {
      "lengua": "Gronings",
      "clave": "gronings",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 24.4,
      "observado": 21.6,
      "predicho": 22.45,
      "error_pp": 0.85,
      "gana_observado_pp": 2.8,
      "gana_predicho_pp": 1.94
     },
     {
      "lengua": "Gronings",
      "clave": "gronings",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 19.5,
      "observado": 17.8,
      "predicho": 18.71,
      "error_pp": 0.91,
      "gana_observado_pp": 1.7,
      "gana_predicho_pp": 0.79
     },
     {
      "lengua": "Frisón occidental",
      "clave": "frison",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 45.5,
      "observado": 42.3,
      "predicho": 40.77,
      "error_pp": -1.53,
      "gana_observado_pp": 3.2,
      "gana_predicho_pp": 4.85
     },
     {
      "lengua": "Frisón occidental",
      "clave": "frison",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 37.8,
      "observado": 35.3,
      "predicho": 34.82,
      "error_pp": -0.48,
      "gana_observado_pp": 2.5,
      "gana_predicho_pp": 2.55
     },
     {
      "lengua": "Frisón occidental",
      "clave": "frison",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 30.5,
      "observado": 29.4,
      "predicho": 30,
      "error_pp": 0.6,
      "gana_observado_pp": 1.1,
      "gana_predicho_pp": 1.01
     },
     {
      "lengua": "Besemah",
      "clave": "besemah",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 49,
      "observado": 44.2,
      "predicho": 43.64,
      "error_pp": -0.56,
      "gana_observado_pp": 4.8,
      "gana_predicho_pp": 5.38
     },
     {
      "lengua": "Besemah",
      "clave": "besemah",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 40.2,
      "observado": 37.1,
      "predicho": 37.61,
      "error_pp": 0.51,
      "gana_observado_pp": 3.1,
      "gana_predicho_pp": 2.51
     },
     {
      "lengua": "Besemah",
      "clave": "besemah",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 34,
      "observado": 33.9,
      "predicho": 33.23,
      "error_pp": -0.67,
      "gana_observado_pp": 0.1,
      "gana_predicho_pp": 0.88
     },
     {
      "lengua": "Nasal",
      "clave": "nasal",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 55.5,
      "observado": 51.7,
      "predicho": 51.03,
      "error_pp": -0.67,
      "gana_observado_pp": 3.8,
      "gana_predicho_pp": 4.48
     },
     {
      "lengua": "Nasal",
      "clave": "nasal",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 48,
      "observado": 46.3,
      "predicho": 45.72,
      "error_pp": -0.58,
      "gana_observado_pp": 1.7,
      "gana_predicho_pp": 2.25
     },
     {
      "lengua": "Nasal",
      "clave": "nasal",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 42.4,
      "observado": 40.7,
      "predicho": 41.59,
      "error_pp": 0.89,
      "gana_observado_pp": 1.7,
      "gana_predicho_pp": 0.85
     }
    ],
    "mae_pp": 0.72,
    "max_pp": 1.53,
    "n": 12
   },
   "otro_modelo_base": {
    "filas": [
     {
      "lengua": "Gronings con preentrenamiento continuo",
      "clave": "gronings",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 30.1,
      "observado": 28.2,
      "predicho": 26.88,
      "error_pp": -1.32,
      "gana_observado_pp": 1.9,
      "gana_predicho_pp": 3.78
     },
     {
      "lengua": "Gronings con preentrenamiento continuo",
      "clave": "gronings",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 25.2,
      "observado": 22.6,
      "predicho": 22.18,
      "error_pp": -0.42,
      "gana_observado_pp": 2.6,
      "gana_predicho_pp": 2.03
     },
     {
      "lengua": "Gronings con preentrenamiento continuo",
      "clave": "gronings",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 19.3,
      "observado": 18.3,
      "predicho": 18.29,
      "error_pp": -0.01,
      "gana_observado_pp": 1,
      "gana_predicho_pp": 0.82
     },
     {
      "lengua": "Gronings con preentrenamiento continuo",
      "clave": "gronings",
      "D_h": 0.4,
      "U_h": 2.8,
      "sin_lazo": 27.2,
      "observado": 26.9,
      "predicho": 24.57,
      "error_pp": -2.33,
      "gana_observado_pp": 0.3,
      "gana_predicho_pp": 2.97
     },
     {
      "lengua": "Gronings con preentrenamiento continuo",
      "clave": "gronings",
      "D_h": 0.8,
      "U_h": 2.4,
      "sin_lazo": 23.1,
      "observado": 21,
      "predicho": 20.79,
      "error_pp": -0.21,
      "gana_observado_pp": 2.1,
      "gana_predicho_pp": 1.64
     },
     {
      "lengua": "Gronings con preentrenamiento continuo",
      "clave": "gronings",
      "D_h": 1.6,
      "U_h": 1.6,
      "sin_lazo": 18.2,
      "observado": 17.7,
      "predicho": 17.59,
      "error_pp": -0.11,
      "gana_observado_pp": 0.5,
      "gana_predicho_pp": 0.68
     }
    ],
    "mae_pp": 0.73,
    "max_pp": 2.33,
    "n": 6
   },
   "gamma_por_lengua": {
    "gronings": 0.1935,
    "frison": 0.143,
    "besemah": 0.148,
    "nasal": 0.158
   },
   "acuerdo_decision": {
    "pregunta": "¿El lazo baja el error al menos 2 pp?",
    "prueba": {
     "coinciden": 12,
     "total": 12
    },
    "desarrollo": {
     "coinciden": 10,
     "total": 12
    }
   }
  },
  "criterio_2_robustez": {
   "criterio": "R ≥ 0,9 con la misma conclusión y el mismo umbral de 2 pp",
   "conclusion": "Existe un umbral de horas, dentro de 3 a 120 h, a partir del cual el lazo de autoentrenamiento ayuda",
   "parametros_mas_menos_20": {
    "descripcion": "13 casos numéricos y 200 combinaciones de los parámetros de la versión con ±20 % por hipercubo latino (semilla 2026); es el R de metricas.json",
    "v1": {
     "R": 0.6948,
     "N": 213,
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
     }
    },
    "v2": {
     "R": 0.9859,
     "N": 213,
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
       "ok": 197,
       "total": 200
      }
     }
    },
    "pasa_v2": true
   },
   "seis_ajustes_preregistrados": {
    "descripcion": "a, α y c como conjuntos completos de los seis ajustes publicados, U en [80; 120] h y el parámetro del lazo con ±20 % (en v1 además φ en [0,48; 0,72])",
    "v1": {
     "R": 0.3146,
     "N": 213,
     "casos_parametros": {
      "pasan": 54,
      "total": 200
     },
     "casos_numericos": {
      "pasan": 13,
      "total": 13
     },
     "por_ajuste": {
      "nahuatl": {
       "nombre": "Náhuatl de Puebla (Shi et al., 2021)",
       "pasan": 20,
       "total": 33,
       "desde_el_inicio": 0,
       "nunca": 13
      },
      "mixteco": {
       "nombre": "Mixteco de Yoloxóchitl (Shi et al., 2021)",
       "pasan": 34,
       "total": 34,
       "desde_el_inicio": 0,
       "nunca": 0
      },
      "gronings": {
       "nombre": "Gronings (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 33,
       "desde_el_inicio": 33,
       "nunca": 0
      },
      "frison": {
       "nombre": "Frisón occidental (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 33,
       "desde_el_inicio": 33,
       "nunca": 0
      },
      "besemah": {
       "nombre": "Besemah (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 34,
       "desde_el_inicio": 0,
       "nunca": 34
      },
      "nasal": {
       "nombre": "Nasal (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 33,
       "desde_el_inicio": 0,
       "nunca": 33
      }
     }
    },
    "v2": {
     "R": 0.3756,
     "N": 213,
     "casos_parametros": {
      "pasan": 67,
      "total": 200
     },
     "casos_numericos": {
      "pasan": 13,
      "total": 13
     },
     "por_ajuste": {
      "nahuatl": {
       "nombre": "Náhuatl de Puebla (Shi et al., 2021)",
       "pasan": 33,
       "total": 33,
       "desde_el_inicio": 0,
       "nunca": 0
      },
      "mixteco": {
       "nombre": "Mixteco de Yoloxóchitl (Shi et al., 2021)",
       "pasan": 34,
       "total": 34,
       "desde_el_inicio": 0,
       "nunca": 0
      },
      "gronings": {
       "nombre": "Gronings (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 33,
       "desde_el_inicio": 33,
       "nunca": 0
      },
      "frison": {
       "nombre": "Frisón occidental (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 33,
       "desde_el_inicio": 33,
       "nunca": 0
      },
      "besemah": {
       "nombre": "Besemah (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 34,
       "desde_el_inicio": 34,
       "nunca": 0
      },
      "nasal": {
       "nombre": "Nasal (Bartelds et al., 2023)",
       "pasan": 0,
       "total": 33,
       "desde_el_inicio": 0,
       "nunca": 33
      }
     }
    },
    "pasa_v2": false,
    "lectura": "El umbral de horas existe en los dos reconocedores entrenados desde cero (náhuatl y mixteco). En los cuatro que parten de un modelo preentrenado, el lazo ayuda desde antes de las 3 h o no llega a 2 pp, así que no hay un umbral dentro de 3 a 120 h. La fuente lo confirma: el autoentrenamiento ayudó desde 24 min en las cuatro lenguas."
   }
  },
  "resumen": {
   "prediccion_por_rondas": "cumple con v2",
   "robustez_parametros": "cumple con v2",
   "robustez_seis_ajustes": "no cumple en su forma literal",
   "desviaciones": [
    "El modelo validado es v2 y no v1: v1 falló el criterio 1 y v2 se formuló después de ver ese resultado, con los mismos datos, la misma ronda de calibración y el mismo criterio",
    "El criterio 2 con los seis ajustes no se cumple: la conclusión del umbral de horas vale para reconocedores entrenados desde cero y no para los preentrenados"
   ]
  }
 },
 "sensibilidad": {
  "fecha": "2026-12-21",
  "pedido": "Ficha T3, LLM Council: sensibilidad de a, α, c, κ y θ con ±20 % e identificar los 65 casos de 200 que fallan",
  "conclusion_evaluada": "Existe un umbral de horas, dentro de 3 a 120 h, a partir del cual el lazo de autoentrenamiento ayuda",
  "criterio": "Un caso pasa si existe un despegue entre 3 y 120 h desde el que el lazo baja el error al menos 2 pp",
  "versiones": {
   "v1": {
    "nominal": {
     "encender_h": 10.96,
     "apagar_h": 24.43
    },
    "uno_a_la_vez": [
     {
      "parametro": "alfa",
      "nombre": "α · qué tan rápido baja el error",
      "nominal": 0.73,
      "menos20": {
       "encender_h": null,
       "apagar_h": null
      },
      "mas20": {
       "encender_h": 6.61,
       "apagar_h": 18.17
      },
      "deja_de_ayudar": true,
      "rango_encender_h": null
     },
     {
      "parametro": "c",
      "nombre": "c · piso del error",
      "nominal": 17.24,
      "menos20": {
       "encender_h": 8.46,
       "apagar_h": 32.05
      },
      "mas20": {
       "encender_h": null,
       "apagar_h": null
      },
      "deja_de_ayudar": true,
      "rango_encender_h": null
     },
     {
      "parametro": "kappa",
      "nombre": "κ · contaminación",
      "nominal": 0.37,
      "menos20": {
       "encender_h": 10.18,
       "apagar_h": 38.57
      },
      "mas20": {
       "encender_h": null,
       "apagar_h": null
      },
      "deja_de_ayudar": true,
      "rango_encender_h": null
     },
     {
      "parametro": "theta",
      "nombre": "θ · compuerta",
      "nominal": 37,
      "menos20": {
       "encender_h": null,
       "apagar_h": null
      },
      "mas20": {
       "encender_h": 6.94,
       "apagar_h": 24.43
      },
      "deja_de_ayudar": true,
      "rango_encender_h": null
     },
     {
      "parametro": "a",
      "nombre": "a · escala de la ley de potencia",
      "nominal": 140.4,
      "menos20": {
       "encender_h": 7.76,
       "apagar_h": 18.86
      },
      "mas20": {
       "encender_h": 14.73,
       "apagar_h": 30.51
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 6.97
     },
     {
      "parametro": "U",
      "nombre": "U · horas sin transcribir",
      "nominal": 100,
      "menos20": {
       "encender_h": 11.37,
       "apagar_h": 23.84
      },
      "mas20": {
       "encender_h": 10.69,
       "apagar_h": 25.04
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 0.68
     },
     {
      "parametro": "phi",
      "nombre": "φ · valor de una hora autoetiquetada",
      "nominal": 0.6,
      "menos20": {
       "encender_h": 11.37,
       "apagar_h": 23.84
      },
      "mas20": {
       "encender_h": 10.69,
       "apagar_h": 25.04
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 0.68
     }
    ],
    "hipercubo_publicado": {
     "descripcion": "200 combinaciones de a, alfa, c, U, phi, kappa con ±20 %, semilla 2026: las mismas de metricas.json",
     "parametros": [
      "a",
      "alfa",
      "c",
      "U",
      "phi",
      "kappa"
     ],
     "pasan": 135,
     "fallan": 65,
     "motivos": {
      "el lazo nunca baja el error 2 pp": 65
     },
     "ayuda_maxima_en_los_que_fallan_pp": {
      "p50": 0.04,
      "max": 1.98
     },
     "encender_h_en_los_que_pasan": {
      "p5": 5.77,
      "p50": 9.33,
      "p95": 17.08
     },
     "tasa_de_falla_por_mitad": {
      "a": {
       "falla_si_bajo": 0.31,
       "falla_si_alto": 0.34,
       "diferencia": 0.03
      },
      "alfa": {
       "falla_si_bajo": 0.54,
       "falla_si_alto": 0.11,
       "diferencia": -0.43
      },
      "c": {
       "falla_si_bajo": 0.14,
       "falla_si_alto": 0.51,
       "diferencia": 0.37
      },
      "U": {
       "falla_si_bajo": 0.41,
       "falla_si_alto": 0.24,
       "diferencia": -0.17
      },
      "phi": {
       "falla_si_bajo": 0.35,
       "falla_si_alto": 0.3,
       "diferencia": -0.05
      },
      "kappa": {
       "falla_si_bajo": 0.18,
       "falla_si_alto": 0.47,
       "diferencia": 0.29
      }
     },
     "alfa_c_kappa": [
      {
       "alfa": "bajo",
       "c": "alto",
       "kappa": "alto",
       "casos": 26,
       "fallan": 26
      },
      {
       "alfa": "bajo",
       "c": "alto",
       "kappa": "bajo",
       "casos": 26,
       "fallan": 15
      },
      {
       "alfa": "bajo",
       "c": "bajo",
       "kappa": "alto",
       "casos": 24,
       "fallan": 11
      },
      {
       "alfa": "alto",
       "c": "alto",
       "kappa": "alto",
       "casos": 22,
       "fallan": 9
      },
      {
       "alfa": "bajo",
       "c": "bajo",
       "kappa": "bajo",
       "casos": 24,
       "fallan": 2
      },
      {
       "alfa": "alto",
       "c": "alto",
       "kappa": "bajo",
       "casos": 26,
       "fallan": 1
      },
      {
       "alfa": "alto",
       "c": "bajo",
       "kappa": "alto",
       "casos": 28,
       "fallan": 1
      },
      {
       "alfa": "alto",
       "c": "bajo",
       "kappa": "bajo",
       "casos": 24,
       "fallan": 0
      }
     ]
    },
    "hipercubo_con_compuerta": {
     "descripcion": "200 combinaciones de los parámetros que nombra el Council, con la compuerta θ entre 29,6 y 44,4 %",
     "parametros": [
      "a",
      "alfa",
      "c",
      "kappa",
      "theta"
     ],
     "pasan": 132,
     "fallan": 68,
     "motivos": {
      "el lazo nunca baja el error 2 pp": 68
     },
     "ayuda_maxima_en_los_que_fallan_pp": {
      "p50": 0.02,
      "max": 1.9
     },
     "encender_h_en_los_que_pasan": {
      "p5": 4.98,
      "p50": 9.22,
      "p95": 16.46
     },
     "tasa_de_falla_por_mitad": {
      "a": {
       "falla_si_bajo": 0.32,
       "falla_si_alto": 0.36,
       "diferencia": 0.04
      },
      "alfa": {
       "falla_si_bajo": 0.48,
       "falla_si_alto": 0.2,
       "diferencia": -0.28
      },
      "c": {
       "falla_si_bajo": 0.22,
       "falla_si_alto": 0.46,
       "diferencia": 0.24
      },
      "kappa": {
       "falla_si_bajo": 0.22,
       "falla_si_alto": 0.46,
       "diferencia": 0.24
      },
      "theta": {
       "falla_si_bajo": 0.6,
       "falla_si_alto": 0.08,
       "diferencia": -0.52
      }
     }
    }
   },
   "v2": {
    "nominal": {
     "encender_h": 10.43,
     "apagar_h": 31.66
    },
    "uno_a_la_vez": [
     {
      "parametro": "alfa",
      "nombre": "α · qué tan rápido baja el error",
      "nominal": 0.73,
      "menos20": {
       "encender_h": 21.87,
       "apagar_h": 41.02
      },
      "mas20": {
       "encender_h": 6.69,
       "apagar_h": 24.43
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 15.18
     },
     {
      "parametro": "theta",
      "nombre": "θ · compuerta",
      "nominal": 37,
      "menos20": {
       "encender_h": 21.87,
       "apagar_h": 29.77
      },
      "mas20": {
       "encender_h": 6.94,
       "apagar_h": 31.66
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 14.93
     },
     {
      "parametro": "a",
      "nombre": "a · escala de la ley de potencia",
      "nominal": 140.4,
      "menos20": {
       "encender_h": 7.48,
       "apagar_h": 26.31
      },
      "mas20": {
       "encender_h": 13.85,
       "apagar_h": 36.71
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 6.37
     },
     {
      "parametro": "c",
      "nombre": "c · piso del error",
      "nominal": 17.24,
      "menos20": {
       "encender_h": 8.46,
       "apagar_h": 31.66
      },
      "mas20": {
       "encender_h": 13.51,
       "apagar_h": 31.27
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 5.05
     },
     {
      "parametro": "gamma",
      "nombre": "γ · rendimiento del audio autoetiquetado",
      "nominal": 0.19,
      "menos20": {
       "encender_h": 10.82,
       "apagar_h": 26.64
      },
      "mas20": {
       "encender_h": 10.18,
       "apagar_h": 36.26
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 0.64
     },
     {
      "parametro": "U",
      "nombre": "U · horas sin transcribir",
      "nominal": 100,
      "menos20": {
       "encender_h": 10.69,
       "apagar_h": 28.68
      },
      "mas20": {
       "encender_h": 10.3,
       "apagar_h": 34.09
      },
      "deja_de_ayudar": false,
      "rango_encender_h": 0.39
     }
    ],
    "hipercubo_publicado": {
     "descripcion": "200 combinaciones de a, alfa, c, U, gamma con ±20 %, semilla 2026: las mismas de metricas.json",
     "parametros": [
      "a",
      "alfa",
      "c",
      "U",
      "gamma"
     ],
     "pasan": 197,
     "fallan": 3,
     "motivos": {
      "el lazo nunca baja el error 2 pp": 3
     },
     "ayuda_maxima_en_los_que_fallan_pp": {
      "p50": 1.78,
      "max": 1.92
     },
     "encender_h_en_los_que_pasan": {
      "p5": 6.21,
      "p50": 10.69,
      "p95": 20.81
     },
     "tasa_de_falla_por_mitad": {
      "a": {
       "falla_si_bajo": 0,
       "falla_si_alto": 0.03,
       "diferencia": 0.03
      },
      "alfa": {
       "falla_si_bajo": 0.03,
       "falla_si_alto": 0,
       "diferencia": -0.03
      },
      "c": {
       "falla_si_bajo": 0.01,
       "falla_si_alto": 0.02,
       "diferencia": 0.01
      },
      "U": {
       "falla_si_bajo": 0.02,
       "falla_si_alto": 0.01,
       "diferencia": -0.01
      },
      "gamma": {
       "falla_si_bajo": 0.03,
       "falla_si_alto": 0,
       "diferencia": -0.03
      }
     }
    },
    "hipercubo_con_compuerta": {
     "descripcion": "200 combinaciones de los parámetros que nombra el Council, con la compuerta θ entre 29,6 y 44,4 %",
     "parametros": [
      "a",
      "alfa",
      "c",
      "gamma",
      "theta"
     ],
     "pasan": 183,
     "fallan": 17,
     "motivos": {
      "el lazo nunca baja el error 2 pp": 17
     },
     "ayuda_maxima_en_los_que_fallan_pp": {
      "p50": 1.42,
      "max": 1.99
     },
     "encender_h_en_los_que_pasan": {
      "p5": 5.42,
      "p50": 9.93,
      "p95": 21.33
     },
     "tasa_de_falla_por_mitad": {
      "a": {
       "falla_si_bajo": 0.07,
       "falla_si_alto": 0.1,
       "diferencia": 0.03
      },
      "alfa": {
       "falla_si_bajo": 0.17,
       "falla_si_alto": 0,
       "diferencia": -0.17
      },
      "c": {
       "falla_si_bajo": 0.05,
       "falla_si_alto": 0.12,
       "diferencia": 0.07
      },
      "gamma": {
       "falla_si_bajo": 0.1,
       "falla_si_alto": 0.07,
       "diferencia": -0.03
      },
      "theta": {
       "falla_si_bajo": 0.17,
       "falla_si_alto": 0,
       "diferencia": -0.17
      }
     }
    }
   }
  }
 },
 "control": {
  "fecha": "2026-12-21",
  "version": "v2",
  "pedido": "Ficha T3, sección 8: modelo controlado (lazo cerrado)",
  "lazo": {
   "variable_controlada": "Error del reconocedor e (WER), medido en cada ciclo",
   "referencia": "Meta de error e* = 35 % (supuesto; la fija quien decide)",
   "perillas": "Horas que se piden transcribir a mano en cada ciclo y el interruptor del autoentrenamiento",
   "perturbaciones": "Parámetros distintos a los calibrados (a, α, c, U y γ con ±20 %), contaminación no modelada, ruido y retardo de la medición",
   "ley": "D(k+1) = D(k) + sat(K·(y(k) − e*)), con el lote entre 0,25 y 2 h. El lazo se apaga si el error medido sube dos rondas seguidas o queda peor que antes de encenderlo",
   "ecuacion_lazo_cerrado": "D(k+1) = D(k) + K·(E(D(k)) − e*),  E(D) = c + a·[D·(1 + g·U/D)^γ]^(−α)",
   "costo": "Horas de transcripción de la comunidad"
  },
  "estabilidad": {
   "punto_fijo_D_h": 11.65,
   "pendiente_pp_por_h": -1.3382,
   "ganancia_K_h_por_pp": 0.3736,
   "ganancia_relativa_kr": 0.5,
   "valor_propio": 0.5,
   "condicion": "Estable si 0 < kr < 2, con kr = K·|E′(D*)|. Las horas no se devuelven, así que la perilla satura en cero y el lazo no puede oscilar: lo que se paga por una ganancia alta son horas de más",
   "valor_propio_medido": [
    {
     "kr": 0.25,
     "previsto": 0.75,
     "medido": 0.7478
    },
    {
     "kr": 0.5,
     "previsto": 0.5,
     "medido": 0.4957
    },
    {
     "kr": 0.75,
     "previsto": 0.25,
     "medido": 0.2435
    }
   ]
  },
  "nominal": {
   "cerrado": {
    "horas": 11.63,
    "error": 34.98,
    "ciclos": 7,
    "rondas": 31,
    "serie": [
     {
      "ciclo": 0,
      "D_h": 3,
      "error": 80.2,
      "lazo": false
     },
     {
      "ciclo": 1,
      "D_h": 5,
      "error": 60.6,
      "lazo": true
     },
     {
      "ciclo": 2,
      "D_h": 7,
      "error": 51.15,
      "lazo": true
     },
     {
      "ciclo": 3,
      "D_h": 9,
      "error": 45.26,
      "lazo": true
     },
     {
      "ciclo": 4,
      "D_h": 11,
      "error": 36.01,
      "lazo": true
     },
     {
      "ciclo": 5,
      "D_h": 11.38,
      "error": 35.34,
      "lazo": true
     },
     {
      "ciclo": 6,
      "D_h": 11.63,
      "error": 34.98,
      "lazo": true
     }
    ]
   },
   "abierto": {
    "horas": 11.65,
    "error": 34.95,
    "sin_lazo": 40.62
   }
  },
  "caso_desfavorable": {
   "descripcion": "α 15 % menor y c 15 % mayor que los calibrados",
   "cerrado": {
    "horas": 28.19,
    "error": 35,
    "ciclos": 24,
    "serie": [
     {
      "ciclo": 0,
      "D_h": 3,
      "error": 90.83,
      "lazo": false
     },
     {
      "ciclo": 1,
      "D_h": 5,
      "error": 71.55,
      "lazo": true
     },
     {
      "ciclo": 2,
      "D_h": 7,
      "error": 61.8,
      "lazo": true
     },
     {
      "ciclo": 3,
      "D_h": 9,
      "error": 55.74,
      "lazo": true
     },
     {
      "ciclo": 4,
      "D_h": 11,
      "error": 51.53,
      "lazo": true
     },
     {
      "ciclo": 5,
      "D_h": 13,
      "error": 48.39,
      "lazo": true
     },
     {
      "ciclo": 6,
      "D_h": 15,
      "error": 45.92,
      "lazo": true
     },
     {
      "ciclo": 7,
      "D_h": 17,
      "error": 43.83,
      "lazo": true
     },
     {
      "ciclo": 8,
      "D_h": 19,
      "error": 41.92,
      "lazo": true
     },
     {
      "ciclo": 9,
      "D_h": 21,
      "error": 39.9,
      "lazo": true
     },
     {
      "ciclo": 10,
      "D_h": 22.83,
      "error": 37.97,
      "lazo": true
     },
     {
      "ciclo": 11,
      "D_h": 23.94,
      "error": 37.05,
      "lazo": true
     },
     {
      "ciclo": 12,
      "D_h": 24.71,
      "error": 36.57,
      "lazo": true
     },
     {
      "ciclo": 13,
      "D_h": 25.29,
      "error": 36.23,
      "lazo": true
     },
     {
      "ciclo": 14,
      "D_h": 25.76,
      "error": 36,
      "lazo": true
     },
     {
      "ciclo": 15,
      "D_h": 26.13,
      "error": 35.82,
      "lazo": true
     },
     {
      "ciclo": 16,
      "D_h": 26.43,
      "error": 35.68,
      "lazo": true
     },
     {
      "ciclo": 17,
      "D_h": 26.69,
      "error": 35.57,
      "lazo": true
     },
     {
      "ciclo": 18,
      "D_h": 26.94,
      "error": 35.48,
      "lazo": true
     },
     {
      "ciclo": 19,
      "D_h": 27.19,
      "error": 35.37,
      "lazo": true
     },
     {
      "ciclo": 20,
      "D_h": 27.44,
      "error": 35.28,
      "lazo": true
     },
     {
      "ciclo": 21,
      "D_h": 27.69,
      "error": 35.18,
      "lazo": true
     },
     {
      "ciclo": 22,
      "D_h": 27.94,
      "error": 35.09,
      "lazo": true
     },
     {
      "ciclo": 23,
      "D_h": 28.19,
      "error": 35,
      "lazo": true
     }
    ]
   },
   "abierto": {
    "horas": 11.65,
    "error": 50.42
   },
   "horas_sin_lazo": 36.08
  },
  "criterio": "Un caso se sostiene si termina con el error en la meta o por debajo, con una tolerancia de 2 pp, antes de 120 h",
  "escenarios": [
   {
    "clave": "parametros",
    "nombre": "Parámetros con ±20 %",
    "R_cerrado": 1,
    "R_abierto": 0.57,
    "abierto_se_queda_corto": 86,
    "abierto_transcribe_de_mas": 81,
    "error_final_cerrado": {
     "p5": 31.87,
     "p50": 34.75,
     "p95": 34.98
    },
    "error_final_abierto": {
     "p5": 27.55,
     "p50": 35.31,
     "p95": 50.53
    },
    "horas_cerrado": {
     "p5": 7,
     "p50": 12.26,
     "p95": 26.18
    },
    "horas_de_mas_cerrado": {
     "p5": 0,
     "p50": 0.19,
     "p95": 1.62
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": 2.31,
     "p50": 4.85,
     "p95": 7.54
    },
    "ciclos": {
     "p5": 3,
     "p50": 6,
     "p95": 23
    },
    "rondas": {
     "p5": 9,
     "p50": 23,
     "p95": 80
    },
    "lazo_apagado": 0
   },
   {
    "clave": "ruido",
    "nombre": "Además, ruido al medir el error (N = 1000 palabras)",
    "R_cerrado": 0.97,
    "R_abierto": 0.57,
    "abierto_se_queda_corto": 86,
    "abierto_transcribe_de_mas": 81,
    "error_final_cerrado": {
     "p5": 31.87,
     "p50": 34.55,
     "p95": 36.52
    },
    "error_final_abierto": {
     "p5": 27.55,
     "p50": 35.31,
     "p95": 50.53
    },
    "horas_cerrado": {
     "p5": 7,
     "p50": 12.38,
     "p95": 26.71
    },
    "horas_de_mas_cerrado": {
     "p5": -1.85,
     "p50": 0.47,
     "p95": 3.49
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": 1.74,
     "p50": 4.56,
     "p95": 9.11
    },
    "ciclos": {
     "p5": 3,
     "p50": 6,
     "p95": 17
    },
    "rondas": {
     "p5": 5,
     "p50": 19,
     "p95": 50
    },
    "lazo_apagado": 15
   },
   {
    "clave": "retardo",
    "nombre": "Además, la medición llega un ciclo tarde",
    "R_cerrado": 1,
    "R_abierto": 0.57,
    "abierto_se_queda_corto": 86,
    "abierto_transcribe_de_mas": 81,
    "error_final_cerrado": {
     "p5": 31.67,
     "p50": 33.98,
     "p95": 34.97
    },
    "error_final_abierto": {
     "p5": 27.55,
     "p50": 35.31,
     "p95": 50.53
    },
    "horas_cerrado": {
     "p5": 7,
     "p50": 13,
     "p95": 26.12
    },
    "horas_de_mas_cerrado": {
     "p5": 0.02,
     "p50": 0.7,
     "p95": 1.86
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": 2.15,
     "p50": 4.42,
     "p95": 7.48
    },
    "ciclos": {
     "p5": 3,
     "p50": 6,
     "p95": 19
    },
    "rondas": {
     "p5": 9,
     "p50": 19,
     "p95": 61
    },
    "lazo_apagado": 0
   },
   {
    "clave": "ruido_y_retardo",
    "nombre": "Ruido y retardo a la vez",
    "R_cerrado": 0.97,
    "R_abierto": 0.57,
    "abierto_se_queda_corto": 86,
    "abierto_transcribe_de_mas": 81,
    "error_final_cerrado": {
     "p5": 31.05,
     "p50": 34,
     "p95": 36.08
    },
    "error_final_abierto": {
     "p5": 27.55,
     "p50": 35.31,
     "p95": 50.53
    },
    "horas_cerrado": {
     "p5": 7,
     "p50": 13,
     "p95": 27.37
    },
    "horas_de_mas_cerrado": {
     "p5": -1.71,
     "p50": 1.06,
     "p95": 4.52
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": 1.49,
     "p50": 4.03,
     "p95": 9.11
    },
    "ciclos": {
     "p5": 3,
     "p50": 6,
     "p95": 16
    },
    "rondas": {
     "p5": 5,
     "p50": 18,
     "p95": 39
    },
    "lazo_apagado": 15
   },
   {
    "clave": "contaminacion",
    "nombre": "Además, una contaminación que el modelo no tiene (κd = 0,37, la de v1)",
    "R_cerrado": 1,
    "R_abierto": 0.63,
    "abierto_se_queda_corto": 74,
    "abierto_transcribe_de_mas": 87,
    "error_final_cerrado": {
     "p5": 34.12,
     "p50": 34.91,
     "p95": 34.99
    },
    "error_final_abierto": {
     "p5": 27.96,
     "p50": 35.24,
     "p95": 44.3
    },
    "horas_cerrado": {
     "p5": 9.26,
     "p50": 17.19,
     "p95": 35.58
    },
    "horas_de_mas_cerrado": {
     "p5": -0.01,
     "p50": 0.15,
     "p95": 0.62
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": -0.38,
     "p50": 0.04,
     "p95": 0.9
    },
    "ciclos": {
     "p5": 5,
     "p50": 10,
     "p95": 23
    },
    "rondas": {
     "p5": 10,
     "p50": 15,
     "p95": 23
    },
    "lazo_apagado": 61
   },
   {
    "clave": "contaminacion_y_ruido",
    "nombre": "Contaminación y ruido a la vez",
    "R_cerrado": 0.945,
    "R_abierto": 0.63,
    "abierto_se_queda_corto": 74,
    "abierto_transcribe_de_mas": 87,
    "error_final_cerrado": {
     "p5": 33.35,
     "p50": 35,
     "p95": 37.09
    },
    "error_final_abierto": {
     "p5": 27.96,
     "p50": 35.24,
     "p95": 44.3
    },
    "horas_cerrado": {
     "p5": 9,
     "p50": 17,
     "p95": 35.16
    },
    "horas_de_mas_cerrado": {
     "p5": -3.71,
     "p50": 0.29,
     "p95": 2.28
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": -2.1,
     "p50": 0.15,
     "p95": 4.05
    },
    "ciclos": {
     "p5": 4,
     "p50": 9,
     "p95": 18
    },
    "rondas": {
     "p5": 4,
     "p50": 14,
     "p95": 26
    },
    "lazo_apagado": 29
   },
   {
    "clave": "lote_pequeno",
    "nombre": "Lote máximo de media hora por ciclo",
    "R_cerrado": 1,
    "R_abierto": 0.57,
    "abierto_se_queda_corto": 86,
    "abierto_transcribe_de_mas": 81,
    "error_final_cerrado": {
     "p5": 33.24,
     "p50": 34.85,
     "p95": 34.99
    },
    "error_final_abierto": {
     "p5": 27.55,
     "p50": 35.31,
     "p95": 50.53
    },
    "horas_cerrado": {
     "p5": 6.5,
     "p50": 12,
     "p95": 26.14
    },
    "horas_de_mas_cerrado": {
     "p5": -0.02,
     "p50": 0.12,
     "p95": 0.33
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": 3.16,
     "p50": 5.19,
     "p95": 7.56
    },
    "ciclos": {
     "p5": 8,
     "p50": 20,
     "p95": 51
    },
    "rondas": {
     "p5": 22,
     "p50": 62,
     "p95": 149
    },
    "lazo_apagado": 0
   },
   {
    "clave": "lote_grande",
    "nombre": "Lote máximo de 5 h por ciclo",
    "R_cerrado": 1,
    "R_abierto": 0.57,
    "abierto_se_queda_corto": 86,
    "abierto_transcribe_de_mas": 81,
    "error_final_cerrado": {
     "p5": 30.63,
     "p50": 34.3,
     "p95": 34.99
    },
    "error_final_abierto": {
     "p5": 27.55,
     "p50": 35.31,
     "p95": 50.53
    },
    "horas_cerrado": {
     "p5": 8,
     "p50": 13,
     "p95": 26.06
    },
    "horas_de_mas_cerrado": {
     "p5": -0.02,
     "p50": 0.49,
     "p95": 2.62
    },
    "ahorro_frente_a_sin_lazo_h": {
     "p5": 1.67,
     "p50": 4.57,
     "p95": 7.62
    },
    "ciclos": {
     "p5": 2,
     "p50": 3,
     "p95": 19
    },
    "rondas": {
     "p5": 5,
     "p50": 9,
     "p95": 75
    },
    "lazo_apagado": 0
   }
  ],
  "fpic": {
   "descripcion": "FPIC sobre v0 donde el Atlas muestra oscilación: D = 60 h, θ = 25,3 %, compuerta de ancho s = 0,3 pp",
   "punto_fijo": 25.4355,
   "derivada": -1.4441,
   "N_minimo": 0.4441,
   "N_usado": 1,
   "valor_propio_abierto": -1.4441,
   "valor_propio_cerrado": -0.7221,
   "amplitud_abierto_pp": 1.2884,
   "amplitud_cerrado_pp": 0.00000118,
   "lectura": "Con N mayor que |f′(e*)| − 1 la oscilación desaparece. Con compuerta dura (s = 0) la derivada no está acotada y ningún N finito alcanza: primero hay que suavizar la compuerta"
  }
 },
 "literatura": {
  "Bartelds2023_autoentrenamiento": {
   "cita": "Bartelds, M., San, N., McDonnell, B., Jurafsky, D., & Wieling, M. (2023). Making more of little data: Improving low-resource automatic speech recognition using data augmentation. En Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics (Vol. 1, pp. 715–729). ACL. https://doi.org/10.18653/v1/2023.acl-long.42",
   "doi": "10.18653/v1/2023.acl-long.42",
   "nota": "WER en porcentaje, leído de los valores impresos sobre las barras de cada figura. Modelo XLS-R de 317 M ajustado con 24, 48, 96 o 192 min transcritos. «st» es el alumno entrenado con los minutos transcritos más el resto de los 192 min con transcripción automática (168, 144 y 96 min). Autoentrenamiento estándar, sin filtro de confianza (§1, p. 716, y §4.1, p. 718). Los consentimientos y la licencia de los datos son los de la fuente.",
   "horas_transcritas": [
    0.4,
    0.8,
    1.6,
    3.2
   ],
   "horas_autoetiquetadas_una_ronda": [
    2.8,
    2.4,
    1.6
   ],
   "una_ronda": {
    "prueba": {
     "figura": "3",
     "pagina": 720,
     "lenguas": {
      "gronings": {
       "nombre": "Gronings",
       "base": [
        33.2,
        25.2,
        20.2,
        15.5
       ],
       "st": [
        28.6,
        23,
        18.3
       ]
      },
      "frison": {
       "nombre": "Frisón occidental",
       "base": [
        45.7,
        38.2,
        30.7,
        26.1
       ],
       "st": [
        42.8,
        35.2,
        28.9
       ]
      },
      "besemah": {
       "nombre": "Besemah",
       "base": [
        51.7,
        42.3,
        35.9,
        31.6
       ],
       "st": [
        47.1,
        39.8,
        35.9
       ]
      },
      "nasal": {
       "nombre": "Nasal",
       "base": [
        59.1,
        50.9,
        45.3,
        41.3
       ],
       "st": [
        55.2,
        48.5,
        43.7
       ]
      }
     }
    },
    "desarrollo": {
     "figura": "6",
     "pagina": 726,
     "lenguas": {
      "gronings": {
       "nombre": "Gronings",
       "base": [
        30.5,
        24.4,
        19.5,
        15.6
       ],
       "st": [
        27.3,
        21.6,
        17.8
       ]
      },
      "frison": {
       "nombre": "Frisón occidental",
       "base": [
        45.5,
        37.8,
        30.5,
        26.3
       ],
       "st": [
        42.3,
        35.3,
        29.4
       ]
      },
      "besemah": {
       "nombre": "Besemah",
       "base": [
        49,
        40.2,
        34,
        30.1
       ],
       "st": [
        44.2,
        37.1,
        33.9
       ]
      },
      "nasal": {
       "nombre": "Nasal",
       "base": [
        55.5,
        48,
        42.4,
        38.4
       ],
       "st": [
        51.7,
        46.3,
        40.7
       ]
      }
     }
    },
    "preentrenado_prueba": {
     "figura": "4",
     "pagina": 721,
     "lenguas": {
      "gronings": {
       "nombre": "Gronings con preentrenamiento continuo",
       "base": [
        30.1,
        25.2,
        19.3,
        14.4
       ],
       "st": [
        28.2,
        22.6,
        18.3
       ]
      }
     }
    },
    "preentrenado_desarrollo": {
     "figura": "7",
     "pagina": 727,
     "lenguas": {
      "gronings": {
       "nombre": "Gronings con preentrenamiento continuo",
       "base": [
        27.2,
        23.1,
        18.2,
        14.6
       ],
       "st": [
        26.9,
        21,
        17.7
       ]
      }
     }
    }
   },
   "rondas": {
    "horas_transcritas": 0.4,
    "horas_autoetiquetadas_acumuladas": [
     2.8,
     5.6,
     11.2
    ],
    "prueba": {
     "figura": "5a",
     "pagina": 722,
     "wer": [
      33.2,
      28.6,
      28.1,
      26.4
     ]
    },
    "desarrollo": {
     "figura": "8",
     "pagina": 727,
     "wer": [
      30.5,
      27.3,
      27.7,
      25.7
     ]
    },
    "fuera_de_dominio": {
     "figura": "5b",
     "pagina": 722,
     "base": [
      43.1,
      34.8,
      31.7,
      27.1
     ],
     "wer": [
      43.1,
      38.3,
      37.5,
      36.2
     ]
    }
   }
  },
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

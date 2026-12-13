/* Generado por scripts/construir_datos.js a partir de data/*.json y literatura/*.json. No se edita a mano. */
window.TURPIAL_DATOS = {
 "identidad": {
  "paquete": "TURPIAL",
  "significado_es": "Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas",
  "significado_en": "Threshold-gated Unlabeled Retraining with Pseudo-labels for Indigenous Audio Learning",
  "dashboard": "Lente TURPIAL",
  "modelo": "TURPIAL-Core",
  "release_tablero": "0.5.0",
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
  "proposito": "Para la comunidad ikun que decide cuántas horas transcribir, TURPIAL muestra cuándo el autoentrenamiento ayuda o contamina. A diferencia de la ley de potencia, modela la compuerta. Lo sabremos cuando el umbral se verifique dos veces.",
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
     "t50_s": 0.00788,
     "t95_s": 0.00848,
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
     "tiempo": 0.99212,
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
     "t50_s": 0.01796,
     "t95_s": 0.0184,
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
     "script": "tests/test_artefactos.test.js"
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
     "tiempo": 0.98204,
     "robustez": 0.69484,
     "utilidad": 0.74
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
     "t50_s": 0.01943,
     "t95_s": 0.02006,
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
     "script": "tests/test_artefactos.test.js"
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
     "tiempo": 0.98057,
     "robustez": 0.69484,
     "utilidad": 0.74
    }
   }
  }
 },
 "trl": null,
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

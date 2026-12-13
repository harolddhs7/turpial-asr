/* Generado por scripts/construir_datos.js a partir de data/*.json y literatura/*.json. No se edita a mano. */
window.TURPIAL_DATOS = {
 "identidad": {
  "paquete": "TURPIAL",
  "significado_es": "Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas",
  "significado_en": "Threshold-gated Unlabeled Retraining with Pseudo-labels for Indigenous Audio Learning",
  "dashboard": "Lente TURPIAL",
  "modelo": "TURPIAL-Core",
  "release_tablero": "0.4.0",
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
 "metricas": null,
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

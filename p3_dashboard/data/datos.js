/* Generado por scripts/construir_datos.js a partir de data/*.json y literatura/*.json. No se edita a mano. */
window.TURPIAL_DATOS = {
 "identidad": {
  "paquete": "TURPIAL",
  "significado_es": "Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas",
  "significado_en": "Threshold-gated Unlabeled Retraining with Pseudo-labels for Indigenous Audio Learning",
  "dashboard": "Lente TURPIAL",
  "modelo": "TURPIAL-Core",
  "release_tablero": "0.3.0",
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
 "literatura": {}
};

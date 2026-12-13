# Roadmap de evolución de TURPIAL‑Core

Cada versión existe por una razón científica, que viene de un fenómeno del Atlas, de una discrepancia o de una pregunta del Council. Las fechas de v2 y v3 son metas; v0 y v1 ya corren y están verificadas ×2.

| Versión | Semver | Fecha | Qué entra | Por qué existe | Estado y evidencia |
|---|---|---|---|---|---|
| v0 | 0.1.0 | 7‑dic‑2026 | Modelo Semilla: lazo de autoentrenamiento con compuerta logística de ancho fijo s | Preguntar cuándo ayuda y cuándo contamina el autoentrenamiento, que la ley de potencia sola no puede decir | Verificado ×2 (A01, error 0,046 %); `p1_modelo/models/v0.js` |
| v1 | 1.0.0 | 13‑dic‑2026 | El ancho de la compuerta sale del error de medir el WER con N palabras: s(e) = √(e(100 − e)/N) | El Atlas mostró que el régimen depende de s (A04) y v0 lo fijaba sin dato; además el tamaño de la validación es algo que la comunidad decide | Verificado ×2 (A06, error 0,022 %); `p1_modelo/models/v1.js` |
| v2 | 2.0.0 | enero de 2027 (meta) | Compuerta con control: θ se ajusta entre rondas por retroalimentación (P o PI con saturación) para no pasar a contaminar | Con la compuerta fija el lazo contamina desde unas 24,5 h, y la entrevista simulada pidió ver compuertas más exigentes; enlaza con el laboratorio de control de la semana 3 | Por construir |
| v3 | 3.0.0 | 2027, con la comunidad (meta) | Dos estados: el WER y la fracción de pseudoetiquetas con error acumulado, calibrados con una ronda real en ikun | El modelo de un estado no tiene memoria del error acumulado y el Council señaló que falta validar contra una curva real de autoentrenamiento | Por construir; depende del hito TRL 5 y del consentimiento de la comunidad |
| lit‑Gu2023 | externa | 13‑dic‑2026 | Ley de escala del WER contra horas anotadas (Gu et al., 2023) | Contraste con lo publicado (M6) | Reproducción con error 0,058 %; `p1_modelo/models/lit_Gu2023.js` |

Agregar una versión es un archivo nuevo en `p1_modelo/models/` y una línea `<script>` en la Lente; el selector M5 la muestra sola (prueba de la versión fantasma en `tests/test_m5.test.js`).

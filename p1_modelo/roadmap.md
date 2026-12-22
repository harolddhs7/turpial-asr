# Roadmap de evolución de TURPIAL‑Core

Cada versión existe por una razón científica, que viene de un fenómeno del Atlas, de una discrepancia o de una pregunta del Council. v0, v1 y v2 corren y están verificadas ×2. v2.1 agrega el lazo cerrado sin cambiar la ecuación de la planta. v3 es una meta.

| Versión | Semver | Fecha | Qué entra | Por qué existe | Estado y evidencia |
|---|---|---|---|---|---|
| v0 | 0.1.0 | 7‑dic‑2026 | Modelo Semilla: lazo de autoentrenamiento con compuerta logística de ancho fijo s | Preguntar cuándo ayuda y cuándo contamina el autoentrenamiento, que la ley de potencia sola no puede decir | Verificado ×2 (A01, error 0,046 %). `p1_modelo/models/v0.js` |
| v1 | 1.0.0 | 13‑dic‑2026 | El ancho de la compuerta sale del error de medir el WER con N palabras: s(e) = √(e(100 − e)/N) | El Atlas mostró que el régimen depende de s (A04) y v0 lo fijaba sin dato | Verificado ×2 (A06, error 0,022 %). **No pasó la validación por rondas** (4,17 pp). `p1_modelo/models/v1.js` |
| v2 | 2.0.0 | 21‑dic‑2026 | Horas efectivas con rendimiento decreciente: De = D·(1 + g·U/D)^γ, con γ = 0,185. Salen φ y κ | v1 sumaba el audio autoetiquetado a las horas transcritas y falló al predecir las rondas 2 y 3 de Bartelds et al. (2023). El Council pidió respaldar la parte del lazo, que venía de un solo dato | Verificado ×2 (despegue y apagado, error 0,095 %). Predice las rondas 2 y 3 con 0,48 pp y once experimentos en cuatro lenguas con 0,71 pp. R = 0,99. `p1_modelo/models/v2.js`, `tests/test_v2.test.js` |
| v2.1 | 2.1.0 | 21‑dic‑2026 | Lazo cerrado sobre v2: las horas de cada lote salen del error medido, D(k+1) = D(k) + sat(K·(y − e*)), y el autoentrenamiento se apaga si el error sube dos rondas o queda peor que antes de encenderlo | La Ficha T3 pidió llevar el modelo a lazo cerrado. Con la calibración prestada, un plan fijo de horas solo llega a la meta en 57 % de los casos | Valor propio previsto y medido (1 − kr). R en lazo cerrado de 1,00, y de 0,97 con ruido de medición. `p3_dashboard/modules/m11_control.js`, `tests/test_control.test.js` |
| v3 | 3.0.0 | 2027, con la comunidad (meta) | γ, a, α y c calibrados con rondas reales del ikun, y un segundo estado para el error acumulado solo si v2 falla con esos datos | El supuesto S11: γ se midió con un modelo preentrenado y menos de 4 h transcritas | Por construir. Depende del hito TRL 5 y del consentimiento de la comunidad |
| lit‑Gu2023 | externa | 13‑dic‑2026 | Ley de escala del WER contra horas anotadas (Gu et al., 2023) | Contraste con lo publicado (M6) | Reproducción con error 0,058 %. `p1_modelo/models/lit_Gu2023.js` |

La v2 que anunciaba este roadmap el 13‑dic era una compuerta con control. La validación cambió el orden: primero hubo que corregir la ecuación del lazo (v2) y el control llegó después (v2.1), sobre las horas y el apagado en lugar de sobre θ.

Agregar una versión es un archivo nuevo en `p1_modelo/models/` y una línea `<script>` en la Lente. El selector M5 la muestra sola (prueba de la versión fantasma en `tests/test_m5.test.js`).

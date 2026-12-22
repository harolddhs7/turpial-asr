# Preregistro de la validación del hito TRL 4

**Fecha:** 14‑dic‑2026, antes de correr cualquier recálculo. Queda fijado con la etiqueta git `preregistro-trl4`, posterior a la release v1.0.0‑rc. Lo que aquí se escribe no se cambia después de ver los resultados; si algo cambia, se registra como desviación con su razón.

## 1. Curva publicada por rondas

Bartelds, M., San, N., McDonnell, B., Jurafsky, D., & Wieling, M. (2023). Making more of little data: Improving low‑resource automatic speech recognition using data augmentation. En *Proceedings of the 61st Annual Meeting of the Association for Computational Linguistics* (Vol. 1, pp. 715–729). ACL. https://doi.org/10.18653/v1/2023.acl-long.42

Gronings, conjunto de prueba, autoentrenamiento iterativo con XLS‑R a partir de 24 min transcritos (figura 3, p. 6, y figura 5a, p. 8; datos verificados en el Cerebro digital, nota «Bartelds et al. 2023»).

| Ronda | Horas transcritas D | Horas autoetiquetadas | WER de prueba | Uso en la validación |
|---|---|---|---|---|
| 0 | 0,4 h (24 min) | 0 | 33,2 % | Condición inicial e₀ |
| 1 | 0,4 h | 2,8 h (168 min) | 28,6 % | Calibra κ |
| 2 | 0,4 h | 5,6 h (336 min) | 28,1 % | Reservada, se predice |
| 3 | 0,4 h | 11,2 h (672 min) | 26,4 % | Reservada, se predice |

## 2. Cómo se mapea al modelo

- Una ronda del autoentrenamiento es un paso del mapa: e(n) = F(e(n−1); D = 0,4 h, U = U_n), con U_n = 2,8, 5,6 y 11,2 h.
- Ley de potencia sin lazo del gronings con el ajuste publicado en el Cerebro (cuatro tamaños, XLS‑R): a = 19,885, α = 0,4311, c = 3,60 % (RMSE 0,247 pp). No se reajusta.
- φ = 0,60 (Kahn et al., 2020), igual que en TURPIAL‑Core.
- Compuerta abierta (g = 1): la fuente usa todas las transcripciones generadas. Antes de correr se verifica en la sección de métodos (p. 4) que no haya filtro de confianza; si lo hubiera, se registra como desviación.
- κ se calibra con la ronda 1 únicamente, de modo que F(33,2; U₁) = 28,6 %.

## 3. Criterio de aceptación (fijado hoy)

1. **Predicción:** con κ fijado en la ronda 1, el error absoluto medio de las rondas 2 y 3 es de 2 pp o menos. Si es mayor, el modelo de un estado no reproduce la dinámica del autoentrenamiento y no se declara TRL 4.
2. **Robustez:** R se recalcula con la misma conclusión y el mismo umbral de 2 pp, sobre estos rangos fijados hoy:
   - a, α y c se toman como conjuntos completos de los seis ajustes de WER publicados en el Cerebro (náhuatl y mixteco de Shi et al., 2021; gronings, frisón occidental, besemah y nasal de Bartelds et al., 2023), porque los tres parámetros están correlacionados y no deben muestrearse por separado;
   - φ en [0,48; 0,72] y U en [80; 120] h, igual que hoy;
   - κ en ±20 % alrededor del valor calibrado con la ronda 1.
   Se informa además el R con ±20 % en todos los parámetros, que hoy es 0,69. TRL 4 exige R ≥ 0,9 con los rangos de este preregistro.
3. **Pruebas:** `npm test` en verde, con una prueba nueva para la predicción de las rondas reservadas y con `test_robustez` reproduciendo el R guardado.

## 4. Lo que haría fallar el hito

- Que el error de predicción de las rondas 2 y 3 supere 2 pp.
- Que R con los rangos preregistrados quede por debajo de 0,9.
- Que la fuente sí filtre por confianza y el mapeo deba cambiar. En ese caso se registra la desviación y se repite la predicción sin tocar el criterio.

Si el hito falla, el 22‑dic se presenta TRL 3 con el mapa de la región que falla y la conclusión condicionada a esa región, como dice `p3_dashboard/data/trl.json`.

---

## 5. Resultados y desviaciones (21‑dic‑2026)

Lo de arriba quedó fijado el 14‑dic y no se cambió. Los resultados salen de `scripts/validacion_trl4.js`, que escribe `p3_dashboard/data/validacion_trl4.json`, y los reproduce `tests/test_v2.test.js`. La fuente usa un autoentrenamiento estándar sin filtro de confianza (§1, p. 716, y §4.1, p. 718), así que el mapeo con la compuerta abierta se mantuvo.

### 5.1 Resultado de v1, tal como se preregistró

| Ronda | Observado | v1 predice | Error |
|---|---|---|---|
| 1 (calibra κ = 0,391) | 28,6 % | 28,6 % | 0 |
| 2 (reservada) | 28,1 % | 24,8 % | −3,3 pp |
| 3 (reservada) | 26,4 % | 21,3 % | −5,1 pp |

El error absoluto medio es de 4,17 pp y el criterio pedía 2 pp o menos. **v1 no pasa el criterio 1.** La robustez con los rangos preregistrados es R = 0,31. Según la sección 4, el modelo de un estado de v1 no reproduce la dinámica del autoentrenamiento.

La causa está en una ecuación. v1 suma el audio autoetiquetado a las horas transcritas (De = D + φU) y por eso predice que duplicar ese audio sigue bajando el error con la misma fuerza. La fuente dice lo contrario: el beneficio de agregar más datos autoetiquetados disminuye (p. 722).

### 5.2 Desviación 1: se valida v2, formulada después de ver el resultado de v1

v2 cambia la ecuación de las horas efectivas a De = D·(1 + g·U/D)^γ y retira el término κ·ρ·e (`p1_modelo/models/v2.js`). Se repitió el mismo protocolo sin cambiar los datos, la ronda de calibración ni el criterio: γ se calibra solo con la ronda 1 y da 0,185.

| Ronda | Observado | v2 predice | Error |
|---|---|---|---|
| 1 (calibra γ) | 28,6 % | 28,6 % | 0 |
| 2 (reservada) | 28,1 % | 27,4 % | −0,7 pp |
| 3 (reservada) | 26,4 % | 26,2 % | −0,2 pp |

El error absoluto medio es de 0,48 pp. **v2 pasa el criterio 1.** Como la forma de v2 se eligió después de conocer las rondas 2 y 3, esto no cuenta como una predicción a ciegas, y por eso se agregaron comprobaciones con datos que no intervinieron en esa elección, todas con el mismo γ y sin recalibrar:

- Rondas 2 y 3 en el conjunto de desarrollo (figura 8), con 1,26 pp de error medio, y en la prueba fuera de dominio (figura 5b), con 0,13 pp.
- Once experimentos de una ronda con 24, 48 y 96 min transcritos en gronings, frisón occidental, besemah y nasal (figura 3), con 0,71 pp de error medio y 1,67 pp de máximo. En las tres lenguas que no se usaron para calibrar el error medio es de 0,77 pp.
- Los doce experimentos del conjunto de desarrollo (figura 6), con 0,72 pp.
- Otro modelo de base, con preentrenamiento continuo (figuras 4 y 7), con 0,73 pp de error medio y un caso de 2,33 pp.
- La decisión «¿el lazo baja el error al menos 2 pp?» coincide con lo observado en 12 de 12 experimentos de prueba y en 10 de 12 de desarrollo.

Al calibrar γ con cada lengua por separado sale entre 0,14 y 0,19, lo que indica que el parámetro se transfiere entre lenguas dentro de ±20 %.

Antes de elegir la forma de v2 se compararon cuatro, calibradas con los experimentos de una ronda y evaluadas en las rondas 2 y 3 (`scripts/exploracion_formas_v2.js`). La forma aditiva de v1 dio entre 2,7 y 3,6 pp de error, una saturación entre 1,1 y 1,8 pp, una ponderación por calidad entre 4,3 y 4,7 pp y la de potencia, que es la de v2, entre 0,3 y 0,7 pp.

### 5.3 Desviación 2: el criterio de robustez se cumple con ±20 % y no con los seis ajustes

| Robustez de la conclusión | v1 | v2 |
|---|---|---|
| 13 casos numéricos y 200 combinaciones de parámetros con ±20 % (el R de `metricas.json`) | 0,69 | **0,99** |
| Rangos del preregistro: los seis ajustes publicados como conjuntos | 0,31 | **0,38** |

Con los rangos preregistrados v2 no llega a 0,9. El umbral de horas existe en todos los casos de los dos reconocedores entrenados desde cero (náhuatl, 33 de 33, y mixteco, 34 de 34) y en ninguno de los cuatro que parten de un modelo preentrenado. En gronings, frisón y besemah el lazo ya ayuda a las 3 h, y en nasal no llega a 2 pp dentro de 3 a 120 h. La fuente respalda esa lectura, porque en las cuatro lenguas el autoentrenamiento ayudó desde 24 min transcritos.

Por eso la conclusión queda condicionada: **el umbral de horas vale para un reconocedor entrenado desde cero; con uno preentrenado el lazo se enciende desde el inicio.** Los rangos de φ y κ del preregistro no aplican a v2, que no tiene esos parámetros, y se reemplazaron por γ con ±20 %.

### 5.4 Qué se declara

- Criterio 1, predicción por rondas: no lo cumple v1 y lo cumple v2, con la desviación 1.
- Criterio 2, robustez: v2 llega a 0,99 con ±20 % y a 0,38 con los seis ajustes. En su forma literal no se cumple.
- Criterio 3, pruebas: `npm test` en verde con 64 pruebas. `test_robustez` reproduce el R guardado y `test_v2` la predicción de las rondas.

El nivel TRL que se declara con esta evidencia y sus salvedades está en `p3_dashboard/data/trl.json`.


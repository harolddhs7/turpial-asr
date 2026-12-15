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

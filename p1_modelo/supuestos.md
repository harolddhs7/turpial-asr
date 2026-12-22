# Supuestos de TURPIAL‑Core y su efecto si fallan

Cada supuesto dice qué pasa con la recomendación si no se cumple, cómo se pone a prueba y qué versión o hito lo atiende. Las cifras salen de `p3_dashboard/data/metricas.json`, `sensibilidad.json` y `validacion_trl4.json`. Desde el 21‑dic‑2026 la versión de referencia es v2, la que pasó la validación por rondas. Los supuestos S2, S3, S6 y S9 eran de v0 y v1 y se dejan con lo que pasó con ellos.

| # | Supuesto | Dónde entra | Efecto si falla | Cómo se pone a prueba | Estado |
|---|---|---|---|---|---|
| S1 | La ley de potencia con piso ajustada al náhuatl de Puebla (a = 140,40, α = 0,730, c = 17,24 %) describe al ikun | a, α, c en todas las versiones | El despegue se mueve. En v2, con ±20 % en los parámetros queda entre 6,2 y 20,8 h. Con α 20 % menor pasa de 10,4 a 21,9 h | Ajustar c + a·D^(−α) con al menos tres tamaños de D que cubran un orden de magnitud de horas en ikun. La Lente lo hace en Experimentos (M10) | Abierto. Hito TRL 5 |
| S2 | Una fracción κ = 0,37 del error de las pseudoetiquetas pasa al modelo siguiente | κ de v0 y v1, calibrado con un solo dato | Era la tercera causa de los 65 casos que fallan en v1 | Validación por rondas del 21‑dic | **Retirado en v2.** Con los doce experimentos de una ronda κ ajustado es 0,01 |
| S3 | Una hora autoetiquetada vale φ = 0,60 de una hora transcrita | φ de v0 y v1 (Kahn et al., 2020, inglés) | v1 predice las rondas 2 y 3 con 4,2 pp de error | Validación por rondas del 21‑dic | **Reemplazado en v2** por S10 |
| S4 | Hay U = 100 h de audio sin transcribir | U, escenario sintético | Con 20 % menos audio el apagado baja de 31,4 a 28,7 h y el despegue casi no cambia | Inventario real del archivo de audio de la comunidad, sin publicar los audios | Abierto. Hito TRL 5 |
| S5 | El error del reconocedor cabe en un solo estado, el WER | Estructura del mapa | No representa errores que se acumulan durante varias rondas | Curva publicada por rondas: v2 la predice con 0,48 pp, así que un estado basta en ese rango | Sostenido por la validación. v3 si falla con datos del ikun |
| S6 | La compuerta es una logística de ancho fijo s = 1 pp | v0 | El régimen depende de s (A04) | v1 lo reemplazó por el error de medir el WER | Cerrado en v1 |
| S7 | El error de medir el WER es binomial con N palabras independientes | v1 y v2, s(e) = √(e(100 − e)/N) | Con palabras agrupadas por frase o por hablante el error real es mayor y la compuerta es más borrosa. En v2 con N = 5000 aparecen dos folds y con N = 1000 la subida es continua | Estimar el error del WER por remuestreo de frases en la validación real | Abierto. Hito TRL 5 |
| S8 | Cada hora transcrita vale lo mismo que la anterior | D en la ley de potencia | Si importa el orden o la variedad de hablantes, D no basta | Partición por hablante y orden aleatorio de las horas | Fuera del alcance del curso |
| S9 | La compuerta θ se fija antes de empezar y no cambia | θ en v0 y v1 | En v1 el lazo contaminaba desde 24,5 h | Lazo cerrado del 21‑dic | **Atendido** con la regla de apagado de M11 |
| S10 | El audio autoetiquetado multiplica las horas transcritas con rendimiento decreciente: De = D·(1 + g·U/D)^γ, con γ = 0,185 | v2 | Con γ 20 % menor el apagado baja de 31,4 a 26,6 h y el despegue pasa de 10,4 a 10,8 h | Once experimentos de una ronda en cuatro lenguas (0,71 pp), réplicas en desarrollo y fuera de dominio | Sostenido por la validación |
| S11 | γ medido con un modelo preentrenado (XLS‑R) y con menos de 4 h transcritas vale para un reconocedor entrenado desde cero con 3 a 120 h | v2 con la ley del náhuatl | Es el supuesto más frágil de v2: la validación no cubre ese rango de horas ni ese tipo de modelo | Una ronda real con y sin autoentrenamiento en el ikun, o una curva publicada por rondas de un modelo entrenado desde cero | **Abierto.** Hito TRL 5 |
| S12 | No hay beneficio comprobado cuando el reconocedor de partida tiene más de 59 % de error | Tope de la compuerta θ | Con un θ mayor se enciende el lazo donde no hay evidencia | El mayor error de partida en la fuente es 59,1 % (nasal) y ahí el lazo bajó 3,9 pp | Declarado como límite |

## La conclusión y su alcance

La conclusión «existe un umbral de horas desde el cual el lazo ayuda al menos 2 pp» vale para un reconocedor entrenado desde cero, como los del náhuatl y el mixteco. Con uno preentrenado el lazo ayuda desde el inicio y no hay umbral que esperar. Así lo muestran los seis ajustes publicados (`validacion_trl4.json`) y los datos de la fuente, donde el autoentrenamiento ayudó desde 24 min en cuatro lenguas.

## Lo que no se supone

- No se usan audios, transcripciones ni datos personales de la comunidad ikun. Todos los parámetros vienen de datos publicados de otras lenguas o de escenarios declarados.
- La meta de WER de 35 % que usan la utilidad y el control es un supuesto ilustrativo. La meta real la fija la comunidad.
- No se supone cuánto trabajo cuesta transcribir una hora de audio. Ese dato lo da el equipo de documentación y convierte las horas ahorradas en un costo real.

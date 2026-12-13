# Supuestos de TURPIAL‑Core y su efecto si fallan

Cada supuesto dice qué pasa con la recomendación si no se cumple, cómo se pone a prueba y qué versión o hito lo atiende. Las cifras de efecto salen de `p3_dashboard/data/metricas.json` (robustez por hipercubo latino) y del Atlas TURPIAL.

| # | Supuesto | Dónde entra | Efecto si falla | Cómo se pone a prueba | Lo atiende |
|---|---|---|---|---|---|
| S1 | La ley de potencia con piso ajustada al náhuatl de Puebla (a = 140,40, α = 0,730, c = 17,24 %) describe al ikun | a, α, c en todas las versiones | El despegue se mueve. Con ±20 % en los parámetros queda entre 5,8 y 17,1 h, y con α bajo o c alto el lazo casi no ayuda: es la causa principal de que la robustez sea R = 0,69 | Ajustar c + a·D^(−α) con al menos tres tamaños de D que cubran un orden de magnitud de horas en ikun (por ejemplo 2, 6 y 20 h); el mixteco de la misma fuente da α = 1,02 y c = 13,2 %, lo que muestra que α no es universal | Hito TRL 5 y v3 |
| S2 | Una fracción κ = 0,3699 del error de las pseudoetiquetas pasa al modelo siguiente | κ, calibrado con un solo dato del gronings (Bartelds et al., 2023) | Con κ alto el lazo contamina antes y ayuda menos; es la tercera causa de los fallos de robustez | Dos rondas reales, una con y otra sin autoentrenamiento, con la misma validación | Hito TRL 4 (curva publicada por rondas) y hito TRL 5 |
| S3 | Una hora pseudoetiquetada vale φ = 0,60 de una hora transcrita | φ (Kahn et al., 2020, inglés) | Cambia los datos efectivos; en el hipercubo latino φ no separa los casos que pasan de los que fallan | Comparar el WER con D horas transcritas frente a D horas pseudoetiquetadas | v3 |
| S4 | Hay U = 100 h de audio sin transcribir | U, escenario sintético | Con menos audio el lazo aporta menos datos efectivos y el despegue se atrasa | Inventario real del archivo de audio de la comunidad, sin publicar los audios | Hito TRL 5 |
| S5 | El error del reconocedor cabe en un solo estado, el WER, y no hay memoria del error acumulado en las pseudoetiquetas | Estructura del mapa | No representa el efecto bola de nieve: errores que se acumulan durante varias rondas | Comparar con una curva publicada de WER por ronda de autoentrenamiento | v3 (dos estados) |
| S6 | La compuerta es una logística de ancho fijo s = 1 pp | v0 | El régimen depende de s: el flip aparece con s < 0,43 pp y la adición de período con s → 0 (A04) | v1 lo reemplaza por el error de medir el WER | v1 |
| S7 | El error de medir el WER es binomial con N palabras independientes | v1, s(e) = √(e(100 − e)/N) | Si las palabras se agrupan por frase o por hablante, el error real es mayor, la compuerta es más borrosa y la histéresis se angosta (con N = 500 casi desaparece) | Estimar el error del WER por remuestreo de frases en la validación real | v1, hito TRL 5 |
| S8 | Cada hora transcrita vale lo mismo que la anterior (sin currículo ni diversidad de hablantes) | D en la ley de potencia | Si importa el orden o la variedad de hablantes, D no basta y el sistema tiene memoria | Partición por hablante y orden aleatorio de las horas en la calibración | Fuera del alcance del curso |
| S9 | La compuerta θ se fija antes de empezar y no cambia entre rondas | θ como parámetro | Con muchas horas el lazo contamina (desde unas 24,5 h con θ = 37 %) aunque antes ayudara | Simular una compuerta que se ajusta por retroalimentación | v2 (control) |

## Lo que no se supone

- No se usan audios, transcripciones ni datos personales de la comunidad ikun. Todos los parámetros vienen de datos publicados de otras lenguas o de escenarios declarados.
- La meta de WER de 35 % que usa la métrica de utilidad es un supuesto ilustrativo; la meta real la fija la comunidad.

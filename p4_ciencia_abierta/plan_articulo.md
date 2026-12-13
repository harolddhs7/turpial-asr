# Plan de artículo

**Título de trabajo.** A gated self-training map for low-resource speech recognition: when should a community switch it on?

**Revista objetivo.** *Computer Speech & Language* (Elsevier), que publica modelos y evaluación de reconocimiento de voz, incluido el de pocos recursos. Como alternativa, *Language Resources and Evaluation* (Springer), si el aporte se orienta a la documentación de lenguas.

**Figura principal.** El diagrama de bifurcación del WER contra las horas transcritas con la zona biestable sombreada, los folds analíticos de v0 y v1 y las tres decisiones superpuestas (encender, esperar y apagar). Es la lámina A06 del Atlas TURPIAL, ampliada con la decisión.

## Estructura IMRyD

| Sección | Qué contiene | Evidencia que ya existe |
|---|---|---|
| Introducción | El cuello de botella de la transcripción en lenguas de tradición oral, la promesa y el riesgo del autoentrenamiento, y la pregunta de cuándo encenderlo. Brecha: las leyes de escala publicadas (por ejemplo Gu et al., 2023) no tienen lazo ni compuerta | Cerebro digital con 18 fuentes verificadas; contraste M6 |
| Métodos | El mapa de un estado, la compuerta logística y la compuerta dura, la versión v1 con el error de muestreo del WER, la calibración con datos publicados, la verificación ×2 y las pruebas contra artefactos | `p1_modelo/`, `p2_atlas/`, `tests/` |
| Resultados | Folds, cúspide, encuentro de bordes y adición de período; decisión de encendido y apagado; métricas de error, tiempo, robustez y utilidad | Láminas A01 a A06; `metricas.json` |
| Discusión | La robustez depende de la calibración (α, c y κ); la validación pendiente contra una curva real por rondas; la soberanía de datos y el papel de la comunidad en la decisión | Robustez R = 0,69 con sus causas; `datos_y_soberania.md` |
| Conclusiones | Una regla práctica para encender y apagar el lazo, y lo que hace falta medir en campo para usarla | Roadmap TRL |

## Lo que falta antes de enviar

1. Validar el mapa contra una curva publicada de WER por rondas de autoentrenamiento (hito TRL 4).
2. Repetir la calibración con la segunda lengua de la misma fuente (mixteco de Yoloxóchitl) para acotar α y c.
3. Implementar v2, con la compuerta que se ajusta por retroalimentación.
4. Depositar la versión del código citada en el artículo con DOI en Zenodo (ver `plan_doi.md`).

**Cronograma.** Borrador de métodos y resultados en enero de 2027, revisión de la dirección de tesis en febrero de 2027 y envío cuando el hito TRL 4 esté cumplido.

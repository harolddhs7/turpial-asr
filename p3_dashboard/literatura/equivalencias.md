# Contraste con la literatura · lit‑Gu2023

**Cita (APA 7).** Gu, Y., Gurunath Shivakumar, P., Kolehmainen, J., Gandhe, A., Rastrow, A., & Bulyko, I. (2023). Scaling laws for discriminative speech recognition rescoring models. En *Proceedings of Interspeech 2023* (pp. 471–475). International Speech Communication Association. https://doi.org/10.21437/Interspeech.2023-2128

**Verificación de la cita.** Crossref devuelve el mismo título, los seis autores, INTERSPEECH 2023, páginas 471‑475 y la editorial ISCA; doi.org resuelve al archivo de ISCA (`gu23c_interspeech`). Las ecuaciones (5) y (7) están en las páginas impresas 472 y 473 del PDF. Comprobado el 13‑dic‑2026.

**Ecuaciones y parámetros publicados.** WER_norm = (WER_2P − WER_oráculo)/(WER_1P − WER_oráculo) (ec. 5, p. 472) y WER_norm = (D_C/D)^α_D (ec. 7, p. 473), con D_C = 8,82 y α_D = 0,0146 (p. 473); el WER del oráculo es 66 % menor que el de primera pasada (p. 472). Gu no publica WER absolutos, así que para superponer la ley con TURPIAL se ancla WER_1P a la ley de potencia propia en D = D_C (supuesto de unidades, visible en la ficha de la versión).

## Test de reproducción

Digitalización vectorial con scripts/digitalizar_gu2023.py: pdftocairo convierte la página 3 del PDF a SVG, el eje y logarítmico se calibra con sus seis marcas mayores (0,75 a 1,0) por mínimos cuadrados y cada línea se convierte a WER_norm. Horas según la leyenda de la figura.

| D (h) | Figura 3(a), digitalizada | Ecuación (7) | Error relativo |
|---|---|---|---|
| 300 | 0.95037 | 0.94981 | 0.058 % |
| 900 | 0.93453 | 0.93470 | 0.019 % |
| 2 900 | 0.91895 | 0.91887 | 0.009 % |
| 9 100 | 0.90363 | 0.90365 | 0.003 % |
| 28 800 | 0.88857 | 0.88858 | 0.002 % |
| 95 300 | 0.87318 | 0.87319 | 0.001 % |

Tolerancia: 0.1 % relativo. Calibración del eje: residuo máximo 0.0021 unidades del SVG en las seis marcas. La prueba automática es `tests/test_m6.test.js`.

## Tabla de equivalencias

| Variable en el artículo | Unidad | Variable en TURPIAL | Unidad | Supuesto de la equivalencia |
|---|---|---|---|---|
| D, datos de entrenamiento con anotación humana | h (300 a 95 300) | D, horas transcritas por personas | h (3 a 120) | Una hora anotada para el reescritor vale como una hora transcrita para el modelo acústico. Es un supuesto fuerte, porque son etapas distintas del sistema |
| WER_2P, WER después de la segunda pasada | % | e, WER del reconocedor | % | El WER final del sistema |
| WER_oráculo = 0,34·WER_1P | % | c, piso del error | % | El mejor resultado posible del n-best hace de piso. Gu lo fija por construcción; TURPIAL lo ajusta a datos (17,24 %) |
| α_D = 0,0146 | — | α = 0,730 | — | El mismo papel de exponente de los datos. En Gu es 50 veces menor, propio del régimen de alto recurso y de un reescritor que satura |
| D_C = 8,82 | h | Ancla de WER_1P | h | Horas en que el error reducible normalizado vale 1. Se usa para anclar las unidades: WER_1P = c + a·D_C^(−α) |
| D_T = k·D^α·N^β, datos efectivos por preentrenamiento (ec. 8) | h | φU·g(e), datos efectivos por pseudoetiquetas dentro de De | h | Analogía de estructura: los dos suman datos efectivos que entran en la misma ley. Los mecanismos son distintos |
| Sin equivalente | — | U, φ, κ, θ, s, g (lazo y compuerta) | — | Gu no tiene audio sin transcribir, compuerta ni autoentrenamiento |

## Régimen

Con cientos de horas anotadas o más, y sin audio sin transcribir, conviene lit-Gu2023: está ajustada con datos de 300 a 95 300 h y su exponente dice que ahí cada hora extra casi no mueve el WER. Por debajo de unas 120 h y con audio sin transcribir, solo TURPIAL dice algo, porque Gu no tiene lazo ni compuerta y no puede decir cuándo encender el autoentrenamiento; además, los autores advierten que su ley se rompe con muy pocos datos (sección 3.4, p. 473).

## Respaldo evaluado

Droppo, J., & Elibol, O. (2021). Scaling laws for acoustic models. En Proceedings of Interspeech 2021 (pp. 2576–2580). ISCA. https://doi.org/10.21437/Interspeech.2021-1644

Evaluado y no implementado. Publica ecuaciones y parámetros (ec. 3, pp. 2577–2578) y siete cifras del texto se reproducen con error menor que 0,5 %, pero mide la pérdida L1 del preentrenamiento sobre horas sin transcribir, no el WER, así que no se puede superponer en las mismas unidades.

## Búsqueda

- Scopus: `TITLE-ABS-KEY(("speech recognition" OR ASR) AND ("scaling law*" OR "power law" OR "learning curve*") AND ("word error rate" OR WER OR CER) AND ("training data" OR hours))`
- Cadena del profesor: `TITLE-ABS-KEY(("low-resource" AND "speech recognition") AND ("self-training" OR "pseudo-label*") AND (WER OR scaling))`
- Web of Science: `TS=(("speech recognition" OR ASR) AND ("scaling law*" OR "power law" OR "learning curve*") AND (WER OR "word error rate") AND ("training data" OR hours))`

Búsqueda hecha en la web, Crossref y el archivo de ISCA el 13-dic-2026. Las cadenas de Scopus y Web of Science quedan para correrlas con el acceso de la universidad. No se encontró un modelo dinámico del autoentrenamiento en ASR con ecuaciones y parámetros publicados.

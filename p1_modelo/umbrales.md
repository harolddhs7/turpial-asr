# Tabla única de umbrales y cifras de TURPIAL

El Council de la Feria pidió fijar una sola tabla de umbrales y una sola cifra de diferencia frente a Gu et al. antes de congelar la versión (Ficha T3, 19‑dic‑2026). Esta es. Cada número dice de qué archivo sale, y si aparece otro distinto en una lámina o en un texto, vale el de aquí.

## Umbrales de la versión validada (v2)

Escenario nominal: ley de potencia del náhuatl, U = 100 h sin transcribir, compuerta θ = 37 % y validación de N = 1000 palabras.

| Qué | Valor | De dónde sale |
|---|---|---|
| El lazo despega, es decir, baja el error al menos 2 pp | desde **10,4 h** transcritas | `metricas.json`, v2. Analítico 10,39 h y numérico 10,40 h |
| El lazo deja de rendir 2 pp y conviene apagarlo | desde **31,4 h** | `metricas.json`, v2. Analítico 31,35 h y numérico 31,38 h |
| Llegar a 35 % de error | **11,6 h** con el lazo y 17,0 h sin él: 5,4 h menos | `metricas.json`, v2, utilidad |
| Despegue con los parámetros movidos ±20 % | entre 6,2 y 20,8 h, mediana 10,7 h | `metricas.json`, v2, robustez |
| Error de partida más alto con beneficio comprobado | 59 % | Bartelds et al. (2023), figura 3, nasal |

## Qué hacer según el reconocedor

| Si el reconocedor… | Qué hacer | Respaldo |
|---|---|---|
| se entrena desde cero, como en náhuatl o mixteco | Encender el autoentrenamiento desde unas 8 a 12 h transcritas y apagarlo cuando una ronda rinda menos de 2 pp, cerca de las 31 h en el escenario nominal | 67 de 67 casos con esos dos ajustes |
| parte de un modelo preentrenado en otras lenguas | Encenderlo desde el inicio. No hay umbral que esperar | En la fuente ayudó desde 24 min en cuatro lenguas |
| ya está cerca de su piso de error | No encenderlo: rinde menos de 2 pp | Nasal con 96 min: 1,6 pp. Besemah con 96 min: 0,0 pp |

## Cifras de versiones anteriores

| Qué | Valor | Nota |
|---|---|---|
| Despegue de v1 y de v0 | 10,9 h y 11,9 h | Son las cifras del pitch del 19‑dic |
| Zona con histéresis de v0 | entre 9,1 y 11,9 h | Folds del Atlas, A01 |
| Zona con histéresis de v1 | entre 9,9 y 10,9 h | A06 |
| Cúspide de v0 | 15,1 h y 34,4 % | Con un filtro más exigente que 34,4 % la histéresis desaparece. No es un tramo de estabilidad entre 12 y 15 h |
| Apagado de v0 y v1 | 24,5 h | Venía del término de contaminación κ, que v2 retira. En v2 el lazo no sube el error: deja de rendir |

El «9 a 12 h» del pitch es la zona con histéresis de v0. Con v2 el despegue nominal está en 10,4 h, dentro de ese mismo tramo. El «24 h» del pitch pasa a 31 h y cambia de sentido: ya no es contaminación, es rendimiento decreciente.

## Cifras de verificación y de contraste

| Qué | Valor | De dónde sale |
|---|---|---|
| Diferencia frente a Gu et al. (2023) | **0,058 %** | Error máximo al reproducir su figura 3(a). `metricas.json`, lit‑Gu2023. En el pitch se dijo 0,6 % por error: la cifra correcta es 0,058 % |
| Verificación ×2 | v0 0,046 %, v1 0,022 %, v2 0,095 % | `metricas.json`, error |
| Verificación del Atlas en MATLAB | 0,10 % o menos | `p2_atlas/datos/MS26_E13_verificacion.txt` |
| Predicción de las rondas 2 y 3 | v1 4,17 pp, v2 0,48 pp | `validacion_trl4.json` |
| Robustez R con ±20 % | v0 y v1 0,69, v2 0,99 | `metricas.json` |
| Robustez R con los seis ajustes publicados | v1 0,31, v2 0,38 | `validacion_trl4.json` |
| Lazo cerrado frente a plan fijo | llega a la meta en 100 % y en 57 % de 200 casos | `control.json` |

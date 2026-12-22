# AGENTS.md · TURPIAL

Contexto para cualquier asistente de IA que trabaje en este repositorio. Léelo completo antes de tocar código.

## Qué es

TURPIAL es el Paquete Técnico‑científico M&S v1 de E13 (Harold Hernández) en el curso Modelado y Simulación 2026‑II, Maestría en Ingeniería, Universidad del Magdalena. Modela el lazo de autoentrenamiento de un reconocedor de voz para una lengua de tradición oral con pocos datos (caso ikun): cuántas horas transcribir a mano antes de encender el autoentrenamiento y qué tan exigente hacer la compuerta de confianza.

| Pieza | Nombre | Carpeta |
|---|---|---|
| P1 Modelo + Roadmap | TURPIAL‑Core | `p1_modelo/` |
| P2 Atlas | Atlas TURPIAL | `p2_atlas/` |
| P3 Dashboard | Lente TURPIAL | `p3_dashboard/lente_turpial.html` |
| P4 Ciencia abierta | TURPIAL Abierto | `p4_ciencia_abierta/` |

## Stack

HTML + JavaScript sin librerías ni compilación. La Lente abre con doble clic (`file://`), por eso todo se carga con `<script>` clásico y los datos JSON se empaquetan en `p3_dashboard/data/datos.js` con `node scripts/construir_datos.js`. Las pruebas corren en Node 24 con `npm test` (equivale a `node --test tests/*.test.js`). El Atlas original vive en MATLAB (`p2_atlas/`).

## Fuente única

- **Modelo:** `p1_modelo/registry.js` (M0) define parámetros, controles y utilidades numéricas. Cada versión es un archivo en `p1_modelo/models/` que llama a `TURPIAL.register({...})` con id, semver, tipo, nombre, f(e, q, p), params, ecuaciones, supuestos, cambios y fuente.
- **Parámetros:** a = 140,40, α = 0,730, c = 17,24 % (ajuste a Shi et al., 2021), U = 100 h (supuesto), φ = 0,60 (Kahn et al., 2020) y κ calibrado (Bartelds et al., 2023) en v0 y v1; γ = 0,185 en v2, calibrado con la ronda 1 de Bartelds et al. (2023). Nunca se copian a otro archivo: se leen con `TURPIAL.defaults(id)`.

## Reglas

1. No cambies las ecuaciones de una versión registrada. Si ves un error, señálalo aparte; una corrección es una versión nueva con su razón en el CHANGELOG.
2. Nunca inventes una referencia, un DOI, una página ni un valor publicado. Lo que no se pueda comprobar se marca «[verificar]» fuera de los entregables.
3. Nada de audios, transcripciones ni datos personales de la comunidad ikun en el repositorio. Solo datos publicados.
4. No uses símbolos, tejidos ni palabras del ikun como decoración o marca sin consulta a la comunidad.
5. Todo cambio deja una línea en `BITACORA.md` y, si cambia una función del tablero, una release en `CHANGELOG.md`.

## Capa P3

El P3 tiene cinco mínimos, cada uno con su módulo, su archivo de datos y su prueba.

| Mínimo | Módulo | Datos | Prueba |
|---|---|---|---|
| P3.1 Identidad y propósito | M1 · `modules/m1_identidad.js` | `data/identidad.json` | `tests/test_m1.test.js` |
| P3.2 Selector de versiones | M5 · `modules/m5_versiones.js` | el registro | `tests/test_m5.test.js` |
| P3.3 Contraste con la literatura | M6 · `modules/m6_literatura.js` | `literatura/` y `models/lit_*.js` | `tests/test_m6.test.js` |
| P3.4 Métricas de desempeño | M7 · `modules/m7_metricas.js` | `data/metricas.json` | `tests/test_m7.test.js` |
| P3.5 Roadmap TRL | M8 · `modules/m8_trl.js` | `data/trl.json` | `tests/test_m8.test.js` |

Reglas de la capa P3:

- **Toda versión del modelo vive en el registro.** El selector se llena con `TURPIAL.opciones()`; agregar v2 o un modelo de la literatura es un archivo y una línea `<script>`, sin tocar M5.
- **Ningún número del P3 se escribe a mano en la interfaz.** Cada número sale del registro, de un archivo de `data/` escrito por un script, de una prueba o de una cita. Lo que no se pudo calcular se muestra «por calcular» en ámbar.
- **M10 · Experimentos** (`modules/m10_experimentos.js`, prueba `tests/test_m10.test.js`) no es un mínimo del P3: carga datos de quien usa la Lente y registra en memoria versiones calibradas (`calibrada: true`, id `exp-<clave>`) que usan la f de v1 con otros a, α y c. Nunca se escriben en `p1_modelo/models/` ni salen del navegador.
- `data/metricas.json` solo lo escribe `scripts/calcular_metricas.js`. `data/identidad.json` y `data/trl.json` se editan a mano y se empaquetan con `scripts/construir_datos.js`.

## Due diligence del 21‑dic‑2026

- **v2 es la versión de referencia.** Pasó la validación por rondas que v1 no pasó. La Lente abre con ella y los experimentos de M10 se calibran sobre ella.
- **El preregistro no se edita.** `p1_modelo/preregistro_TRL4.md` conserva lo fijado el 14‑dic. Los resultados y las desviaciones van en su sección 5.
- **Tres scripts, tres archivos.** `validacion_trl4.js`, `sensibilidad.js` y `control.js` escriben `data/validacion_trl4.json`, `data/sensibilidad.json` y `data/control.json`. Nadie más los escribe, y las pruebas comprueban que estén al día.
- **M11 · Control** (`modules/m11_control.js`) trabaja sobre la planta v2. La ley de control y la regla de apagado están en su cabecera.
- **Una sola tabla de cifras.** Si un número de un texto no coincide con `p1_modelo/umbrales.md`, vale el de esa tabla.
- **Ninguna persona de la comunidad ikun ha participado.** El protocolo de consentimiento es una propuesta sin firmar y así debe decirse siempre.

## Pruebas que nunca deben fallar

- `test_registro` · registro sano: cada versión corre con sus valores y v0 reproduce los folds del Atlas (9,121 h y 11,894 h).
- `test_verificacion_x2` · fold analítico frente a numérico con error menor que 1 % en v0 y v1.
- `test_artefactos` · la conclusión no cambia con el doble de transitorio, el doble de resolución, tres condiciones iniciales y el barrido de ida y vuelta.
- `test_m1` · la cabecera se lee de `identidad.json`; si cambia el nombre en el archivo, cambia en pantalla sin tocar el código.
- `test_m5` · A = B da diferencia cero (menor que 1e‑12) y una versión fantasma aparece sola en el selector.
- `test_m6` · la versión externa reproduce el valor publicado dentro de su tolerancia y la cita es la misma en M6, `referencia.bib` y `CITATION.cff`.
- `test_m7` · `metricas.json` tiene las cuatro métricas para al menos dos versiones y sus valores coinciden con un nuevo cálculo.
- `test_m8` · cada nivel TRL declarado enlaza a un archivo que existe y hay dos hitos con criterio, fecha, riesgo y recurso.
- `test_m10` · el ajuste reproduce los de MATLAB (náhuatl, mixteco y gronings), el náhuatl devuelve los a, α y c del registro y la versión calibrada decide igual que v1.
- `test_v2` · γ sale de la ronda 1, v2 se verifica ×2, v1 no pasa el criterio 1 y v2 sí, el mismo γ predice las otras tres lenguas con menos de 2 pp y `validacion_trl4.json` está al día.
- `test_control` · el lazo cerrado llega a la meta, el valor propio medido es 1 − kr, R en lazo cerrado es al menos 0,9 en todos los escenarios, la regla de apagado actúa, FPIC estabiliza v0 y los archivos de control y sensibilidad están al día.

## Dos numeraciones

La versión del modelo (v0 = 0.1.0, v1 = 1.0.0, v2 = 2.0.0, v2.1 = 2.1.0 con lazo cerrado, externas lit‑AutorAño) es distinta de la release del Dashboard (v0.1.0 … v1.0.0‑rc.2, una por incremento del taller P3). Las releases se etiquetan en git y se describen en `CHANGELOG.md`.

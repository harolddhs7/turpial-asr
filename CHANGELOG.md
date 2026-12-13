# Cambios

Hay dos numeraciones, como pide la guía del taller P3 (cap. 2.5). Las **releases del Dashboard** (Lente TURPIAL) siguen semver y suben el número MENOR en cada incremento del taller; viven en las etiquetas de git y en la primera parte de este archivo. Las **versiones del modelo** (TURPIAL‑Core v0, v1 y las externas lit‑AutorAño) cambian el número MAYOR cuando cambia una ecuación; viven en `p1_modelo/models/` y en la segunda parte, con la razón científica de cada salto.

## Releases del Dashboard

### [0.2.0] · 13‑dic‑2026 · I1 · identidad y propósito (M1, P3.1)

#### Agregado
- `p3_dashboard/data/identidad.json` con paquete, Dashboard, usuario, decisión (también en una frase con quién, horizonte, control, salida y consecuencia), propósito de la Tarjeta IP, sigla en español e inglés y respaldo PROTOPIA.
- Módulo `p3_dashboard/modules/m1_identidad.js` y script `scripts/construir_datos.js`.
- Insignias de versión del modelo, release del tablero, TRL y «Verificado ×2» en la cabecera.
- Prueba `tests/test_m1.test.js`, con una prueba de punta a punta en Chrome que cambia el nombre en el JSON y lo busca en pantalla.

#### Cambiado
- La cabecera, el pie y la sigla ya no tienen texto escrito a mano en el HTML.

### [0.1.0] · 13‑dic‑2026 · I0 · arnés P3 y registro de versiones

#### Agregado
- Registro de versiones `p1_modelo/registry.js` (M0) con parámetros, controles y utilidades comunes. Las versiones viven en `p1_modelo/models/v0.js` y `v1.js`.
- `AGENTS.md` con la sección «Capa P3», `BITACORA.md`, `package.json` y la prueba «registro sano» (`tests/test_registro.test.js`).
- Folds analíticos generales para cualquier versión con derivada exacta (`foldsAnaliticos`), que reproducen los del Atlas V0.

#### Cambiado
- La Lente ya no define el modelo: lo lee del registro y no duplica ningún parámetro.
- La verificación ×2 cubre v0 y v1, y la insignia «Verificado ×2» se muestra para cada versión que pasa.

### Numeración anterior, reemplazada

Las entregas del taller W2‑2 (12‑dic) se numeraron 1.0.0 a 1.5.0 antes de conocer la escalera de la guía P3. Con esa escalera equivalen a versiones de trabajo previas al I0 y se renumeran así.

- **0.0.6** (antes 1.5.0) · tercera auditoría de diseño: «Verificado ×2» solo con la versión que pasó, pistas con valores exactos, tabla de versiones en el punto de operación, tiempo medido sobre 20 barridos, descripciones para lector de pantalla.
- **0.0.5** (antes 1.4.0) · fondo animado «Constelación de voces» y modo claro u oscuro.
- **0.0.4** (antes 1.3.0) · marca combinada con el proyecto de Stitch: logos SVG, manual de identidad, paleta y tipografía Plus Jakarta Sans y DM Mono.
- **0.0.3** (antes 1.2.0) · simulación animada: simular rondas, recorrer ida y vuelta, velocidad y arrastre sobre el diagrama.
- **0.0.2** (antes 1.1.0) · identidad Liquid Glass y lectura para quien decide con tres indicadores.
- **0.0.1** (antes 1.0.0) · Lente TURPIAL con M1 a M9 en esqueleto, Tarjeta de Identidad y Propósito y Design System.

## Versiones del modelo (TURPIAL‑Core)

### v1 · 1.0.0 · 13‑dic‑2026 · compuerta con ruido de validación

- **Tipo de cambio:** MAYOR, porque cambia una ecuación. El ancho de la compuerta deja de ser un número fijo: s(e) = √(e·(100 − e)/N), con N palabras de validación.
- **Razón científica:** el Atlas V0 mostró que la dinámica depende del ancho s (el flip aparece solo con s < 0,43 pp y la adición de período solo con s → 0), y v0 fijaba s = 1 pp sin un dato que lo respalde. v1 explica s con el error de muestreo del WER medido, que es lo que vuelve borrosa la compuerta, y convierte el tamaño de la validación en una perilla que la comunidad controla.
- **Evidencia:** folds analíticos 9,915 h y 10,917 h frente a numéricos 9,914 h y 10,919 h (error 0,02 %), con N = 1000, θ = 37 %. La zona biestable se angosta de 2,77 h (v0) a 1,00 h.
- **Supuesto nuevo:** palabras independientes. Con errores agrupados por frase o por hablante el error real es mayor, así que s(e) es una cota inferior.

### v0 · 0.1.0 · 7‑dic‑2026 · Modelo Semilla

- Lazo de autoentrenamiento con compuerta de confianza, e(n+1) = c + κ·ρ(e)·e(n) + a·De(e)^(−α), del Reporte V0 y el Atlas V0. Folds en 9,121 h y 11,894 h, cúspide en 15,1 h y 34,4 %, encuentro de bordes en 24,4 h y 30,9 %, adición de período con compuerta dura, flip si s < 0,43 pp.

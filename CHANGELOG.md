# Cambios

Hay dos numeraciones, como pide la guía del taller P3 (cap. 2.5). Las **releases del Dashboard** (Lente TURPIAL) siguen semver y suben el número MENOR en cada incremento del taller; viven en las etiquetas de git y en la primera parte de este archivo. Las **versiones del modelo** (TURPIAL‑Core v0, v1 y las externas lit‑AutorAño) cambian el número MAYOR cuando cambia una ecuación; viven en `p1_modelo/models/` y en la segunda parte, con la razón científica de cada salto.

## Releases del Dashboard

### [1.0.0] · 21‑dic‑2026 · due diligence de la Feria: validación, v2 y lazo cerrado

Release 1.0.0. Atiende la Ficha T3 del LLM Council (19‑dic): validar el lazo contra una curva publicada por rondas, informar la robustez, analizar la sensibilidad del despegue, documentar el consentimiento y llevar el modelo a lazo cerrado. Las 47 pruebas anteriores siguen en verde y se suman 17, para 64.

#### Agregado
- **Validación por rondas** (`scripts/validacion_trl4.js`, `data/validacion_trl4.json`, datos en `literatura/Bartelds2023_autoentrenamiento.json`). Corre el protocolo preregistrado el 14‑dic para v1 y para v2, con réplicas en desarrollo y fuera de dominio, los experimentos de una ronda en cuatro lenguas, otro modelo de base y el acuerdo de la decisión. La Lente lo muestra en Literatura.
- **TURPIAL‑Core v2** en el registro y como versión por defecto de la Lente. Detalle en «Versiones del modelo».
- **M11 · Control** (`modules/m11_control.js`, `scripts/control.js`, `data/control.json`) y la sección Control de la Lente: meta de error, ganancia, lote máximo, lengua mejor o peor que la calibración, contaminación no modelada, ruido y retardo de la medición. Compara el lazo cerrado con un plan fijo de horas y con no usar el autoentrenamiento, y repite la prueba en 200 casos.
- **Análisis de sensibilidad** (`scripts/sensibilidad.js`, `data/sensibilidad.json`): un parámetro a la vez y los 200 casos de la robustez, para v1 y v2. La Lente lo muestra en Métricas.
- Verificación ×2 para versiones sin folds: despegue y apagado por raíz de F(e) = e y bisección frente a la iteración del mapa.
- `p1_modelo/umbrales.md`, la tabla única de umbrales y cifras que pidió el Council, y `p4_ciencia_abierta/protocolo_consentimiento.md`, una propuesta sin firmar.
- `tests/test_v2.test.js` y `tests/test_control.test.js`.

#### Cambiado
- La Lente decide con v2: despegue en 10,4 h y apagado en 31,4 h en el escenario nominal. Como v2 pasó la validación, «Qué hacer ahora» ya no promedia con v0 y v1 ni muestra zona gris entre versiones.
- El apagado cambia de sentido. En v0 y v1 era el punto donde el lazo empezaba a subir el error. En v2 el lazo no sube el error: es el punto desde el que rinde menos de 2 pp.
- Los experimentos cargados en M10 se calibran sobre v2 y conservan γ.
- `metricas.json` recalculado con v2: error 0,095 %, robustez R = 0,99 y utilidad en ámbar. v0 y v1 siguen en R = 0,69.
- `trl.json` declara TRL 4 con salvedades y pasa los hitos a TRL 5 y TRL 6. `identidad.json` actualiza el propósito, la decisión y la declaración de uso de IA.
- Los escenarios del Inicio y del Simulador pasan a 8, 10, 13 y 35 h.

#### Declarado
- v1 no pasó la validación preregistrada (4,17 pp frente a 2 pp). v2 se formuló después de ver ese resultado, así que su acierto en las rondas 2 y 3 no es una predicción a ciegas. Las comprobaciones con datos que no intervinieron en esa elección están en el preregistro, sección 5.2.
- El criterio de robustez con los seis ajustes publicados no se cumple (R = 0,38). La conclusión del umbral de horas queda condicionada a reconocedores entrenados desde cero.
- En el pitch del 19‑dic se dijo una diferencia de 0,6 % frente a Gu et al. La cifra correcta es 0,058 %.

### [1.0.0‑rc.4] · 17‑dic‑2026 · dock y techo de vidrio

Cuarta candidata de la release 1.0.0. Cambia solo la navegación, pedida por Harold para que la Lente tenga una forma propia y no la de un tablero con menú lateral. No cambia ninguna ecuación, ningún resultado ni ninguna función, y las 47 pruebas siguen en verde.

#### Cambiado
- El riel lateral pasa a ser un **dock de vidrio** que flota abajo, como el muelle de la Mac. Lleva las doce secciones en sus cuatro grupos (Decidir, Explorar, Comprobar, Compartir) con ícono y nombre, y al final Exportar, el fondo animado y el modo claro u oscuro. Al pasar el mouse el ícono crece con efecto de lupa y aparece el nombre del grupo. Con el teclado, el nombre aparece al llegar al grupo. Los semáforos de M5 a M8 van sobre el ícono.
- Arriba queda un **techo** de tres cápsulas de vidrio: la marca, que lleva al Inicio, la decisión viva como isla al centro y el estado del paquete (modelo, TRL y verificación ×2).
- En el celular sigue la barra inferior de cinco destinos, y «Más» abre el dock como hoja desde abajo, con las doce secciones en cuadrícula por grupo.
- Cada sección abre arriba al llegar por su enlace, y el techo no tapa el título.
- El manual nombra el dock donde antes decía riel, y `identidad.json` pasa a la release 1.0.0‑rc.4.

### [1.0.0‑rc.3] · 17‑dic‑2026 · rediseño de la experiencia y Experimentos (M10)

Tercera candidata de la release 1.0.0. La misma identidad TURPIAL (Liquid Glass) con una experiencia nueva, pedida por Harold para que el tablero se use mejor. No cambia ninguna ecuación ni ningún resultado de v0, v1 ni lit‑Gu2023: las 40 pruebas anteriores siguen en verde y se suman 7.

#### Agregado
- **M10 · Experimentos** (`p3_dashboard/modules/m10_experimentos.js`). Se cargan tablas de horas y error (coma, punto y coma o tabulador; coma decimal; una columna opcional con el nombre de cada experimento). A cada experimento se le ajusta WER = c + a·D^(−α) por mínimos cuadrados, con intervalo por bootstrap de residuos; se compara α entre estrategias y se calcula cuándo encender y apagar el lazo con esos datos. «Usar en el simulador» registra en memoria una versión de v1 con esos a, α y c (y κ recalibrado con la misma reducción del gronings), sin cambiar ecuaciones: aparece sola en el selector y en M5, y se verifica ×2. Viene cargado el experimento de prueba, el náhuatl de Shi et al. (2021) con que se calibró TURPIAL, y su ajuste da los a, α y c del registro. Los datos no salen del navegador.
- Atlas integrado: las seis láminas con su tipo, valor crítico, verificación, lectura y script, y un visor para verlas en grande.
- Reporte de decisión listo para PDF (A4) y resultados en CSV, armados con el estado actual del tablero.
- Manual de uso dentro del tablero; la tabla de controles se lee de los controles mismos.
- Inicio con la pregunta, para quién, qué decide, cómo empezar y cuatro cifras calculadas (despegue, apagado, ahorro y robustez).
- `tests/test_m10.test.js`: el ajuste reproduce los de MATLAB en náhuatl, mixteco y gronings; el náhuatl devuelve los parámetros del registro; la versión calibrada decide igual que v1; lectura de tablas en varios formatos; piso fijo; bootstrap reproducible.

#### Cambiado
- Navegación: riel de vidrio con las secciones agrupadas (Decidir, Explorar, Comprobar, Compartir), una vista por sección con enlace propio (`#simulador`, `#experimentos`, `#m7`…), barra de decisión que acompaña en todas las secciones y barra inferior de vidrio en el celular. Las cuatro pestañas de M5 a M8 pasan a ser secciones. Reglas de UI UX Pro Max: navegación adaptable, ícono y texto en cada destino, destino actual resaltado, foco al cambiar de sección.
- La verificación ×2 corre solo lo que falta y verifica la versión calibrada que se elige. Una versión sin dos folds entre 5 y 25 h se declara sin umbral que verificar, no como falla.
- `identidad.json` suma la pregunta del Inicio y la release pasa a 1.0.0‑rc.3.

### [1.0.0‑rc.2] · 15‑dic‑2026 · pruebas con agentes de uso, accesibilidad, rendimiento y aspecto

Segunda candidata de la release 1.0.0. Corrige lo que encontraron dos rondas de agentes de IA que probaron la Lente sin leer el código primero. No cambia ninguna ecuación ni ningún resultado: los folds, la verificación ×2, las decisiones y las cuatro métricas salen idénticos.

#### Corregido
- El cartel «Qué hacer ahora» y la lectura para quien decide se contradecían con 11,5 h y con un filtro de 33 %. Ahora la lectura describe lo que pasa con la versión elegida y el criterio de 2 puntos, y solo el cartel recomienda.
- El cartel de apagar ya no aconseja un filtro más exigente, porque con 30 h el lazo sube el error 0,9 puntos con cualquier filtro entre 30 y 50 % en v0 y en v1. Cuando un filtro no despega, el cartel dice desde cuántas horas despega con el de 37 %.
- La pestaña M7 salía en rojo aunque el mínimo P3.4 se cumple. Ahora dice «P3.4 cumple» y deja el rojo de la robustez en su celda. La utilidad se muestra como confianza de 1 a 5, con las horas de ahorro como nota.
- Cada versión tiene su color en todo el tablero (v0 gris, v1 azul) y M5 dice por qué se usa v1, con la razón de este archivo.
- Con la versión de la literatura ya no se dibujan la compuerta, el arranque con un modelo mejor ni los folds en las leyendas.
- Detalles: «−0,0», «2,5 h más» que en realidad cuesta horas, la leyenda de M6, el fold de la leyenda de M4 y la etiqueta cortada del radar.

#### Cambiado
- El propósito ya no repite el subtítulo y su criterio de éxito pasa al siguiente hito: predecir la curva publicada por rondas.
- Los escenarios dicen que usan el filtro de 37 % y el botón de reinicio se llama «Volver al punto inicial».
- Accesibilidad: contraste AA en los textos, foco visible, deslizadores con su valor en palabras, semáforos con símbolo además del color, tablas con encabezados y anuncios para lector de pantalla.
- En el celular las gráficas se dibujan en píxeles de pantalla, el cartel sale en el primer pantallazo y la tabla de M7 pasa a tarjetas. En escritorio el radar va debajo de la tabla.

#### Rendimiento
- La verificación ×2 corre por tandas después de pintar la página, con barra de progreso, como pide la guía para los barridos largos.
- Los folds se buscan con 1200 muestras en vez de 6000 y el despegue corta las rondas cuando el error ya no cambia. Los resultados son idénticos en 1335 casos.
- Los barridos, los folds y las decisiones se guardan en caché por los controles de cada versión. Al mover D solo se mueven la línea de las horas y el ave.
- La carga pasó de 2,25 s a 0,7 s, mover D de 137 ms a 22 ms y cambiar de versión con la CPU 4 veces más lenta de 1,1 s a 0,67 s o menos. Las pruebas pasaron de 29 s a 12 s.

### [1.0.0‑rc] · 13‑dic‑2026 · I6 · integrar y defender

#### Resultado del cierre
- **Demo cruzada con la bina (E04):** pendiente. El guion P‑DB‑15 está en `p3_dashboard/demo_cruzada.md` y la meta es al menos 4 de 5 «sí».
- **Shark Capital relámpago (P‑DB‑14, con IA):** contraoferta de 10 HMP por el 5 % atada al criterio TRL 4 del 22‑dic; los 50 HMP restantes quedan en opción por el 15 % si se cumple TRL 4 y hay consentimiento documentado. Registro en `02…/Mi entrega/2. Soporte/`.
- **Declaración de uso de IA (P‑DB‑16):** en `BITACORA.md`, en `p4_ciencia_abierta/declaracion_uso_IA.md` y en M9.

#### Cambiado
- M7 muestra el ahorro de horas según la meta (30, 35 y 40 %) y la banda del umbral de encendido con parámetros ±20 %. Con meta de 30 % el lazo cuesta horas de más, porque la meta cae después del apagado.
- La confianza de la entrevista simulada ya no entra al radar de utilidad.
- `trl.json` al día con la prueba que recalcula R; v2 pasa a enero de 2027 para no cargar el hito del 22‑dic.
- El pitch y la ponencia dicen «error de 0,10 % o menos» (el 0,10 % es de MATLAB) y «cinco a seis horas menos».
- Las tablas de las pestañas se desplazan dentro de su tarjeta en pantallas angostas.

#### Tres cambios priorizados para el Paquete v1
1. Antes del jueves 17‑dic, preregistrar la validación del hito TRL 4: la curva publicada de WER por ronda de autoentrenamiento (referencia, figura, rondas que calibran κ y rondas reservadas) y los rangos de a, α, c, φ y κ con su fuente, en `supuestos.md`, con commit y etiqueta git antes de recalcular. Viene del auditor TRL y del Shark Capital.
2. Mostrar la decisión con su incertidumbre: semáforo por escenario (encender, esperar o apagar) con la zona gris entre v0 y v1, margen de error del WER con N palabras y banda del encendido. El ahorro según la meta y la banda p5 a p95 ya están en M7, y la confianza simulada salió del radar. Viene de la entrevista simulada y del Shark Capital.
3. Llevarle a la comunidad lo que pidió la entrevista: cuánto audio entra por la compuerta en cada ronda, compuertas más exigentes (v2, con control) y lit‑Gu2023 presentada como referencia fuera de dominio; repetir la entrevista y la demo con personas reales.

### [0.9.0] · 13‑dic‑2026 · I5 · Roadmap TRL (M8, P3.5)

#### Agregado
- `p3_dashboard/data/trl.json` con el TRL actual (3), la evidencia enlazada de cada nivel, lo que falta y dos hitos con entregable, criterio medible, fecha, riesgo, plan B y recurso en HMP. Salió de una auditoría estricta con el prompt P‑DB‑13.
- Módulo `p3_dashboard/modules/m8_trl.js` con el validador de las tres reglas del auditor (acumulativa, enlazada y con hitos completos) y la pestaña M8 con la escalera, los hitos y la evidencia.
- Atlas TURPIAL en `p2_atlas/`: láminas A01 a A05 del Atlas V0 con ID y A06 nueva con los folds de v0 y v1, índice `atlas.json`, scripts de MATLAB y verificación. M4 enlaza a sus láminas.
- `p1_modelo/supuestos.md` (nueve supuestos con su efecto si fallan) y `p1_modelo/roadmap.md` (v0 a v3).
- P4 en `p4_ciencia_abierta/`: resumen de ponencia, plan de artículo, divulgación, datos y soberanía, plan de DOI y declaración de uso de IA; módulo M9 leído de `identidad.json`; `LICENSE`.
- Pruebas `tests/test_m8.test.js`, `tests/test_atlas.test.js` y `tests/test_robustez.test.js`, que recalcula R con los 213 casos.

#### Cambiado
- M5 compara A y B también en un barrido de las horas y marca el despegue de cada una; a las 10 h v0 y v1 casi coinciden y la diferencia real está en el despegue.
- La tabla de parámetros calibrados se genera desde el registro.

### [0.5.0] · 13‑dic‑2026 · I4 · métricas de desempeño (M7, P3.4)

#### Agregado
- Módulo `p3_dashboard/modules/m7_metricas.js` con las cuatro métricas como funciones puras: verificación ×2, cálculo al mover un control y su tiempo, decisión (horas para encender y apagar el lazo y horas para una meta de WER), robustez por familias y por hipercubo latino, semáforos y radar.
- `scripts/calcular_metricas.js`, el único que escribe `p3_dashboard/data/metricas.json`, con fecha, equipo (Apple M4, Node 24) y punto de operación.
- Pestaña M7 con la tarjeta de métricas de la guía (definición, umbral, v0, v1, lit y script), radar, tabla de decisiones y lectura de la robustez.
- Entrevista simulada P‑DB‑12 en `p3_dashboard/data/entrevista_utilidad.json`, marcada como simulada.
- Pruebas `tests/test_m7.test.js`, `tests/test_artefactos.test.js` y `tests/test_verificacion_x2.test.js`.

#### Cambiado
- El lazo se considera encendido con éxito si baja el WER al menos 2 pp, más que el error de medirlo con 1000 palabras. Con 0,3 pp, v1 recomendaba encender a las 9,8 h aunque el lazo casi no ayudaba; la entrevista simulada lo detectó. Ahora la recomendación coincide con el fold superior verificado ×2.
- La verificación ×2 de la Lente usa la misma función de M7 que el script y las pruebas.

#### Resultado
- Error y tiempo en verde. Robustez R = 0.69 en rojo: los 13 casos numéricos pasan y fallan las combinaciones de parámetros en que el lazo casi no ayuda (α bajo, c alto, κ alto). Utilidad en ámbar hasta verificar la confianza con la persona real.

### [0.4.0] · 13‑dic‑2026 · I3 · contraste con la literatura (M6, P3.3)

#### Agregado
- Versión externa `lit-Gu2023` en `p1_modelo/models/lit_Gu2023.js`: ley de escala del WER contra horas anotadas (Gu et al., 2023, Interspeech, ec. 5 y 7, pp. 472–473), con D_C = 8,82 y α_D = 0,0146 sin recalibrar. El WER de primera pasada es un supuesto de anclaje de unidades y se muestra como tal.
- Test de reproducción: la ec. (7) reproduce las seis líneas de la figura 3(a) con error relativo máximo de 0,058 % (tolerancia 0,1 %). La figura se digitalizó desde los vectores del PDF con `scripts/digitalizar_gu2023.py`.
- `p3_dashboard/literatura/` con `gu2023.json`, `referencia.bib`, `equivalencias.md` y `reproduccion_fig.png`; `CITATION.cff` del paquete con sus referencias.
- Panel M6 con cita APA 7 y DOI, ecuaciones, parámetros con página, gráfica de reproducción, tabla de equivalencias, régimen y botón para superponer con v1 en M5.
- Prueba `tests/test_m6.test.js`.

#### Cambiado
- La parte inferior de la Lente se organiza en cuatro pestañas, una por mínimo (M5 a M8), cada una con su semáforo. La verificación ×2 y M9 quedan debajo.
- El control de la compuerta se oculta en las versiones que no la tienen.

### [0.3.0] · 13‑dic‑2026 · I2 · selector y comparador de versiones (M5, P3.2)

#### Agregado
- Módulo `p3_dashboard/modules/m5_versiones.js` con `opciones()`, `comparar(A, B, q, e0)` y `difEcuaciones(A, B)`, funciones puras.
- Selector A/B en M5 que se llena solo desde el registro, gráfica con A y B superpuestas y frase con la diferencia máxima.
- Ecuaciones de A y B con las líneas que cambian resaltadas, y lista de parámetros y controles que solo usa cada una.
- Prueba `tests/test_m5.test.js`: A = B da diferencia cero (menor que 1e‑12) y una versión fantasma registrada durante la prueba aparece sola en el selector.

#### Cambiado
- La tabla de M5 muestra todas las versiones del registro, no tres fijas.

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

### v2.1 · 2.1.0 · 21‑dic‑2026 · lazo cerrado sobre v2

No cambia la ecuación de la planta. Agrega la ley de control: las horas de cada lote salen del error medido, D(k+1) = D(k) + sat(K·(y(k) − e*)), con K = kr/|E′(D*)|, y el autoentrenamiento se apaga si el error medido sube dos rondas seguidas o queda peor que antes de encenderlo. **Razón científica:** la Ficha T3 pidió cerrar el lazo, y con una calibración prestada un plan fijo de horas llega a la meta solo en 57 % de 200 casos con ±20 %. El lazo cerrado llega en 100 %, y en 97 % con ruido de medición. El valor propio previsto, 1 − kr, coincide con el medido. Sobre v0, FPIC con N = 1 estabiliza el punto fijo donde el Atlas muestra oscilación (derivada −1,44).

### v2 · 2.0.0 · 21‑dic‑2026 · horas efectivas con rendimiento decreciente

Cambia una ecuación (salto MAYOR): De = D·(1 + g·U/D)^γ reemplaza a De = D + φU·g y sale el término κ·ρ·e. Salen φ y κ y entra γ = 0,185, calibrado solo con la ronda 1 de Bartelds et al. (2023). **Razón científica:** v1 falló la validación preregistrada porque sumar el audio autoetiquetado a las horas transcritas predice que duplicarlo sigue bajando el error con la misma fuerza, y la curva publicada muestra rendimiento decreciente. Con los doce experimentos de una ronda, el κ ajustado es 0,01, así que la contaminación como término aparte no tiene respaldo en esos datos. v2 predice las rondas 2 y 3 con 0,48 pp, once experimentos en cuatro lenguas con 0,71 pp, y su robustez con ±20 % es 0,99. Límite: γ se midió con un modelo preentrenado y menos de 4 h transcritas (supuesto S11).

### lit‑Gu2023 · externa · 13‑dic‑2026

- **Qué es:** la ley de escala del WER normalizado contra horas de datos con anotación humana de Gu et al. (2023), Interspeech, pp. 471–475, https://doi.org/10.21437/Interspeech.2023-2128.
- **Por qué existe:** responde la pregunta «¿esto ya existe?». Hay leyes de escala del WER contra horas, pero en régimen de alto recurso (300 a 95 300 h) y sin lazo de autoentrenamiento; ninguna dice cuándo encenderlo.
- **Evidencia:** test de reproducción contra la figura 3(a) con error máximo de 0,058 %.

### v1 · 1.0.0 · 13‑dic‑2026 · compuerta con ruido de validación

- **Tipo de cambio:** MAYOR, porque cambia una ecuación. El ancho de la compuerta deja de ser un número fijo: s(e) = √(e·(100 − e)/N), con N palabras de validación.
- **Razón científica:** el Atlas V0 mostró que la dinámica depende del ancho s (el flip aparece solo con s < 0,43 pp y la adición de período solo con s → 0), y v0 fijaba s = 1 pp sin un dato que lo respalde. v1 explica s con el error de muestreo del WER medido, que es lo que vuelve borrosa la compuerta, y convierte el tamaño de la validación en una perilla que la comunidad controla.
- **Evidencia:** folds analíticos 9,915 h y 10,917 h frente a numéricos 9,914 h y 10,919 h (error 0,02 %), con N = 1000, θ = 37 %. La zona biestable se angosta de 2,77 h (v0) a 1,00 h.
- **Supuesto nuevo:** palabras independientes. Con errores agrupados por frase o por hablante el error real es mayor, así que s(e) es una cota inferior.
- **Pregunta del Shark Axioma:** «¿por qué debería creerle más a v1?». **Respuesta que el tablero muestra con un clic (M5, A = v0 y B = v1):** v1 no agrega un parámetro libre; cambia un número fijo sin respaldo por una fórmula que sale de cómo se mide el WER. Con N = 1000 palabras, la zona biestable se angosta y el despegue llega antes. Si la validación es más pequeña, la compuerta se vuelve más borrosa y la histéresis casi desaparece (con N = 500 los dos folds quedan a 0,08 h).
- **¿Cambio de supuesto no declarado?** No. El supuesto de independencia de las palabras queda escrito en la ficha de v1 y en `p1_modelo/supuestos.md`.

### v0 · 0.1.0 · 7‑dic‑2026 · Modelo Semilla

- Lazo de autoentrenamiento con compuerta de confianza, e(n+1) = c + κ·ρ(e)·e(n) + a·De(e)^(−α), del Reporte V0 y el Atlas V0. Folds en 9,121 h y 11,894 h, cúspide en 15,1 h y 34,4 %, encuentro de bordes en 24,4 h y 30,9 %, adición de período con compuerta dura, flip si s < 0,43 pp.

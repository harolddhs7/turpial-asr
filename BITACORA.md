# Bitácora de construcción · TURPIAL

Una línea por cambio: fecha, release del Dashboard, módulo, cambio y resultado de la prueba. Las pruebas se corren con `npm test`.

| Fecha | Release | Módulo | Cambio | Prueba |
|---|---|---|---|---|
| 2026-12-13 | v0.1.0 | M0 · registro | El modelo sale de la Lente y pasa a `p1_modelo/registry.js` con v0 y v1 en `models/`. La Lente lee los parámetros del registro, sin duplicarlos. La verificación ×2 se extiende a v1 (folds 9,915 h y 10,917 h, error 0,02 %). AGENTS.md con la capa P3. | test_registro OK (5 de 5) · Lente sin errores en Chrome |
| 2026-12-13 | v0.2.0 | M1 · identidad | La cabecera se lee de `data/identidad.json` (nombre, usuario, decisión, propósito, sigla, respaldo) y de las pruebas; nada queda escrito a mano en el HTML. `scripts/construir_datos.js` empaqueta los JSON en `data/datos.js` para abrir con doble clic. Insignia TRL en ámbar hasta que exista `trl.json`. | test_m1 OK (4 de 4), incluida la prueba de punta a punta en Chrome: el nombre cambiado en el JSON aparece en pantalla |
| 2026-12-13 | v0.3.0 | M5 · versiones | Selector A/B que se llena con `TURPIAL.opciones()`; superposición de A y B con los mismos parámetros comunes y la misma condición inicial; diferencia de ecuaciones resaltada; parámetros y controles que solo usa cada versión. CHANGELOG con la razón científica de v1 y la pregunta del Shark Axioma. | test_m5 OK (4 de 4): A = B da 0, la versión fantasma aparece sola y se retira |

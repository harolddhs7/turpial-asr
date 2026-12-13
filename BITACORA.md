# Bitácora de construcción · TURPIAL

Una línea por cambio: fecha, release del Dashboard, módulo, cambio y resultado de la prueba. Las pruebas se corren con `npm test`.

| Fecha | Release | Módulo | Cambio | Prueba |
|---|---|---|---|---|
| 2026-12-13 | v0.1.0 | M0 · registro | El modelo sale de la Lente y pasa a `p1_modelo/registry.js` con v0 y v1 en `models/`. La Lente lee los parámetros del registro, sin duplicarlos. La verificación ×2 se extiende a v1 (folds 9,915 h y 10,917 h, error 0,02 %). AGENTS.md con la capa P3. | test_registro OK (5 de 5) · Lente sin errores en Chrome |

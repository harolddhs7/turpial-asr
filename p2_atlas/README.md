# Atlas TURPIAL (P2)

Atlas de simulación dinámica del lazo de autoentrenamiento. Migrado del Atlas V0 (Reporte V0, 9‑dic‑2026) con un ID por lámina y ampliado con la lámina A06, que verifica la versión v1. El índice completo, con tipo de fenómeno, valor crítico, verificación, script y lectura, está en `atlas.json`.

| ID | Fenómeno | Tipo | Valor crítico | Verificación ×2 | Script | Lectura para quien decide |
|---|---|---|---|---|---|---|
| [A01](laminas/A01_fold_histeresis_v0.png) · v0 | Silla-nodo (fold) con histéresis del despegue | codim 1, suave | folds en D = 9,121 h y 11,894 h (θ = 37 %, s = 1 pp) | Analítico 11,894 h frente a salto de ida 11,882 h (0,10 %) y 9,121 h frente a 9,118 h (0,04 %) en MATLAB; 0,04 % y 0,05 % en la Lente | `matlab/MS26_E13_Atlas_codim1.m` | Entre 9,1 y 11,9 h el resultado depende del modelo con que se arranque; desde 11,9 h el lazo despega solo con las horas propias |
| [A02](laminas/A02_compuerta_dura_v0.png) · v0 | Colisión con el borde de la compuerta dura (s = 0) | codim 1, no suave | umbrales de forma cerrada H(D), e_L*(D) y θ_k | 99,98 % de la malla 160 × 160 coincide con las fórmulas cerradas; sin dependencia del empate e = θ (prueba P2) | `matlab/MS26_E13_Atlas_nosuave.m` | Con una compuerta de sí o no el lazo salta de golpe; no hay transición gradual que avise |
| [A03](laminas/A03_cuspide_v0.png) · v0 | Cúspide en el plano (D, θ) | codim 2, suave | cúspide en D = 15,1 h y θ = 34,4 % | Curvas analíticas de fold superpuestas al barrido del plano; 20 condiciones iniciales por punto (prueba V4) | `matlab/MS26_E13_Atlas_codim2.m` | Con una compuerta más exigente que 34,4 % la histéresis desaparece y el despegue es gradual |
| [A04](laminas/A04_adicion_periodo_v0.png) · v0 | Encuentro de bordes, adición de período 2 a 7, flip y franja caótica | codim 2, no suave | encuentro de bordes D_x = 24,4 h, θ_x = 30,9 %; flip si s < 0,43 pp; λ = +0,39 en θ = 26,265 %, s = 0,04 pp | Flip analítico θ = 24,0097 % frente a 24,0080 % numérico (0,0017 pp); transitorio largo detectado y corregido con 15 000 rondas (prueba P3) | `matlab/MS26_E13_Atlas_nosuave.m` | Con una compuerta casi dura el lazo puede oscilar entre rondas; pasado el encuentro de bordes deja de ayudar y contamina |
| [A05](laminas/A05_galeria_v0.png) · v0 | Galería de seis regímenes por ronda | series temporales | un escenario por régimen (ayuda, biestable, contamina, oscila, apagado, caos) | Todos los WER simulados dentro de [c, 100] % (prueba P4) | `matlab/MS26_E13_Atlas_galeria.m` | Cada régimen se ve como una historia de rondas que la comunidad puede reconocer |
| [A06](laminas/A06_folds_v0_v1.png) · v0 y v1 | Silla-nodo con histéresis en v1 (compuerta con ruido de validación) frente a v0 | codim 1, suave | v1: folds en D = 9,915 h y 10,917 h con N = 1000 palabras | Analítico frente a numérico: error 0,022 % en v1 y 0,046 % en v0 (tests/test_verificacion_x2.test.js) | `../scripts/lamina_A06.js` | Con una validación de 1000 palabras la zona en que el resultado depende del arranque se angosta a 1 h y el despegue llega casi 1 h antes |

## Cómo reproducirlo

A01 a A05: abrir MATLAB R2023b o posterior en p2_atlas/matlab/ y correr MS26_E13_correr_todo (deja figuras/ y datos/ junto a los scripts). A06: node scripts/lamina_A06.js. Las verificaciones de v0 y v1 también corren con npm test.

## Pruebas contra artefactos

Atlas V0: tolerancia 1e-7 frente a 1e-10 y doble de iteraciones (P1), borde movido 1e-9 pp (P2), transitorio largo (P3) y rango físico (P4), todas en datos/MS26_E13_verificacion.txt. TURPIAL: tests/test_artefactos.test.js (transitorio, resolución, condiciones iniciales e ida y vuelta).

## Archivos

- `matlab/`: los 12 scripts del Atlas V0 (MS26_E13_*.m), sin cambios.
- `laminas/`: PNG de cada lámina con su ID; A06 también en SVG.
- `datos/`: `.mat` de los barridos e informe `MS26_E13_verificacion.txt` (7‑dic‑2026).
- `MS26_E13_Atlas_V0_laminas.pdf`: las ocho láminas A0 a A7 del Atlas V0 en formato 16:9.

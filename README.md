# TURPIAL

**Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas**
*Threshold‑gated Unlabeled Retraining with Pseudo‑labels for Indigenous Audio Learning*

Paquete Técnico‑científico M&S v1 · E13 · Harold Hernández · Maestría en Ingeniería, Universidad del Magdalena · un paquete M&S 2026‑II · PROTOPIA

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25343769.svg)](https://doi.org/10.5281/zenodo.25343769)

**Abrir la Lente TURPIAL en línea:** https://harolddhs7.github.io/turpial-asr/ · **Repositorio:** https://github.com/harolddhs7/turpial-asr

TURPIAL muestra desde cuántas horas transcritas el autoentrenamiento baja el error y desde cuántas deja de rendir. A diferencia de la ley de potencia, modela el lazo y su compuerta. Su versión v2 predice la curva publicada por rondas con medio punto de error.

**Resultado del 21‑dic‑2026.** La versión del pitch (v1) no pasó la validación preregistrada. La versión nueva (v2) sí, y su robustez es R = 0,99. La tabla de umbrales está en `p1_modelo/umbrales.md` y las salvedades en `p1_modelo/preregistro_TRL4.md`, sección 5.

## Pregunta Faro

¿Cuántas horas debe transcribir a mano la comunidad ikun para que el reconocedor empiece a aprender solo de su audio sin transcribir, y desde cuántas ese aprendizaje empieza a dañarlo, para que el equipo de documentación decida cuándo encenderlo?

## Piezas

| Pieza | Nombre | Carpeta | Estado (21‑dic‑2026) |
|---|---|---|---|
| P1 Modelo + Roadmap | TURPIAL‑Core v2 (2.0.0) y lazo cerrado (2.1.0) | `p1_modelo/` | Registro con v0, v1, v2 y lit‑Gu2023; supuestos con su estado; Roadmap v0 → v3; preregistro con resultados; tabla de umbrales |
| P2 Atlas | Atlas TURPIAL | `p2_atlas/` | Láminas A01 a A06 con ID, versión, script y verificación ×2 |
| P3 Dashboard | Lente TURPIAL 1.0.0 | `p3_dashboard/lente_turpial.html` | Los cinco mínimos del P3, validación por rondas, sensibilidad y control (M11); TRL 4 con salvedades |
| P4 Ciencia abierta | TURPIAL Abierto | `p4_ciencia_abierta/` | Ponencia, plan de artículo, divulgación, protocolo de consentimiento (propuesta), licencias, CITATION.cff y DOI |
| Design System | TURPIAL DS v1.3.0 | `design-system/` | Logos, tokens, manual de identidad |

## Cómo abrirlo y probarlo

- **Ver el Dashboard:** doble clic en `p3_dashboard/lente_turpial.html`. No necesita instalación ni internet (sin internet usa la fuente del sistema).
- **Correr las pruebas:** con Node 24, `npm test` desde esta carpeta.
- **Recalcular las métricas:** `node scripts/calcular_metricas.js` (escribe `p3_dashboard/data/metricas.json`).
- **Repetir la due diligence:** `node scripts/validacion_trl4.js`, `node scripts/sensibilidad.js` y `node scripts/control.js`. Cada uno escribe su archivo en `p3_dashboard/data/`.
- **Después de editar `identidad.json` o `trl.json`, o de correr esos scripts:** `node scripts/construir_datos.js`.
- **Atlas en MATLAB:** `p2_atlas/matlab/MS26_E13_correr_todo.m`.
- **Secciones de la Lente:** Inicio, Simulador, Experimentos, Control, Atlas, Versiones, Literatura, Métricas, Verificación ×2, Roadmap TRL, Reporte, Ciencia abierta y Manual de uso. Cada una tiene su enlace (`lente_turpial.html#experimentos`).
- **Cargar experimentos:** en Experimentos, una tabla con horas transcritas y error en % (CSV, punto y coma o tabulador). TURPIAL ajusta c + a·D^(−α), compara α y calcula la decisión con esos datos; los datos no salen del navegador.
- **Reporte:** en Reporte, «Descargar PDF» (A4) o «Descargar resultados (CSV)».

## Mapa ecuación → función

| Ecuación | JavaScript (fuente única) | MATLAB (Atlas) |
|---|---|---|
| Ley de potencia con piso, H(D) = c + a·D^(−α) | `TURPIAL.H` en `p1_modelo/registry.js` | `MS26_E13_analitica.m` |
| Compuerta g(e) = 1/(1 + exp((e − θ)/s)); s = 0 escalón | `TURPIAL.compuerta` | `MS26_E13_mapa.m` |
| Ronda del lazo e(n+1) = c + κ·ρ(e)·e(n) + a·De(e)^(−α), De = D + φU·g(e), ρ = φU·g(e)/De | `TURPIAL.ronda` | `MS26_E13_mapa.m` |
| Derivada F′(e) para los folds | `TURPIAL.dRonda` y `dfde` de cada versión | `MS26_E13_mapa.m` |
| κ calibrado con la reducción del 20,5 % (Bartelds et al., 2023) | `TURPIAL.calibrarKappa` | `MS26_E13_parametros.m` |
| Folds F(e) = e y F′(e) = 1 | `TURPIAL.foldsAnaliticos` | `MS26_E13_analitica.m` |
| v1: s(e) = √(e(100 − e)/N) | `p1_modelo/models/v1.js` | lámina A06 (`scripts/lamina_A06.js`) |
| v2: e(n+1) = c + a·De^(−α), De = D·(1 + g·U/D)^γ | `TURPIAL.rondaV2` y `TURPIAL.horasEfectivas` en `p1_modelo/models/v2.js` | — |
| γ calibrado con la ronda 1 (Bartelds et al., 2023) | `TURPIAL.calibrarGamma` | — |
| Despegue y apagado de v2: raíz de F(e) = e y bisección en D | `M7.puntoFijo` y `M7.umbralesAnaliticos` | — |
| Lazo cerrado: D(k+1) = D(k) + sat(K·(y − e*)), K = kr/\|E′(D*)\| | `M11.lazoCerrado` y `M11.ganancia` en `p3_dashboard/modules/m11_control.js` | — |
| FPIC: e(n+1) = (f(e(n)) + N·e*)/(N + 1) | `M11.fpic` | — |
| lit‑Gu2023: WER_norm = (D_C/D)^α_D | `p1_modelo/models/lit_Gu2023.js` | — |
| Métricas: error, tiempo, robustez y utilidad | `p3_dashboard/modules/m7_metricas.js` | `MS26_E13_verificacion.m` (error y artefactos) |

## Estructura

```
TURPIAL/
├── AGENTS.md · BITACORA.md · CHANGELOG.md · CITATION.cff · LICENSE · README.md
├── design-system/      logos, tokens.json y tokens.css, manual de identidad
├── p1_modelo/          registry.js (M0), models/ (v0, v1, v2, lit_Gu2023), supuestos.md, roadmap.md, preregistro_TRL4.md, umbrales.md
├── p2_atlas/           atlas.json, laminas/ (A01–A06), matlab/, datos/
├── p3_dashboard/       lente_turpial.html, modules/ (M1, M5–M8, M10, M11), data/ (identidad, metricas, trl, validacion_trl4, sensibilidad, control), literatura/
├── p4_ciencia_abierta/ ponencia, plan de artículo, divulgación, protocolo de consentimiento, declaración de uso de IA
├── scripts/            construir_datos, calcular_metricas, validacion_trl4, sensibilidad, control, figuras y digitalización
└── tests/              una prueba por mínimo del P3, verificación ×2 y artefactos
```

## Licencias y soberanía de datos

Código con licencia MIT; textos y figuras con CC BY 4.0 (ver `LICENSE`). El paquete usa solo datos publicados de otras lenguas y escenarios declarados como supuestos. No contiene ni publica audios, transcripciones ni datos personales de la comunidad ikun; cualquier dato futuro de la comunidad se usará solo con su consentimiento libre, previo e informado y quedará bajo su control.

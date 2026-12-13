# TURPIAL

**Transcripción con Umbral de Reentrenamiento por Pseudoetiquetas e Inferencia para el Autoentrenamiento en Lenguas**
*Threshold‑gated Unlabeled Retraining with Pseudo‑labels for Indigenous Audio Learning*

Paquete Técnico‑científico M&S v1 · E13 · Harold Hernández · un paquete M&S 2026‑II · PROTOPIA

Para la comunidad ikun que decide cuántas horas transcribir, TURPIAL muestra cuándo el autoentrenamiento ayuda o contamina. A diferencia de la ley de potencia, modela la compuerta. Lo sabremos cuando el umbral se verifique dos veces.

## Piezas

| Pieza | Nombre | Carpeta | Estado (12‑dic) |
|---|---|---|---|
| P1 Modelo + Roadmap | TURPIAL‑Core v1.0.0 | `p1_modelo/` | Por completar (supuestos, roadmap) |
| P2 Atlas | Atlas TURPIAL | `p2_atlas/` | Se migra desde el Atlas V0 |
| P3 Dashboard | Lente TURPIAL | `p3_dashboard/lente_turpial.html` | Corre con v0, v1 y lit‑Shi2021; Verificado ×2 |
| P4 Ciencia abierta | TURPIAL Abierto | `p4_ciencia_abierta/` | Por construir |
| Design System | TURPIAL DS v1.3.0, estilo Liquid Glass | `design-system/` | Listo, con logos SVG y manual de identidad |

Para abrir el Dashboard basta con hacer doble clic en `p3_dashboard/lente_turpial.html`. No necesita instalación.

## Mapa ecuación → función

| Ecuación | Lente TURPIAL (JavaScript) | Atlas (MATLAB) |
|---|---|---|
| e(n+1) = c + κ·ρ(e)·e(n) + a·De(e)^(−α) | `rondaLazo()` | `MS26_E13_mapa.m` |
| g(e) = 1/(1 + exp((e − θ)/s)) | `rondaLazo()` | `MS26_E13_mapa.m` |
| κ calibrado con la reducción del 20,5 % (Bartelds et al., 2023) | `calibrarKappa()` | `MS26_E13_parametros.m` |
| Folds, F(e) = e y F′(e) = 1 | `foldsAnaliticos()` | `MS26_E13_analitica.m` |
| v1, s(e) = √(e·(100 − e)/N) | registro `v1` | por implementar |

## Licencias

Código MIT. Textos y figuras CC BY 4.0. El paquete usa solo datos publicados y no contiene audios ni transcripciones de la comunidad ikun.

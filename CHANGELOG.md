# Cambios

Formato semver. El primer número cambia con las ecuaciones, el segundo con un fenómeno o una función del Dashboard y el tercero con correcciones.

## [1.5.0] · 12‑dic‑2026 · tercera auditoría con UI UX Pro Max

### Corregido
- La insignia «Verificado ×2» solo aparece con la versión v0, que es la que pasó la prueba. Con v1 dice «v1 por verificar en el Atlas».
- El tiempo de cómputo se mide sobre 20 barridos completos. Antes daba 0,0 ms.
- Rótulos del Roadmap TRL y de los indicadores que se partían en varias líneas.

### Agregado
- Valores exactos al pasar el cursor por la serie y por el diagrama de bifurcación.
- Tabla que compara las tres versiones en el punto de operación actual (M5).
- Descripción con cifras de las gráficas para lector de pantalla, enlace para saltar al resultado, descripción de la página y color de tema.

### Cambiado
- Módulos inferiores reorganizados para quitar huecos. Botones ES y EN de 44 px.

## [1.4.0] · 12‑dic‑2026 · fondo vivo y modo claro u oscuro

### Agregado a la Lente TURPIAL
- Constelación de voces. Fondo con nodos que flotan despacio y se unen cuando están cerca. Se conectan más cuando el lazo ayuda y menos cuando no se enciende o contamina. Tiene botón para quitarlo, queda quieto con «reducir movimiento» y se pausa al cambiar de pestaña.
- Botón de modo claro u oscuro, que recuerda la elección.
- El fondo pasa a ser un bosque de noche abstracto. Filamentos curvos entre las voces, pulsos de luz que viajan por ellos (más cuando el lazo ayuda, rojizos cuando contamina), cocuyos que suben y parpadean, resplandor que respira y voces que se encienden cerca del cursor.
- Siguiendo UI UX Pro Max, el fondo se atenúa mientras corre una simulación, para que haya una sola animación protagonista.

## [1.3.0] · 12‑dic‑2026 · marca combinada con el proyecto de Stitch

### Agregado
- Logos vectoriales (SVG). Principal con el ave posada sobre la curva del error, negativo, una tinta, emblema, sello con la T, logotipo horizontal TURPiAL y favicon.
- Manual de identidad de una página, con concepto, logos, paleta, tipografía, colores del Atlas, reglas de uso y declaración de origen con IA.

### Cambiado
- El ave es la ilustración del proyecto «Turpial Brand Identity Design» de Stitch, vectorizada por capas. Reemplaza el dibujo geométrico anterior, que queda en `design-system/anterior_v1.1/`.
- Paleta unificada con Stitch. Amarillo #F5B718, negro ala #1B1917, ocre #7A5600, verde follaje #3A4E3C y marfil #FFFDF5.
- Tipografía Plus Jakarta Sans y DM Mono, las dos con licencia SIL OFL.

## [1.2.0] · 12‑dic‑2026 · simulación animada

### Agregado a la Lente TURPIAL
- Simular rondas. La serie crece ronda a ronda, el mapa de retorno traza la escalera y el turpial sigue el error.
- Recorrer ida y vuelta. El turpial camina de 3 a 120 h y regresa sin reiniciar el modelo, y el rastro muestra la histéresis.
- Velocidad de la simulación (1×, 2× y 4×) y barra de avance.
- Arrastrar sobre el diagrama de bifurcación mueve las horas.
- Franja con el significado de TURPIAL letra por letra, en español e inglés.

### Cambiado
- Las métricas se calculan un instante después de soltar el control, para que el arrastre sea fluido.

## [1.1.0] · 12‑dic‑2026 · identidad Liquid Glass

### Cambiado
- Design System v1.1.0 con estilo Liquid Glass. Vidrio translúcido en la cabecera y los controles, contenido en superficies más opacas, fondo con luces suaves (amarillo turpial, cielo y follaje), esquinas de 24 px y fuente del sistema con Inter de respaldo.
- La paleta pasa al turpial amarillo (Icterus nigrogularis), según las fotos de referencia.

### Agregado a la Lente TURPIAL (auditoría con UI UX Pro Max)
- Lectura para quien decide arriba, con etiqueta de régimen e icono, y tres indicadores grandes.
- Deslizadores de 44 px con pista rellena y control segmentado para los escenarios.
- Zona biestable sombreada entre los dos folds y tabla de parámetros calibrados con su fuente.
- Texto propio para la versión de la literatura y alternativa opaca para reducir transparencia.

### Corregido
- Texto de los ejes de las gráficas, que quedaba por debajo de 12 px.

## [1.0.0] · 12‑dic‑2026 · taller W2‑2

### Agregado
- Identidad TURPIAL, Tarjeta de Identidad y Propósito y Design System (paleta del turpial amarillo, Fira Sans y Fira Code, logo y favicon).
- Lente TURPIAL con los módulos M1 a M9, registro de versiones y verificación ×2 automática.
- Versión v1 del modelo, con el ancho de la compuerta derivado del tamaño de la validación (propuesta por verificar en el Atlas v1).
- Versión externa lit‑Shi2021 para el contraste con la literatura.

## [0.1.0] · 7‑dic‑2026 · Atlas V0
- Modelo Semilla, Reporte V0 y Atlas V0 con folds, cúspide, adición de período, flip y caos.

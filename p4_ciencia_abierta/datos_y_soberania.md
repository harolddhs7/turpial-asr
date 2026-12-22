# Datos y soberanía de datos

TURPIAL se construyó para que una comunidad decida sobre su propio reconocedor de voz, y por eso no toma nada de esa comunidad sin su permiso. Este documento responde la prueba pendiente de la Ficha T2 sobre cómo publicar el código y los resultados sin exponer audios.

## Qué contiene y qué no contiene el paquete

El paquete solo usa datos publicados de otras lenguas: el náhuatl de Puebla y el mixteco de Yoloxóchitl (Shi et al., 2021), el gronings, el frisón occidental, el besemah y el nasal (Bartelds et al., 2023, cuyos autores informan que obtuvieron el consentimiento de las comunidades para publicar los datos de gronings, besemah y nasal) y el inglés (Kahn et al., 2020; Gu et al., 2023). Las 100 horas de audio sin transcribir son un escenario sintético. No hay audios, transcripciones, nombres de hablantes ni datos personales de la comunidad ikun, y el nombre TURPIAL viene de un ave del Caribe colombiano y no usa palabras ni símbolos de ningún pueblo.

## Cómo se usarán los datos de la comunidad cuando existan

Ninguna persona de la comunidad ikun ha participado todavía en TURPIAL. El hito TRL 5 necesita calibrar el modelo con una ronda real de transcripción, y los pasos para pedir ese permiso están en `protocolo_consentimiento.md`, que es una propuesta sin firmar. Esa calibración solo ocurrirá con el consentimiento libre, previo e informado de la comunidad, y seguirá los principios CARE de gobernanza de datos indígenas (Carroll et al., 2020), que piden beneficio colectivo, autoridad para controlar los datos, responsabilidad y ética. En la práctica se aplican cinco reglas.

1. Los audios y las transcripciones se quedan bajo el control de la comunidad y no se suben al repositorio público.
2. Al repositorio solo llegan cifras agregadas, como el WER por ronda y las horas transcritas, y únicamente si la comunidad lo aprueba.
3. La comunidad decide la meta de error, la compuerta y si se enciende o no el autoentrenamiento; el tablero solo le muestra las consecuencias.
4. Cualquier publicación que use esos datos se revisa antes con la comunidad y reconoce su aporte.
5. Si la comunidad retira su permiso, los datos derivados se borran del paquete.

## Referencia

Carroll, S. R., Garba, I., Figueroa‑Rodríguez, O. L., Holbrook, J., Lovett, R., Materechera, S., Parsons, M., Raseroka, K., Rodriguez‑Lonebear, D., Rowe, R., Sara, R., Walker, J. D., Anderson, J., & Hudson, M. (2020). The CARE principles for Indigenous data governance. *Data Science Journal, 19*, 43. https://doi.org/10.5334/dsj-2020-043

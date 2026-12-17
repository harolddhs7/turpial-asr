# Plan de repositorio abierto y DOI

**Estado (17‑dic‑2026): hecho.** Repositorio público https://github.com/harolddhs7/turpial-asr, Lente en https://harolddhs7.github.io/turpial-asr/ y DOI de Zenodo: 10.5281/zenodo.25343769 (concepto, todas las versiones) y 10.5281/zenodo.25343770 (versión 1.0.0‑rc.3). La release v1.0.0 del 22‑dic recibirá su propio DOI de versión bajo el mismo concepto.

El repositorio local ya tiene licencia, README, CITATION.cff, historial con etiquetas por release (v0.1.0 a v1.0.0‑rc.2) y pruebas que se corren con `npm test`. Falta publicarlo y obtener el DOI, y para eso se siguen estos pasos.

1. Crear el repositorio público `turpial-asr` en GitHub con la cuenta del autor. El nombre corto se eligió porque el nombre TURPIAL ya existe en GitHub para un cliente de Twitter y un firmware, y ninguno es de voz (consulta del 12‑dic‑2026).
2. Subir la rama principal y las etiquetas sin la carpeta de material del curso. El repositorio no contiene audios ni datos personales; antes de publicar se corre una revisión de secretos y de datos personales.
3. Conectar el repositorio con Zenodo (integración de GitHub) y publicar la release v1.0.0. Zenodo asigna un DOI a la versión y otro al concepto, que agrupa todas las versiones.
4. Copiar el DOI en `CITATION.cff`, en el README y en el módulo M9 de la Lente, y citarlo en la ponencia y en el artículo.

**Fecha meta.** Release v1.0.0 con DOI antes de la due diligence del martes 22‑dic‑2026. Hasta entonces el DOI figura como pendiente y la evidencia vive en el repositorio local con sus etiquetas.

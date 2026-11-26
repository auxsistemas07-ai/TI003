# TI003 · Revisión con Taste (jerarquía y distribución visual)

- **Fecha:** 2026-11-26
- **Skill:** `design-taste-frontend` (tasteskill 2.5.1), instalada en `.claude/skills/design-taste-frontend`
- **Cómo se usó:** se invocó la skill en modo revisión y se ejecutó su revisor automático `scripts/consistency.mjs --quick --widths 1440,390` contra la pantalla en `http://localhost:5173/`. El revisor abre Chrome sin ventana y usa un perfil temporal fuera del proyecto. **No se modificó código ni se creó la carpeta `.taste-skill`.**
- **Capturas de antes:** `docs/capturas/TI003-antes-escritorio.png` y `docs/capturas/TI003-antes-movil.png`

## Resultado del revisor: 22 FAIL y 11 WARN

### Hallazgos que sí aplican al panel

| Ancho | Gravedad | Regla | Qué encontró |
|---|---|---|---|
| 390 | FAIL | off-viewport | La página mide **569 px en una pantalla de 390 px** y se desplaza de lado. |
| 390 | FAIL | cut-text | El borde derecho **corta texto**: la columna «Estado» («Abierto», «En progreso», «Resuelto»…). |
| 390 | WARN | tap-size | Buscador y filtros de **31 px de alto**; en un teléfono se recomiendan 44 px. |
| 1440/390 | FAIL | text-contrast | Contraste bajo en 3 textos: subtítulo `#777` sobre `#f4f4f4` (4.07:1), botón blanco sobre `#007bff` (3.98:1) y fechas del historial `#888` sobre blanco (3.54:1). El mínimo es 4.5:1. |
| 1440 | FAIL | field-label | El buscador y los dos filtros **no tienen etiqueta visible**: solo un texto de ejemplo, o nada. |
| 1440 | WARN | skip-link | No hay enlace para saltar al contenido con el teclado. |
| 1440 | WARN | page-meta / share-meta | Falta la descripción de la página y las etiquetas para compartir. |
| 390 | WARN | orphan | Una fecha queda sola en una línea del detalle. |

### Hallazgos que no aplican: la skill espera una landing page

- **hero-screen, section-height, one-section, one-heading, section-air, container-edges, row-lines, split-pair:** el revisor busca secciones de página de marketing (`main > section`) y no las encontró.
- **no-visual / text-only / moment-none:** pide fotos, efectos y animaciones de presentación en cada sección.
- **copy-buttons:** pide que los botones empiecen con un verbo en inglés (book, buy, try…). «Marcar» ya es un verbo.

## Lectura de jerarquía y distribución (criterio de la skill)

1. **Escritorio:** se entiende bien. Título, lista a la izquierda y detalle a la derecha. El detalle no destaca la acción principal: el botón es pequeño y está entre la descripción y el historial.
2. **Móvil:** la distribución **no se adapta**. Las dos columnas se mantienen y el detalle queda comprimido o fuera de la pantalla.
3. El aviso de confirmación aparece arriba, lejos del botón que lo produjo.

## Conclusión sobre Taste

Taste detecta problemas reales y medibles, sobre todo en móvil. Pero **está diseñada para sitios web de empresa y landing pages**: alrededor de la mitad de sus fallos no tienen sentido en un panel interno. Sirve como revisor automático de layout y contraste. **No conviene usarla para construir paneles**, porque empuja fotos, efectos y secciones de página de marketing.

# TI003 · Revisión con Impeccable (calidad visual, accesibilidad y móvil)

- **Fecha:** 2026-11-26
- **Skill:** `impeccable` 4.11.1, instalada en `.claude/skills/impeccable`, sin hooks. Motor v0.1.31.
- **Cómo se usó:** se invocó con `/impeccable audit` en modo revisión, que según su guía «documenta, no corrige». Además se ejecutó su detector automático:
  - `impeccable detect src index.html` (revisa el código)
  - `impeccable detect http://localhost:5173/` (revisa la página en ejecución)
- **No se modificó código.**

## Detector automático

**Sobre el código:** 1 hallazgo.

| Hallazgo | Detalle |
|---|---|
| overused-font | `font-family: Arial` en `src/index.css:3` |

**Sobre la página en ejecución:** 4 hallazgos.

| Hallazgo | Detalle |
|---|---|
| low-contrast | Subtítulo `#777777` sobre `#f4f4f4`: 4.1:1 (mínimo 4.5:1) |
| low-contrast | Botón: blanco sobre `#007bff`, 4.0:1 |
| low-contrast | Fechas del historial `#888888` sobre blanco: 3.5:1 |
| overused-font | Arial en el 100 % del texto |

## Auditoría (escala de la skill: 0 a 4 por dimensión)

| # | Dimensión | Puntos | Hallazgo principal |
|---|---|---|---|
| 1 | Accesibilidad | 1 | Filas de la tabla seleccionables solo con el mouse (`onClick` en `<tr>`, `src/App.jsx:91-94`): con teclado no se puede abrir un ticket. Buscador y filtros sin `<label>`. El aviso no se anuncia a lectores de pantalla (sin `role="status"`). 3 textos con contraste bajo. |
| 2 | Rendimiento | 3 | Pantalla ligera. Filtra en cada render sin memorizar, lo que es aceptable con 6 tickets. |
| 3 | Temas y colores | 1 | Colores escritos a mano en todo `App.css`, sin variables (tokens) ni modo oscuro. |
| 4 | Responsive (móvil) | 1 | **Sin ningún breakpoint.** `.contenido` siempre en fila (`display: flex`). A 390 px la página se desborda de lado, y los controles miden ~31 px (mínimo recomendado 44 px). |
| 5 | Integridad de la implementación | 2 | Estilo genérico tipo «primer intento» (azul `#007bff`, Arial, grises). Funciona, pero no hay un sistema visual coherente. |
| | **Total** | **8/20** | **Pobre:** necesita trabajo en accesibilidad y móvil. |

## Problemas ordenados por prioridad

1. **Móvil:** la pantalla no se adapta. Arreglarlo con un `@media` que apile lista y detalle, y con controles de 44 px.
2. **Teclado:** convertir la selección de ticket en un elemento enfocable (botón o fila con `tabIndex` y Enter).
3. **Etiquetas:** agregar `<label>` a buscador y filtros.
4. **Contraste:** oscurecer `#777` y `#888` y el azul del botón.
5. **Aviso:** agregar `role="status"` para que el lector de pantalla lo lea.

## Conclusión sobre Impeccable

Es la skill **más útil para paneles internos**. Reconoce el modo «Operate» (dashboards y herramientas) y prioriza claridad sobre decoración. Su detector da hallazgos medibles sin usar IA.

Puntos de seguridad a tener en cuenta:
- Instala su motor **fuera del proyecto**, en `~/.impeccable/bin`.
- Agrega hooks que se ejecutan en cada edición, salvo que se instale con `--no-hooks`.
- Tiene funciones de **cuenta, «Pro» y envío de métricas** (`login`, `health`) que no usamos.

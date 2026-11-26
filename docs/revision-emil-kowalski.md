# TI003 · Revisión con Emil Kowalski (animaciones y respuesta de la interfaz)

- **Fecha:** 2026-11-26
- **Skill usada:** `find-animation-opportunities`, una de las 20 skills de `emilkowalski/skills`. Es de **solo lectura**: propone, no implementa.
- **Cómo se usó:** se invocó sobre `src/App.jsx` y `src/App.css`. Primero hace un barrido de los puntos de interacción, y cada candidato debe pasar sus 4 filtros: frecuencia, propósito, velocidad y función.
- **No se modificó código.**

## Estado actual

- La pantalla **no tiene ninguna animación ni transición**: no hay `transition`, `animation` ni `:active` en `App.css`.
- Solo existe un cambio de color en `tbody tr:hover` (`App.css:72`).

## Parte 1 · Oportunidades que sí pasan el filtro

| # | Dónde | Hoy | Propósito | Frecuencia | Movimiento sugerido |
|---|---|---|---|---|---|
| 1 | `App.jsx:55` / `App.css:16` (aviso de confirmación) | Aparece y desaparece de golpe a los 3 s, y empuja el contenido hacia abajo | Evitar un cambio brusco | Ocasional | Entrada con `@starting-style`: de `opacity: 0; transform: translateY(-8px)` a su lugar, `transition: opacity 200ms, transform 200ms cubic-bezier(0.23, 1, 0.32, 1)`. Salida por el mismo borde. Con movimiento reducido, solo opacidad. Idealmente en posición fija, para que no mueva la página. |
| 2 | `App.jsx:129` / `App.css:88` (botón «Marcar como resuelto») | Sin respuesta al presionar | Retroalimentación | Decenas al día | `:active { transform: scale(0.97) }` con `transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1)`. |
| 3 | `App.jsx:107` (detalle al cambiar de ticket) | El contenido se reemplaza de golpe | Evitar un cambio brusco | Decenas al día | Casi imperceptible: `opacity` de 0.6 a 1 en 150 ms `ease-out`, sin desplazamiento. Opcional. |

## Parte 2 · Candidatos rechazados

- **`App.jsx:90` · Entrada escalonada de las filas al filtrar.** Rechazado por frecuencia y función: se filtra muchas veces al día y son datos que el usuario está leyendo.
- **`App.css:72` · Animar el hover de las filas.** Rechazado por frecuencia: navegación de lista, decenas o cientos de veces al día. El cambio de color instantáneo es correcto.
- **`App.jsx:141` · Animar cada entrada nueva del historial.** Rechazado por función: es información de consulta.
- **Selects y buscador.** Rechazado: son controles nativos que se usan con teclado.

## Parte 3 · Veredicto

Un panel de trabajo diario necesita **muy poco movimiento**, y esta pantalla casi está bien así. La sugerencia de mayor valor es la **#1, el aviso de confirmación**: hoy salta y mueve la página, y una entrada corta de 200 ms deja claro que la acción ocurrió. Para convertirla en un plan de implementación existe `improve-animations plan <sugerencia>`.

## Conclusión sobre Emil Kowalski

Son 20 skills de **solo texto**, sin scripts ni hooks: el paquete más seguro de los tres. Su criterio va contra el exceso de animación, así que encaja con paneles internos. Su alcance es estrecho: no revisa contraste, móvil ni accesibilidad general. Algunas skills no aplican a proyectos web de Beaken: `write-swift`, `animate-expo` y `ask-sonner`.

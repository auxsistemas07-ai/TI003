# TI003 · Informe de skills de diseño para proyectos web

Todas las fuentes se consultaron entre el 2026-11-25 y el 2026-11-26.

**Clasificación de cada dato:**
- **Oficial:** viene del repositorio o sitio del autor.
- **Verificado:** se comprobó al instalar, con `git diff` y revisión de archivos.
- **Pendiente:** solo aparece en una fuente no oficial, o no se pudo confirmar.

## Tabla resumen

| | Taste | Impeccable | Emil Kowalski |
|---|---|---|---|
| **Fuente oficial** | github.com/Leonxlnx/taste-skill (oficial) | github.com/pbakaus/impeccable (oficial) | github.com/emilkowalski/skills (oficial) |
| **Versión probada** | tasteskill 2.5.1, commit `d1a2bb4` (verificado) | impeccable 4.11.1, motor v0.1.31 (verificado) | 20 skills, vía `skills@1.9.0` (verificado) |
| **Agentes** | Claude Code y Codex (oficial, README). Otros agentes vía el CLI `skills` (oficial, vercel-labs/skills) | ~20: Claude Code, Cursor, Codex CLI, GitHub Copilot, Gemini CLI, OpenCode, Kiro, Devin, entre otros (oficial, README) | No los lista. Las etiquetas del repositorio indican claude-code, codex y cursor (**pendiente**) |
| **Comando usado** | `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend" -a claude-code --copy` (oficial + flags oficiales del CLI) | `npx impeccable install --providers=claude --scope=project --no-hooks -y` (oficial, `--help` del instalador) | `npx skills add emilkowalski/skills -a claude-code --copy -y` (oficial) |
| **Alcance** | Proyecto. Global solo con `-g` (oficial; verificado) | El instalador permite elegir proyecto o global. Se usó proyecto (oficial; verificado) | Proyecto (verificado) |
| **Carpetas que agregó** | `.claude/skills/design-taste-frontend/` (1,631 archivos, ~39 MB) y `skills-lock.json` (verificado) | `.claude/skills/impeccable/` (~60 archivos) y `.claude/agents/` (5 subagentes) (verificado) | 20 carpetas en `.claude/skills/` (30 archivos `.md`) y entradas en `skills-lock.json` (verificado) |
| **Fuera del proyecto** | Nada de Taste. El CLI `skills` instaló aparte `find-skills` en `~/.claude/skills` porque se aceptó su pregunta (verificado) | **Sí:** motor `impeccable.exe` (24 MB) en `~/.impeccable/bin/`, incluso con `--scope=project`. Se descarga de GitHub Releases y se verifica con sha256 (verificado) | Nada (verificado) |
| **Hooks / `.claude/settings*.json`** | No cambia settings. Trae un hook `Stop` dentro de su `SKILL.md` que ejecuta `scripts/gate.mjs`. Solo actúa si existe `.taste-skill/build.json` (verificado) | Con hooks crea `.claude/settings.local.json` con 3 hooks: SessionStart, PostToolUse (Edit/Write) y Stop. Todos ejecutan su motor. Probado en una carpeta aparte. En el proyecto se instaló con `--no-hooks` (verificado) | Ninguno (verificado) |
| **Scripts** | 10 scripts Node (`.mjs`): revisor, linter de textos, fotos, íconos, capturas, rendimiento (verificado) | Lanzador `impeccable`/`.cmd` y JS para el modo «live» en navegador (verificado) | Ninguno (verificado) |
| **Permisos** | Sin `allowed-tools`. Usa los permisos normales del agente (verificado) | Sin `allowed-tools`. Sus subagentes incluyen un revisor de solo lectura (verificado). El modo «live» puede ejecutar Claude o Codex **sin permisos ni sandbox** (oficial, README; no se usó) | Sin `allowed-tools` (verificado) |
| **Dependencias** | Node 22+, Chrome, Edge o Chromium; ffmpeg opcional (oficial, README) | Node solo para `npx`. Chrome o Edge para `detect` en URL (oficial). Puppeteer: no aparece en la fuente oficial (**pendiente**; probablemente no aplica) | Node para instalar. No indica otras (**pendiente**) |
| **Red / servicios externos** | cdn.jsdelivr.net (íconos), Wikimedia y picsum.photos (fotos), Google Fonts (verificado en el código) | GitHub Releases (motor) e impeccable.style (catálogo). Funciones opcionales de **cuenta, Pro y métricas en la nube** (`login`, `health`) (verificado en `--help`) | Solo enlaces de referencia en el texto (verificado) |
| **Llaves, cuentas o pagos** | Ninguno (verificado) | No son obligatorios. Ofrece cuenta y plan «Pro» opcionales (verificado) | Ninguno (verificado) |
| **Telemetría** | CLI `skills`: se apaga con `DISABLE_TELEMETRY=1` o `DO_NOT_TRACK=1` (oficial, vercel-labs/skills) | Se apaga con `DO_NOT_TRACK=1` o `impeccable telemetry off`. El catálogo se consulta igual (oficial, README) | Igual que Taste (CLI `skills`) |
| **Licencia** | MIT (oficial, API de GitHub) | Apache 2.0 (oficial) | MIT (oficial) |
| **Qué detectó en la pantalla** | Desborde y texto cortado en móvil, contraste, campos sin etiqueta. ~50 % de sus fallos no aplican a un panel | Puntaje 8/20: móvil sin breakpoints, filas sin teclado, campos sin etiqueta, contraste, colores sin tokens | Sin animaciones. Sugiere 2 o 3 movimientos mínimos (aviso y botón) y rechaza el resto |

## Correcciones a lo que ya estaba investigado en CLAUDE.md

1. **Taste · alcance y carpeta:** antes estaba pendiente. Se confirma que se instala en el proyecto, en `.claude/skills/design-taste-frontend/`. El hook `gate.mjs` **no** se registra en settings: va dentro del `SKILL.md`.
2. **Impeccable · hook:** se confirma que va en `.claude/settings.local.json`, como decía la fuente no oficial. **Nuevo hallazgo:** el motor se instala en `~/.impeccable/bin`, aunque se elija el alcance de proyecto.
3. **Emil Kowalski:** ahora son **20 skills, no 17**. El comando oficial usa `emilkowalski/skills`, en plural. No se encontró el comando en singular en la fuente oficial (**pendiente:** revisar su sitio).
4. **CLI `skills`:** se confirma `DISABLE_TELEMETRY=1` en la documentación oficial. **Nuevo hallazgo:** después de instalar ofrece agregar `find-skills` **a nivel global**; hay que responder No.

## Seguridad: resumen

| Skill | Nivel de riesgo | Por qué |
|---|---|---|
| Emil Kowalski | **Bajo** | Solo texto: sin scripts, hooks ni red. |
| Taste | **Medio** | Ejecuta scripts Node y Chrome en la computadora, y descarga fotos, íconos y fuentes. Su hook solo actúa durante una construcción. |
| Impeccable | **Medio-alto** | Binario propio fuera del proyecto, hooks que se ejecutan en cada edición, funciones de cuenta en la nube y un modo «live» que puede saltarse los permisos del agente. Se puede acotar con `--no-hooks`, sin `login` y sin modo «live». |

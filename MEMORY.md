# MEMORY.md — Memoria del proyecto para IA

> Este archivo es auto-contenido. Guarda el contexto entre sesiones.
> Si contradice a AGENTS.md, aplica AGENTS.md.

Memoria del proyecto entre sesiones. Resume o elimina lo que ya no aporte.

## Proyecto

- **Nombre:** Jakala_sweet_petals
- **Objetivo:** Mostrar el catálogo de productos de la floristería Dulces Pétalos.
- **Stack:** React 19, TypeScript strict, SCSS, Vite, Vitest, Cypress, Prettier + ESLint, i18n, GitHub Actions.
- **Estado:** v0.2 — issue #2 «View products» implementado en `feat/view-products` (listado + buscador + detalle en blanco), **sin commitear**; lint/unit/E2E/build en verde.
- **Idiomas:** documentación en español, código y commits en inglés técnico.

## Decisiones tomadas

- 2026-12-09: Esqueleto sin SDD (issue directo) — era configuración, no feature; aprobado por el usuario.
- 2026-12-09: `npm run dev` = dev server de Vite (compila y sirve en :5173); no hay script `start`.
- 2026-12-09: `npm test` = `test:unit && test:e2e`; el E2E requiere `npm run dev` en otra terminal (corregido 2026-12-10 tras verificar `package.json`).
- 2026-12-09: Sin `typecheck` como script — AGENTS.md y constitución (principio 6) actualizados para verificar con lint + test + build; los tipos se revisan en build/IDE.
- 2026-12-09: SCSS plano (sin `.module.scss`), un archivo por componente/página — AGENTS.md actualizado; riesgo asumido de colisión de clases globales.
- 2026-12-09: IA generativa descartada del esqueleto (el usuario la rechazó: «nadie lo pidió»), pese a salir en el issue; sin `src/ai/`, sin `docs/ai.md`, sin `VITE_AI_API_KEY`.
- 2026-12-09: Testing Library añadido pese a «sin paquetes de test» de la constitución — aprobado explícitamente para tests de componentes.
- 2026-12-09: TypeScript fijado en `^6.0.3` — typescript-eslint 8.x no soporta TS 7 (peer `<6.1.0`).
- 2026-12-09: Campo `allowScripts` en `package.json` (cypress aprobado) — npm 11+ bloquea los postinstall sin aprobación y sin eso falla la instalación limpia en CI.
- 2026-12-09: ESLint con `defineConfig`/`globalIgnores` de `eslint/config` (Estilo Vite, sin storybook), no `tseslint.config()`.
- 2026-12-09: Los commits llevan sufijo `(#N)` con el número de la incidencia (issue #1 del esqueleto). Sin PRs: proyecto en solitario, se commitea y se sube la rama.
- 2026-12-09: `cypress-io/github-action@v7` — la v6 fallaba en CI con «Socket closed before the connection was established» en el wait-on (v6 deprecada en Node 20).
- 2026-12-09: Prettier `endOfLine: "auto"` — `core.autocrlf=true` convierte el working tree a CRLF en Windows y Prettier (LF) fallaba en local tras cada checkout.
- 2026-12-10: Issue #2 con SDD completo (spec → plan → tasks → implement → validate) en `specs/001-view-products/`; spec y plan aprobados por el usuario.
- 2026-12-10: Alcance de la issue #2 = solo listado; la página de detalle queda en blanco (issue futura). La búsqueda SÍ entra en alcance (AC-4 añadido a la issue).
- 2026-12-10: URL de la API hardcodeada en `src/api/products.ts` (único archivo que la conoce) — el usuario rechazó variables de entorno; frase correspondiente de `AGENTS.md` ajustada.
- 2026-12-10: Un único tipo `Product` en `src/api/types.ts` compartido por API y componentes; sin DTO duplicado porque no se transforman datos.
- 2026-12-10: Medidas en `rem` (breakpoints 48rem/64rem → 2/3 columnas), `px` solo en bordes de 1px — decisión del usuario (evitar `em` por escalado acumulativo).
- 2026-12-10: `async/await` en lugar de `.then()` — decisión del usuario (legibilidad y `try/catch` único).
- 2026-12-10: Header y tarjeta componentizados; selector de idioma ES/EN en el extremo derecho de la cabecera con react-i18next (no existía en Figma).
- 2026-12-10: Búsqueda en cliente por `name` + `binomialName` sin mayúsculas ni acentos (8 productos, sin endpoint de búsqueda en el backend).
- 2026-12-10: Tag «NUEVO» fuera de alcance (oculto en Figma y sin campo en la API); carrito, filtros, paginación y búsqueda en servidor también fuera.
- 2026-12-10: i18n completo en esta fase: todos los textos (incluidos estados de carga/error/vacío) pasan por i18n, español por defecto; estados sin pantalla en Figma se estilizan con sus mismos recursos.

## Contexto activo

- **Issue #2 «View products»: implementado y validado** (2026-12-10) en la rama `feat/view-products`, **pendiente de commit** (proponer al usuario; nunca commitear a `main` sin preguntar).
- Specs de la feature en `specs/001-view-products/`: `spec.md` = implementada, `plan.md` = aprobada, `tasks.md` = completado (T1–T10 con lint + 19 unit + 5 E2E + build en verde).
- Residual sin commitear de antes: `AGENTS.md` (regla «no commitear a main sin preguntar» + regla de la URL de la API) y `.opencode/opencode.jsonc` (MCP `figma`) — incluirlos en el primer commit si el usuario lo aprueba.
- Pendientes conocidos: revisar el aspecto contra Figma (logo del header es texto por ahora; `src/assets/` vacío — las imágenes de producto vienen de la API), y abrir issue para la página de detalle.
- CI en `.github/workflows/ci.yml` (jobs `quality` y `e2e`): validada en verde en `main` el 2026-12-09.
- `styles/` tiene tokens Figma (colores/tipografías/espaciados en `rem`) y base; los mixins se crearán cuando haya uso real (constitución: nada de abstracciones sin uso).

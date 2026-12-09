# MEMORY.md — Memoria del proyecto para IA

> Este archivo es auto-contenido. Guarda el contexto entre sesiones.
> Si contradice a AGENTS.md, aplica AGENTS.md.

Memoria del proyecto entre sesiones. Resume o elimina lo que ya no aporte.

## Proyecto

- **Nombre:** Jakala_sweet_petals
- **Objetivo:** Mostrar el catálogo de productos de la floristería Dulces Pétalos.
- **Stack:** React 19, TypeScript strict, SCSS, Vite, Vitest, Cypress, Prettier + ESLint, i18n, GitHub Actions.
- **Estado:** v0.1 — esqueleto completo: arranca con `npm run dev`, lint/unit/E2E/build en verde, CI definido. Sin lógica de catálogo.
- **Idiomas:** documentación en español, código y commits en inglés técnico.

## Decisiones tomadas

- 2026-12-09: Esqueleto sin SDD (issue directo) — era configuración, no feature; aprobado por el usuario.
- 2026-12-09: `npm run dev` = dev server de Vite (compila y sirve en :5173); no hay script `start`.
- 2026-12-09: `npm test` = solo unit (Vitest); E2E va aparte con `npm run test:e2e` y requiere `npm run dev` en otra terminal (decisión del usuario tras la revisión).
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

## Contexto activo

- Esqueleto del issue #1 «Create the project skeleton»: commiteado en `chore/skeleton`, fusionado a `main` (fast-forward) y subido.
- Pendiente de spec: catálogo (listado, buscador, detalle), acceso a API en `src/api/`.
- CI en `.github/workflows/ci.yml` (jobs `quality` y `e2e`): **validada en verde** en main el 2026-12-09.
- `styles/` tiene tokens y base; los mixins se crearán cuando haya uso real (constitución: nada de abstracciones sin uso).

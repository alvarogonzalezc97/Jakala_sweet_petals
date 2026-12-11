# MEMORY.md — Memoria del proyecto para IA

> Este archivo es auto-contenido. Guarda el contexto entre sesiones.
> Si contradice a AGENTS.md, aplica AGENTS.md.

Memoria del proyecto entre sesiones. Resume o elimina lo que ya no aporte.

## Proyecto

- **Nombre:** Jakala_sweet_petals
- **Objetivo:** Mostrar el catálogo de productos de la floristería Dulces Pétalos.
- **Stack:** React 19, TypeScript strict, SCSS, Vite, Vitest, Cypress, Prettier + ESLint, i18n, GitHub Actions.
- **Estado:** v0.3 — issue #3 «Product details» implementado en `feat/product-detail` (T1–T10, gate de 5 comandos en verde), **código sin commitear**; issue #2 ya fusionada y subida en `main`.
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
- 2026-12-11: Issue #3 con SDD en `specs/002-product-detail/` (spec, plan y tasks aprobados fase a fase; T1–T9).
- 2026-12-11: Fix aprobado en `ProductCard`: la flecha usaba la clave fantasma `productsList.viewDetail` (i18n devolvía la clave cruda); ahora `productCard.viewDetails` y el `aria-label` vive solo en la flecha.
- 2026-12-11: `StatusMessage` a componente dumb (`title`/`description`/`action`/`tone`) — el registro central de variantes crecía con cada pantalla; cada pantalla pasa sus textos con `t()`.
- 2026-12-11: `Breadcrumbs` recibe `items: {label, to?}[]` en vez del nombre — petición del usuario («¿y si hubiera 3?»): lista escalable a N niveles sin tocar el componente.
- 2026-12-11: En `useProduct`, flag `cancelled` en el `useEffect` — `react-hooks/set-state-in-effect` prohíbe `setState` síncrono en efectos y además descarta respuestas de ids anteriores.
- 2026-12-11: Errores de API en `src/api/errors.ts` (`ProductNotFoundError`); el hook solo usa `instanceof` (historial: el usuario rechazó la clase, pidió `Error` plano y la reintegró pidiendo estructura legible).
- 2026-12-11: `src/api/` se mantiene plano; dividir en carpetas por entidad cuando aparezca una segunda entidad (carrito).
- 2026-12-11: Revisión visual contra Figma con fixtures: `navigate_page` de devtools con `initScript` que mockea `window.fetch` antes de cargar (la API real da `ERR_CERT_DATE_INVALID` en local).
- 2026-12-11: Cambio de criterio RF-9 (usuario, vía `/sdd/change`): el botón de carrito pasa de `disabled` a componente genérico **`Button`** habilitado con feedback de pulsación (`:hover`/`:active`); el texto lo da la pantalla con `t()` y `onClick` opcional quedará para la issue del carrito. Descartados `AddToCartButton`/`CartButton` (el usuario pidió `Button` genérico), la confirmación «Añadido ✓» y el i18n dentro (incompatible con la genéricidad).

## Contexto activo

- **Issue #3 «Product details»: implementado y validado** (2026-12-11) en la rama `feat/product-detail`, **pendiente de commit del código** (proponer al usuario; nunca commitear a `main` sin preguntar).
- Specs en `specs/002-product-detail/`: `spec.md` aprobada, `plan.md` aprobado, `tasks.md` completado (T1–T10). Gate en verde: `lint` + `format:check` + 32 unit + `build` + 9 E2E.
- Docs SDD de #3 ya commiteados y subidos (`b0b91bc`, `85bcd9b`, `99a6d37`); el código de T1–T10 sigue sin commitear.
- Creados en #3: `src/api/errors.ts`, `fetchProduct`, `useProduct`, `Breadcrumbs`, `Button`, página `ProductDetail` completa (+ SCSS), `src/assets/chevron-right.svg`; refactor de `StatusMessage` a dumb; fix de `ProductCard`.
- Figma: fichero `0KUVD5RkGxilKzpCfr5qJn`, nodo «Detail page» `274:121` (Desktop `274:61`, Mobile `274:2`); medidas clave: contenido 1200px, imagen 600×905 (escritorio) / full×250 (móvil) r32, título Nunito 48/72, precio 28/42, cuidados 14/21 pl-16, botón h44 acento píldora, fila ≥64rem.
- Pendiente conocido: proponer commit `feat: … (#3)` en `feat/product-detail` y fusionar solo con aprobación.
- CI en `.github/workflows/ci.yml` (jobs `quality` y `e2e`): validada en verde en `main` el 2026-12-09.
- `styles/` tiene tokens Figma (colores/tipografías/espaciados en `rem`) y base; los mixins se crearán cuando haya uso real (constitución: nada de abstracciones sin uso).

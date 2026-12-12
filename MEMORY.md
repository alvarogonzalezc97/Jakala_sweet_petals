# MEMORY.md — Memoria del proyecto para IA

> Este archivo es auto-contenido. Guarda el contexto entre sesiones.
> Si contradice a AGENTS.md, aplica AGENTS.md.

Memoria del proyecto entre sesiones. Resume o elimina lo que ya no aporte.

## Proyecto

- **Nombre:** Jakala_sweet_petals
- **Objetivo:** Mostrar el catálogo de productos de la floristería Dulces Pétalos.
- **Stack:** React 19, TypeScript strict, SCSS, Vite, Vitest, Cypress, Storybook 11, Docker + Nginx, Prettier + ESLint, i18n, GitHub Actions.
- **Estado:** v0.4 — issues #2, #3 y #4 completadas y subidas en `feat/storybook` (sin merge); dockerización + cambio a env de la API en working tree **sin commitear ni subir** (gate pendiente, esperando aprobación).
- **Idiomas:** documentación en español, código y commits en inglés técnico.

## Decisiones tomadas

- 2026-12-09: Esqueleto sin SDD (issue directo) — era configuración, no feature; aprobado por el usuario.
- 2026-12-09: `npm run dev` = dev server de Vite (compila y sirve en :5173); no hay script `start`.
- 2026-12-09: `npm test` = `test:unit && test:e2e`; el E2E requiere `npm run dev` en otra terminal (corregido 2026-12-10 tras verificar `package.json`).
- 2026-12-09: Sin `typecheck` como script — AGENTS.md y constitución (principio 6) actualizados para verificar con lint + test + build; los tipos se revisan en build/IDE. _(Ampliado 2026-12-12: el usuario añadió `typecheck` y `build` = `tsc -b && vite build`.)_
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
- 2026-12-10: URL de la API hardcodeada en `src/api/products.ts` — el usuario rechazó variables de entorno; frase de `AGENTS.md` ajustada. _(**Revertido 2026-12-12**: ahora es `VITE_API_BASE_URL`, ver decisión del 12-12.)_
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
- 2026-12-12: Issue #4 «Storybook» **sin SDD completo** — es tooling sin criterio de producto (constitución, principio 3: no es feature real); mini-plan de una pantalla aprobado en chat. Storybook 11.0.5 + `@storybook/react-vite` + addons `docs` y `a11y`; 6 stories CSF4 (`preview.meta`/`meta.story`) colgados de cada componente; scripts `storybook` (:6006) y `build-storybook` sin tocar `build` ni `test`.
- 2026-12-12: `build-storybook` **fuera del CI** por ahora (decisión del usuario: solo compila stories, no tira tests); añadirlo más adelante si los stories se rompen sin que nadie lo note.
- 2026-12-12: `definePreview` de `@storybook/react-vite` exige `addons: []`; sin esa propiedad el genérico `Addons` colapsa a `never` y revientan `meta`/`story`/decoradores con masivos errores de tipos (lección: `never`/`undefined` por todas partes en `tsc` → falta un genérico requerido).
- 2026-12-12: Fix de #3 commiteado aparte (`chore: pre-storybook fixes`, `281e35d`): case exacto del import `ProductCard.scss` (rompía el build en CI Linux), orden de imports y +2 productos en fixture E2E (decisión del usuario: se quedan).
- 2026-12-12: Los props `className` opcionales de Header/ProductCard/SearchBar/StatusMessage/Breadcrumbs se quedan pese a no usarse en ningún sitio (decisión del usuario: los deja por ahora).
- 2026-12-12: **Regla en firme del usuario: preguntar SIEMPRE antes de cualquier commit y push**, aunque la instrucción parezca implícita o el cambio sea pequeño. El push de `dd479fc` (Storybook) se hizo sin preguntar y el usuario se enfadó; se dejó en el remoto, pero no se repite. Implementar y esperar aprobación para commitear/subir.
- 2026-12-12: Hover en links (Breadcrumbs, flecha de ProductCard, action de StatusMessage): patrón `transition` + `&:hover, &:focus-visible` con tokens (`$color-accent-600`, outline `$stroke-l`) — regla pedida por el usuario por 3 problemas idénticos vistos en Storybook.
- 2026-12-12: Dockerización (mini-plan en chat, sin SDD — infra, como Storybook): `Dockerfile` multi-stage (node:24-alpine → nginx:alpine, `CYPRESS_INSTALL_BINARY=0`, `COPY . .` con `.dockerignore`), `nginx.conf` con SPA fallback (F5 en `/products/1` sin fallback daría 404), `docker-compose.yml` **en :5173 — el usuario decidió NO cambiarlo a 8080** pese al conflicto potencial con `npm run dev`. Build y prueba de docker hechos por el usuario.
- 2026-12-12: URL de la API pasa a env `VITE_API_BASE_URL` (decisión del usuario, revirtiendo el hardcode del 12-10). **Sin fallback en código** (lo rechazó: «no me convence»); el valor vive en el `env:` del workflow de CI y en el default del compose (`${VITE_API_BASE_URL:-https://dulces-petalos.jakala.es}`). El test unit usa `expect.stringContaining('/api/v1/product/1')` para no depender de entorno (el `vi.stubEnv` se descartó por redundante con el env del workflow).

## Contexto activo

- **Issue #4 «Storybook»: implementada y subida** (2026-12-12): `.storybook/main.ts` + `preview.tsx` (importa `src/i18n`, `index.scss`, `MemoryRouter` global y addons docs+a11y), 6 stories en `src/components/*/*.stories.tsx`, deps 11.0.5, scripts nuevos; `storybook-static/` ignorado en `.gitignore` y en `globalIgnores` de ESLint (si no, `eslint .` linta el build: 4604 errores).
- Gate en verde (última verificación completa): `lint` + `format:check` + 32 unit + `build` + 9 E2E + `build-storybook` + `tsc --noEmit`.
- Commits subidos en `feat/storybook` (**sin merge, sin PR**), hasta `f0dc1fe`: `281e35d` (fixes #3), `dd479fc` (storybook #4), `24d3dbe` (hover links #4), `370cb78` (refine storybook #4), `5fc5eb0` (typecheck script), `f0dc1fe` (aria-label Header + test EN/ES).
- **SIN commitear ni subir (esperando aprobación del usuario)**: `Dockerfile`, `docker-compose.yml`, `nginx.conf`, `.dockerignore` (nuevos), `src/api/products.ts` (env), `src/vite-env.d.ts`, `src/api/products.test.ts` (stringContaining), `.github/workflows/ci.yml` (`env:`), `README.md` (actualizado: URL real del repo, React Router v7, tabla de scripts completa, sección `.env`, `docker compose` v2), `MEMORY.md`.
- Issue #3 cerrada: código en `4d30637`; specs en `specs/002-product-detail/` (T1–T10). Pendiente conocido: fusionar a `main` solo con aprobación.
- Figma: fichero `0KUVD5RkGxilKzpCfr5qJn`, nodo «Detail page» `274:121` (Desktop `274:61`, Mobile `274:2`); medidas clave: contenido 1200px, imagen 600×905 (escritorio) / full×250 (móvil) r32, título Nunito 48/72, precio 28/42, cuidados 14/21 pl-16, botón h44 acento píldora, fila ≥64rem.
- Dev: `npm run dev` en :5173 (lo usa el E2E), `npm run storybook` en :6006, `.env` local con `VITE_API_BASE_URL`; docker compose también en :5173 (no levantar ambos a la vez). La API real no es accesible en local (`ERR_CERT_DATE_INVALID`) → tests con fixtures e intercepts `**/api/v1/product`.
- CI en `.github/workflows/ci.yml` (jobs `quality` y `e2e`) + `env: VITE_API_BASE_URL` a nivel workflow (2026-12-12); sin build-storybook en CI.
- `styles/` tiene tokens Figma (colores/tipografías/espaciados en `rem`) y base; los mixins se crearán cuando haya uso real (constitución: nada de abstracciones sin uso).

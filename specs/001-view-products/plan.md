# Plan 001 — View products (Listado de productos)

Estado: aprobada
Spec: `specs/001-view-products/spec.md` (aprobada)

## 1. Archivos que se crean o modifican

### Se crean

| Archivo                                             | Responsabilidad                                                                                                                                                        | RF                             |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| `src/api/types.ts`                                  | Tipo `Product` (contrato del backend) y clase `ApiError` para errores HTTP traducidos.                                                                                 | RF-1, RF-4                     |
| `src/api/products.ts`                               | Único punto con `fetch` para el listado: `fetchProducts()`, con la URL base del backend escrita aquí (único archivo que la conoce). Traduce errores HTTP a `ApiError`. | RF-1, RF-9                     |
| `src/hooks/use-products.ts`                         | Hook de estado del listado: `loading` → `success`/`error`, con los productos en memoria.                                                                               | RF-1, RF-8, RF-9, RF-10        |
| `src/pages/products-list/products-list.tsx`         | Página del listado: orquesta buscador, rejilla y estados. Solo presenta; la lógica vive en el hook y en las funciones puras.                                           | RF-1…RF-6, RF-8…RF-10          |
| `src/pages/products-list/products-list.scss`        | Estilos de la página (rejilla 3→2→1, espaciados).                                                                                                                      | RF-2, RF-3                     |
| `src/pages/products-list/search.ts`                 | Funciones puras `normalizeText()` y `filterProducts()` de la búsqueda en cliente. Sin DOM ni fetch.                                                                    | RF-5, RF-6                     |
| `src/pages/products-list/search.test.ts`            | Tests unitarios de la búsqueda.                                                                                                                                        | RF-5, RF-6                     |
| `src/pages/product-detail/product-detail.tsx`       | Placeholder en blanco de `/products/:id` (issue futura).                                                                                                               | RF-7                           |
| `src/components/header/header.tsx`                  | Cabecera: logotipo centrado + selector de idioma (ES/EN) a la derecha, llamando a `i18n.changeLanguage`.                                                               | RF-12, RNF-1                   |
| `src/components/header/header.scss`                 | Estilos de la cabecera.                                                                                                                                                | RNF-1                          |
| `src/components/product-card/product-card.tsx`      | Tarjeta de producto: imagen, nombre, nombre científico y precio; toda la tarjeta es un enlace a `/products/:id`.                                                       | RF-4, RF-7                     |
| `src/components/product-card/product-card.scss`     | Estilos de la tarjeta (radio, borde, sombra según Figma).                                                                                                              | RNF-1, RF-4                    |
| `src/components/search-bar/search-bar.tsx`          | Input de búsqueda controlado con placeholder por i18n.                                                                                                                 | RF-5, RF-11                    |
| `src/components/search-bar/search-bar.scss`         | Estilos del buscador.                                                                                                                                                  | RNF-1                          |
| `src/components/status-message/status-message.tsx`  | Componente único de estado con variante `loading \| error \| empty \| no-results` (título + texto por i18n).                                                           | RF-6, RF-8, RF-9, RF-10, RF-11 |
| `src/components/status-message/status-message.scss` | Estilos de los estados, con los recursos visuales de Figma.                                                                                                            | RNF-1                          |
| `src/components/header/header.test.tsx`             | Tests: render y cambio de idioma.                                                                                                                                      | RF-12, RF-11                   |
| `src/components/product-card/product-card.test.tsx` | Tests: datos, formato de precio y enlace.                                                                                                                              | RF-4, RF-7                     |
| `src/pages/products-list/products-list.test.tsx`    | Tests de página: carga, error, vacío, filtrado y sin resultados (fetch mockeado).                                                                                      | RF-1, RF-5, RF-6, RF-8…RF-10   |
| `cypress/e2e/products.cy.ts`                        | E2E del listado con `cy.intercept` de la API.                                                                                                                          | AC-1…AC-4                      |

### Se modifican

| Archivo                                    | Cambio                                                                                                                                                                                                                                      | RF           |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| `src/router/routes.tsx`                    | `/` → `ProductsListPage`; añadir `/products/:id` → `ProductDetailPage`.                                                                                                                                                                     | RF-7         |
| `src/App.tsx`                              | Montar `<Header />` fuera de las rutas (compartido por todas las pantallas).                                                                                                                                                                | RF-12, RNF-1 |
| `src/i18n/locales/es.json` y `en.json`     | Claves de listado, buscador, estados, cabecera y detalle.                                                                                                                                                                                   | RF-11, RF-12 |
| `src/styles/_tokens.scss`                  | Sustituir tokens de prueba por los de Figma: colores (`#f9f9f9`, `#111`, `#606060`, `#bbb`, acento `#771e42`), tipografías (Nunito + DM Sans), espaciados en `rem` (0.25/0.5/1/1.5/2.5/3), radios (0.5/1.5/2rem), ancho de contenido 75rem. | RNF-1, RNF-3 |
| `src/index.scss` o `src/styles/_base.scss` | Tipografía base (DM Sans 1rem/1.5) y títulos (Nunito).                                                                                                                                                                                      | RNF-1        |
| `index.html`                               | Enlaces a Google Fonts (Nunito, DM Sans) con `display=swap`.                                                                                                                                                                                | RNF-1        |
| `src/tests/app.test.tsx`                   | Adaptar: la raíz ahora renderiza el listado (mock de `fetchProducts`).                                                                                                                                                                      | RF-1         |

### Se eliminan

| Archivo                                 | Motivo                                                                          |
| --------------------------------------- | ------------------------------------------------------------------------------- |
| `src/pages/home/home.tsx` y `home.scss` | Sustituidos por `products-list` (la spec dice: se le llama listado, no «home»). |

## 2. Funciones puras (lógica separada de la UI)

Todas son puras, sin DOM ni fetch, y se unit-testean directamente con `npm test`:

- `normalizeText(texto: string): string` — pasa a minúsculas y elimina diacríticos (`normalize('NFD')` + regex de marcas combinantes). Entrada libre, salida string. Cubre RF-5 (acento/mayúsculas).
- `filterProducts(productos: Product[], query: string): Product[]` — normaliza la query; si está vacía devuelve la lista completa; si no, filtra por coincidencia de subcadena en `name` o `binomialName`. Sin efectos secundarios: nunca muta la entrada. Cubre RF-5 y el caso de RF-6.
- `formatPrice(price: number, locale: string): string` — `Intl.NumberFormat` con `style: 'currency', currency: 'EUR'` y el locale recibido (inyectado desde i18n: `es-ES` / `en-IE`). Cubre RF-4.

Dependencias inyectadas: `filterProducts` y `formatPrice` reciben todo por parámetro (lista, query, locale); no importan estado global ni i18n por su cuenta.

## 3. Cómo se refleja en la interfaz

- **Cabecera** (montada en `App`, visible en todas las rutas): logotipo centrado según Figma; a la derecha, botones ES/EN; el activo resaltado con el color de acento.
- **Listado (`/`)**: título de sección + buscador debajo; rejilla de tarjetas con `gap` de 1.5rem, 3 columnas ≥64rem, 2 columnas ≥48rem, 1 columna por debajo (mobile-first), ancho máximo 75rem centrado.
- **Tarjeta**: imagen con `border-radius` de la ficha, nombre (Nunito), nombre científico (muted) y precio en euros; al pasar el cursor, feedback visual; toda ella es un enlace a `/products/:id`.
- **Estados**: misma zona que la rejilla, centrados, con mensaje grande + descripción; `loading` antes de resolver, `error` si falla, `empty` si la API devuelve 0, `no-results` si la búsqueda no coincide (con el texto buscado interpolado).
- **Detalle (`/products/:id`)**: página en blanco (contenido vacío; la cabecera, por estar en `App`, sí se ve).
- **Idioma**: al cambiar ES/EN, todos los textos visibles (incluidos estados y placeholder del buscador) cambian sin recargar; el filtrado activo sigue funcionando (RF-5 no depende del idioma: compara contra los campos de la API).

## 4. Decisiones técnicas justificadas (con alternativa descartada)

1. **Estado del listado como unión `loading | success | error`** en lugar de tres booleanos: impide combinaciones inválidas (`loading: true, error: true`) y hace el render un `switch` exhaustivo. _Descartado: booleanos sueltos._
2. **Un solo componente `status-message` con `variant`** para carga/error/vacío/sin resultados, en lugar de cuatro componentes: el marcado es idéntico salvo el texto; evita duplicación (regla de AGENTS). _Descartado: 4 componentes._
3. **Filtrado en cliente** con funciones puras: son 8 productos y el backend no expone búsqueda (spec RF-5). _Descartado: petición de búsqueda al servidor._
4. **`rem` en todo** (tipografía, espaciados, radios, breakpoints en `rem`: 48rem/64rem) salvo bordes de 1px, por RNF-3; `em` descartado por escalado acumulativo.
5. **Mobile-first con `min-width`** en los breakpoints: una base de 1 columna que se amplía, en vez de plegar desde 3 con `max-width`. _Descartado: media queries `max-width`._
6. **Mantener react-i18next** ya instalado en el esqueleto; el selector usa `changeLanguage`. _Descartado: cambiar de librería o estado propio de idioma._
7. **URL base del backend escrita directamente en `src/api/products.ts`**: es el único archivo que hace peticiones, así que es el único que la conoce; sin variables de entorno, sin configuración de CI ni declaraciones de tipos extra. _Descartado: variable `VITE_API_URL` en `.env` + CI (rechazado)._ La regla de `AGENTS.md` que obliga a poner la URL en variables de entorno se ajusta para que no quede en conflicto.
8. **Página renombrada `products-list`** (y `home/` eliminado): la spec prohíbe llamarlo home. _Descartado: reutilizar `home/` con otro contenido dentro._
9. **Header en `App`, fuera de las rutas**: la cabecera es chrome compartido y la futura pantalla de detalle la necesitará. _Descartado: duplicarla dentro del listado._
10. **Google Fonts por `<link>` en `index.html`**: sin dependencias nuevas ni pasos de build. _Descartado: self-host con paquete adicional (requiere aprobación)._
11. **Tarjeta entera como `<Link>`** en vez de botón «ver detalle»: RF-7 pide navegar al seleccionar el producto; no hay botón de carrito en esta issue. _Descartado: botón secundario en la tarjeta._
12. **Sin botón de reintento en el estado de error**: la spec RF-9 solo pide informar del error; añadirlo sería implementar fuera de spec (principio 2). _Descartado: botón «Reintentar»._
13. **Selector de idioma dentro de `header.tsx`** y no como componente aparte: se usa una sola vez; se extraerá si se reutiliza. _Descartado: `language-switcher` propio ahora._

## 5. Estrategia de tests (`npm test`)

Unitarias con Vitest + Testing Library (sin instalar paquetes nuevos):

1. **`search.test.ts`** (funciones puras): normaliza acentos y mayúsculas («ORQUÍDEA»/«orquidea» encuentra «Orquídea»); busca en `name` y en `binomialName`; query vacía devuelve todo; sin coincidencias devuelve array vacío; no muta la entrada.
2. **`product-card.test.tsx`**: pinta nombre, nombre científico y precio formateado (4.95 → «4,95 €» en es); el enlace apunta a `/products/<id>`.
3. **`header.test.tsx`**: muestra ES/EN; al pulsar EN, un texto visible cambia a inglés (RF-12).
4. **`products-list.test.tsx`** (con `vi.mock` de `src/api/products`):
   - mientras la promesa no resuelve → estado de carga;
   - resolve con productos → pinta todas las tarjetas (RF-1);
   - rechaza → estado de error (RF-9);
   - resolve con `[]` → estado vacío (RF-10);
   - escribir en el buscador → solo quedan las tarjetas coincidentes (RF-5);
   - búsqueda sin coincidencias → estado «sin resultados» (RF-6).
5. **`app.test.tsx`**: la raíz renderiza el listado; navegar a `/products/abc` muestra la página de detalle sin error (RF-7).
6. **E2E (`npm run test:e2e`, con `cy.intercept`)**: cargar la raíz, ver 3 tarjetas por fila en desktop, buscar, y entrar al detalle.

Puerta de salida obligatoria: `npm run lint`, `npm test`, `npm run build` en verde antes de dar cada tarea por hecha (principio 6).

## 6. Cobertura de RF

| RF                | Cubierto por                                               |
| ----------------- | ---------------------------------------------------------- |
| RF-1              | `api/products`, `use-products`, rejilla en `products-list` |
| RF-2, RF-3        | `products-list.scss` (breakpoints 64rem/48rem)             |
| RF-4              | `product-card` + `formatPrice`                             |
| RF-5, RF-6        | `search.ts` + `search-bar` + `status-message (no-results)` |
| RF-7              | `product-card` (Link) + ruta `/products/:id`               |
| RF-8, RF-9, RF-10 | `use-products` + `status-message`                          |
| RF-11             | i18n en todos los textos (keys de `es.json`/`en.json`)     |
| RF-12             | `header` + `i18n.changeLanguage`                           |
| RNF-1             | `_tokens.scss` + SCSS de cada componente                   |
| RNF-2             | breakpoints mobile-first                                   |
| RNF-3             | unidades `rem` en tokens y componentes                     |

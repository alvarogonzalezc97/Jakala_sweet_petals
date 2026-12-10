# Tasks 001 — View products (Listado de productos)

Estado: completado
Spec: `spec.md` (aprobada) · Plan: `plan.md` (aprobada)

Orden de dependencia. Cada tarea se cierra con `npm run lint`, `npm test`
y `npm run build` en verde (principio 6 de la constitución).

- [x] **T1 — Tokens y tipografía de Figma**
  - Archivos: `src/styles/_tokens.scss`, `src/styles/_base.scss` (o
    `src/index.scss`), `index.html`.
  - RF: RNF-1, RNF-3.
  - Hecho cuando: los tokens recogen colores, tipografías (Nunito +
    DM Sans vía Google Fonts), espaciados, radios y ancho de contenido
    del plan, expresados en `rem` salvo bordes de 1px, y los tres
    comandos pasan.

- [x] **T2 — Capa de API**
  - Archivos: `src/api/types.ts`, `src/api/products.ts`.
  - RF: RF-1, RF-4 (tipo), RF-9.
  - Hecho cuando: `fetchProducts()` devuelve `Product[]`, la URL base
    está solo en `products.ts`, cualquier error HTTP se entrega como
    `ApiError`, y lint/test/build pasan.

- [x] **T3 — Claves i18n de la feature**
  - Archivos: `src/i18n/locales/es.json`, `src/i18n/locales/en.json`.
  - RF: RF-11, RF-12.
  - Hecho cuando: existen claves en ambos idiomas para listado,
    buscador, estados (carga/error/vacío/sin resultados), cabecera y
    detalle, sin cadenas sueltas pendientes, y `npm test` pasa.

- [x] **T4 — Componentes de presentación**
  - Archivos: `header` (+scss), `product-card` (+scss), `search-bar`
    (+scss), `status-message` (+scss) con sus tests
    `header.test.tsx` y `product-card.test.tsx`.
  - RF: RF-4, RF-7, RF-11, RF-12, RNF-1.
  - Hecho cuando: `header.test.tsx` verifica el cambio ES→EN,
    `product-card.test.tsx` verifica nombre, nombre científico, precio
    en euros y enlace a `/products/<id>`, y los tres comandos pasan.

- [x] **T5 — Lógica pura de búsqueda**
  - Archivos: `src/pages/products-list/search.ts`,
    `src/pages/products-list/search.test.ts`.
  - RF: RF-5, RF-6.
  - Hecho cuando: `npm test` cubre acentos/mayúsculas, `name` y
    `binomialName`, query vacía, sin coincidencias y no mutación de la
    entrada, todo en verde.

- [x] **T6 — Hook `use-products`**
  - Archivos: `src/hooks/use-products.ts`.
  - RF: RF-1, RF-8, RF-9, RF-10.
  - Hecho cuando: el hook expone el estado `loading | success | error`
    con los productos, sin lógica de presentación, y lint/test/build
    pasan.

- [x] **T7 — Página del listado**
  - Archivos: `src/pages/products-list/products-list.tsx`,
    `products-list.scss`, `products-list.test.tsx`.
  - RF: RF-1, RF-2, RF-3, RF-5, RF-6, RF-8, RF-9, RF-10.
  - Hecho cuando: `products-list.test.tsx` pasa los 6 casos (carga,
    éxito, error, vacío, filtrado y sin resultados) y la rejilla muestra
    3/2/1 columnas según los breakpoints del plan.

- [x] **T8 — Rutas, detalle en blanco y cabecera global**
  - Archivos: `src/router/routes.tsx`, `src/App.tsx`,
    `src/pages/product-detail/product-detail.tsx`,
    `src/tests/app.test.tsx` (adaptado), eliminación de
    `src/pages/home/`.
  - RF: RF-7, RF-12.
  - Hecho cuando: la raíz renderiza el listado, `/products/abc` llega a
    la página de detalle en blanco sin error, el `<Header />` se ve en
    ambas rutas, `home/` ya no existe y los tres comandos pasan.

- [x] **T9 — E2E del listado**
  - Archivo: `cypress/e2e/products.cy.ts`.
  - RF: AC-1, AC-2, AC-3, AC-4.
  - Hecho cuando: `npm run test:e2e` (con `cy.intercept` de la API)
    verifica carga de productos, rejilla, búsqueda y navegación al
    detalle, en verde.

- [x] **T10 — Validación final y cierre**
  - RF: AC-7.
  - Hecho cuando: `npm run lint`, `npm test`, `npm run build` y
    `npm run test:e2e` pasan en verde, la spec pasa a
    `Estado: implementada` y `MEMORY.md` queda actualizado con el
    estado de la feature.

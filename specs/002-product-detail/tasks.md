# Tareas 002 — Detalle de producto

Spec: `specs/002-product-detail/spec.md` (aprobada)
Plan: `specs/002-product-detail/plan.md` (aprobada)

- [x] **T1. API del detalle.** Crear `ProductNotFoundError` en `src/api/errors.ts` y `fetchProduct(id)` en `src/api/products.ts`, con `src/api/products.test.ts` en TDD: URL correcta, 404 lanza `ProductNotFoundError`, otro `!ok` lanza `Error`. RF-1, RF-3, RF-4
  - Hecho cuando: `npm run test:unit` pasa con los tests nuevos en verde.
- [x] **T2. Claves i18n.** Añadir en `es.json` y `en.json` las claves de `productDetail` (migas de pan, riego `_one`/`_other`, fertilizante + diccionario, botón de carrito) y de los estados nuevos (`productLoading`, `productError`, `notFound` con su acción). RF-6, RF-7, RF-9, RF-10
  - Hecho cuando: los tests de T3–T7 encuentran todos los textos (sin claves sueltas).
  - Sin TDD: es configuración de datos; sus pruebas llegan con los componentes.
- [x] **T3. Refactor de StatusMessage.** Convertir `StatusMessage` en componente dumb (`title`, `description`, `action`, `tone`; `role="alert"` derivado de `tone="error"`), mover los textos de los estados a las pantallas (`ProductsList` pasa los suyos con `t()`) y reescribir `StatusMessage.test.tsx` en TDD. RF-2, RF-3, RF-4
  - Hecho cuando: los tests del componente pasan en verde y `npm run lint` no acusa nada.
- [x] **T4. Hook y estados de la página.** `src/hooks/useProduct.ts` (unión de 4 estados, `instanceof ProductNotFoundError` → `not-found`) y los tres estados en `ProductDetail.tsx`; `ProductDetail.test.tsx` con `fetchProduct` mockeado: pendiente → carga, `Error` → error, `ProductNotFoundError` → no encontrado con enlace a `/`. RF-2, RF-3, RF-4
  - Hecho cuando: los tres tests de estado pasan en verde.
- [x] **T5. Migas de pan.** Descargar `chevron-right.svg` de Figma a `src/assets/`, crear `Breadcrumbs.tsx` y `Breadcrumbs.scss`, montarlo en `ProductDetail` y añadir aserciones en `ProductDetail.test.tsx` (enlace «Inicio» con `href="/"` y nombre del producto visible). RF-5
  - Hecho cuando: el test de la página pasa en verde y `npm run build` compila el SVG.
  - Sin TDD para la descarga del activo (no tiene lógica); el componente sí se prueba desde la página.
- [x] **T6. Ficha de éxito.** Contenido en `ProductDetail.tsx` (imagen, título, binomial, precio con `formatPrice`, cuidados con plural y diccionario, botón `disabled` sin `onClick`) y tests: datos correctos, «3,25 €», «· Regar 1 vez por semana» y con `2` → «veces», cambio a EN («Home», «Add to cart»), botón deshabilitado. RF-1, RF-6, RF-7, RF-8, RF-9, RF-10
  - Hecho cuando: todos los tests de la página pasan en verde.
- [x] **T7. Maquetación.** `ProductDetail.scss` con tokens: fila a ≥64rem (imagen fija + contenido), apilado por debajo, medidas de Figma en `rem`. RNF-1, RNF-2, RNF-3
  - Hecho cuando: `npm run build` pasa en verde y la página coincide con Figma en escritorio y móvil (revisión visual).
  - Sin TDD: es maquetado visual; lo verifican la revisión visual y el E2E.
  - Nota: los estilos del botón que aquí se crearon viven ahora en `src/components/Button/Button.scss` (T10).
- [x] **T8. E2E.** Nuevo `cypress/e2e/product-detail.cy.ts` (detalle completo, «Inicio» vuelve al listado, 404 → no encontrado con enlace, 500 → error) y actualizar el test de navegación de `products.cy.ts` (deja de esperar `main` vacío). AC-1…AC-5
  - Hecho cuando: `npm run test:e2e` pasa en verde con el dev server en :5173.
- [x] **T9. Validación final.** Gate completo (`lint`, `format:check`, `test:unit`, `build`, `test:e2e`), revisión visual contra Figma y actualización de `MEMORY.md`. AC-6
  - Hecho cuando: los cinco comandos pasan en verde y `MEMORY.md` refleja el estado de la issue.
- [x] **T10. Componente `Button` genérico.** Crear `src/components/Button/` (`Button.tsx`, `Button.scss`, `Button.test.tsx`) con `children` + `onClick?`, siempre habilitado y con feedback de pulsación; mover ahí los estilos de `.product-detail-cart`, usarlo en `ProductDetail` con `t('productDetail.addCart')` como texto, y actualizar tests de página y E2E (habilitado, el pulso no cambia la página). RF-9
  - Hecho cuando: el test del componente, los de página y el E2E pasan en verde y el gate completo queda en verde.
  - TDD: tests primero (rojo), luego componente y cambio en la página.

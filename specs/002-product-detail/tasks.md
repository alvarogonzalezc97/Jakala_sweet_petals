# Tareas 002 — Detalle de producto

Spec: `specs/002-product-detail/spec.md` (aprobada)
Plan: `specs/002-product-detail/plan.md` (aprobada)

- [ ] **T1. API del detalle.** Crear `fetchProduct(id)` y la clase `ProductNotFoundError` en `src/api/products.ts`, con `src/api/products.test.ts` en TDD: URL correcta, 200 devuelve el producto, 404 lanza `ProductNotFoundError`, otro `!ok` lanza `Error`, si `fetch` rechaza se propaga. RF-1, RF-3, RF-4
  - Hecho cuando: `npm run test:unit` pasa con los tests nuevos en verde.
- [ ] **T2. Claves i18n.** Añadir en `es.json` y `en.json` las claves de `productDetail` (migas de pan, riego `_one`/`_other`, fertilizante + diccionario, botón de carrito) y de los estados nuevos (`productLoading`, `productError`, `notFound` con su acción). RF-6, RF-7, RF-9, RF-10
  - Hecho cuando: los tests de T3–T7 encuentran todos los textos (sin claves sueltas).
  - Sin TDD: es configuración de datos; sus pruebas llegan con los componentes.
- [ ] **T3. Estados en StatusMessage.** Variantes `product-loading`, `product-error` y `not-found` (enlace a `/` en `not-found`, `role="alert"` en los errores) con `StatusMessage.test.tsx` en TDD. RF-2, RF-3, RF-4
  - Hecho cuando: los tests del componente pasan en verde y `npm run lint` no acusa nada.
- [ ] **T4. Hook y estados de la página.** `src/hooks/useProduct.ts` (unión de 4 estados, `instanceof ProductNotFoundError` → `not-found`) y los tres estados en `ProductDetail.tsx`; `ProductDetail.test.tsx` con `fetchProduct` mockeado: pendiente → carga, `Error` → error, `ProductNotFoundError` → no encontrado con enlace a `/`. RF-2, RF-3, RF-4
  - Hecho cuando: los tres tests de estado pasan en verde.
- [ ] **T5. Migas de pan.** Descargar `chevron-right.svg` de Figma a `src/assets/`, crear `Breadcrumbs.tsx` y `Breadcrumbs.scss`, montarlo en `ProductDetail` y añadir aserciones en `ProductDetail.test.tsx` (enlace «Inicio» con `href="/"` y nombre del producto visible). RF-5
  - Hecho cuando: el test de la página pasa en verde y `npm run build` compila el SVG.
  - Sin TDD para la descarga del activo (no tiene lógica); el componente sí se prueba desde la página.
- [ ] **T6. Ficha de éxito.** Contenido en `ProductDetail.tsx` (imagen, título, binomial, precio con `formatPrice`, cuidados con plural y diccionario, botón `disabled` sin `onClick`) y tests: datos correctos, «3,25 €», «· Regar 1 vez por semana» y con `2` → «veces», cambio a EN («Home», «Add to cart»), botón deshabilitado. RF-1, RF-6, RF-7, RF-8, RF-9, RF-10
  - Hecho cuando: todos los tests de la página pasan en verde.
- [ ] **T7. Maquetación.** `ProductDetail.scss` con tokens: fila a ≥64rem (imagen fija + contenido), apilado por debajo, medidas de Figma en `rem`, botón con el aspecto del diseño pese a estar `disabled` (decisión 8). RNF-1, RNF-2, RNF-3
  - Hecho cuando: `npm run build` pasa en verde y la página coincide con Figma en escritorio y móvil (revisión visual).
  - Sin TDD: es maquetado visual; lo verifican la revisión visual y el E2E.
- [ ] **T8. E2E.** Nuevo `cypress/e2e/product-detail.cy.ts` (detalle completo, «Inicio» vuelve al listado, 404 → no encontrado con enlace, 500 → error) y actualizar el test de navegación de `products.cy.ts` (deja de esperar `main` vacío). AC-1…AC-5
  - Hecho cuando: `npm run test:e2e` pasa en verde con el dev server en :5173.
- [ ] **T9. Validación final.** Gate completo (`lint`, `format:check`, `test:unit`, `build`, `test:e2e`), revisión visual contra Figma y actualización de `MEMORY.md`. AC-6
  - Hecho cuando: los cinco comandos pasan en verde y `MEMORY.md` refleja el estado de la issue.

# Plan 002 — Detalle de producto

Estado: aprobada
Spec: `specs/002-product-detail/spec.md` (aprobada)

## 1. Archivos que se crean o modifican

### Se crean

| Archivo                                                | Responsabilidad                                                                                                                                                                                                                                          | RF                  |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `src/hooks/useProduct.ts`                              | Hook de estado del detalle: unión `loading \| success \| error \| not-found` con el producto en memoria; traduce `ProductNotFoundError` al estado `not-found`.                                                                                           | RF-2, RF-3, RF-4    |
| `src/pages/ProductDetail/ProductDetail.scss`           | Estilos de la página: medidas de Figma, breakpoint de fila a 64rem.                                                                                                                                                                                      | RNF-1, RNF-2, RNF-3 |
| `src/pages/ProductDetail/ProductDetail.test.tsx`       | Tests de página con `fetchProduct` mockeado.                                                                                                                                                                                                             | RF-1…RF-11          |
| `src/components/StatusMessage/StatusMessage.test.tsx`  | Tests directos del componente dumb (props `title`/`description`/`action`/`tone`).                                                                                                                                                                        | RF-2, RF-3, RF-4    |
| `src/api/errors.ts`                                    | Clase `ProductNotFoundError`: error propio de la aplicación traducido en `api/` para distinguir el 404 sin que el hook vea códigos HTTP.                                                                                                                 | RF-3, RF-4          |
| `src/api/products.test.ts`                             | Tests de `fetchProduct`: URL, 404, error HTTP y fallo de red.                                                                                                                                                                                            | RF-1, RF-3, RF-4    |
| `src/assets/chevron-right.svg`                         | Separador de las migas de pan, descargado de Figma (la URL del activo caduca en 7 días: bajarlo al empezar la implementación).                                                                                                                           | RF-5                |
| `src/components/Breadcrumbs/Breadcrumbs.tsx` y `.scss` | Componente presentacional de migas de pan: recibe `items: { label, to? }[]`, renderiza `Link` en cada nivel con `to` y texto en el último, con separador entre niveles. Escala a N niveles. Se componentiza por decisión del usuario; sin lógica propia. | RF-5                |
| `src/components/Button/Button.tsx` y `.scss`           | Componente de botón genérico: `children` + `onClick?`, siempre habilitado, con feedback de pulsación (`:hover`/`:active`). Guarda los estilos del botón de la ficha.                                                                                     | RF-9                |
| `src/components/Button/Button.test.tsx`                | Tests del componente: pinta el `children` y dispara `onClick` al pulsarlo.                                                                                                                                                                               | RF-9                |
| `cypress/e2e/product-detail.cy.ts`                     | E2E del detalle con `cy.intercept`.                                                                                                                                                                                                                      | AC-1…AC-5           |

### Se modifican

| Archivo                                                    | Cambio                                                                                                                                                                                        | RF                      |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| `src/api/products.ts`                                      | `fetchProduct(id)` (mismo patrón que `fetchProducts`, URL base aquí) y `ProductNotFoundError` (de `errors.ts`) para el 404.                                                                   | RF-1, RF-3, RF-4        |
| `src/components/StatusMessage/StatusMessage.tsx` y `.scss` | Refactor a componente dumb: recibe `title`, `description`, `action` (enlace) y `tone`; `role="alert"` se deriva de `tone="error"`. Los textos de cada estado pasan a cada pantalla con `t()`. | RF-2, RF-3, RF-4        |
| `src/i18n/locales/es.json` y `en.json`                     | Claves nuevas: migas de pan, riego (singular/plural), fertilizante, botón de carrito y textos de los tres estados nuevos.                                                                     | RF-6, RF-7, RF-9, RF-10 |
| `src/pages/ProductDetail/ProductDetail.tsx`                | De página en blanco a página completa: estados, migas de pan y ficha (imagen, título, binomial, precio, cuidados, botón).                                                                     | RF-1…RF-11              |
| `cypress/e2e/products.cy.ts`                               | El test de navegación ya no espera `main` vacío: comprueba que el detalle muestra el producto (punto 5 de la estrategia).                                                                     | AC-1                    |

### No se tocan

Rutas (la ruta `/products/:id` ya existe), `App.tsx`, cabecera, listado, tarjeta, `fetchProducts`, `formatPrice`.

## 2. Organización de la solución y flujo

1. La tarjeta del listado enlaza a `/products/:id` (ya funciona).
2. `ProductDetailPage` lee el `:id` de la URL y llama a `useProduct(id)`.
3. `useProduct` llama a `fetchProduct(id)` → `GET …/api/v1/product/{id}`.
4. Estados:
   - `loading` → `StatusMessage tone="muted"` con `t('states.productLoading')`;
   - HTTP 404 → `ProductNotFoundError` → `StatusMessage` con los textos de `states.notFound` y `action` «Volver al inicio» a la raíz;
   - otro error o red caída → `StatusMessage tone="error"` con los textos de `states.productError`;
   - éxito → migas de pan + ficha.
5. Éxito: componente `Breadcrumbs` con «Inicio > [nombre]» («Inicio» es un `Link` a `/`), luego imagen y columna de contenido con título, binomial, precio, cuidados y botón.
6. i18n: todos los textos vía `t()` en los componentes; cambiar ES/EN re-renderiza al instante (RF-10).

## 3. Lógica

`fetchProduct(id: string): Promise<Product>` (en `src/api/products.ts`):

- Misma URL base y path que `fetchProducts`, añadiendo `/{id}`.
- `status === 404` → lanza `ProductNotFoundError` (clase propia en `src/api/errors.ts`).
- Cualquier otro `!response.ok` → lanza `Error` genérico igual que `fetchProducts`.
- `ok` → devuelve el JSON como `Product`.
- Sin validar la forma de la respuesta (mismo criterio que `fetchProducts`; sin sobreingeniería).

`useProduct(id)`:

- Estado `{ status, product }` con unión de 4 valores (misma razón que el plan 001: evita combinaciones inválidas).
- `useEffect` con `[id]` como dependencia (si cambia el id, recarga).
- En el `catch`: `instanceof ProductNotFoundError` → `not-found`; cualquier otro → `error`.

Textos derivados de los datos (en el componente, con i18n):

- **Riego**: `t('productDetail.watering', { count: wateringsPerWeek })` con claves `_one`/`_other` → «· Regar 1 vez por semana» / «· Regar N veces por semana».
- **Fertilizante**: `t('productDetail.fertilizer', { type: t(\`productDetail.fertilizerTypes.${fertilizerType}\`, { defaultValue: fertilizerType }) })` → «· Fertilizar con fósforo»; si la API manda un valor desconocido, se muestra tal cual.
- **Precio**: `formatPrice(product.price, i18n.language)` — idéntico a la tarjeta (RF-8).

## 4. Decisiones técnicas justificadas (con alternativa descartada)

1. **`fetchProduct(id)` propio** en vez de reutilizar `fetchProducts` y buscar por id: la spec pide el endpoint individual y evita depender del listado en memoria. _Descartado: filtrar el listado por id._
2. **Clase `ProductNotFoundError` en `src/api/errors.ts`**: AGENTS exige traducir los errores HTTP a errores propios de la aplicación en `api/`; el hook no ve códigos HTTP, solo `instanceof`. Historia de la decisión (2026-12-11): el usuario rechazó primero la clase y pidió `Error` plano, pero la pidió de vuelta poco después exigiendo estructura legible — los errores propios viven en su propio `errors.ts`. _Descartado: `Error('Product not found')` plano con comparación de mensaje (revertido por el usuario); que el hook lea `response.status` (viola AGENTS); devolver `null` en el 404 (mezcla «no existe» con «ok»)._
3. **Componente `Breadcrumbs` propio** (presentacional, recibe una lista de niveles `{ label, to? }` —cada nivel con `to` es `Link`, el último es texto— y escala a N migas; la página arma «Inicio > [nombre]» hoy): decisión del usuario (2026-12-11), refuerzo de diseño (2026-12-11): la API de items deja el componente listo para crecer (p. ej. «Inicio > Categoría > Producto») sin tocarlo. Mantiene la página de detalle centrada en estados y ficha, y es un componente «tonto» sin lógica. _Descartado: dejarlo inline en la página (más marcado en la página)._
4. **`StatusMessage` dumb con props `title`/`description`/`action`/`tone`**: refactor pedido por el usuario (2026-12-11) — el registro central de variantes hacía crecer el componente con cada pantalla nueva (7 variantes y subiendo); ahora cada pantalla le pasa sus textos con `t()` y el componente no vuelve a crecer. `role="alert"` se deriva de `tone="error"`. _Descartado: mantener el registro central de variantes (conocimiento de las pantallas acumulado en un componente compartido); la alternativa de pasar `title`/`description` desde la página, descartada en el plan 001, es ahora la elegida; componente `DetailStatus` propio (duplicaría el marcado)._
5. **Breakpoint de fila en 64rem**: la imagen de 600px + 40px de gap + contenido no caben antes; coincide con el breakpoint de escritorio del listado. _Descartado: 48rem (el contenido quedaría con ~80px)._
6. **Medidas de imagen fijas con `object-fit: cover`** (250px móvil, 905px escritorio): es exactamente lo que define Figma en sus dos frames. _Descartado: `aspect-ratio` natural (la altura variaría por producto y rompería la composición)._
7. **Unión de 4 estados en `useProduct`** en vez de booleanos: misma razón que la decisión 1 del plan 001 (render exhaustivo, sin combinaciones inválidas). _Descartado: booleanos sueltos._
8. **Componente `Button` genérico habilitado con feedback de pulsación** (cambio de criterio del usuario, 2026-12-11): el botón se pinta activo; `:hover`/`:active` dan el feedback visual de la pulsación y no hay ninguna acción funcional. Es genérico (`children` + `onClick?`) porque el usuario lo quiere como base reutilizable para futuros botones; el texto lo aporta la pantalla con `t()` (un componente genérico no puede llevar i18n propio). El `onClick` se conectará con la issue del carrito. _Descartado: `disabled` con aspecto acento (decisión anterior, criterio revertido); componentes específicos `AddToCartButton`/`CartButton` (el usuario pidió `Button` genérico); confirmación transitoria «Añadido ✓» (el usuario eligió solo el feedback de pulsación); i18n dentro del componente (incompatible con la genéricidad)._
9. **Diccionario de fertilizantes con `defaultValue` = valor crudo**: cumple RF-7 (texto traducido) y sigue funcionando si aparece un valor nuevo. _Descartado: mostrar siempre el valor crudo (no traducido en es)._
10. **Precio con `formatPrice`** y no el «€3.25» de Figma: RF-8 exige «igual que en el listado» y la tarjeta ya fue aprobada con formato europeo. _Descartado: replicar el formato americano de Figma (inconsistente con la tarjeta)._

## 5. Estrategia de tests (`npm test`)

Unitarias con Vitest + Testing Library (sin paquetes nuevos):

1. **`src/api/products.test.ts`** (con `vi.stubGlobal('fetch', …)`): construye la URL `…/api/v1/product/{id}`; 404 lanza `ProductNotFoundError`; otro `!ok` lanza `Error`. (El usuario descartó los tests de «200 devuelve el producto» y «red caída se propaga»: asserts puros del mock.)
2. **`StatusMessage.test.tsx`**: pinta el `title` y la `description` recibidos; sin descripción solo el título; `tone="error"` → `role="alert"`; `action` renderiza un enlace con `href` al destino.
3. **`Button.test.tsx`**: pinta el `children` recibido; con `onClick` pasad, lo llama al pulsarlo.
4. **`ProductDetail.test.tsx`** (con `vi.mock` de `src/api/products`):
   - promesa pendiente → estado de carga;
   - resolve con producto → migas con enlace «Inicio» a `/`, título, binomial, precio «3,25 €», «· Regar 1 vez por semana» y «· Fertilizar con fósforo», botón «Añadir al carrito» habilitado y su pulso no cambia la página;
   - `wateringsPerWeek: 2` → «· Regar 2 veces por semana» (plural);
   - tras `changeLanguage('en')` → «Home», «Add to cart» y cuidados en inglés (RF-10);
   - rechaza con `Error` → estado de error;
   - rechaza con `ProductNotFoundError` → estado no encontrado con enlace a `/`.
5. **E2E `product-detail.cy.ts`** (con `cy.intercept`):
   - visita `/products/1`, comprueba migas, título, precio, cuidados y botón;
   - pulsa el botón habilitado → la URL no cambia y no aparece ningún estado de error;
   - pulsa «Inicio» → vuelve al listado y se ve la rejilla;
   - 404 → estado no encontrado y el enlace lleva a la raíz;
   - 500 → estado de error.
6. **`products.cy.ts` actualizado**: el test «navigates to the blank product detail» pasa a comprobar contenido (nombre del producto visible en `main`); si no se actualiza, el gate queda en rojo al rellenar la página.

Puerta de salida obligatoria: `npm run lint`, `npm run format:check`, `npm run test:unit`, `npm run build` y `npm run test:e2e` (dev server en :5173) en verde (principio 6).

Nota: si la API real no es alcanzable localmente (error de certificado ya observado), la verificación visual se hace con fixtures vía `cy.intercept`; ningún test depende de la API real.

## 6. Cobertura de RF

| RF                  | Cubierto por                                                                   |
| ------------------- | ------------------------------------------------------------------------------ |
| RF-1                | `fetchProduct` + `useProduct` + ficha en `ProductDetail`                       |
| RF-2, RF-3, RF-4    | `useProduct` + `StatusMessage` dumb (textos en la página, tono y acción)       |
| RF-5                | Componente `Breadcrumbs` montado en `ProductDetail` («Inicio» → `Link` a `/`)  |
| RF-6, RF-7          | i18n con `count` (plural) y diccionario de fertilizantes                       |
| RF-8                | `formatPrice` (igual que la tarjeta)                                           |
| RF-9                | Componente `Button` habilitado con feedback de pulsación; sin acción funcional |
| RF-10               | Todos los textos con `t()`; test de cambio a EN                                |
| RF-11               | `ProductDetail.scss` (fila ≥64rem / apilado)                                   |
| RF-12               | Tag NUEVO no implementado (fuera de alcance ya en la spec)                     |
| RNF-1, RNF-2, RNF-3 | `ProductDetail.scss` con tokens y medidas en `rem`                             |
| RNF-4               | Cabecera ya montada en `App` (sin cambios)                                     |

# Spec 002 — Detalle de producto

Estado: aprobada

## Contexto y objetivo

Tras la issue #2 (listado de productos), la clientela necesita ver la
ficha completa de un producto concreto del catálogo. Esta feature
(issue #3) implementa la pantalla de detalle a
partir de la referencia visual de Figma «Detail page» (escritorio y
móvil), con navegación de vuelta al listado mediante migas de pan
(breadcrumbs). La pantalla existía como página en blanco desde la
issue anterior; aquí se rellena.

## Usuarios

Clientela de la floristería que navega desde el listado a la ficha de
un producto concreto, desde escritorio, tablet o móvil.

## Historias de usuario

- HU-1. Como clientela, quiero ver los detalles completos de un
  producto (imagen, nombre, nombre científico, precio y cuidados),
  para decidir si me interesa.
- HU-2. Como clientela, quiero volver al listado desde cualquier
  punto del detalle, para seguir navegando por el catálogo.
- HU-3. Como clientela, quiero leer la ficha en español o inglés,
  igual que el resto de la interfaz.

## Definiciones

- **Detalle**: pantalla de un producto concreto, servida en la ruta
  de producto (la misma a la que llega cada tarjeta del listado).
- **Migas de pan (breadcrumbs)**: navegación «Inicio > [nombre del
  producto]»; «Inicio» es un enlace al listado. No implica
  navegación entre productos consecutivos.

## Requisitos funcionales

- RF-1: CUANDO el usuario accede al detalle de un producto, EL
  SISTEMA muestra su imagen, nombre, nombre científico, precio en
  euros, la cantidad de riego semanal y el tipo de fertilizante,
  tal como los entrega la API.
- RF-2: CUANDO la página se carga, EL SISTEMA muestra un estado de
  carga en lugar del contenido hasta que la respuesta esté disponible.
- RF-3: SI la API falla o es inaccesible, ENTONCES EL SISTEMA
  muestra un estado de error informando de que no se pudo cargar el
  producto.
- RF-4: SI el identificador no corresponde a ningún producto,
  ENTONCES EL SISTEMA muestra un estado de «producto no encontrado»
  con opción de volver al listado.
- RF-5: EL SISTEMA muestra migas de pan «Inicio > [nombre del
  producto]», donde «Inicio» navega al listado.
- RF-6: EL SISTEMA describe el riego semanal con un texto formado a
  partir de la cantidad que devuelve la API, distinguiendo singular
  («1 vez por semana») y plural («N veces por semana»).
- RF-7: EL SISTEMA describe el tipo de fertilizante con un texto
  traducido del valor que devuelve la API.
- RF-8: EL SISTEMA presenta el precio formateado como importe en
  euros, igual que en el listado.
- RF-9: EL SISTEMA muestra el botón «Añadir al carrito» del diseño;
  EL BOTÓN ESTÁ ACTIVO Y, AL PULSARLO, MUESTRA UN FEEDBACK VISUAL
  DE PULSACIÓN SIN REALIZAR NINGUNA ACCIÓN FUNCIONAL (el carrito
  está fuera de alcance).
- RF-10: EL SISTEMA presenta todos los textos de la pantalla —
  incluidos breadcrumbs, estados y cuidados — mediante i18n, con el
  español como idioma por defecto y cambio de idioma al instante.
- RF-11: CUANDO la pantalla es de ancho completo, EL SISTEMA muestra
  la imagen a la izquierda y el contenido a la derecha; CUANDO el
  ancho disminuye, EL SISTEMA apila imagen encima del contenido.
- RF-12: EL SISTEMA muestra el tag «NUEVO» solo si el diseño lo
  muestra: está oculto en Figma, por lo que NO se muestra.

## Requisitos no funcionales

- RNF-1: El aspecto del detalle sigue la referencia visual de Figma
  (colores, tipografías, espaciados y radios); los estados de carga,
  error y no encontrado, al no existir en Figma, se estilizan con los
  mismos recursos.
- RNF-2: El detalle es usable en escritorio, tablet y móvil.
- RNF-3: Las medidas del diseño se expresan con unidades relativas
  (rem) para respetar la configuración de tipografía del usuario.
- RNF-4: La cabecera compartida (logotipo centrado y selector de
  idioma) permanece visible en la pantalla de detalle.

## Casos límite

- La API tarda → se ve el estado de carga, nunca una pantalla en
  blanco.
- La API responde con error o inaccesible → estado de error.
- Identificador inexistente o malformado → estado de no encontrado
  con enlace al listado.
- Una imagen del producto no carga → la ficha sigue siendo legible.
- Nombres o precios largos → el contenido no se desborda ni se
  solapa.
- Cambio de idioma en la ficha → todos los textos visibles cambian
  sin recargar.
- Botón «Añadir al carrito» pulsado → solo feedback visual de
  pulsación; sin carrito, sin navegación y sin cambio de estado.
- Riego con cantidad 1 y con cantidad mayor → textos distintos
  (singular/plural).
- Recarga directa de la URL del detalle → la página se carga por sí
  sola, sin depender del listado.

## Fuera de alcance

- Carrito de la compra (el botón se pinta y responde al pulso con
  feedback visual, pero no actúa).
- Navegación previo/siguiente entre productos del catálogo.
- Tag «NUEVO» (oculto en el diseño y sin campo en la API que lo
  active).

## Criterios de finalización

- AC-1: La ficha muestra imagen, nombre, nombre científico, precio
  en euros y los dos cuidados (riego y fertilizante), con el formato
  y la tipografía del diseño, en escritorio y en móvil.
- AC-2: Desde las migas de pan se vuelve al listado; el enlace
  «Inicio» y el estado de no encontrado llevan a la raíz del sitio.
- AC-3: Los estados de carga, error y no encontrado están presentes,
  son distinguibles y siguen el estilo visual del diseño.
- AC-4: Todos los textos de interfaz pasan por i18n (es por defecto)
  y el selector de cabecera cambia el idioma al instante, incluidos
  los cuidados del producto.
- AC-5: El botón «Añadir al carrito» es visible, está activo y
  responde al pulso con feedback visual, y no realiza ninguna
  acción.
- AC-6: `npm run lint`, `npm test` y `npm run build` pasan en
  verde.

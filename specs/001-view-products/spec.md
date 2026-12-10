# Spec 001 — View products (Listado de productos)

Estado: implementada

## Contexto y objetivo

Dulces Pétalos necesita mostrar su catálogo de productos a la clientela.
Esta feature (issue #2) permite ver el listado completo de productos,
buscar entre ellos y navegar al detalle de cada uno. La referencia
visual es el diseño de Figma «Dulces Pétalos»; los estados de error y
vacío no existen en el diseño y se estilizarán siguiendo sus mismos
recursos (colores, tipografías y formas).

## Usuarios

Clientela de la floristería que navega por el catálogo desde escritorio,
tablet o móvil.

## Historias de usuario

- HU-1. Como clientela, quiero ver todos los productos con su nombre,
  nombre científico, imagen y precio, para decidir qué me interesa.
- HU-2. Como clientela, quiero que el listado se adapte al tamaño de mi
  pantalla, para poder consultarlo desde cualquier dispositivo.
- HU-3. Como clientela, quiero buscar un producto por nombre, para
  encontrarlo rápidamente entre el catálogo.
- HU-4. Como clientela, quiero pulsar un producto para ir a su detalle,
  para conocer más información sobre él.
- HU-5. Como clientela, quiero cambiar el idioma de la interfaz desde
  la cabecera, para leer la tienda en español o inglés.

## Definiciones

- **Producto**: elemento del catálogo devuelto por la API. Campos:
  `id`, `name`, `binomialName`, `price`, `imgUrl`, `wateringsPerWeek`,
  `fertilizerType`, `heightInCm`.
- **Listado**: pantalla con la rejilla de productos. Aunque se sirve en
  la raíz del sitio, se le llama listado, no «home».

## Requisitos funcionales

- RF-1: CUANDO el listado se carga, EL SISTEMA muestra todos los
  productos devueltos por la API, sin paginación.
- RF-2: CUANDO la pantalla es de ancho completo, EL SISTEMA muestra un
  máximo de 3 productos por fila.
- RF-3: CUANDO el ancho disponible disminuye, EL SISTEMA reduce el
  número de productos por fila a 2 y, en pantallas pequeñas, a 1,
  manteniendo cada tarjeta ajustada al espacio de su fila.
- RF-4: EL SISTEMA muestra en cada producto su nombre, nombre
  científico, imagen y precio tal como los entrega la API, con el precio
  numérico formateado como importe en euros.
- RF-5: CUANDO el usuario escribe en el buscador, EL SISTEMA muestra
  solo los productos cuyo nombre o nombre científico contiene el texto
  introducido, sin distinguir mayúsculas ni acentos.
- RF-6: CUANDO ningún producto coincide con la búsqueda, EL SISTEMA
  muestra un estado vacío específico de la búsqueda.
- RF-7: CUANDO el usuario selecciona un producto, EL SISTEMA navega a la
  pantalla de detalle de ese producto.
- RF-8: MIENTRAS los datos se cargan, EL SISTEMA muestra un estado de
  carga en lugar del listado.
- RF-9: SI la API falla, ENTONCES EL SISTEMA muestra un estado de error
  informando de que no se pudieron cargar los productos.
- RF-10: SI la API devuelve cero productos, ENTONCES EL SISTEMA muestra
  un estado vacío indicando que no hay productos disponibles.
- RF-11: EL SISTEMA presenta todos los textos de interfaz — incluidos
  los de carga, error y vacío — mediante i18n, con el español como
  idioma por defecto.
- RF-12: CUANDO el usuario cambia el idioma desde el selector de la
  cabecera, EL SISTEMA actualiza al instante todos los textos visibles
  sin recargar la página.

## Requisitos no funcionales

- RNF-1: El aspecto del listado sigue la referencia visual de Figma
  (colores, tipografías, espaciados, radios y sombras); los estados de
  carga, error y vacío, al no existir en Figma, se estilizan con los
  mismos recursos. La cabecera lleva el logotipo centrado y el selector
  de idioma al extremo derecho.
- RNF-2: El listado es usable en escritorio, tablet y móvil (3, 2 y 1
  productos por fila respectivamente).
- RNF-3: Las medidas del diseño se expresan con unidades relativas
  (rem) para respetar la configuración de tipografía del usuario,
  salvo bordes de 1px.

## Casos límite

- La API tarda → se ve el estado de carga, nunca una pantalla en blanco.
- La API responde con error o inaccesible → estado de error.
- La API devuelve lista vacía → estado vacío.
- Búsqueda sin coincidencias → estado vacío de búsqueda.
- Búsqueda con acentos o mayúsculas distintas («orquidea»,
  «ORQUÍDEA») → sigue encontrando «Orquídea».
- Cambio de idioma con búsqueda activa → el filtrado sigue funcionando
  y los textos visibles cambian de idioma.
- Nombres o precios largos → la tarjeta no se desborda ni se solapa.
- Una imagen del producto no carga → la tarjeta sigue siendo legible.

## Fuera de alcance

- El contenido de la página de detalle: en esta versión solo existe
  como página en blanco; su implementación es una issue futura.
- El tag «NUEVO» de las tarjetas (oculto en el diseño y sin campo en
  la API que lo active).
- Ordenación y paginación.

## Criterios de finalización

- AC-1: Se muestran todos los productos que devuelve la API.
- AC-2: Como máximo 3 productos por fila en pantalla completa, reduciendo
  a 2 y a 1 según el ancho, con las tarjetas ajustadas a la pantalla.
- AC-3: Desde cualquier tarjeta se llega a la pantalla de detalle
  (en blanco en esta versión).
- AC-4: El usuario puede buscar por nombre o nombre científico y el
  listado se filtra en cliente sin distinguir mayúsculas ni acentos; si
  no hay coincidencias, se ve el estado vacío de búsqueda.
- AC-5: Los estados de carga, error y vacío están presentes, son
  distinguibles y siguen el estilo visual del diseño.
- AC-6: Todos los textos de interfaz pasan por i18n (es por defecto) y
  el selector de cabecera cambia el idioma al instante.
- AC-7: `npm run lint`, `npm test` y `npm run build` pasan en verde.

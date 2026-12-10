# AGENTS.md — Instrucciones para agentes IA

> Este archivo es auto-contenido. No necesitas leer nada más para trabajar.
> Si hay conflicto con otro archivo, este manda en proceso; en criterio
> de producto manda `specs/constitution.md`.

## Proyecto

Aplicación web frontend para mostrar el catálogo de productos de la floristería Dulces Pétalos: listado de productos con buscador y detalle de cada producto. El objetivo no es solo cumplir el alcance funcional, sino dejar una base sólida que pueda crecer en funcionalidades y en equipo. Los diseños de Figma son la referencia visual.

## Stack tecnológico

- React + TypeScript estricto, con Vite como entorno de desarrollo y build.
- SCSS para estilos.
- i18n para traducciones
- Vitest para tests unitarios y de componentes. Cypress para E2E.
- ESLint + Prettier para lint y formato.
- GitHub Actions para CI.

## Estructura del proyecto

- `src/`
  - `api/` acceso a la API y tipos de sus respuestas. Es el único sitio que usa fetch.
  - `assets/` imágenes e iconos.
  - `components/` componentes UI reutilizables.
  - `hooks/` hooks propios.
  - `i18n/` configuración y archivos de traducción.
  - `pages/` Interfaces de usuario de la aplicación.
  - `router/` definición de rutas.
  - `styles/` SCSS global: variables, mixins y estilos base.
  - `tests/` Setup y propiedades de los tests.
  - `styles/` SCSS global: variables, mixins y estilos base.
  - `App.tsx`, `main.tsx` e `index.scss` arranque de la aplicación.
- `cypress/` tests E2E.
- `public/` archivos estáticos.
- `docs/` documentación del proyecto.
- `AGENTS.md` reglas del agente.
- `MEMORY.md` memoria del proyecto.
- `.opencode/commands/` familia `/sdd/*` (9 en `sdd/`: constitution, spec, clarify, plan, tasks, implement, validate, change, status).
- `.opencode/skills/` skills `sdd`, `publicar-git`, `nextjs-patterns`, `tailwind-estilos`, `actualizar-memoria`.
- `specs/` constitución + `spec.md`, `plan.md`, `tasks.md` por feature.

## Convenciones de código

- TypeScript estricto, prohibido `any` explícito o implícito.
- Archivos en `kebab-case`, componentes en `PascalCase`.
- Componentes de UI "tontos": nada de logica que no corresponda al propio componente.
- La lógica de acceso a la API va en api/. Los componentes nunca llaman a fetch directamente.
- Los errores HTTP se traducen a errores propios de la aplicación en api/. Los componentes no manejan códigos HTTP.
- Textos visibles siempre mediante i18n. Nada de cadenas hardcodeadas en los componentes.

## Patrones obligatorios

- No duplicar lógica entre componentes.
- Funciones pequeñas, nombres explícitos, early returns.
- Sin sobreingeniería: no introduzcas una abstracción que no tenga un uso real hoy.
- Estados de carga, error y vacío siempre contemplados en cada vista que consume datos.

## Patrones obligatorios

- SCSS plano: un archivo `.scss` por componente o página, sin módulos. Tokens (colores, tipografía, espaciados) en styles/, tomados del Figma.
- Diseño responsive: máximo tres productos por fila en el listado y adaptación a pantallas más pequeñas.
- Nada de estilos inline ni CSS global extra salvo justificación.

## Prohibiciones

- No editar `package-lock.json` a mano.
- No poner secretos, tokens ni URLs privadas en código. La URL de la API vive en `src/api/`, nunca en componentes ni en la interfaz.
- No crear archivos nuevos fuera de lo pedido sin preguntar.
- No añadir dependencias, frameworks o un paso de build sin justificar alternativa con código propio y sin preguntar.
- No desactivar reglas de ESLint ni usar any para "salir del paso".

## Flujo de trabajo

1. Lee `MEMORY.md` para recuperar contexto y decisiones previas.
2. Cambio no trivial: aplica SDD paso a paso (`/sdd/spec` → clarify → `/sdd/plan` → `/sdd/tasks` → `/sdd/implement` → `/sdd/validate`), con aprobación en cada fase. Trivial: directo.
3. Haz cambios pequeños y verificables, un tema por vez.
4. Verifica con `npm run lint`, `npm test` y `npm run build`.
5. Actualiza la sección de contexto en `MEMORY.md` al terminar.

## Testing y CI/CD

- `npm run lint`, `npm test` y `npm run build` deben pasar en local.
- No desactives reglas ni uses `skip-ci` sin aprobación explícita.

## Estilo de commits y PRs

- Commits: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.
- Mensaje breve en imperativo, en inglés técnico.
- PRs con qué cambia, por qué, y cómo probarlo. Un tema por PR.
- Commits en `main`: prohibido sin preguntar. Al terminar el trabajo, proponer rama (o PR) y esperar a la decisión del usuario.
- Respuestas al usuario cortas, en español, código simple y legible.

## SDD (detalle en `specs/constitution.md`, `docs/SDD.md` y skill `sdd`)

- Feature real: loop paso a paso con comandos `/sdd/*` y aprobación explícita en cada fase. Nunca avances de fase sin aprobación.
- Trivial o prototipo: directo o spec-first (la spec muere tras generar).
- Si cambia el criterio, `/sdd/change` primero y regenera plan+tasks.

## Memoria (detalle en skill `actualizar-memoria`)

- Al empezar, lee `MEMORY.md`. Al terminar, carga el skill `actualizar-memoria` y aplícalo.
- Mínimo seguro si el skill no carga: actualiza Estado, añade Decisiones con fecha y porqué, reescribe Contexto activo, no guardes secretos y resume lo viejo.

## Skills externas (mínimo del esqueleto)

- Las skills locales viven en `.opencode/skills/`.
- Nunca instales una skill externa sin proponérmela antes y recibir aprobación. Revisa qué archivos trae y qué pide antes de instalar. Fija pack/versión si es crítico.

## MCP

- Servidores MCP configurados en `.opencode/opencode.jsonc`:
  - `devtools`: inspección y depuración del navegador local.
  - `github`: integración con repositorios y funcionalidades de GitHub.
  - `context7`: consulta de documentación actualizada de librerías.
- Utiliza estas herramientas cuando aporten valor a la tarea.
- Cualquier acción que modifique información o tenga efectos externos requiere propuesta previa y aprobación explícita.
- Nunca incluyas secretos ni credenciales directamente en el código o la configuración versionada.

# Jakala_sweet_petals

Frontend del catálogo de la floristería **Dulces Pétalos**. Esqueleto del
proyecto: React + TypeScript + Vite, con calidad, tests y CI configurados.

## Requisitos

- Node.js 20 o superior
- npm

## Arranque

```bash
npm install
npm run dev
```

`npm run dev` compila y sirve la aplicación en `http://localhost:5173`.

## Comandos

| Comando              | Descripción                                                  |
| -------------------- | ------------------------------------------------------------ |
| `npm run dev`        | Servidor de desarrollo (compila y sirve)                     |
| `npm run build`      | Build de producción en `dist/`                               |
| `npm run preview`    | Sirve el build de producción                                 |
| `npm run lint`       | ESLint                                                       |
| `npm run format`     | Prettier (formatea el código)                                |
| `npm test`           | Tests unitarios (Vitest)                                     |
| `npm run test:watch` | Tests unitarios en watch mode                                |
| `npm run test:e2e`   | Tests E2E (Cypress); requiere `npm run dev` en otra terminal |

## Estructura

```
src/
  api/           Acceso a la API (único sitio que usa fetch)
  assets/        Imágenes e iconos
  components/    Componentes UI reutilizables
  hooks/         Hooks propios
  i18n/          Configuración y traducciones (es por defecto, en)
  pages/         Interfaces de usuario
  router/        Definición de rutas
  styles/        SCSS global: tokens y estilos base
  tests/         Setup de tests y tests de la app
cypress/         Tests E2E
specs/           Constitución y specs (SDD)
```

Las carpetas vacías (`api/`, `assets/`, `hooks/`, `components/`) se crean
cuando se usan por primera vez; git no guarda directorios vacíos.

## Calidad

- **Lint:** ESLint (flat config) + Prettier.
- **Tipos:** TypeScript estricto, sin `any`.
- **Unit:** Vitest + Testing Library (jsdom).
- **E2E:** Cypress con un smoke test (el servidor debe estar corriendo).
- **CI:** GitHub Actions ejecuta lint, formato, unit tests, build y E2E
  en cada push y pull request (`.github/workflows/ci.yml`).

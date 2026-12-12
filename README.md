# Frontend Sweet Petals

Single Page Application for browsing the Dulces Pétalos flower shop catalogue.

## Tech Stack

**Frontend**

- React v19
- React Router v7
- TypeScript
- SCSS
- react-i18next

**Tooling**

- Vite v8
- Storybook v11
- ESLint
- Prettier

**Testing**

- Vitest
- Cypress

**Infrastructure**

- Docker
- Nginx
- GitHub Actions

## Getting Started

### Clone repository

```
git clone https://github.com/alvarogonzalezc97/Jakala_sweet_petals.git
```

Move to the cloned project using

```
cd Jakala_sweet_petals
```

### Install dependencies

```
npm install
```

### Configure environment

Create a `.env` file in the project root with the API base URL:

```
VITE_API_BASE_URL=https://dulces-petalos.jakala.es
```

Without it the app cannot reach the API in development mode (tests do not need it).

### Run in development mode

```
npm run dev
```

The app will be available at http://localhost:5173

## Scripts

| Script                    | Description                              |
| ------------------------- | ---------------------------------------- |
| `npm run dev`             | Start development server                 |
| `npm run build`           | Type-check and build for production      |
| `npm run preview`         | Preview the production build             |
| `npm run test`            | Run unit and e2e tests                   |
| `npm run test:unit`       | Run unit tests                           |
| `npm run test:e2e`        | Run e2e tests (requires the dev server)  |
| `npm run test:watch`      | Run unit tests in watch mode             |
| `npm run typecheck`       | Type-check the project with tsc          |
| `npm run lint`            | Check code quality                       |
| `npm run format`          | Format code with Prettier                |
| `npm run format:check`    | Check that formatting is correct         |
| `npm run storybook`       | Start Storybook at http://localhost:6006 |
| `npm run build-storybook` | Build static Storybook                   |

## Docker

### Build and run

```
docker compose up -d
```

The app will be available at http://localhost:5173

You can check that the containers are running in Docker Desktop or using the following command

```
docker container ls -a
```

or alternatively

```
docker ps -a
```

### Stop

```
docker compose down
```

## Testing

This project uses Vitest for unit testing, Cypress for e2e testing and Storybook to develop and document the components in isolation.

### Prerequisites

Unit tests run on their own, but the e2e tests (Cypress) need the development
server running on http://localhost:5173. Start it in a terminal and leave it
running:

npm run dev

Then run the tests from a second terminal.

### Run tests

To run all the tests

```
npm run test
```

To run only unit tests with vitest

```
npm run test:unit
```

To run only unit tests with vitest in watch mode

```
npm run test:watch
```

To run only e2e tests with cypress (the dev server must be running on http://localhost:5173)

```
npm run test:e2e
```

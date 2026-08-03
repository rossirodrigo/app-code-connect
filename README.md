# code-connect

A pnpm workspace monorepo with two apps:

- `apps/web` — React 19 + TypeScript frontend, built with Vite, styled with Tailwind CSS, linted with Oxlint, tested with Vitest + React Testing Library.
- `apps/api` — NestJS 11 backend, built with the Nest CLI, linted with ESLint, tested with Jest.

## Getting started

```bash
pnpm install
```

`apps/api` has its own `pnpm-workspace.yaml` and lockfile in addition to the root ones; install/run commands for the API should still go through the root scripts below.

## API — auth endpoints

`apps/api` exposes an authentication API under `/auth`, backed by PostgreSQL via TypeORM:

- `POST /auth/register` — body `{ name, email, password }`, returns an access token and the created user.
- `POST /auth/login` — body `{ email, password }`, returns an access token and the user.
- `GET /auth/me` — requires `Authorization: Bearer <token>`, returns the current user.

Set `JWT_SECRET` in the environment to override the default dev secret used to sign tokens.

Interactive Swagger docs are served at `http://localhost:3000/docs` while `pnpm dev:api` is running.

## Web — auth integration

`apps/web` integrates with the API's `/auth` endpoints via axios (`src/services`):

- An `AuthProvider` (`src/context/AuthContext.tsx`) holds the current user and access token, persisting the token to `localStorage` and rehydrating it via `GET /auth/me` on load.
- The login and register pages call the API and redirect to a protected `/dashboard` route (guarded by `src/routes/ProtectedRoute.tsx`) on success.
- In development, `vite.config.ts` proxies `/auth/*` to `http://localhost:3000`, so no CORS setup is needed — run `pnpm dev:api` and `pnpm dev:web` together.
- To point the web app at a different API origin (e.g. in production), set `VITE_API_URL` (see `apps/web/.env.example`).

### Database

Start PostgreSQL (with a persistent `pgdata` volume) from the repo root:

```bash
docker compose up -d
```

Copy `apps/api/.env.example` to `apps/api/.env` and adjust as needed — defaults match the compose file, so no changes are required for local development:

```bash
cp apps/api/.env.example apps/api/.env
```

`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME` configure the connection. In non-production environments the `users` table schema is auto-synced from the entity on startup (`synchronize: true`); this is disabled when `NODE_ENV=production`.

## Common commands

Run from the repository root:

```bash
# Development servers
pnpm dev:web              # start the web app (Vite dev server)
pnpm dev:api              # start the api app (Nest, watch mode)

# Build
pnpm build:web
pnpm build:api
pnpm build                # builds both

# Lint
pnpm lint:web              # oxlint
pnpm lint:api              # eslint --fix
pnpm lint                  # both

# Tests
pnpm test:api
pnpm test:web
```

For finer-grained control inside `apps/api` (e.g. running a single test, e2e, coverage):

```bash
cd apps/api
pnpm test -- <pattern>        # run a subset of unit tests (Jest, matches *.spec.ts)
pnpm test:watch
pnpm test:cov
pnpm test:e2e                 # uses test/jest-e2e.json config
```

## Conventions

See [CLAUDE.md](./CLAUDE.md) for detailed frontend/backend conventions (atomic design, Tailwind rules, testing requirements, commit message style).

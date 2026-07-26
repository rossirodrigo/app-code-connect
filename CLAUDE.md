# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

This is a pnpm workspace monorepo with two apps under `apps/`:

- `apps/web` — React 19 + TypeScript frontend, built with Vite, linted with Oxlint.
- `apps/api` — NestJS 11 backend, built with the Nest CLI, linted with ESLint, tested with Jest.

Both apps currently exist as their default framework scaffolds (unmodified Vite/React and NestJS starters) — there is no established custom architecture yet beyond the conventions below.

Note: `apps/api` has its own `pnpm-workspace.yaml` and lockfile in addition to the root ones; install/run commands for the API should still go through the root `pnpm --filter api ...` scripts below.

## Frontend conventions (apps/web)

- **Atomic design**: structure components by atoms → molecules → organisms → templates → pages. Keep components small and composed from lower tiers rather than duplicating markup.
- **Tailwind CSS** is the styling approach. Tailwind is not yet installed in `apps/web` — set it up (with the Vite plugin) before writing Tailwind classes if it's missing.
- **Every component needs tests covering its essentials** (rendering, key props/variants, user interactions) — a component isn't done until it has them. `apps/web` has no test runner configured yet; set one up (e.g. Vitest + React Testing Library) if missing.

## Backend conventions (apps/api)

- Follow **REST principles**: resource-oriented URLs, correct HTTP methods/status codes, statelessness — standard NestJS controller/service/module structure supports this directly.

## Git conventions

- Use **Conventional Commits** (`feat:`, `fix:`, `chore:`, `refactor:`, `test:`, etc.) for commit messages in both `apps/web` and `apps/api`.

## Common commands

Run from the repository root using the root `package.json` scripts (these delegate to the appropriate app via `pnpm --filter`):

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

# Tests (api only — web has no test setup yet)
pnpm test:api
```

For finer-grained control inside `apps/api` (e.g. running a single test, e2e, coverage), use the scripts directly:

```bash
cd apps/api
pnpm test -- <pattern>        # run a subset of unit tests (Jest, matches *.spec.ts)
pnpm test:watch
pnpm test:cov
pnpm test:e2e                 # uses test/jest-e2e.json config
```

Jest config for the api lives inline in `apps/api/package.json` (`rootDir: src`, matches `*.spec.ts`).

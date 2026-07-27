# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository structure

This is a pnpm workspace monorepo with two apps under `apps/`:

- `apps/web` — React 19 + TypeScript frontend, built with Vite, linted with Oxlint.
- `apps/api` — NestJS 11 backend, built with the Nest CLI, linted with ESLint, tested with Jest.

`apps/api` still exists as its default NestJS scaffold. `apps/web` has Tailwind CSS, react-router-dom, and Vitest + React Testing Library set up, with an atomic-design component structure under `src/components` and pages under `src/pages`.

Note: `apps/api` has its own `pnpm-workspace.yaml` and lockfile in addition to the root ones; install/run commands for the API should still go through the root `pnpm --filter api ...` scripts below.

## Keeping docs in sync

`README.md` documents the repository for humans (setup, structure, common commands). Whenever the project evolves in a way that changes this file — new apps, changed structure, new/renamed scripts, changed conventions — update `README.md` to match in the same change.

## Frontend conventions (apps/web)

- **Atomic design**: structure components by atoms → molecules → organisms → templates → pages under `src/components/{atoms,molecules,organisms,templates}` and `src/pages`. Keep components small and composed from lower tiers rather than duplicating markup.
- **Tailwind CSS** (v4, via `@tailwindcss/vite`) is the styling approach. Design tokens live in `src/index.css` under `@theme`.
- **No arbitrary values for font size or color** (e.g. `text-[15px]`, `text-[#e1e1e1]`). For font sizes, use the closest built-in Tailwind scale step (`text-xs`...`text-4xl`) rather than an arbitrary pixel value. For colors, extend `@theme` in `src/index.css` with a named token and use that (e.g. `text-offwhite`) rather than a raw hex/rgb value.
- **Every component needs tests covering its essentials** (rendering, key props/variants, user interactions) — a component isn't done until it has them. Tests run with Vitest + React Testing Library, colocated as `*.test.tsx` next to the component.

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

# Tests
pnpm test:api
pnpm test:web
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

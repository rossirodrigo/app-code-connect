# Login Page (CodeConnect)

## Context

`apps/web` is currently the unmodified Vite + React 19 + TS starter — no Tailwind, no test runner, no router, no components. We're building the **first real page: Login**, from the CodeConnect Figma design, at three breakpoints (desktop side-by-side, tablet + mobile stacked). The Register page comes next and shares the same shell, so the layout must be reusable. Per `CLAUDE.md`: atomic design, Tailwind (with Vite plugin), and tests for every component.

Decisions confirmed: **add react-router now** (`/login`, `/register` stub) and **load fonts via Google Fonts CDN** (`Prompt` + `Material Icons`).

## Design reference

- Desktop (`155:3785`): 996px card, image-left (407px) / form-right, `rounded-[32px]`, padding 78/56.
- Tablet (`155:3661`): 648px card, image stacked on top, `rounded-[32px]`, padding 60/56, title 26px.
- Mobile (`155:3537`): 360px card w/ 16px gutter, stacked, `rounded-[16px]`, padding 16/32.
- Corners of every breakpoint show two faint (opacity 30%) "chain-link" symbol decorations.

### Design tokens (→ Tailwind theme in `src/index.css` via `@theme`)
| Token | Value |
|---|---|
| grafite (page bg) | `#00090E` |
| cinza-escuro (card bg / input text) | `#171D1F` |
| verde-petroleo (button text) | `#132E35` |
| verde-destaque (accent/button/links) | `#81FE88` |
| offwhite (text) | `#E1E1E1` |
| cinza-medio (input bg / muted) | `#888888` |
| font | `Prompt`, weights 400/600 |

## Setup steps (prereqs)

1. **Tailwind v4 + Vite plugin** in `apps/web`: install `tailwindcss` + `@tailwindcss/vite`, add the plugin to `vite.config.ts`, replace `src/index.css`/`App.css` demo styles with `@import "tailwindcss";` + an `@theme` block mapping the tokens above.
2. **Vitest + React Testing Library**: install `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`. Add `test` config to `vite.config.ts` (jsdom env, setup file with jest-dom), a `src/test/setup.ts`, and `"test": "vitest"` script. Add root `pnpm test:web` script + update `CLAUDE.md`'s "web has no test setup" note.
3. **react-router-dom**: install; set up `BrowserRouter` + routes in `main.tsx`/a `router.tsx` (`/login` → LoginPage, `/register` → stub, `/` → redirect to `/login`).
4. **Fonts**: add Google Fonts `<link>` for `Prompt:wght@400;600` and `Material+Icons` to `index.html`.
5. **Assets → `apps/web/public/`**: download from Figma (curl the asset URLs, they expire in ~7 days):
   - `hero.png` (the woman/computer image, `imgRectangle1726`)
   - `logo-codeconnect.svg` (reconstruct from the logo group assets, or export as one) + faint background `symbol.svg`
   - `github.svg` (`imgVector`), `google.svg` (`imgGroup2083`)
   - Material Icons `arrow_forward` / `assignment` come from the icon font (no asset). Checkbox check + divider are CSS, not assets.

## Component structure (atomic design → `src/components/{atoms,molecules,organisms,templates}`, pages → `src/pages`)

**atoms**
- `Logo` — CodeConnect logo `<img>`, size prop.
- `Button` — accent button, label + optional trailing Material icon; `type`, `onClick`. (Figma `Buttons`)
- `TextField` — label + `<input>` (`155:3848` `Input`): props `label`, `type`, `value`, `onChange`, `placeholder`, `id`. Cinza-medio bg, rounded-4.
- `Checkbox` — controlled checkbox styled per design (`checked`, `onChange`, `label`).
- `IconLink` / `TextLink` — underlined link + optional Material icon (used for "Esqueci a senha", "Crie seu cadastro!").
- `Divider` — hairline `<hr>`; supports centered label variant.
- `SocialButton` — icon `<img>` + caption (Github / Gmail), `onClick`.

**molecules**
- `RememberForgotRow` — `Checkbox` ("Lembrar-me") + "Esqueci a senha" link, space-between.
- `SocialLoginOptions` — labeled divider ("ou entre com outras contas") + Github/Gmail `SocialButton`s.
- `SignupPrompt` — "Ainda não tem conta?" + "Crie seu cadastro!" link (routes to `/register`).

**organisms**
- `LoginForm` — controlled `<form>`: email/user `TextField`, password `TextField`, `RememberForgotRow`, submit `Button`, `SocialLoginOptions`, `SignupPrompt`. Local `useState`; `onSubmit` preventDefault + stub handler (no backend yet).
- `AuthHero` — hero image panel with `Logo` overlaid bottom-center (shared by login/register).

**templates**
- `AuthLayout` — the reusable shell: full-bleed grafite bg + corner symbol decorations + centered card. Responsive: image beside form on `lg`, stacked below `lg`. Props: `media` (AuthHero) + `children` (form). **This is what Register will reuse.**

**pages**
- `LoginPage` — composes `AuthLayout` with `AuthHero` + `LoginForm`. Rendered at `/login`.

## Responsive strategy

Single component tree, Tailwind breakpoints (mobile-first). Card: `max-w`/padding/radius scale up at `md`/`lg`. `AuthLayout` uses `flex-col lg:flex-row` — hero on top when stacked, left when wide. Verify against all three Figma screenshots.

## Tests (Vitest + RTL — one `*.test.tsx` beside each component)

Cover essentials per `CLAUDE.md`: rendering, key props/variants, interactions.
- Atoms: render with label/props; `Button`/`SocialButton` fire `onClick`; `TextField`/`Checkbox` are controlled (onChange fires, value reflects); `TextLink` has correct href.
- Molecules: render children; `RememberForgotRow` toggles; `SignupPrompt` link → `/register`.
- Organisms: `LoginForm` — typing updates fields, submit calls handler with values, remember toggles; `AuthHero` renders image + logo.
- Page: `LoginPage` renders heading "Login", both fields, submit button (wrap in `MemoryRouter`).

## Verification

1. `pnpm --filter web install` succeeds.
2. `pnpm test:web` — all component tests green.
3. `pnpm lint:web` (oxlint) clean; `pnpm build:web` (tsc + vite) passes.
4. `pnpm dev:web`, open `/login`, and compare against the three Figma screenshots at ~360px, ~768px, ~1440px widths — visual match, fonts loaded, form typeable, links navigate.

## Out of scope

Register page (next), real auth/backend wiring, OAuth for Github/Gmail (buttons are stubs).

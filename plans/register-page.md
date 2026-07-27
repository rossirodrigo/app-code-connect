# Register (Cadastro) Page

## Context

The app already has a fully-built Login page (`LoginPage` + `LoginForm`) and a `RegisterPage.tsx`
**stub** ("Em breve.") that is already wired into the router at `/register` (`apps/web/src/main.tsx`).
The Figma "Cadastro" screens (desktop `155-3469`, tablet `155-3344`, mobile `155-3220`) use the **exact
same layout shell** as Login — same card, hero image, decorative chain-links, and responsive behavior.

Goal: replace the stub with a real registration screen that mirrors `LoginPage`, reusing the existing
`AuthLayout`, `AuthHero`, and atom/molecule components. Only the form contents and the bottom prompt differ.

### Cadastro vs Login (confirmed from Figma)
| | Login | Cadastro |
|---|---|---|
| Heading | `Login` | `Cadastro` |
| Subtitle | `Boas-vindas! Faça seu login.` | `Olá! Preencha seus dados.` |
| Fields | Email ou usuário, Senha | **Nome** (`Nome completo`), **Email** (`Digite seu email`), **Senha** |
| Below Senha | Lembrar-me + Esqueci a senha | **Lembrar-me only** (no forgot link) |
| Submit | `Login` + `arrow_forward` | `Cadastrar` + `arrow_forward` |
| Social block | "ou entre com outras contas" + Github/Gmail | **same** (reuse `SocialLoginOptions` as-is) |
| Bottom prompt | "Ainda não tem conta?" → `/register` (`SignupPrompt`) | **"Já tem conta?" → `Faça seu login!` → `/login`** (new `LoginPrompt`) |

The layout is responsive purely through the existing `AuthLayout` (`lg:` breakpoints) — no per-page media
queries needed, matching how `LoginPage` already handles all three Figma frames.

## Changes

### 1. New organism: `RegisterForm`
`apps/web/src/components/organisms/RegisterForm/RegisterForm.tsx` — modeled directly on
`organisms/LoginForm/LoginForm.tsx`. Plain controlled `useState` (no form library, matching the repo).

- `export type RegisterFormValues = { name: string; email: string; password: string; remember: boolean }`
- `type RegisterFormProps = { onSubmit?: (values: RegisterFormValues) => void }`
- Same `<form onSubmit={handleSubmit} className="flex w-full flex-col items-center gap-8">` shape,
  `event.preventDefault()` then `onSubmit?.(...)`.
- Fields wrapper `flex w-full flex-col items-start gap-4`:
  - `<TextField label="Nome" placeholder="Nome completo" value={name} .../>`
  - `<TextField label="Email" placeholder="Digite seu email" type="email" value={email} .../>`
  - Senha group `flex w-full flex-col items-start gap-2`:
    - `<TextField label="Senha" type="password" value={password} .../>`
    - `<Checkbox label="Lembrar-me" checked={remember} onChange={e => setRemember(e.target.checked)} />`
      (compose `atoms/Checkbox` directly — do **not** reuse `RememberForgotRow`, which adds a forgot link
      that Cadastro doesn't have)
- `<Button type="submit" icon="arrow_forward">Cadastrar</Button>`
- `<SocialLoginOptions />` (reuse as-is; Figma copy matches)
- `<LoginPrompt />` (new, see below)

### 2. New molecule: `LoginPrompt` (inverse of `SignupPrompt`)
`apps/web/src/components/molecules/LoginPrompt/LoginPrompt.tsx` — copy `SignupPrompt` and invert:
- text `Já tem conta?`
- `<TextLink to="/login" icon="login" className="flex items-center gap-3 text-[18px] text-verde-destaque">Faça seu login!</TextLink>`
  (`login` is the material-icon ligature shown in Figma).

### 3. Replace `RegisterPage.tsx`
`apps/web/src/pages/RegisterPage.tsx` — mirror `LoginPage.tsx` exactly:
```tsx
export function RegisterPage() {
  return (
    <AuthLayout media={<AuthHero />}>
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-col gap-6 text-offwhite">
          <h1 className="text-[26px] font-semibold lg:text-[31px]">Cadastro</h1>
          <p className="text-[22px]">Olá! Preencha seus dados.</p>
        </div>
        <RegisterForm />
      </div>
    </AuthLayout>
  )
}
```
Route already exists in `main.tsx` — no router change.

### Reused as-is (no changes)
`templates/AuthLayout`, `organisms/AuthHero`, `atoms/{TextField,Button,Checkbox,TextLink}`,
`molecules/SocialLoginOptions`. All design tokens (`text-offwhite`, `bg-verde-destaque`, etc.) already exist
in `src/index.css` — no new tokens.

## Tests (colocated `*.test.tsx`, Vitest + RTL, per repo convention)
Follow existing patterns: accessibility-first queries (`getByRole`, `getByLabelText`), `userEvent.setup()`,
`vi.fn()` for callbacks, and wrap anything rendering a router `Link` (forms/pages/prompt) in `<MemoryRouter>`.

- `RegisterForm.test.tsx` — renders Nome/Email/Senha by label + Lembrar-me checkbox; typing + submit calls
  `onSubmit` with `{ name, email, password, remember }` (mirror `LoginForm.test.tsx`).
- `LoginPrompt.test.tsx` — renders text and a link named "Faça seu login!" with `href="/login"`
  (mirror `SignupPrompt.test.tsx`).
- `RegisterPage.test.tsx` — heading "Cadastro", the three fields by label, submit button by role
  (mirror `LoginPage.test.tsx`).

## Verification
From `apps/web`:
- `pnpm --filter web test` (or `cd apps/web && pnpm test`) — all suites green, new tests included.
- `pnpm lint:web` — oxlint clean.
- `pnpm dev:web`, open `/register` — visually compare against the three Figma frames (desktop card row
  layout, tablet/mobile stacked), confirm Nome/Email/Senha, Lembrar-me, Cadastrar button, Github/Gmail,
  and the "Já tem conta? Faça seu login!" link routing to `/login`.

## Status: Implemented
This plan has been executed on branch `feat/register-page` (PR #2). The plan file was removed from the
branch/commit history to keep it out of the PR diff, and is kept here locally for reference only —
it is **not tracked in git** on this branch.

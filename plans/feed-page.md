# Build the Feed page (replaces DashboardPage)

## Context

After login, users currently land on a placeholder `DashboardPage` (just a greeting + logout). We're replacing it with the real **Feed** — the app's core screen from Figma (desktop / tablet / mobile). It shows a reusable navigation menu, a search + filter-tags bar, "Recentes" tabs, and a responsive grid of publication cards.

Scope for now: **frontend only, no API wiring**. Feed content is a local mock array; we build one card and duplicate it. The reusable menu only wires up **Feed** (navigate) and **Sair** (logout); **Publicar / Perfil / Sobre nós** are non-functional placeholders. Follow atomic design, Tailwind tokens, the "no arbitrary color/font-size" rule, named exports, the `className ?? 'default'` override pattern, and colocated `*.test.tsx` (Vitest + RTL, mocking `useAuth`, wrapped in `MemoryRouter`) — every new component ships with tests.

## Design → token mapping

All design colors map to existing `@theme` tokens except one:
- `#00090E`→`grafite`, `#171D1F`→`cinza-escuro`, `#81FE88`→`verde-destaque`, `#E1E1E1`→`offwhite`, `#888888`→`cinza-medio`, `#132E35`→`verde-petroleo`, `#FFFFFF`→ stock `white`
- **Add** `--color-cinza-claro: #bcbcbc;` to `@theme` in `src/index.css`
- Font sizes: 15px→`text-sm`, 18px→`text-lg`, 22px→`text-xl`, icon 24px→`text-2xl`, icon 32px→`text-3xl` (closest stock steps; no arbitrary values)
- Font family: **Prompt** (already `--font-sans`)

## Responsive layout (from all 3 breakpoints)

- **Desktop (`lg:`)**: left vertical sidebar menu (`bg-cinza-escuro`, rounded) + right main column; cards in a **2-column** wrapped grid.
- **Tablet / mobile (default)**: logo + "Publicar" at top, then search, filter tags, tabs, a **horizontal** menu bar, then a **single-column** card grid.
- The Menu is ONE component that switches between vertical sidebar and horizontal bar via Tailwind responsive classes.

## Changes

### 1. Tokens — `src/index.css`
Add `--color-cinza-claro: #bcbcbc;` inside `@theme`.

### 2. Icons — extend `src/components/atoms/Icon/Icon.tsx`
Add to the `IconName` union and the SVG `switch`, as inline `fill="currentColor"` 24×24 paths (matches existing 3-icon pattern; enables active=`verde-destaque` / inactive=`cinza-medio` coloring via `text-*`):
`search`, `feed`, `account_circle`, `logout`, `code`, `share`, `chat`, `close`, `info`.
Update `Icon.test.tsx` to cover the new names render their `data-testid`.

### 3. Card/avatar images — `public/images/`
Download-and-commit sample assets from the Figma desktop node (avatar `imgEllipse1` + 2–3 `card_code_editor` thumbnails) into `public/images/feed/` so committed code has stable assets (Figma asset URLs expire ~7 days). Reference by absolute path like the existing `Logo`/`SocialButton` atoms.

### 4. New atoms (`src/components/atoms/`)
- **Tag** — pill label. Props: `{ children; variant?: 'filter' | 'filter-selected' | 'card'; onRemove?: () => void; className? }`. `filter-selected`=`bg-cinza-medio`, `filter`=`bg-cinza-claro` (both `text-cinza-escuro`), `card`=subtle card tag. When `onRemove` set, render trailing `Icon name="close"` button. `px-2 py-1 rounded` (`text-lg`).

### 5. New molecules (`src/components/molecules/`)
- **SearchBox** — `Icon name="search"` + text input, `bg-cinza-escuro rounded`, placeholder "Digite o que você procura". Props extend `InputHTMLAttributes<HTMLInputElement>`.
- **NavItem** — icon-over-label button used by the Menu. Props: `{ icon: IconName; label: string; active?: boolean; onClick?; className? }`. Active=`text-white`, inactive=`text-cinza-medio`.
- **FeedTabs** — the "Recentes" tab row. Props: `{ tabs: string[]; activeIndex: number; onSelect?: (i) => void }`. Active tab=`verde-destaque` + underline (`font-semibold`), inactive=`cinza-medio`.
- **PostAuthor** — avatar (`img`, `size-8 rounded-full`) + `@handle` (`text-sm text-cinza-medio font-semibold`). Props: `{ handle: string; avatarSrc: string }`.
- **PostActions** — row of 3 icon+count items (`code`/`share`/`chat`, each with a count). Props: `{ likes; shares; comments }` (placeholders, non-interactive for now).

### 6. New organisms (`src/components/organisms/`)
- **Menu** (the reusable nav) — composes `Logo`, a "Publicar" `Button` (outline variant via `className` override), and `NavItem`s: Feed (active), Perfil, Sobre nós, Sair. Props: `{ onLogout: () => void; onNavigateFeed?: () => void }`. Feed→`onNavigateFeed`, Sair→`onLogout`; Perfil/Publicar/Sobre nós are placeholders (no-op handlers). Responsive: `lg:` vertical `bg-cinza-escuro` sidebar; default horizontal bar.
- **FeedCard** — one publication card. Props: `{ post: FeedPost }` where `type FeedPost = { id: string; title: string; description: string; tags: string[]; author: { handle: string; avatarSrc: string }; imageSrc: string; likes: number; shares: number; comments: number }` (export the type). Composes code-editor image header (`bg-cinza-medio` frame, rounded top), body (`bg-cinza-escuro`, rounded bottom) with title (`text-lg font-semibold text-cinza-claro`), description (`text-sm`), `Tag`s (`variant="card"`), and a footer row with `PostActions` + `PostAuthor`.
- **SearchFilters** — `SearchBox` + selected filter `Tag`s (removable) + a "Limpar tudo" `TextLink`/button (`text-cinza-medio`). Props: `{ filters: string[] }` (static for now).

### 7. New template (`src/components/templates/`)
- **FeedLayout** — page scaffold on `bg-grafite min-h-screen`. Props: `{ menu: ReactNode; children: ReactNode }`. `lg:` two-column (menu sidebar + content, max-width container centered like the desktop `w-[1200px]` composition using `max-w-*` + responsive padding); stacked on smaller screens with the menu as a horizontal bar.

### 8. New page — `src/pages/FeedPage.tsx`
- `const { logout } = useAuth()`, `const navigate = useNavigate()`; `handleLogout = () => { logout(); navigate('/login') }`.
- Local `const posts: FeedPost[] = [...]` — build one card's data and duplicate it ~6× (vary title/image) to fill the grid.
- Renders `FeedLayout` with `menu={<Menu onLogout={handleLogout} />}` and content = `SearchFilters` + `FeedTabs` + a responsive grid (`grid gap-6 lg:grid-cols-2`) of `FeedCard`.
- Colocated `FeedPage.test.tsx`: mock `useAuth`, wrap in `MemoryRouter`, assert cards render (e.g. multiple "Titulo do post..." / author handles) and that clicking **Sair** calls `logout`.

### 9. Routing & redirects — `src/main.tsx`, `src/pages/LoginPage.tsx`, `src/pages/RegisterPage.tsx`
- In `main.tsx`: replace the `/dashboard` route with `<Route path="/feed" element={<ProtectedRoute><FeedPage /></ProtectedRoute>} />`; import `FeedPage`, drop the `DashboardPage` import.
- Repoint success redirects: `LoginPage.tsx:19` and the equivalent in `RegisterPage.tsx` `navigate('/dashboard')` → `navigate('/feed')`.
- **Delete** `src/pages/DashboardPage.tsx` and `src/pages/DashboardPage.test.tsx`.

### 10. Docs — `README.md`
Update the Web auth-integration section: protected route is now `/feed` (feed page) instead of `/dashboard`; login/register redirect to `/feed` on success.

## Verification

1. `pnpm lint:web` — oxlint clean (confirms no arbitrary color/font-size classes slipped in).
2. `pnpm test:web` — all colocated tests pass, including new Icon/Tag/SearchBox/NavItem/FeedTabs/FeedCard/Menu/FeedPage tests and the updated login/register redirect expectations.
3. `pnpm build:web` — type-checks and builds.
4. `pnpm dev:web` (with API running per README, or just log in) — after login the browser lands on `/feed`; visually compare against the Figma screenshots at desktop / tablet / mobile widths: sidebar↔horizontal menu switch, 2-col↔1-col card grid, tokens/fonts match. Click **Sair** → returns to `/login`; **Feed** stays on feed; other menu items are inert.

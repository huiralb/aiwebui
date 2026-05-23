# Agent Instructions — webui Dashboard

AI agent entry point for this project. Read this before making any changes.

---

## Tech Stack

| Layer      | Package / Version            |
|------------|------------------------------|
| PHP        | 8.3                          |
| Laravel    | v13                          |
| Inertia    | `inertiajs/inertia-laravel` v3 (server) + `@inertiajs/react` v3 (client) |
| React      | v19                          |
| TypeScript | v6                           |
| Tailwind   | v4 (via `@tailwindcss/vite`) |
| Vite       | v8                           |
| Icons      | `@heroicons/react` v2        |
| Charts     | `recharts` v3                |

---

## Read First

Before editing anything, read **all four files in this order**:

1. **`AGENT.md`** — this file (you are here)
2. **`DESIGN.md`** — visual language, typography, spacing, component rules, do's & don'ts
3. **`THEMES.md`** — theme/skin system: light/dark modes, all 11 built-in skins, how `--accent` variables work, how to add a custom skin
4. **`README.md`** — project overview and run instructions
5. **`docs/UIUX-GUIDE.md`** - Design of UI UX

> ⚠️ Do **not** make any UI or CSS change without reading `DESIGN.md` first.
> Do **not** add or modify a skin without reading `THEMES.md` first.

For Laravel/PHP: check `app/Http/Controllers/` for conventions before writing a new controller.
For React/TS: check `resources/js/Pages/` and `resources/js/Layouts/` for existing patterns.

---

## Design Principles (from DESIGN.md)

These are **hard rules**. Do not deviate without explicit approval.

### Colors — use CSS variables, never hardcode

All color decisions live in `resources/css/app.css` as CSS custom properties.

| Variable              | Purpose                                      |
|-----------------------|----------------------------------------------|
| `--bg`                | Page / app background                        |
| `--sidebar`           | Sidebar and panel background                 |
| `--surface`           | Cards, elevated containers                   |
| `--surface-subtle`    | Subtle hover / striped row tints             |
| `--border`            | Main dividers                                |
| `--border-subtle`     | Inner/quiet dividers                         |
| `--text`              | Body text                                    |
| `--muted`             | Metadata, labels, placeholder                |
| `--strong`            | Headings, emphasis                           |
| `--accent`            | Active states, links, primary button fill    |
| `--accent-hover`      | Hover on accent                              |
| `--accent-bg`         | Tinted background behind accent content      |
| `--accent-bg-strong`  | Stronger tint (selected chips, active rows)  |
| `--accent-text`       | Text rendered on `--accent-bg`               |
| `--success/warning/error/info` | Semantic state only — not decorative |

**Never** add a new hardcoded `#hex` or `rgb()` color in a component. Map it to a token.

### Typography

- UI / labels / navigation: `--font-ui` (system sans stack)
- Code / paths / monospaced metadata: `--font-mono`
- Scale: `--font-size-xs` (11px) · `--font-size-sm` (12px) · `--font-size-md` (14px)
- Headings: 16–18px max for page-level, 13px for card-level
- Do **not** introduce one-off pixel sizes.

### Radius

- Rows / list items: `var(--radius-sm)` (4px) or `var(--radius-md)` (8px)
- Cards / panels: `var(--radius-card)` (8px) or `var(--radius-lg)` (12px)
- Pills / badges: `var(--radius-pill)` (999px)
- Do **not** nest heavily rounded rectangles inside each other.

### Shadows & Elevation

- Regular cards use a subtle `border` — **no box-shadow**.
- Shadows are reserved for: modals, dropdowns, popovers, floating controls.
- Do not add `transform: scale()` or dramatic hover effects on routine controls.

### Component Behavior

- Metadata (counts, status, timestamps) should not dominate the visual hierarchy.
- Collapse noisy detail by default; expand on user interaction.
- Use one accent color at a time in a viewport region.

---

## Theme / Skin System (from THEMES.md)

### How it works

- **Theme** (`system` | `light` | `dark`) — toggles `.dark` class on `<html>`.
- **Skin** — sets `data-skin="<name>"` on `<html>`; overrides only `--accent*` variables (or full palette for Sienna/Catppuccin).
- **Font size** — sets `data-font-size="<value>"` on `<html>`.
- All three persist in `localStorage` and are applied before first paint via the no-flash inline `<script>` in `resources/views/app.blade.php`.

### Built-in skins

`default` · `ares` · `mono` · `slate` · `poseidon` · `sisyphus` · `charizard` · `sienna` · `catppuccin` · `nous` · `geist-contrast`

All skins are defined in `resources/css/app.css`. When adding a new skin:
1. Add both light and dark CSS blocks to `app.css`.
2. Register it in the `SKINS` array in `AppLayout.tsx`.
3. Test on both light and dark themes.

The switcher UI lives in `AppLayout.tsx` — do not duplicate it.

---

## Project Structure

```
app/
  Http/
    Controllers/
      Auth/AuthController.php   # Login / logout
      DashboardController.php   # Main dashboard
    Middleware/
      HandleInertiaRequests.php  # Shares auth + flash with all Inertia pages
bootstrap/app.php                # Middleware registration
routes/web.php                   # All web routes
resources/
  css/app.css                   # CSS tokens + skins (source of truth for design)
  views/app.blade.php           # Inertia root (no-flash script lives here)
  js/
    app.tsx                     # Inertia app entry
    types/index.ts              # Shared TypeScript types
    Layouts/AppLayout.tsx       # Persistent shell: sidebar + topbar + appearance panel
    Pages/
      Auth/Login.tsx
      Dashboard.tsx
```

---

## Conventions

### Laravel / PHP

- Use `php artisan make:` for all scaffolding. Pass `--no-interaction`.
- Use constructor property promotion and explicit return types.
- All auth-required routes must be under `Route::middleware('auth')`.
- Redirect unauthenticated requests to the named route `login`.
- Shared Inertia props (auth, flash) are set in `HandleInertiaRequests::share()` — do not duplicate in controllers.
- Run `vendor/bin/pint --dirty` after editing PHP files.

### React / TypeScript

- All React files must be `.tsx`. Never `.jsx`.
- Use CSS variables for all color/spacing (inline `style` prop or Tailwind with `[]` notation).
- Do not use Tailwind utility classes that hardcode colors (e.g. `bg-blue-500`). Use `bg-[var(--accent)]` instead, or plain `style` props.
- Persistent page layout is attached as `PageComponent.layout = (page) => <AppLayout>{page}</AppLayout>`.
- Do not add a second theme switcher — the one in `AppLayout.tsx` is the canonical implementation.
- `usePage<SharedProps>()` gives access to `auth.user` and `flash` in any component.

### Inertia v3 specifics

- `Inertia::lazy()` is removed — use `Inertia::optional()` for optional props.
- Event name `invalid` → `httpException`, `exception` → `networkError`.
- `router.cancel()` → `router.cancelAll()`.
- Axios is removed — use the built-in XHR client or install Axios explicitly.

---

## Running the Project

```bash
# Install dependencies (first time)
composer install
npm install

# Start dev server (both PHP + Vite)
php artisan serve &
npm run dev

# Build for production
npm run build
php artisan optimize
```

---

## Hard Rules

- **No auth data displayed without a valid `auth.user` check.** Render a graceful empty/fallback state.
- **Do not hardcode colors.** Every color must reference a CSS variable.
- **Do not add runtime dependencies without approval.** Check `package.json` and `composer.json` first.
- **Do not create or modify `.blade.php` files** beyond `app.blade.php` — Inertia renders React pages.
- **Do not commit secrets.** `.env` is git-ignored; never embed API keys or passwords in source files.
- Do not bypass the `auth` middleware for any page route.

---

## Swarm / Multi-Agent Coordination

- State your intended file ownership before editing.
- Do not overlap writes with another worker on the same file.
- Keep each change scoped to one story / feature.
- Final handoff must list: files changed, tests run, assumptions made, remaining risks.

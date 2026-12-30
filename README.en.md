# with-emotion

A teaching showcase of [Emotion](https://emotion.sh) in the **Next.js App Router**: SSR style extraction, an incremental registry that supports streaming, typed design tokens, a flash-free light/dark/system theme, and the `css` prop and `styled` techniques that make Emotion a solid choice for real React apps.

Also available in Spanish: [README.md](./README.md).

## Stack

| Piece                                                   | Version                                     |
| ------------------------------------------------------- | ------------------------------------------- |
| Next.js                                                 | 16.5.3 (App Router + Turbopack)             |
| React / React DOM                                       | 19.3.1                                      |
| `@emotion/react` / `@emotion/styled` / `@emotion/cache` | 11.14.0 / 11.14.1 / 11.14.0                 |
| TypeScript                                              | 6.0.3 (strict)                              |
| ESLint                                                  | 10.17.0 (flat config, `eslint-config-next`) |
| Prettier                                                | 3.10.3                                      |
| Vitest + Testing Library                                | 5.1.2 / 16.3.3                              |
| Playwright                                              | 1.66.1 (Chromium)                           |
| pnpm                                                    | 12.31.0 (via `packageManager`)              |
| Node                                                    | 24 LTS or newer; `.nvmrc` pins 26 LTS       |

> TypeScript is pinned to 6.0.3 on purpose: `eslint-config-next@16.5.3` declares a `typescript <6.1.0` peer, so 7.x breaks pnpm peer resolution. It can be bumped once the peer allows it.

## Requirements

- Node `>=24` (26 LTS recommended, see `.nvmrc`).
- pnpm 12.31.0. With Corepack: `corepack enable && corepack prepare pnpm@12.31.0 --activate`.
- Playwright browser for the e2e suite: `pnpm exec playwright install chromium`.

## Getting started

```bash
pnpm install --frozen-lockfile
pnpm dev          # http://localhost:3000
```

Production build and server:

```bash
pnpm build
pnpm start
```

## Scripts

| Script                               | What it does                                          |
| ------------------------------------ | ----------------------------------------------------- |
| `pnpm dev`                           | Development server with Turbopack.                    |
| `pnpm build`                         | Production build.                                     |
| `pnpm start`                         | Serves the production build.                          |
| `pnpm lint` / `pnpm lint:fix`        | ESLint 10 with flat config.                           |
| `pnpm format` / `pnpm format:check`  | Prettier.                                             |
| `pnpm typecheck`                     | `tsc --noEmit`.                                       |
| `pnpm test` / `pnpm test:watch`      | Vitest + Testing Library (jsdom).                     |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Playwright against the production build.              |
| `pnpm verify`                        | `lint` + `typecheck` + `test` + `build` + `test:e2e`. |

`pnpm test:e2e` serves the `pnpm build` output with `pnpm start` on port `3210` (override with `PORT`) through Playwright's `webServer`.

## Architecture

```text
app/
  layout.tsx            # metadata, <head> with ThemeScript, StyleRegistry, AppThemeProvider, PageShell
  page.tsx              # Server Component -> <Showcase />
  streaming/page.tsx    # async Server Component + <Suspense> + slow async child
  not-found.tsx
  error.tsx             # "use client"
  icon.svg
components/
  style-registry.tsx    # "use client": Emotion cache + incremental flush via useServerInsertedHTML
  theme/theme-toggle.tsx
  site/                 # page-shell, site-header, site-footer, skip-link, not-found-view
  ui/                   # Button/ButtonLink, Card, Badge, CodeBlock/InlineCode, Container, Section
  showcase/             # hero, foundations, styled, playground, motion, theming
  streaming/            # streaming-page-view, streaming-skeleton, slow-content, slow-panel
theme/
  tokens.ts             # spacing, radii, typography, breakpoints, shadows, transitions, z-index
  palettes.ts           # light/dark palettes as CSS custom properties
  theme.ts              # typed theme that references var(--color-*)
  emotion.d.ts          # @emotion/react module augmentation
  global-styles.tsx     # Global: reset, variables, :focus-visible, prefers-reduced-motion
  app-theme-provider.tsx
  theme-mode.ts         # pure mode logic (light/dark/system), storage and pre-paint script
  theme-mode-provider.tsx # client state via useSyncExternalStore
  theme-script.tsx      # inline script that applies data-theme before first paint
tests/
  unit/                 # Vitest + Testing Library
  e2e/                  # Playwright
```

### Emotion SSR registry

Emotion needs an `EmotionCache` to generate class names and collect rules. In the App Router, styled components are Client Components, but their styles are still produced during server rendering:

1. `StyleRegistry` (a Client Component at the root) creates `createCache({ key: 'emotion' })` and wraps everything with `CacheProvider`.
2. It wraps `cache.insert` to record each new rule (`name`, `isGlobal`) in a buffer.
3. `useServerInsertedHTML` drains the buffer and emits a `<style data-emotion="emotion ...">` tag (plus `<style data-emotion="emotion-global ...">` for global rules) right before React writes that part of the tree.
4. The flush is incremental: every call returns only the rules inserted since the previous one. When a `<Suspense>` chunk resolves later, its styles are injected into the same streamed chunk without repeating earlier ones.

The result is HTML that ships `<style data-emotion=...>` in the first response, with no CSS-in-JS computed on the client and no flash.

### Server/Client boundary

- Pages (`app/page.tsx`, `app/streaming/page.tsx`) are Server Components: they can export `metadata`, compose and fetch data.
- Any component using `styled`, the `css` prop, `Global`, `ThemeProvider` or `useTheme` is a Client Component (`'use client'`). Emotion depends on React context, which does not exist in the Server Components tree.
- Purely presentational components without Emotion (`components/icons.tsx`) stay Server Components.

### Light/dark/system theme without FOUC

- Palettes are defined once in `theme/palettes.ts` and emitted as custom properties inside an Emotion `Global`: `:root`, `:root[data-theme='dark']` and `@media (prefers-color-scheme: dark)`.
- The `theme` object passed to `ThemeProvider` only holds `var(--color-*)` references; switching `data-theme` on `<html>` repaints the whole app without re-rendering React.
- `ThemeScript` is injected into `<head>` and, before the first paint, reads `localStorage` (`with-emotion:theme-mode`), resolves `system` via `matchMedia`, and writes `data-theme` and `color-scheme` on `<html>`. With JavaScript disabled, CSS still renders the right theme through `@media (prefers-color-scheme: dark)`.
- `ThemeModeProvider` exposes `mode` and `setMode` via `useSyncExternalStore`, listens to system changes and cross-tab `storage` events, and is hydration-safe.
- `ThemeToggle` is a `fieldset` with real radios (Light / Dark / System), keyboard and screen-reader accessible.

### What the showcase covers

- **css prop** (`#foundations`): object styles, template literal styles and array composition.
- **styled** (`#styled`): `Basic`, `Combined`, `Animated` (with the repo's original `bounce`), `styled(Basic)`, `as`, transient `$prop` props and `shouldForwardProp`.
- **Playground** (`#playground`): radius, padding and hue sliders driving a `styled` component through transient props, plus reset.
- **Keyframes and motion** (`#motion`): interpolated `keyframes`, a hover animation and `prefers-reduced-motion` support.
- **Theming and tokens** (`#theming`): palettes, spacing/radii/typography scales, a `useTheme` example and the `Global`.
- **Streaming** (`/streaming`): an async Server Component waits 1.2 s before rendering a `styled` panel; the fallback is an Emotion-styled skeleton too.
- Extras: styled `not-found` and `error`, metadata with title template and Open Graph, skip link, landmarks and visible focus.

## Tests

### Unit (Vitest + Testing Library + jsdom)

- `tests/unit/setup.ts`: jest-dom, a `matchMedia` polyfill with listeners, `localStorage` and `<html>` cleanup.
- `tests/unit/ui.test.tsx`: primitives (`Button`, `Badge`), transient props that never reach the DOM, and the playground (control change and reset).
- `tests/unit/theme-toggle.test.tsx`: accessible group, mode switching, `localStorage` persistence, `data-theme` and keyboard.
- `tests/unit/theme-mode.test.ts`: mode validation, `system` resolution, read/write, document application and the pre-paint script.

### E2E (Playwright, Chromium, production build)

- SSR HTML for `/` and `/streaming` contains `<style data-emotion=...>`.
- With JavaScript disabled the page paints the right theme and layout (light and dark).
- Zero console errors or warnings and no `pageerror` on load, theme change, navigation and reload.
- Theme: follows `prefers-color-scheme`, persists across reloads and works from the keyboard.
- Playground and anchor navigation; styled 404; no horizontal scroll at 360, 768 and 1440 px.

## Decisions and caveats

- **Emotion with Turbopack**: `compiler.emotion: true` is set in `next.config.ts`, and `jsxImportSource` is left at Next's default (`react`). A global `jsxImportSource: "@emotion/react"` in `tsconfig.json` makes Next apply it to the RSC tree too, so `@emotion/react` resolves under the `react-server` condition where `createContext` does not exist; the build fails with `TypeError: f.createContext is not a function`. TypeScript learns about the `css` prop through `/// <reference types="@emotion/react/types/css-prop" />` in `theme/emotion.d.ts`. If the Turbopack/Emotion dual-package bug ([vercel/next.js#91411](https://github.com/vercel/next.js/issues/91411)) shows up, the escape hatch is `next dev --webpack` / `next build --webpack`; the style and hydration e2e tests would catch it.
- **No `.babelrc` or `@emotion/babel-plugin`**: Emotion's transform runs in SWC/Turbopack via `compiler.emotion`.
- **No `@emotion/css` or `@emotion/server`**: the setup uses `@emotion/cache` + `@emotion/react` + `@emotion/styled` with the custom registry.
- **No `@emotion/eslint-plugin`**: it only declares compatibility with ESLint 6–8.
- **pnpm 12**: if any dependency requires approving lifecycle scripts, declare it in `pnpm.onlyBuiltDependencies`; clean installs are checked with `pnpm install --frozen-lockfile`.
- **Private repository**: there is no public deploy or Vercel Deploy buttons.

## Acceptance criteria

```bash
pnpm install --frozen-lockfile
pnpm format:check
pnpm verify   # lint + typecheck + test + build + test:e2e
```

## Links

- [Emotion docs](https://emotion.sh/docs/introduction)
- [Next.js docs](https://nextjs.org/docs)
- [Repository](https://github.com/igormclven/with-emotion)

Not affiliated with Emotion or Vercel.

# with-emotion

Showcase didáctico de [Emotion](https://emotion.sh) en el **Next.js App Router**: extracción de estilos en SSR, un registry incremental compatible con streaming, tokens de diseño tipados, un tema claro/oscuro/sistema sin FOUC y las técnicas de `css` prop y `styled` que hacen de Emotion una buena herramienta para aplicaciones React reales.

También disponible en inglés: [README.en.md](./README.en.md).

## Stack

| Pieza                                                   | Versión                                     |
| ------------------------------------------------------- | ------------------------------------------- |
| Next.js                                                 | 16.5.3 (App Router + Turbopack)             |
| React / React DOM                                       | 19.3.1                                      |
| `@emotion/react` / `@emotion/styled` / `@emotion/cache` | 11.14.0 / 11.14.1 / 11.14.0                 |
| TypeScript                                              | 6.0.3 (estricto)                            |
| ESLint                                                  | 10.17.0 (flat config, `eslint-config-next`) |
| Prettier                                                | 3.10.3                                      |
| Vitest + Testing Library                                | 5.1.2 / 16.3.3                              |
| Playwright                                              | 1.66.1 (Chromium)                           |
| pnpm                                                    | 12.31.0 (vía `packageManager`)              |
| Node                                                    | 24 LTS o superior; `.nvmrc` fija 26 LTS     |

> TypeScript se queda en 6.0.3 a propósito: `eslint-config-next@16.5.3` declara peer `typescript <6.1.0`, así que 7.x rompería la resolución de peers con pnpm. Se puede subir cuando el peer lo permita.

## Requisitos

- Node `>=24` (recomendado 26 LTS, ver `.nvmrc`).
- pnpm 12.31.0. Con Corepack: `corepack enable && corepack prepare pnpm@12.31.0 --activate`.
- Navegador de Playwright para los e2e: `pnpm exec playwright install chromium`.

## Puesta en marcha

```bash
pnpm install --frozen-lockfile
pnpm dev          # http://localhost:3000
```

Build y servidor de producción:

```bash
pnpm build
pnpm start
```

## Scripts

| Script                               | Qué hace                                              |
| ------------------------------------ | ----------------------------------------------------- |
| `pnpm dev`                           | Servidor de desarrollo con Turbopack.                 |
| `pnpm build`                         | Build de producción.                                  |
| `pnpm start`                         | Sirve el build de producción.                         |
| `pnpm lint` / `pnpm lint:fix`        | ESLint 10 con flat config.                            |
| `pnpm format` / `pnpm format:check`  | Prettier.                                             |
| `pnpm typecheck`                     | `tsc --noEmit`.                                       |
| `pnpm test` / `pnpm test:watch`      | Vitest + Testing Library (jsdom).                     |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Playwright contra el build de producción.             |
| `pnpm verify`                        | `lint` + `typecheck` + `test` + `build` + `test:e2e`. |

`pnpm test:e2e` sirve `pnpm build` con `pnpm start` en el puerto `3210` (configurable con `PORT`) mediante `webServer` de Playwright.

## Arquitectura

```text
app/
  layout.tsx            # metadata, <head> con ThemeScript, StyleRegistry, AppThemeProvider, PageShell
  page.tsx              # Server Component -> <Showcase />
  streaming/page.tsx    # async Server Component + <Suspense> + hijo async lento
  not-found.tsx
  error.tsx             # "use client"
  icon.svg
components/
  style-registry.tsx    # "use client": cache de Emotion + flush incremental con useServerInsertedHTML
  theme/theme-toggle.tsx
  site/                 # page-shell, site-header, site-footer, skip-link, not-found-view
  ui/                   # Button/ButtonLink, Card, Badge, CodeBlock/InlineCode, Container, Section
  showcase/             # hero, foundations, styled, playground, motion, theming
  streaming/            # streaming-page-view, streaming-skeleton, slow-content, slow-panel
theme/
  tokens.ts             # spacing, radii, tipografía, breakpoints, sombras, transiciones, z-index
  palettes.ts           # paletas light/dark como CSS custom properties
  theme.ts              # tema tipado que referencia var(--color-*)
  emotion.d.ts          # augmentación de módulo de @emotion/react
  global-styles.tsx     # Global: reset, variables, :focus-visible, prefers-reduced-motion
  app-theme-provider.tsx
  theme-mode.ts         # lógica pura del modo (light/dark/system), storage y script pre-paint
  theme-mode-provider.tsx # estado cliente con useSyncExternalStore
  theme-script.tsx      # script inline que aplica data-theme antes del primer pintado
tests/
  unit/                 # Vitest + Testing Library
  e2e/                  # Playwright
```

### Registry SSR de Emotion

Emotion necesita un `EmotionCache` para generar class names y recolectar reglas. En App Router los componentes con estilos son Client Components, pero sus estilos se generan igualmente durante el render en servidor:

1. `StyleRegistry` (Client Component en la raíz) crea un `createCache({ key: 'emotion' })` y lo envuelve todo con `CacheProvider`.
2. Envuelve `cache.insert` para anotar cada regla nueva (`name`, `isGlobal`) en un buffer.
3. `useServerInsertedHTML` vacía el buffer y emite un `<style data-emotion="emotion ...">` (y `<style data-emotion="emotion-global ...">` para reglas globales) justo antes de que React escriba el HTML de esa parte del árbol.
4. El flush es incremental: cada llamada devuelve solo las reglas insertadas desde la anterior. Si un chunk de `<Suspense>` se resuelve más tarde, sus estilos se inyectan en el mismo chunk del stream sin repetir los anteriores.

El resultado es HTML con `<style data-emotion=...>` en la primera respuesta, sin CSS-in-JS calculándose en cliente y sin parpadeo.

### Frontera Server/Client

- Las páginas (`app/page.tsx`, `app/streaming/page.tsx`) son Server Components: pueden exportar `metadata`, hacer composición y datos.
- Cualquier componente que use `styled`, `css` prop, `Global`, `ThemeProvider` o `useTheme` es Client Component (`'use client'`). Emotion depende de contexto de React, que no existe en el árbol de Server Components.
- Los componentes puramente presentacionales sin Emotion (`components/icons.tsx`) siguen siendo Server Components.

### Tema claro/oscuro/sistema sin FOUC

- Las paletas se definen una sola vez en `theme/palettes.ts` y se emiten como custom properties dentro de un `Global` de Emotion: `:root`, `:root[data-theme='dark']` y `@media (prefers-color-scheme: dark)`.
- El objeto `theme` que recibe `ThemeProvider` solo contiene referencias `var(--color-*)`; cambiar `data-theme` en `<html>` repinta toda la app sin re-renderizar React.
- `ThemeScript` se inserta en `<head>` y, antes del primer pintado, lee `localStorage` (`with-emotion:theme-mode`), resuelve `system` con `matchMedia` y escribe `data-theme` y `color-scheme` en `<html>`. Con JavaScript desactivado, el CSS sigue mostrando el tema correcto gracias a `@media (prefers-color-scheme: dark)`.
- `ThemeModeProvider` expone `mode` y `setMode` mediante `useSyncExternalStore`, escucha cambios del sistema y de `storage` entre pestañas, y es seguro para hidratación.
- `ThemeToggle` es un `fieldset` con radios reales (Light / Dark / System), accesible con teclado y lector de pantalla.

### El showcase

- **css prop** (`#foundations`): estilos en objeto, en template literal y composición con arrays.
- **styled** (`#styled`): `Basic`, `Combined`, `Animated` (con el `bounce` original del repo), `styled(Basic)`, `as`, props transitorias `$prop` y `shouldForwardProp`.
- **Playground** (`#playground`): sliders de radio, padding y hue que actualizan un componente `styled` con props transitorias, con reset.
- **Keyframes y motion** (`#motion`): `keyframes` interpolado, animación hover y respeto a `prefers-reduced-motion`.
- **Theming y tokens** (`#theming`): paletas, escalas de spacing/radios/tipografía, ejemplo de `useTheme` y del `Global`.
- **Streaming** (`/streaming`): un Server Component asíncrono espera 1,2 s antes de renderizar un panel `styled`; el fallback es un skeleton también estilizado con Emotion.
- Extras: `not-found` y `error` estilizados, metadata con title template y Open Graph, skip link, landmarks y foco visible.

## Tests

### Unitarios (Vitest + Testing Library + jsdom)

- `tests/unit/setup.ts`: jest-dom, polyfill de `matchMedia` con listeners, limpieza de `localStorage` y del `<html>`.
- `tests/unit/ui.test.tsx`: primitivos (`Button`, `Badge`), props transitorias que no llegan al DOM y el playground (cambio de control y reset).
- `tests/unit/theme-toggle.test.tsx`: grupo accesible, cambio de modo, persistencia en `localStorage`, `data-theme` y teclado.
- `tests/unit/theme-mode.test.ts`: validación de modos, resolución de `system`, lectura/escritura, aplicación al documento y script pre-paint.

### E2E (Playwright, Chromium, build de producción)

- El HTML SSR de `/` y `/streaming` contiene `<style data-emotion=...>`.
- Con JavaScript desactivado la página pinta el tema y el layout correctos (claro y oscuro).
- Cero errores o warnings de consola y `pageerror` al cargar, cambiar tema, navegar y recargar.
- Tema: sigue `prefers-color-scheme`, persiste tras recargar y se maneja con teclado.
- Playground y navegación por anclas; 404 estilizado; sin scroll horizontal a 360, 768 y 1440 px.

## Decisiones y caveats

- **Emotion con Turbopack**: se usa `compiler.emotion: true` en `next.config.ts` y el `jsxImportSource` se deja en el valor por defecto de Next (`react`). El `jsxImportSource: "@emotion/react"` global en `tsconfig.json` hace que Next lo aplique también al árbol RSC y que `@emotion/react` se resuelva con la condición `react-server`, donde `createContext` no existe; el build falla con `TypeError: f.createContext is not a function`. Para que TypeScript conozca la `css` prop se usa `/// <reference types="@emotion/react/types/css-prop" />` en `theme/emotion.d.ts`. Si el bug dual-package de Turbopack con Emotion ([vercel/next.js#91411](https://github.com/vercel/next.js/issues/91411)) aparece, la salida es `next dev --webpack` / `next build --webpack`; los e2e de estilos e hidratación lo detectarían.
- **Sin `.babelrc` ni `@emotion/babel-plugin`**: el transform de Emotion lo hace SWC/Turbopack a través de `compiler.emotion`.
- **Sin `@emotion/css` ni `@emotion/server`**: se usa `@emotion/cache` + `@emotion/react` + `@emotion/styled` con el registry propio.
- **Sin `@emotion/eslint-plugin`**: solo declara compatibilidad con ESLint 6–8.
- **pnpm 12**: si alguna dependencia pide aprobar lifecycle scripts, se declara en `pnpm.onlyBuiltDependencies`; la instalación limpia se comprueba con `pnpm install --frozen-lockfile`.
- **Repositorio privado**: no hay deploy público ni botones de Deploy a Vercel.

## Criterios de aceptación

```bash
pnpm install --frozen-lockfile
pnpm format:check
pnpm verify   # lint + typecheck + test + build + test:e2e
```

## Enlaces

- [Emotion docs](https://emotion.sh/docs/introduction)
- [Next.js docs](https://nextjs.org/docs)
- [Repositorio](https://github.com/igormclven/with-emotion)

No afiliado a Emotion ni a Vercel.

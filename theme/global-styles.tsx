import { Global, css } from '@emotion/react'
import { darkPalette, lightPalette, type Palette } from './palettes'
import { tokens } from './tokens'

const toKebabCase = (value: string) =>
  value.replace(/[A-Z]/g, (character) => `-${character.toLowerCase()}`)

const paletteToCssVariables = (palette: Palette) =>
  Object.entries(palette)
    .map(([key, value]) => `--color-${toKebabCase(key)}: ${value};`)
    .join('\n')

export const globalStyles = css`
  :root {
    color-scheme: light;
    ${paletteToCssVariables(lightPalette)}
  }

  :root[data-theme='dark'] {
    color-scheme: dark;
    ${paletteToCssVariables(darkPalette)}
  }

  @media (prefers-color-scheme: dark) {
    :root:not([data-theme='light']) {
      color-scheme: dark;
      ${paletteToCssVariables(darkPalette)}
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    min-height: 100%;
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
  }

  body {
    min-height: 100%;
    margin: 0;
    background-color: var(--color-bg);
    color: var(--color-text);
    font-family: ${tokens.fonts.sans};
    font-size: 1rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    transition:
      background-color ${tokens.transitions.base},
      color ${tokens.transitions.base};
  }

  ::selection {
    background-color: var(--color-selection);
    color: var(--color-text);
  }

  :focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 3px;
  }

  a {
    color: inherit;
  }

  img,
  svg {
    display: block;
    max-width: 100%;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`

export function GlobalStyles() {
  return <Global styles={globalStyles} />
}

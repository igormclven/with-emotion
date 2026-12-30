export const lightPalette = {
  bg: '#faf6ef',
  surface: '#fffdf9',
  surfaceMuted: '#f2ebe0',
  inset: '#f4eee4',
  text: '#1c1917',
  textMuted: '#5b554d',
  textInverse: '#fafaf9',
  border: '#e5dcd0',
  borderStrong: '#c9bfb0',
  primary: '#4f46e5',
  primaryHover: '#4338ca',
  primarySoft: '#e7e5ff',
  onPrimary: '#ffffff',
  accent: '#c8452f',
  accentSoft: '#ffe4dc',
  onAccent: '#ffffff',
  focus: '#2563eb',
  shadow: 'rgba(64, 46, 24, 0.28)',
  selection: '#fcd9a8',
} as const

export const darkPalette = {
  bg: '#0e1016',
  surface: '#151823',
  surfaceMuted: '#1b1f2c',
  inset: '#10131c',
  text: '#f4f2ee',
  textMuted: '#a6a29a',
  textInverse: '#151823',
  border: '#282d3d',
  borderStrong: '#3a4157',
  primary: '#9aa8ff',
  primaryHover: '#b4bfff',
  primarySoft: '#232a4d',
  onPrimary: '#0e1016',
  accent: '#ff8f78',
  accentSoft: '#3a211d',
  onAccent: '#1b0f0c',
  focus: '#93c5fd',
  shadow: 'rgba(0, 0, 0, 0.6)',
  selection: '#4c3a26',
} as const

export type Palette = Record<keyof typeof lightPalette, string>

export const palettes: Record<'light' | 'dark', Palette> = {
  light: lightPalette,
  dark: darkPalette,
}

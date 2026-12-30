import { tokens } from './tokens'

export const colors = {
  bg: 'var(--color-bg)',
  surface: 'var(--color-surface)',
  surfaceMuted: 'var(--color-surface-muted)',
  inset: 'var(--color-inset)',
  text: 'var(--color-text)',
  textMuted: 'var(--color-text-muted)',
  textInverse: 'var(--color-text-inverse)',
  border: 'var(--color-border)',
  borderStrong: 'var(--color-border-strong)',
  primary: 'var(--color-primary)',
  primaryHover: 'var(--color-primary-hover)',
  primarySoft: 'var(--color-primary-soft)',
  onPrimary: 'var(--color-on-primary)',
  accent: 'var(--color-accent)',
  accentSoft: 'var(--color-accent-soft)',
  onAccent: 'var(--color-on-accent)',
  focus: 'var(--color-focus)',
  shadow: 'var(--color-shadow)',
  selection: 'var(--color-selection)',
} as const

export const theme = {
  ...tokens,
  colors,
  media: {
    sm: `@media (min-width: ${tokens.breakpoints.sm})`,
    md: `@media (min-width: ${tokens.breakpoints.md})`,
    lg: `@media (min-width: ${tokens.breakpoints.lg})`,
    xl: `@media (min-width: ${tokens.breakpoints.xl})`,
  },
} as const

export type AppTheme = typeof theme
export type AppColors = AppTheme['colors']

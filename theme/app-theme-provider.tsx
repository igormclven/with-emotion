'use client'

import { ThemeProvider } from '@emotion/react'
import type { ReactNode } from 'react'
import { theme } from './theme'
import { ThemeModeProvider } from './theme-mode-provider'

export function AppThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeModeProvider>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeModeProvider>
  )
}

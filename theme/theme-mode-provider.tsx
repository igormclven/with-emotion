'use client'

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import {
  applyThemeToDocument,
  getThemeModeServerSnapshot,
  getThemeModeSnapshot,
  setThemeMode,
  subscribeToThemeMode,
  type ThemeMode,
} from './theme-mode'

type ThemeModeContextValue = {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null)

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const mode = useSyncExternalStore(
    subscribeToThemeMode,
    getThemeModeSnapshot,
    getThemeModeServerSnapshot,
  )

  useEffect(() => {
    applyThemeToDocument(mode)
  }, [mode])

  const value = useMemo(() => ({ mode, setMode: setThemeMode }), [mode])

  return (
    <ThemeModeContext.Provider value={value}>
      {children}
    </ThemeModeContext.Provider>
  )
}

export function useThemeMode(): ThemeModeContextValue {
  const context = useContext(ThemeModeContext)

  if (!context) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider')
  }

  return context
}

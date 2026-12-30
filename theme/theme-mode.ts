export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark', 'system']
export const THEME_STORAGE_KEY = 'with-emotion:theme-mode'
export const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function resolveTheme(
  mode: ThemeMode,
  prefersDark: boolean,
): ResolvedTheme {
  if (mode === 'system') {
    return prefersDark ? 'dark' : 'light'
  }
  return mode
}

export function readStoredThemeMode(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'system'
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isThemeMode(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof window === 'undefined') {
    return
  }

  const prefersDark = window.matchMedia(DARK_MEDIA_QUERY).matches
  const resolved = resolveTheme(mode, prefersDark)
  const root = document.documentElement

  root.dataset.theme = resolved
  root.style.colorScheme = resolved
}

type ThemeModeListener = () => void
const listeners = new Set<ThemeModeListener>()

function emitThemeModeChange(): void {
  listeners.forEach((listener) => listener())
}

export function getThemeModeSnapshot(): ThemeMode {
  return readStoredThemeMode()
}

export function getThemeModeServerSnapshot(): ThemeMode {
  return 'system'
}

export function subscribeToThemeMode(listener: ThemeModeListener): () => void {
  listeners.add(listener)

  const media = window.matchMedia(DARK_MEDIA_QUERY)
  const handleMediaChange = () => {
    if (readStoredThemeMode() === 'system') {
      applyThemeToDocument('system')
    }
    emitThemeModeChange()
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === THEME_STORAGE_KEY) {
      applyThemeToDocument(readStoredThemeMode())
      emitThemeModeChange()
    }
  }

  media.addEventListener('change', handleMediaChange)
  window.addEventListener('storage', handleStorage)

  return () => {
    listeners.delete(listener)
    media.removeEventListener('change', handleMediaChange)
    window.removeEventListener('storage', handleStorage)
  }
}

export function setThemeMode(mode: ThemeMode): void {
  const nextMode = isThemeMode(mode) ? mode : 'system'

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextMode)
  } catch {
    // Storage can be unavailable (private mode, blocked cookies): the theme still applies for this visit.
  }

  applyThemeToDocument(nextMode)
  emitThemeModeChange()
}

/**
 * Runs in <head> before the first paint. It applies the resolved theme so the
 * CSS custom properties for the right palette are active before React hydrates.
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(
  THEME_STORAGE_KEY,
)};var s=localStorage.getItem(k);var m=s==='light'||s==='dark'||s==='system'?s:'system';var d=m==='dark'||(m==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var t=d?'dark':'light';var e=document.documentElement;e.dataset.theme=t;e.style.colorScheme=t;}catch(e){}})();`

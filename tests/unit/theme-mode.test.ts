import { describe, expect, it } from 'vitest'
import { setPrefersDark } from './setup'
import {
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  isThemeMode,
  readStoredThemeMode,
  resolveTheme,
  setThemeMode,
  themeInitScript,
} from '@/theme/theme-mode'

describe('theme-mode helpers', () => {
  it('validates theme modes', () => {
    expect(isThemeMode('light')).toBe(true)
    expect(isThemeMode('dark')).toBe(true)
    expect(isThemeMode('system')).toBe(true)
    expect(isThemeMode('sepia')).toBe(false)
    expect(isThemeMode(null)).toBe(false)
  })

  it('resolves system against the prefers-color-scheme value', () => {
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('dark', false)).toBe('dark')
    expect(resolveTheme('light', true)).toBe('light')
  })

  it('defaults to system when nothing is stored', () => {
    expect(readStoredThemeMode()).toBe('system')
  })

  it('reads a stored mode and ignores invalid values', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    expect(readStoredThemeMode()).toBe('dark')

    window.localStorage.setItem(THEME_STORAGE_KEY, 'nonsense')
    expect(readStoredThemeMode()).toBe('system')
  })

  it('writes data-theme and color-scheme on the document', () => {
    applyThemeToDocument('dark')

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')
  })

  it('follows prefers-color-scheme when the mode is system', () => {
    setPrefersDark(true)
    applyThemeToDocument('system')
    expect(document.documentElement.dataset.theme).toBe('dark')

    setPrefersDark(false)
    applyThemeToDocument('system')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('persists the selected mode and applies it', () => {
    setThemeMode('light')

    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('exposes an inline script that contains the storage key', () => {
    expect(themeInitScript).toContain(THEME_STORAGE_KEY)
    expect(themeInitScript).toContain('prefers-color-scheme')
  })
})

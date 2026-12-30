import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

type MediaQueryListener = (event: MediaQueryListEvent) => void

export const matchMediaListeners = new Set<MediaQueryListener>()

let prefersDark = false

export function setPrefersDark(value: boolean) {
  prefersDark = value
  const event = {
    matches: value,
    media: '(prefers-color-scheme: dark)',
  } as MediaQueryListEvent
  matchMediaListeners.forEach((listener) => listener(event))
}

const matchMediaMock = vi.fn((query: string): MediaQueryList => {
  const mql = {
    matches: query === '(prefers-color-scheme: dark)' ? prefersDark : false,
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: MediaQueryListener) => {
      matchMediaListeners.add(listener)
    },
    removeEventListener: (_type: string, listener: MediaQueryListener) => {
      matchMediaListeners.delete(listener)
    },
    addListener: (listener: MediaQueryListener) => {
      matchMediaListeners.add(listener)
    },
    removeListener: (listener: MediaQueryListener) => {
      matchMediaListeners.delete(listener)
    },
    dispatchEvent: () => false,
  }
  return mql as unknown as MediaQueryList
})

beforeEach(() => {
  prefersDark = false
  matchMediaListeners.clear()
  window.matchMedia = matchMediaMock as unknown as typeof window.matchMedia
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
  document.documentElement.removeAttribute('style')
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

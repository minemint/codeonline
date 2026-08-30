// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { applyTheme, loadString, loadTheme, saveString } from '../storage'

function installMemoryStorage() {
  const store = new Map<string, string>()
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  })
  return store
}

describe('storage', () => {
  beforeEach(() => {
    installMemoryStorage()
    document.documentElement.dataset.theme = 'dark'
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('round-trips values under the app prefix', () => {
    saveString('lang', 'python')
    expect(loadString('lang')).toBe('python')
    expect(localStorage.getItem('codeonline.lang')).toBe('python')
  })

  it('returns null for missing keys', () => {
    expect(loadString('nope')).toBeNull()
  })

  it('uses the saved theme when valid', () => {
    saveString('theme', 'light')
    expect(loadTheme()).toBe('light')
  })

  it('falls back to the system preference for unknown values', () => {
    saveString('theme', 'blue')
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }))
    expect(loadTheme()).toBe('light')
  })

  it('applyTheme persists and sets the document attribute', () => {
    applyTheme('light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('codeonline.theme')).toBe('light')
  })
})

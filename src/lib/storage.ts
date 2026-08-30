const PREFIX = 'codeonline'

function available(): boolean {
  try {
    return typeof window !== 'undefined' && !!window.localStorage
  } catch {
    return false
  }
}

export function loadString(key: string): string | null {
  if (!available()) return null
  try {
    return window.localStorage.getItem(`${PREFIX}.${key}`)
  } catch {
    return null
  }
}

export function saveString(key: string, value: string): void {
  if (!available()) return
  try {
    window.localStorage.setItem(`${PREFIX}.${key}`, value)
  } catch {
    // Storage full or blocked — persistence is best-effort.
  }
}

export function removeString(key: string): void {
  if (!available()) return
  try {
    window.localStorage.removeItem(`${PREFIX}.${key}`)
  } catch {
    /* ignore */
  }
}

export type Theme = 'dark' | 'light'

export function loadTheme(): Theme {
  const saved = loadString('theme')
  if (saved === 'dark' || saved === 'light') return saved
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme
  saveString('theme', theme)
}

export type Theme = 'system' | 'light' | 'dark'

const KEY = 'seamless:theme'
const THEMES: Theme[] = ['system', 'light', 'dark']

export function readTheme(): Theme {
  try {
    const v = localStorage.getItem(KEY)
    return THEMES.includes(v as Theme) ? (v as Theme) : 'system'
  } catch {
    return 'system'
  }
}

export function applyTheme(t: Theme): void {
  document.documentElement.dataset.theme = t
  try {
    localStorage.setItem(KEY, t)
  } catch {
    return
  }
}

export function nextTheme(t: Theme): Theme {
  return THEMES[(THEMES.indexOf(t) + 1) % THEMES.length]
}

import { Monitor, Moon, Sun } from 'lucide-react'
import { useState } from 'react'
import { applyTheme, nextTheme, readTheme, type Theme } from '../theme'

const ICONS: Record<Theme, typeof Sun> = { system: Monitor, light: Sun, dark: Moon }

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(readTheme)
  const Icon = ICONS[theme]
  return (
    <button
      className="btn btn--ghost btn--icon"
      data-testid="theme-toggle"
      aria-label={`Theme: ${theme}`}
      title={`Theme: ${theme}`}
      onClick={() => {
        const t = nextTheme(theme)
        applyTheme(t)
        setTheme(t)
      }}
    >
      <Icon size={18} strokeWidth={1.75} />
    </button>
  )
}

import { useEffect, useState } from 'react'

export interface ThemeColors {
  workspace: string
  accent: string
  line: string
  muted: string
}

function read(): ThemeColors {
  const s = getComputedStyle(document.documentElement)
  const v = (name: string, fallback: string) => s.getPropertyValue(name).trim() || fallback
  return {
    workspace: v('--canvas-bg', '#ededf0'),
    accent: v('--accent', '#16a34a'),
    line: v('--line', '#e4e4e7'),
    muted: v('--muted', '#52525b'),
  }
}

export function useThemeColors(): ThemeColors {
  const [colors, setColors] = useState(read)
  useEffect(() => {
    const update = () => setColors(read())
    const observer = new MutationObserver(update)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', update)
    return () => {
      observer.disconnect()
      media.removeEventListener('change', update)
    }
  }, [])
  return colors
}

import type { TextItem, TextStyle } from '../../model/types'
import { useEditor } from './editorContext'

export function useSelectedText(): TextItem | undefined {
  return useEditor((s) => {
    if (s.selectedIds.length !== 1) return undefined
    const it = s.doc.items.find((i) => i.id === s.selectedIds[0])
    return it?.kind === 'text' ? it : undefined
  })
}

let latestFont = 0

export async function loadLatestFont(style: Pick<TextStyle, 'fontFamily' | 'fontWeight' | 'italic'>): Promise<boolean> {
  const me = ++latestFont
  await loadFont(style)
  return me === latestFont
}

export async function loadFont(style: Pick<TextStyle, 'fontFamily' | 'fontWeight' | 'italic'>) {
  try {
    await document.fonts.load(`${style.italic ? 'italic ' : ''}${style.fontWeight} 64px "${style.fontFamily}"`)
  } catch {
    return
  }
}

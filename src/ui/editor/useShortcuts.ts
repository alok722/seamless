import { useEffect } from 'react'
import type { EditorStore } from '../../store/editorStore'
import { copy, cut, paste, selectAll, toggleLock } from './commands'
import { contentBounds } from './editorContext'
import type { ViewportStore } from './viewportStore'

const NON_TEXT_INPUTS = new Set(['range', 'color', 'checkbox', 'radio', 'button'])

function typing(target: EventTarget | null) {
  const el = target as HTMLElement | null
  if (!el) return false
  if (el instanceof HTMLInputElement) return !NON_TEXT_INPUTS.has(el.type)
  return el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable
}

function nativeControl(target: EventTarget | null) {
  return target instanceof HTMLInputElement && NON_TEXT_INPUTS.has(target.type)
}

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

export function useShortcuts(store: EditorStore, viewport: ViewportStore, enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (typing(e.target)) return
      const s = store.getState()
      const mod = e.metaKey || e.ctrlKey
      if (nativeControl(e.target) && !mod) return
      if (s.cropId) {
        if (e.key === 'Escape' || e.key === 'Enter') {
          e.preventDefault()
          s.setCropId(null)
          return
        }
        if (!mod || !['z', '0', '=', '+', '-'].includes(e.key.toLowerCase())) return
      }
      const key = e.key.toLowerCase()
      if (mod && key === 'z') {
        e.preventDefault()
        if (e.shiftKey) s.redo()
        else s.undo()
      } else if (mod && key === 'd') {
        e.preventDefault()
        s.duplicateSelected()
      } else if (mod && key === 'c') {
        e.preventDefault()
        copy(store)
      } else if (mod && key === 'x') {
        e.preventDefault()
        cut(store)
      } else if (mod && key === 'v') {
        e.preventDefault()
        paste(store)
      } else if (mod && key === 'g') {
        e.preventDefault()
        if (e.shiftKey) s.ungroup()
        else s.group()
      } else if (mod && key === 'l') {
        e.preventDefault()
        toggleLock(store)
      } else if (mod && key === 'a') {
        e.preventDefault()
        selectAll(store)
      } else if (mod && key === '0') {
        e.preventDefault()
        viewport.getState().fit(contentBounds(s.doc))
      } else if (mod && (key === '=' || key === '+')) {
        e.preventDefault()
        viewport.getState().zoomCenter(1.25)
      } else if (mod && key === '-') {
        e.preventDefault()
        viewport.getState().zoomCenter(0.8)
      } else if (!mod && (e.key === 'Delete' || e.key === 'Backspace')) {
        e.preventDefault()
        s.removeSelected()
      } else if (e.key === 'Escape') {
        s.select([])
      } else if (!mod && e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) {
        const only = s.selectedIds.length === 1 ? s.doc.items.find((i) => i.id === s.selectedIds[0]) : undefined
        if (only?.kind === 'photo' && only.photoId) {
          e.preventDefault()
          s.setCropId(only.id)
        }
      } else if (!mod && ARROWS[e.key] && s.selectedIds.length) {
        e.preventDefault()
        const step = e.shiftKey ? 10 : 1
        const [dx, dy] = ARROWS[e.key]
        s.nudge(dx * step, dy * step)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [store, viewport, enabled])
}

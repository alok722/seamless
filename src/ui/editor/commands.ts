import { canvasSize } from '../../model/formats'
import { isParked } from '../../model/geometry'
import type { ClipboardData, EditorStore } from '../../store/editorStore'

let clipboard: ClipboardData | null = null

export function hasClipboard(): boolean {
  return !!clipboard?.items.length
}

export function copy(store: EditorStore): void {
  const data = store.getState().copySelection()
  if (data.items.length) clipboard = data
}

export function cut(store: EditorStore): void {
  copy(store)
  store.getState().removeSelected()
}

export function paste(store: EditorStore, at?: { x: number; y: number }): void {
  if (!clipboard?.items.length) return
  store.getState().paste(clipboard, at)
  clipboard = store.getState().copySelection()
}

export function toggleLock(store: EditorStore): void {
  const s = store.getState()
  const sel = s.doc.items.filter((i) => s.selectedIds.includes(i.id))
  if (sel.length) s.setLocked(s.selectedIds, sel.some((i) => !i.locked))
}

export function selectAll(store: EditorStore): void {
  const s = store.getState()
  const w = canvasSize(s.doc).width
  s.select(s.doc.items.filter((i) => !i.locked && !i.hidden && !isParked(i, w)).map((i) => i.id))
}

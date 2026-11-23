import { canvasSize, SLIDE_WIDTH } from '../../model/formats'
import type { EditorStore } from '../../store/editorStore'
import type { ViewportStore } from './viewportStore'

export function slideCenterNearView(store: EditorStore, viewport: ViewportStore): { x: number; y: number } {
  const doc = store.getState().doc
  const vp = viewport.getState()
  const cx = (vp.width / 2 - vp.x) / vp.scale
  const slide = Math.min(doc.slides - 1, Math.max(0, Math.floor(cx / SLIDE_WIDTH)))
  return { x: slide * SLIDE_WIDTH + SLIDE_WIDTH / 2, y: canvasSize(doc).height / 2 }
}

const CASCADE = 48

export function freeSpot(store: EditorStore, x: number, y: number): { x: number; y: number } {
  const taken = store.getState().doc.items
  let k = 0
  while (k < 20 && taken.some((i) => Math.abs(i.x - (x + k * CASCADE)) < 1 && Math.abs(i.y - (y + k * CASCADE)) < 1)) k++
  return { x: x + k * CASCADE, y: y + k * CASCADE }
}

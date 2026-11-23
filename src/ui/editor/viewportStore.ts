import { createStore } from 'zustand/vanilla'
import type { Bounds } from '../../model/geometry'

export interface ViewportState {
  scale: number
  x: number
  y: number
  width: number
  height: number
  auto: boolean
  refitIfAuto(bounds: Bounds): void
  setContainer(width: number, height: number): void
  setPosition(x: number, y: number): void
  panBy(dx: number, dy: number): void
  zoomAt(factor: number, px: number, py: number): void
  zoomCenter(factor: number): void
  fit(bounds: Bounds): void
}

export const MIN_SCALE = 0.02
export const MAX_SCALE = 8
const MARGIN = 40

const clampScale = (s: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s))

export function createViewportStore() {
  return createStore<ViewportState>()((set, get) => ({
    scale: 1,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    auto: true,
    refitIfAuto: (b) => {
      if (get().auto) get().fit(b)
    },
    setContainer: (width, height) => set({ width, height }),
    setPosition: (x, y) => set({ x, y, auto: false }),
    panBy: (dx, dy) => set((s) => ({ x: s.x + dx, y: s.y + dy, auto: false })),
    zoomAt: (factor, px, py) => {
      const { scale, x, y } = get()
      const next = clampScale(scale * factor)
      const k = next / scale
      set({ scale: next, x: px - (px - x) * k, y: py - (py - y) * k, auto: false })
    },
    zoomCenter: (factor) => {
      const { width, height } = get()
      get().zoomAt(factor, width / 2, height / 2)
    },
    fit: (b) => {
      const { width, height } = get()
      const bw = Math.max(1, b.maxX - b.minX)
      const bh = Math.max(1, b.maxY - b.minY)
      const scale = clampScale(Math.min((width - 2 * MARGIN) / bw, (height - 2 * MARGIN) / bh))
      set({ scale, x: (width - bw * scale) / 2 - b.minX * scale, y: (height - bh * scale) / 2 - b.minY * scale, auto: true })
    },
  }))
}

export type ViewportStore = ReturnType<typeof createViewportStore>

import { avoidCuts, canvasOf, rng, seedOf, spacing, split, weighted } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

export const grid: TemplateFamily = {
  id: 'grid',
  name: 'Grid',
  variants: 6,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const { W, H } = canvasOf(p)
    const { gap, margin, cornerRadius } = spacing(variant)
    const mosaic = variant >= 3
    const r = rng(seedOf(p))
    const rows = Math.min(n, Math.max(1, Math.round(Math.sqrt((n * H) / W))))
    const counts = split(n, rows)
    const heights = weighted(H - 2 * margin, rows, gap, counts.map(() => (mosaic ? 0.6 + 0.8 * r() : 1)))
    const slots: SlotRect[] = []
    let y = margin
    counts.forEach((count, row) => {
      const widths = weighted(W - 2 * margin, count, gap, Array.from({ length: count }, () => (mosaic ? 0.6 + 0.8 * r() : 1)))
      const xs: number[] = []
      let x = margin
      for (const w of widths) {
        xs.push(x)
        x += w + gap
      }
      avoidCuts(xs, widths, gap, slides)
      widths.forEach((w, i) => slots.push({ x: xs[i], y, width: w, height: heights[row], rotation: 0 }))
      y += heights[row] + gap
    })
    return { slots, slotStyle: { cornerRadius, borderWidth: 0, borderColor: '#ffffff' }, background: null, decorations: [] }
  },
}

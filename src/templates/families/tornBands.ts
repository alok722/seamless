import type { Edge, ShapeItem } from '../../model/types'
import { avoidCuts, canvasOf, rng, seedOf, split, weighted } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

const PAPER = '#f4efe6'
const OVERHANG = 24

export const tornBands: TemplateFamily = {
  id: 'tornBands',
  name: 'Torn bands',
  variants: 6,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const { W, H } = canvasOf(p)
    const base = Math.max(2, Math.round(Math.sqrt((n * H) / W)))
    const rows = Math.min(n, base + (variant % 3))
    if (rows < 2) return null
    const r = rng(seedOf(p))
    const gap = variant < 3 ? 0 : 16
    const heights = weighted(H, rows, 0, Array.from({ length: rows }, () => 0.8 + 0.4 * r()))
    const slots: SlotRect[] = []
    const decorations: ShapeItem[] = []
    let y = 0
    split(n, rows).forEach((count, row) => {
      const widths = weighted(W, count, gap, Array.from({ length: count }, () => 0.8 + 0.4 * r()))
      const xs: number[] = []
      let x = 0
      for (const w of widths) {
        xs.push(x)
        x += w + gap
      }
      avoidCuts(xs, widths, gap, slides)
      const edges: Edge[] = [...(row > 0 ? (['top'] as const) : []), ...(row < rows - 1 ? (['bottom'] as const) : [])]
      widths.forEach((w, i) =>
        slots.push({ x: xs[i], y, width: w, height: heights[row], rotation: 0, style: { mask: { kind: 'torn', seed: Math.floor(r() * 1e6), edges } } }),
      )
      y += heights[row]
      if (row === rows - 1) return
      const h = Math.min(60 + 30 * r(), 0.35 * Math.min(heights[row], heights[row + 1]))
      const tilt = Math.min(1.5, (Math.atan((h / 2 - 12) / (W / 2 + OVERHANG)) * 180) / Math.PI)
      decorations.push({
        id: `torn-strip-${row}`,
        kind: 'shape',
        shape: 'torn-strip',
        x: -OVERHANG,
        y: y - h / 2,
        width: W + 2 * OVERHANG,
        height: h,
        rotation: (r() * 2 - 1) * tilt,
        opacity: 1,
        origin: 'template',
        fill: PAPER,
        seed: Math.floor(r() * 1e6),
      })
    })
    return {
      slots,
      slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' },
      background: { kind: 'solid', color: PAPER },
      decorations,
    }
  },
}

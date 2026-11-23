import { avoidCuts, canvasOf, rng, seedOf, spacing, split, weighted } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

export const panorama: TemplateFamily = {
  id: 'panorama',
  name: 'Panorama',
  variants: 6,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    if (n / slides > 4) return null
    const { W, H } = canvasOf(p)
    const { gap, margin, cornerRadius } = spacing(variant)
    const r = rng(seedOf(p))
    const rows = n / slides <= 2 || n < 2 ? 1 : 2
    const counts = split(n, rows)
    const inset = rows === 1 && variant % 2 === 1 ? r() * 0.12 * H : 0
    const rowH = (H - 2 * margin - 2 * inset - (rows - 1) * gap) / rows
    const slots: SlotRect[] = []
    counts.forEach((count, row) => {
      const widths = weighted(W - 2 * margin, count, gap, Array.from({ length: count }, () => 0.7 + 0.6 * r()))
      const xs: number[] = []
      let x = margin
      for (const w of widths) {
        xs.push(x)
        x += w + gap
      }
      avoidCuts(xs, widths, gap, slides)
      const y = margin + inset + row * (rowH + gap)
      widths.forEach((w, i) => slots.push({ x: xs[i], y, width: w, height: rowH, rotation: 0 }))
    })
    return { slots, slotStyle: { cornerRadius, borderWidth: 0, borderColor: '#ffffff' }, background: null, decorations: [] }
  },
}

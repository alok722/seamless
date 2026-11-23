import { avoidCuts, canvasOf, spacing } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

export const staggered: TemplateFamily = {
  id: 'staggered',
  name: 'Staggered',
  variants: 6,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    if (n / slides > 3) return null
    const { W, H } = canvasOf(p)
    const { gap, margin, cornerRadius } = spacing(variant)
    const w = (W - 2 * margin - (n - 1) * gap) / n
    const [short, tall] = variant >= 3 ? [0.6, 0.8] : [0.72, 0.86]
    const widths = Array.from({ length: n }, () => w)
    const xs = widths.map((_, i) => margin + i * (w + gap))
    avoidCuts(xs, widths, gap, slides, 'snap')
    const slots: SlotRect[] = xs.map((x, i) => {
      const up = (i + variant) % 2 === 0
      const h = (up ? tall : short) * (H - 2 * margin)
      return { x, y: up ? margin : H - margin - h, width: widths[i], height: h, rotation: 0 }
    })
    return { slots, slotStyle: { cornerRadius, borderWidth: 0, borderColor: '#ffffff' }, background: null, decorations: [] }
  },
}

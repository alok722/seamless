import { avoidCuts, canvasOf, spacing } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

export const film: TemplateFamily = {
  id: 'film',
  name: 'Film strip',
  variants: 6,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    if (n / slides > 4) return null
    const { W, H } = canvasOf(p)
    const s = spacing(variant)
    const gap = Math.max(24, s.gap)
    const margin = Math.max(24, s.margin)
    const w = (W - 2 * margin - (n - 1) * gap) / n
    const widths = Array.from({ length: n }, () => w)
    const xs = widths.map((_, i) => margin + i * (w + gap))
    avoidCuts(xs, widths, gap, slides, 'snap')
    const h = Math.min((variant % 2 === 0 ? 0.74 : 0.62) * H, 2 * Math.min(...widths))
    const y = (H - h) / 2
    const slots: SlotRect[] = xs.map((x, i) => ({ x, y, width: widths[i], height: h, rotation: 0 }))
    return {
      slots,
      slotStyle: { cornerRadius: s.cornerRadius ? 6 : 0, borderWidth: 0, borderColor: '#ffffff' },
      background: { kind: 'solid', color: '#111111' },
      decorations: [],
    }
  },
}

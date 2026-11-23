import { SLIDE_WIDTH } from '../../model/formats'
import { avoidCuts, canvasOf, spacing, weighted } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

export const hero: TemplateFamily = {
  id: 'hero',
  name: 'Hero',
  variants: 6,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    if (n < slides || n / slides > 4) return null
    const { W, H } = canvasOf(p)
    const { gap, margin, cornerRadius } = spacing(variant)
    const heroes = slides
    const rest = n - heroes
    const heroW = Math.min(820, SLIDE_WIDTH - 2 * margin)
    const heroH = rest === 0 ? H - 2 * margin : 0.64 * H
    const bandH = H - 2 * margin - heroH - gap
    if (rest > 0 && bandH < 60) return null
    const heroTop = variant % 2 === 0
    const heroY = rest === 0 ? margin : heroTop ? margin : H - margin - heroH
    const bandY = heroTop ? margin + heroH + gap : margin
    const slots: SlotRect[] = []
    for (let slide = 0; slide < heroes; slide++) slots.push({ x: slide * SLIDE_WIDTH + (SLIDE_WIDTH - heroW) / 2, y: heroY, width: heroW, height: heroH, rotation: 0 })
    if (rest > 0) {
      const bandGap = Math.max(gap, 12)
      const widths = weighted(W - 2 * margin, rest, bandGap, Array.from({ length: rest }, () => 1))
      const xs = widths.map((w, i) => margin + i * (w + bandGap))
      avoidCuts(xs, widths, bandGap, slides)
      widths.forEach((w, i) => slots.push({ x: xs[i], y: bandY, width: w, height: bandH, rotation: 0 }))
    }
    return { slots, slotStyle: { cornerRadius, borderWidth: 0, borderColor: '#ffffff' }, background: null, decorations: [] }
  },
}

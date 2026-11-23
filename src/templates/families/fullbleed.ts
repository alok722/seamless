import { SLIDE_WIDTH } from '../../model/formats'
import { canvasOf, rng, seedOf } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

const PAD = 36

export const fullbleed: TemplateFamily = {
  id: 'fullbleed',
  name: 'Full-bleed panorama',
  variants: 6,
  overlay: true,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const insets = n - 1
    if (insets > 2 * slides) return null
    const { W, H } = canvasOf(p)
    const r = rng(seedOf(p))
    const slots: SlotRect[] = [{ x: 0, y: 0, width: W, height: H, rotation: 0, style: { borderWidth: 0, cornerRadius: 0 } }]
    const perSlide = Array.from({ length: slides }, () => 0)
    for (let j = 0; j < insets; j++) perSlide[Math.min(slides - 1, Math.floor(((j + 0.5 * (variant % 2)) * slides) / insets))]++
    let placed = 0
    perSlide.forEach((count, slide) => {
      for (let k = 0; k < count; k++) {
        const lane = SLIDE_WIDTH / count
        const wMax = Math.min(lane - 2 * PAD, ((H - 2 * PAD) * 0.85) / 1.25)
        const w = Math.max(60, Math.min(wMax, 380 + r() * 140))
        const h = w * 1.25
        const cx = slide * SLIDE_WIDTH + lane * (k + 0.5) + (r() * 2 - 1) * Math.max(0, lane / 2 - w / 2 - PAD) * 0.5
        const band = Math.max(0, H - 2 * PAD - h)
        const cy = PAD + h / 2 + band * (variant >= 3 ? 0.5 : (placed % 2 === 0 ? 0.3 : 0.7) + (r() * 2 - 1) * 0.1)
        slots.push({ x: cx - w / 2, y: Math.max(PAD, Math.min(H - PAD - h, cy - h / 2)), width: w, height: h, rotation: 0 })
        placed++
      }
    })
    return {
      slots,
      slotStyle: { cornerRadius: variant % 3 === 2 ? 20 : 0, borderWidth: 16, borderColor: '#ffffff' },
      background: null,
      decorations: [],
    }
  },
}

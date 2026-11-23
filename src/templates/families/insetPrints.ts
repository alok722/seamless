import { SLIDE_WIDTH } from '../../model/formats'
import { canvasOf, rng, seedOf } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

const PAD = 40
const GAP = 48
const HALF = SLIDE_WIDTH / 2
const SHADOW = { color: 'rgba(0,0,0,0.25)', blur: 24, offsetY: 10 }

function pick(k: number, anchors: number, frac: number): number[] {
  const spread = anchors / k
  return Array.from({ length: k }, (_, j) => Math.floor(j * spread + frac * spread))
}

export const insetPrints: TemplateFamily = {
  id: 'insetPrints',
  name: 'Inset prints',
  variants: 6,
  overlay: true,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const prints = n - 1
    const anchors = 2 * slides - 1
    if (prints < 1 || prints > 2 * anchors) return null
    const { H } = canvasOf(p)
    const r = rng(seedOf(p))
    const rows = prints > anchors || (variant % 3 === 2 && prints > 1) ? 2 : 1
    const top = Math.ceil(prints / rows)
    const lanes = rows === 1 ? [pick(top, anchors, 0.5)] : [pick(top, anchors, 0.5), pick(prints - top, anchors, variant % 2 === 0 ? 0.2 : 0.8)]
    const spacing = Math.min(...lanes.map((idx) => Math.min(2, ...idx.slice(1).map((v, j) => v - idx[j])))) * HALF
    const rowSpace = rows === 1 ? H - 2 * PAD : (H - 3 * PAD) / 2
    const w = Math.min(rowSpace, H * (variant % 2 === 0 ? 0.36 : 0.44)) * 0.8
    const width = Math.min(w, spacing - GAP, SLIDE_WIDTH - 2 * PAD)
    const height = width / 0.8
    if (width < 120) return null
    const span = variant >= 3 ? Math.min(slides, 1 + (variant % 2)) : slides
    const slots: SlotRect[] = [{ x: 0, y: 0, width: span * SLIDE_WIDTH, height: H, rotation: 0, style: { borderWidth: 0, cornerRadius: 0, frame: 'none', shadow: null } }]
    lanes.forEach((idx, row) => {
      const lo = PAD + row * (rowSpace + PAD)
      const centre = rows === 1 ? H * (variant < 3 ? 0.5 : 0.6) : lo + rowSpace / 2
      idx.forEach((a, j) => {
        const stagger = rows === 1 && variant % 2 === 1 ? (j % 2 === 0 ? -0.06 : 0.06) * H : 0
        const cy = centre + stagger + (r() * 2 - 1) * 0.02 * H
        const y = Math.max(lo, Math.min(lo + rowSpace - height, cy - height / 2))
        slots.push({ x: (a + 1) * HALF - width / 2, y, width, height, rotation: 0 })
      })
    })
    return {
      slots,
      slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff', frame: variant % 2 === 0 ? 'print' : 'keyline', shadow: SHADOW },
      background: span === slides ? null : { kind: 'solid', color: variant === 4 ? '#111111' : '#f4efe6' },
      decorations: [],
    }
  },
}

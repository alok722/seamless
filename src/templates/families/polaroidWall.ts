import { SLIDE_WIDTH } from '../../model/formats'
import type { ShapeItem } from '../../model/types'
import { canvasOf, rng, seedOf } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

const SLIVER = 40
const ASPECT = 0.84
const MAX_TILT = 7
const BACKGROUNDS = ['#f4efe6', '#ece3d3', '#f1ece4']
const TAPE = 'rgba(232,217,181,0.85)'
const SHADOW = { color: 'rgba(0,0,0,0.22)', blur: 18, offsetY: 8 }

export const polaroidWall: TemplateFamily = {
  id: 'polaroidWall',
  name: 'Polaroid wall',
  variants: 6,
  overlay: true,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const { W, H } = canvasOf(p)
    const r = rng(seedOf(p) + 104729)
    const cols = Math.min(n, Math.max(1, Math.round(Math.sqrt((n * W) / (ASPECT * H))) + (variant >= 3 ? 1 : 0)))
    const rows = Math.ceil(n / cols)
    const cellW = W / cols
    const cellH = H / rows
    const scale = variant % 2 === 0 ? 0.7 : 0.62
    const h = Math.min(cellH * scale, (cellW * scale) / ASPECT)
    const w = h * ASPECT
    if (w < 60) return null
    const slots: SlotRect[] = []
    const decorations: ShapeItem[] = []
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / cols)
      const inRow = row === rows - 1 ? n - row * cols : cols
      const col = i % cols
      const rotation = (r() * 2 - 1) * MAX_TILT
      const rad = (rotation * Math.PI) / 180
      const hw = (w * Math.abs(Math.cos(rad)) + h * Math.abs(Math.sin(rad))) / 2
      const hh = (w * Math.abs(Math.sin(rad)) + h * Math.abs(Math.cos(rad))) / 2
      const jx = (r() * 2 - 1) * Math.max(0, cellW / 2 - hw) * 0.5
      const jy = (r() * 2 - 1) * Math.max(0, cellH / 2 - hh) * 0.5
      let cx = Math.min(W - hw, Math.max(hw, (W - inRow * cellW) / 2 + (col + 0.5) * cellW + jx))
      for (let k = 1; k < slides; k++) {
        const left = k * SLIDE_WIDTH - (cx - hw)
        const right = cx + hw - k * SLIDE_WIDTH
        if (left <= 0 || right <= 0 || Math.min(left, right) >= SLIVER) continue
        cx = 2 * hw > SLIDE_WIDTH - 2 * SLIVER ? k * SLIDE_WIDTH : cx + (left < right ? left + 8 : -(right + 8))
      }
      const cy = Math.min(H - hh, Math.max(Math.min(hh + 18, H - hh), (row + 0.5) * cellH + jy))
      slots.push({ x: cx - w / 2, y: cy - h / 2, width: w, height: h, rotation })
      const tw = Math.min(150, w * 0.45)
      const th = (tw * 44) / 150
      const tx = cx + (h / 2) * Math.sin(rad)
      const ty = cy - (h / 2) * Math.cos(rad)
      decorations.push({
        id: `tape-${i}`,
        kind: 'shape',
        shape: 'tape',
        x: tx - tw / 2,
        y: ty - th / 2,
        width: tw,
        height: th,
        rotation: rotation + (r() * 2 - 1) * 6,
        opacity: 1,
        origin: 'template',
        fill: TAPE,
        seed: Math.floor(r() * 1e6),
      })
    }
    return {
      slots,
      slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff', frame: 'polaroid', shadow: SHADOW },
      background: { kind: 'solid', color: BACKGROUNDS[variant % BACKGROUNDS.length] },
      decorations,
    }
  },
}

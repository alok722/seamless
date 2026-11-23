import { SLIDE_WIDTH } from '../../model/formats'
import { canvasOf, rng, seedOf } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

const SLIVER = 40
const BACKGROUNDS = ['#f5f0e8', '#efe9df', '#e9eef2']

export const scattered: TemplateFamily = {
  id: 'scattered',
  name: 'Scattered prints',
  variants: 6,
  overlay: true,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const { W, H } = canvasOf(p)
    const r = rng(seedOf(p))
    const cols = Math.max(1, Math.ceil(Math.sqrt((n * W) / H)))
    const rows = Math.ceil(n / cols)
    const cellW = W / cols
    const cellH = H / rows
    const scale = variant % 2 === 0 ? 0.74 : 0.66
    const h = Math.min(cellH * scale, (cellW * scale) / 0.8)
    const w = h * 0.8
    const maxTilt = variant >= 3 ? 10 : 6
    const slots: SlotRect[] = []
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / cols)
      const inRow = row === rows - 1 ? n - row * cols : cols
      const col = i % cols
      const rowOffset = (W - inRow * cellW) / 2
      const rotation = (r() * 2 - 1) * maxTilt
      const rad = (rotation * Math.PI) / 180
      const hw = (w * Math.abs(Math.cos(rad)) + h * Math.abs(Math.sin(rad))) / 2
      const hh = (w * Math.abs(Math.sin(rad)) + h * Math.abs(Math.cos(rad))) / 2
      const jx = (r() * 2 - 1) * Math.max(0, cellW / 2 - hw) * 0.6
      const jy = (r() * 2 - 1) * Math.max(0, cellH / 2 - hh) * 0.6
      let cx = Math.min(W - hw, Math.max(hw, rowOffset + (col + 0.5) * cellW + jx))
      for (let k = 1; k < slides; k++) {
        const left = k * SLIDE_WIDTH - (cx - hw)
        const right = cx + hw - k * SLIDE_WIDTH
        if (left <= 0 || right <= 0 || Math.min(left, right) >= SLIVER) continue
        cx = 2 * hw > SLIDE_WIDTH - 2 * SLIVER ? k * SLIDE_WIDTH : cx + (left < right ? left + 8 : -(right + 8))
      }
      const cy = Math.min(H - hh, Math.max(hh, (row + 0.5) * cellH + jy))
      slots.push({ x: cx - w / 2, y: cy - h / 2, width: w, height: h, rotation })
    }
    return {
      slots,
      slotStyle: { cornerRadius: 0, borderWidth: Math.round(Math.min(24, w * 0.06)), borderColor: '#ffffff' },
      background: { kind: 'solid', color: BACKGROUNDS[variant % BACKGROUNDS.length] },
      decorations: [],
    }
  },
}

import { SLIDE_WIDTH } from '../../model/formats'
import { avoidCuts, canvasOf, rng, seedOf, split, weighted } from '../random'
import type { SlotRect, TemplateFamily } from '../types'

const KNOT = SLIDE_WIDTH / 4
const GAPS = [0, 12, 24]
const MIN_BAND = 80
const EPS = 0.1

interface Seam {
  y: number[]
  m: number[]
}

type Piece = [number, number, number, number, number, number]

function unit(v: number): string {
  const i = Math.round(Math.min(1, Math.max(0, v)) * 1e6)
  return i === 1e6 ? '1' : `0.${String(1e6 + i).slice(1)}`
}

function blossom(c: number[], a: number, b: number, d: number): number {
  const l0 = c[0] + (c[1] - c[0]) * a
  const l1 = c[1] + (c[2] - c[1]) * a
  const l2 = c[2] + (c[3] - c[2]) * a
  const m0 = l0 + (l1 - l0) * b
  const m1 = l1 + (l2 - l1) * b
  return m0 + (m1 - m0) * d
}

function pieces(s: Seam, shift: number, x0: number, x1: number): Piece[] {
  const out: Piece[] = []
  for (let j = Math.floor(x0 / KNOT); j * KNOT < x1; j++) {
    const xa = Math.max(x0, j * KNOT)
    const xb = Math.min(x1, (j + 1) * KNOT)
    if (xb - xa < 1e-6) continue
    const c = [s.y[j] + shift, s.y[j] + s.m[j] + shift, s.y[j + 1] - s.m[j + 1] + shift, s.y[j + 1] + shift]
    const ta = (xa - j * KNOT) / KNOT
    const tb = (xb - j * KNOT) / KNOT
    out.push([xa, xb, blossom(c, ta, ta, ta), blossom(c, ta, ta, tb), blossom(c, ta, tb, tb), blossom(c, tb, tb, tb)])
  }
  return out
}

export const curves: TemplateFamily = {
  id: 'curves',
  name: 'Curves',
  variants: 6,
  overlay: true,
  generate(p) {
    const { photoCount: n, slides, variant } = p
    const bands = Math.min(n, variant < 3 ? 2 : 3)
    if (bands < 2) return null
    const { W, H } = canvasOf(p)
    const gap = GAPS[variant % 3]
    const amp = Math.min(0.1 * H, (H / bands - gap - MIN_BAND) / 2)
    if (amp <= 0) return null
    const r = rng(seedOf(p))
    const knots = Array.from({ length: W / KNOT + 1 }, (_, j) => j * KNOT)
    const seams: Seam[] = Array.from({ length: bands - 1 }, (_, i) => {
      const a = amp * (0.55 + 0.25 * r())
      const waves = [a, amp - a].map((w) => ({ w, k: (2 * Math.PI) / (SLIDE_WIDTH * (1 + 2 * r())), phase: r() * 2 * Math.PI }))
      const base = (H * (i + 1)) / bands
      return {
        y: knots.map((x) => waves.reduce((y, s) => y + s.w * Math.sin(s.k * x + s.phase), base)),
        m: knots.map((x) => (waves.reduce((m, s) => m + s.w * s.k * Math.cos(s.k * x + s.phase), 0) * KNOT) / 3),
      }
    })
    const half = Math.max(gap / 2, EPS)
    const slots: SlotRect[] = []
    split(n, bands).forEach((count, b) => {
      const widths = weighted(W, count, gap, Array.from({ length: count }, () => 0.75 + 0.5 * r()))
      const lefts: number[] = []
      let x = 0
      for (const w of widths) {
        lefts.push(x)
        x += w + gap
      }
      avoidCuts(lefts, widths, gap, slides)
      lefts.forEach((x0, i) => {
        const x1 = Math.min(W, x0 + widths[i])
        const top = b === 0 ? null : pieces(seams[b - 1], half, x0, x1)
        const bottom = b === bands - 1 ? null : pieces(seams[b], -half, x0, x1)
        const y0 = top ? Math.min(...top.flatMap((q) => q.slice(2))) : 0
        const y1 = bottom ? Math.max(...bottom.flatMap((q) => q.slice(2))) : H
        const w = x1 - x0
        const h = y1 - y0
        const u = (v: number) => unit((v - x0) / w)
        const v = (y: number) => unit((y - y0) / h)
        const third = (q: Piece, t: number) => u(q[0] + ((q[1] - q[0]) * t) / 3)
        let d = top ? `M 0 ${v(top[0][2])}` : 'M 0 0 L 1 0'
        for (const q of top ?? []) d += ` C ${third(q, 1)} ${v(q[3])} ${third(q, 2)} ${v(q[4])} ${u(q[1])} ${v(q[5])}`
        if (bottom) {
          d += ` L 1 ${v(bottom[bottom.length - 1][5])}`
          for (let k = bottom.length - 1; k >= 0; k--) {
            const q = bottom[k]
            d += ` C ${third(q, 2)} ${v(q[4])} ${third(q, 1)} ${v(q[3])} ${u(q[0])} ${v(q[2])}`
          }
        } else d += ' L 1 1 L 0 1'
        slots.push({ x: x0, y: y0, width: w, height: h, rotation: 0, style: { mask: { kind: 'path', d: `${d} Z` } } })
      })
    })
    return {
      slots,
      slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' },
      background: { kind: 'solid', color: variant % 2 === 0 ? '#ffffff' : '#111111' },
      decorations: [],
    }
  },
}

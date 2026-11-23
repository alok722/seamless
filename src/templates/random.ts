import { FORMATS, SLIDE_WIDTH } from '../model/formats'
import type { GenParams } from './types'

export function rng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function seedOf(p: GenParams): number {
  return p.variant * 7919 + p.photoCount * 31 + p.slides
}

export function canvasOf(p: GenParams) {
  return { W: p.slides * SLIDE_WIDTH, H: FORMATS[p.format].height }
}

const GAPS = [0, 16, 32]

export function spacing(variant: number) {
  const gap = GAPS[variant % 3]
  const margin = Math.floor(variant / 3) % 2 === 1 ? 48 : 0
  const cornerRadius = gap > 0 && variant % 2 === 1 ? 24 : 0
  return { gap, margin, cornerRadius }
}

export function split(n: number, parts: number): number[] {
  const base = Math.floor(n / parts)
  const extra = n % parts
  return Array.from({ length: parts }, (_, i) => base + (i < extra ? 1 : 0))
}

export function weighted(total: number, count: number, gap: number, weights: number[]): number[] {
  const avail = total - gap * (count - 1)
  const sum = weights.reduce((a, b) => a + b, 0)
  return weights.map((w) => (avail * w) / sum)
}

const CROSS_CLEARANCE = 80
const SLIVER = 40
const MIN_WIDTH = 120

export function avoidCuts(xs: number[], widths: number[], gap: number, slides: number, mode: 'cross' | 'snap' = 'cross') {
  for (let i = 0; i < widths.length - 1; i++) {
    for (let k = 1; k < slides; k++) {
      const cut = k * SLIDE_WIDTH
      const d = xs[i] + widths[i] + gap / 2 - cut
      const near = mode === 'cross' ? CROSS_CLEARANCE : SLIVER + gap / 2
      if (Math.abs(d) >= near || (mode === 'snap' && Math.abs(d) < 0.5)) continue
      const fits = (shift: number) => widths[i] + shift >= MIN_WIDTH && widths[i + 1] - shift >= MIN_WIDTH
      const push = d > 0 ? CROSS_CLEARANCE - d : -(CROSS_CLEARANCE + d)
      const shift = mode === 'cross' && fits(push) ? push : fits(-d) ? -d : 0
      widths[i] += shift
      widths[i + 1] -= shift
      xs[i + 1] += shift
    }
  }
}

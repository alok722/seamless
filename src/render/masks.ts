import type { Edge, FrameStyle, Mask } from '../model/types'
import { rng } from '../templates/random'

const HEART = 'M0.5 0.27 C0.5 0.12 0.33 0 0.2 0.03 C0.05 0.08 0 0.3 0.08 0.47 C0.2 0.68 0.42 0.82 0.5 0.97 C0.58 0.82 0.8 0.68 0.92 0.47 C1 0.3 0.95 0.08 0.8 0.03 C0.67 0 0.5 0.12 0.5 0.27 Z'
const ALL_EDGES: Edge[] = ['top', 'right', 'bottom', 'left']

export function hashString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

function unitPath(d: string, w: number, h: number): Path2D {
  const p = new Path2D()
  p.addPath(new Path2D(d), new DOMMatrix().scale(w, h))
  return p
}

function blob(seed: number, w: number, h: number): Path2D {
  const r = rng(seed)
  const n = 9
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2
    const k = 0.82 + r() * 0.18
    return [w / 2 + Math.cos(a) * (w / 2) * k, h / 2 + Math.sin(a) * (h / 2) * k]
  })
  const p = new Path2D()
  const at = (i: number) => pts[(i + n) % n]
  p.moveTo(at(0)[0], at(0)[1])
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    p.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1])
  }
  p.closePath()
  return p
}

export function tornPoints(seed: number, w: number, h: number, edges: Edge[]): [number, number][] {
  const r = rng(seed)
  const s = Math.max(0.4, Math.min(2, Math.min(w, h) / 600))
  const amp = 10 * s
  const step = 16 * s
  const pts: [number, number][] = []
  const run = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number, torn: boolean) => {
    const len = Math.hypot(x1 - x0, y1 - y0)
    pts.push([x0, y0])
    if (!torn) return
    for (let t = step * (0.5 + r()); t < len - step * 0.3; t += step * (0.5 + r())) {
      const d = amp * r()
      pts.push([x0 + ((x1 - x0) * t) / len + nx * d, y0 + ((y1 - y0) * t) / len + ny * d])
    }
  }
  run(0, 0, w, 0, 0, 1, edges.includes('top'))
  run(w, 0, w, h, -1, 0, edges.includes('right'))
  run(w, h, 0, h, 0, -1, edges.includes('bottom'))
  run(0, h, 0, 0, 1, 0, edges.includes('left'))
  return pts
}

function polygon(pts: [number, number][]): Path2D {
  const p = new Path2D()
  pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)))
  p.closePath()
  return p
}

export function maskPath(mask: Mask, w: number, h: number, radius = 0): Path2D {
  const p = new Path2D()
  switch (mask.kind) {
    case 'rect': {
      const rr = Math.max(0, Math.min(radius, w / 2, h / 2))
      if (rr > 0) p.roundRect(0, 0, w, h, rr)
      else p.rect(0, 0, w, h)
      return p
    }
    case 'ellipse':
      p.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2)
      return p
    case 'arch': {
      const ry = Math.min(w / 2, h)
      p.moveTo(0, h)
      p.lineTo(0, ry)
      p.ellipse(w / 2, ry, w / 2, ry, 0, Math.PI, Math.PI * 2)
      p.lineTo(w, h)
      p.closePath()
      return p
    }
    case 'heart':
      return unitPath(HEART, w, h)
    case 'blob':
      return blob(mask.seed, w, h)
    case 'torn':
      return polygon(tornPoints(mask.seed, w, h, mask.edges))
    case 'path':
      return unitPath(mask.d, w, h)
  }
}

export function roughEdge(seed: number, w: number, h: number): Path2D {
  return polygon(tornPoints(seed, w, h, ALL_EDGES))
}

export interface Insets {
  l: number
  t: number
  r: number
  b: number
}

export function photoBox(item: { frame: FrameStyle; width: number; height: number }): { x: number; y: number; width: number; height: number } {
  const ins = frameInsets(item.frame, item.width, item.height)
  return { x: ins.l, y: ins.t, width: Math.max(1, item.width - ins.l - ins.r), height: Math.max(1, item.height - ins.t - ins.b) }
}

export function frameInsets(frame: FrameStyle, w: number, h: number): Insets {
  const m = Math.min(w, h)
  switch (frame) {
    case 'print':
    case 'keyline': {
      const p = 0.05 * m
      return { l: p, t: p, r: p, b: p }
    }
    case 'polaroid': {
      const s = 0.055 * w
      return { l: s, t: s, r: s, b: Math.min(0.2 * w, 0.3 * h) }
    }
    case 'film': {
      const p = 0.06 * m
      return { l: p, t: p, r: p, b: p + 0.04 * m }
    }
    case 'filmstrip':
      return h >= w ? { l: 0.14 * w, r: 0.14 * w, t: 0.03 * h, b: 0.03 * h } : { l: 0.03 * w, r: 0.03 * w, t: 0.14 * h, b: 0.14 * h }
    case 'negative':
      return h > w ? { l: 0.16 * w, r: 0.16 * w, t: 0.045 * h, b: 0.045 * h } : { l: 0.045 * w, r: 0.045 * w, t: 0.16 * h, b: 0.16 * h }
    case 'tape': {
      const p = 0.1 * m
      return { l: p, t: p, r: p, b: p }
    }
    case 'corners': {
      const p = 0.03 * m
      return { l: p, t: p, r: p, b: p }
    }
    case 'matte': {
      const p = 0.14 * m
      return { l: p, t: p, r: p, b: p }
    }
    case 'stamp': {
      const p = 0.09 * m
      return { l: p, t: p, r: p, b: p }
    }
    case 'card': {
      const p = 0.05 * m
      return { l: p, t: p, r: p, b: p }
    }
    case 'instant': {
      const s = 0.06 * w
      return { l: s, t: s, r: s, b: Math.min(0.45 * h, Math.max(2.6 * s, h - w + s)) }
    }
    default:
      return { l: 0, t: 0, r: 0, b: 0 }
  }
}

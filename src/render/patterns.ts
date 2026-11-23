import type { Background } from '../model/types'
import { rng } from '../templates/random'
import { drawTexture, isTexture } from './textures'

type Ctx = CanvasRenderingContext2D
type Pattern = Extract<Background, { kind: 'pattern' }>

const GRAIN_TILE = 256
const GRAIN_DOTS = 70

export function withAlpha(hex: string, a: number): string {
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  if (!m) return hex
  const n = parseInt(m[1], 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

function palette(colors: string[]): string[] {
  return colors.length >= 2 ? colors : [colors[0] ?? '#eeeeee', '#d8d8d8']
}

function wash(ctx: Ctx, c: string[], w: number, h: number) {
  const g = ctx.createLinearGradient(0, 0, w, 0)
  c.slice(0, 3).forEach((color, i, all) => g.addColorStop(all.length === 1 ? 0 : i / (all.length - 1), color))
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function waves(ctx: Ctx, bg: Pattern, w: number, h: number) {
  const c = palette(bg.colors)
  const r = rng(bg.seed)
  wash(ctx, c, w, h)
  for (let i = 0; i < 3; i++) {
    const base = h * (0.5 + 0.14 * i)
    const amp = h * (0.13 - 0.03 * i)
    const l1 = 1080 * (1.3 + r() * 1.7)
    const l2 = l1 * (0.42 + r() * 0.3)
    const p1 = r() * Math.PI * 2
    const p2 = r() * Math.PI * 2
    ctx.beginPath()
    ctx.moveTo(0, h)
    for (let x = 0; x <= w + 24; x += 24) {
      const y = base - amp * (0.62 * Math.sin((2 * Math.PI * x) / l1 + p1) + 0.38 * Math.sin((2 * Math.PI * x) / l2 + p2))
      ctx.lineTo(x, y)
    }
    ctx.lineTo(w + 24, h)
    ctx.closePath()
    ctx.fillStyle = withAlpha(c[(i + 1) % c.length], 0.38 + 0.12 * i)
    ctx.fill()
  }
}

function blobs(ctx: Ctx, bg: Pattern, w: number, h: number) {
  const c = palette(bg.colors)
  const r = rng(bg.seed)
  ctx.fillStyle = c[0]
  ctx.fillRect(0, 0, w, h)
  const n = 3 + Math.ceil(w / 1080) * 2
  for (let i = 0; i < n; i++) {
    const x = r() * w
    const y = r() * h
    const rad = (0.35 + 0.4 * r()) * Math.max(h, 900)
    const color = c[1 + (i % (c.length - 1))]
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, withAlpha(color, 0.85))
    g.addColorStop(1, withAlpha(color, 0))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }
}

function radial(ctx: Ctx, bg: Pattern, w: number, h: number) {
  const c = palette(bg.colors)
  const r = rng(bg.seed)
  const x = w * (0.25 + 0.5 * r())
  const y = h * (0.25 + 0.5 * r())
  const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(w, h) * 0.75)
  g.addColorStop(0, c[1])
  g.addColorStop(1, c[0])
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
}

function visibleX(ctx: Ctx, w: number): [number, number] {
  const m = ctx.getTransform()
  if (!m.a) return [0, w]
  const a = -m.e / m.a
  const b = (ctx.canvas.width - m.e) / m.a
  return [Math.max(0, Math.min(a, b)), Math.min(w, Math.max(a, b))]
}

function grain(ctx: Ctx, bg: Pattern, w: number, h: number) {
  const c = palette(bg.colors)
  radial(ctx, { ...bg, colors: [c[0], c[1]] }, w, h)
  const [x0, x1] = visibleX(ctx, w)
  for (let tx = Math.floor(x0 / GRAIN_TILE); tx * GRAIN_TILE < x1; tx++)
    for (let ty = 0; ty * GRAIN_TILE < h; ty++) {
      const r = rng(bg.seed * 7919 + tx * 104729 + ty * 1299709)
      for (let i = 0; i < GRAIN_DOTS; i++) {
        const dark = r() < 0.6
        ctx.fillStyle = dark ? 'rgba(40,30,20,0.09)' : 'rgba(255,255,255,0.14)'
        const s = 1 + r() * 1.6
        ctx.fillRect(tx * GRAIN_TILE + r() * GRAIN_TILE, ty * GRAIN_TILE + r() * GRAIN_TILE, s, s)
      }
    }
}

export function drawPattern(ctx: Ctx, bg: Pattern, w: number, h: number): void {
  if (isTexture(bg.style)) drawTexture(ctx, { ...bg, style: bg.style }, w, h)
  else if (bg.style === 'waves') waves(ctx, bg, w, h)
  else if (bg.style === 'blobs') blobs(ctx, bg, w, h)
  else if (bg.style === 'radial') radial(ctx, bg, w, h)
  else grain(ctx, bg, w, h)
}

export const PATTERN_PALETTES: string[][] = [
  ['#e8ecf4', '#efe6df', '#d9dfd6', '#c9ccd3'],
  ['#f6efe6', '#f3c9b8', '#e7d6c4', '#d8b4a0'],
  ['#eef3f1', '#c9e4de', '#dbe7f6', '#b8cfe0'],
  ['#fbf1f3', '#f6c6d0', '#e8d7f1', '#f2e2c4'],
  ['#1b1d24', '#2f3445', '#3d2f45', '#27393b'],
  ['#f4f1e8', '#e3dccb', '#cfc6b2', '#b9ae97'],
]

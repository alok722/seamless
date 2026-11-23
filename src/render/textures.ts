import type { Background, TextureStyle } from '../model/types'
import { rng } from '../templates/random'

type Ctx = CanvasRenderingContext2D
type Pattern = Extract<Background, { kind: 'pattern' }>
type RGB = [number, number, number]
type Shader = (x: number, y: number, out: RGB) => void

interface Recipe {
  shade(c: RGB[], seed: number, w: number, h: number): Shader
  paint?(ctx: Ctx, c: RGB[], seed: number, w: number, h: number): void
  detail?(c: RGB[], seed: number): HTMLCanvasElement
}

export const TEXTURE_STYLES: TextureStyle[] = ['paper', 'linen', 'kraft', 'marble', 'terrazzo', 'concrete', 'clouds', 'mesh', 'bokeh', 'watercolor', 'plaster']

export const isTexture = (style: string): style is TextureStyle => (TEXTURE_STYLES as string[]).includes(style)

const BASE_PIXELS = 300_000
const TILE = 256

function rgb(hex: string): RGB {
  const m = /^#([0-9a-f]{6})$/i.exec(hex)
  const n = m ? parseInt(m[1], 16) : 0xdddddd
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function hash(x: number, y: number, seed: number): number {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1103515245)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

function noise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x)
  const iy = Math.floor(y)
  const fx = x - ix
  const fy = y - iy
  const ux = fx * fx * (3 - 2 * fx)
  const uy = fy * fy * (3 - 2 * fy)
  const a = hash(ix, iy, seed)
  const b = hash(ix + 1, iy, seed)
  const c = hash(ix, iy + 1, seed)
  const d = hash(ix + 1, iy + 1, seed)
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy
}

function fbm(x: number, y: number, seed: number, octaves: number): number {
  let v = 0
  let amp = 0.5
  let norm = 0
  let f = 1
  for (let o = 0; o < octaves; o++) {
    v += amp * noise(x * f, y * f, seed + o * 131)
    norm += amp
    amp *= 0.5
    f *= 2
  }
  return v / norm
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

function mixInto(out: RGB, a: RGB, b: RGB, t: number) {
  out[0] = a[0] + (b[0] - a[0]) * t
  out[1] = a[1] + (b[1] - a[1]) * t
  out[2] = a[2] + (b[2] - a[2]) * t
}

function blend(out: RGB, b: RGB, t: number) {
  out[0] += (b[0] - out[0]) * t
  out[1] += (b[1] - out[1]) * t
  out[2] += (b[2] - out[2]) * t
}

function tile(size: number, draw: (ctx: Ctx, wrap: (fn: (dx: number, dy: number) => void) => void) => void): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  draw(ctx, (fn) => {
    for (const dx of [-size, 0, size]) for (const dy of [-size, 0, size]) fn(dx, dy)
  })
  return c
}

function grain(ctx: Ctx, seed: number, size: number, dark: number, light: number) {
  const img = ctx.getImageData(0, 0, size, size)
  const d = img.data
  for (let i = 0, p = 0; i < d.length; i += 4, p++) {
    const r = hash(p, 7, seed)
    const a = hash(p, 11, seed)
    const add = r < 0.5 ? [40, 30, 20, a * dark] : [255, 255, 255, a * light]
    const srcA = add[3]
    const dstA = d[i + 3] / 255
    const outA = srcA + dstA * (1 - srcA)
    if (outA <= 0) continue
    for (let k = 0; k < 3; k++) d[i + k] = (add[k] * srcA + d[i + k] * dstA * (1 - srcA)) / outA
    d[i + 3] = outA * 255
  }
  ctx.putImageData(img, 0, 0)
}

function fibers(ctx: Ctx, wrap: (fn: (dx: number, dy: number) => void) => void, seed: number, count: number, dark: string, light: string) {
  const r = rng(seed)
  ctx.lineCap = 'round'
  for (let i = 0; i < count; i++) {
    const x = r() * TILE
    const y = r() * TILE
    const len = 5 + r() * 18
    const a = r() * Math.PI * 2
    const bend = (r() - 0.5) * len * 0.6
    ctx.strokeStyle = r() < 0.55 ? dark : light
    ctx.lineWidth = 0.5 + r() * 0.7
    wrap((dx, dy) => {
      ctx.beginPath()
      ctx.moveTo(x + dx, y + dy)
      ctx.quadraticCurveTo(x + dx + (Math.cos(a) * len) / 2 - Math.sin(a) * bend, y + dy + (Math.sin(a) * len) / 2 + Math.cos(a) * bend, x + dx + Math.cos(a) * len, y + dy + Math.sin(a) * len)
      ctx.stroke()
    })
  }
}

function specks(ctx: Ctx, wrap: (fn: (dx: number, dy: number) => void) => void, seed: number, count: number, color: string, max: number) {
  const r = rng(seed)
  ctx.fillStyle = color
  for (let i = 0; i < count; i++) {
    const x = r() * TILE
    const y = r() * TILE
    const rad = 0.4 + r() * max
    wrap((dx, dy) => {
      ctx.beginPath()
      ctx.arc(x + dx, y + dy, rad, 0, Math.PI * 2)
      ctx.fill()
    })
  }
}

const grainTile = (seed: number, dark: number, light: number) => tile(TILE, (ctx) => grain(ctx, seed, TILE, dark, light))

const paperTile = (seed: number, amount: number) =>
  tile(TILE, (ctx, wrap) => {
    fibers(ctx, wrap, seed, Math.round(140 * amount), `rgba(70,50,30,${0.07 * amount})`, `rgba(255,255,255,${0.16 * amount})`)
    specks(ctx, wrap, seed + 1, Math.round(50 * amount), `rgba(70,50,30,${0.14 * amount})`, 0.9)
    grain(ctx, seed + 2, TILE, 0.07 * amount, 0.06 * amount)
  })

const RECIPES: Record<TextureStyle, Recipe> = {
  paper: {
    shade: (c, seed) => (x, y, out) => {
      const t = 0.5 * clamp01(0.15 + 0.7 * (fbm(x / 420, y / 420, seed, 4) - 0.5) + 0.3 * (fbm(x / 90, y / 90, seed + 7, 2) - 0.5))
      mixInto(out, c[0], c[1], t)
    },
    detail: (_, seed) => paperTile(seed, 1),
  },
  linen: {
    shade: (c, seed) => (x, y, out) => mixInto(out, c[0], c[1], 0.35 * fbm(x / 600, y / 600, seed, 3)),
    detail: (_, seed) =>
      tile(TILE, (ctx) => {
        const r = rng(seed)
        for (let i = 0; i < TILE; i += 2) {
          ctx.fillStyle = r() < 0.5 ? `rgba(60,45,30,${0.03 + 0.07 * r()})` : `rgba(255,255,255,${0.04 + 0.1 * r()})`
          ctx.fillRect(0, i, TILE, 1)
          ctx.fillStyle = r() < 0.5 ? `rgba(60,45,30,${0.03 + 0.07 * r()})` : `rgba(255,255,255,${0.04 + 0.1 * r()})`
          ctx.fillRect(i, 0, 1, TILE)
        }
        for (let i = 0; i < 40; i++) {
          ctx.fillStyle = `rgba(60,45,30,${0.05 + 0.08 * r()})`
          ctx.fillRect(r() * TILE, Math.floor(r() * 128) * 2, 8 + r() * 30, 1.5)
        }
        grain(ctx, seed + 3, TILE, 0.05, 0.04)
      }),
  },
  kraft: {
    shade: (c, seed) => (x, y, out) => {
      const t = clamp01(0.4 + 1.2 * (fbm(x / 300, y / 300, seed, 5) - 0.5) + 0.5 * (fbm(x / 45, y / 45, seed + 4, 3) - 0.5))
      mixInto(out, c[0], c[1], t)
    },
    detail: (c, seed) =>
      tile(TILE, (ctx, wrap) => {
        const [r, g, b] = c[2]
        fibers(ctx, wrap, seed, 320, `rgba(${r},${g},${b},0.16)`, 'rgba(255,240,215,0.14)')
        specks(ctx, wrap, seed + 1, 140, `rgba(${r},${g},${b},0.3)`, 1.1)
        grain(ctx, seed + 2, TILE, 0.12, 0.06)
      }),
  },
  marble: {
    shade: (c, seed) => {
      const a = rng(seed)() * Math.PI
      const ca = Math.cos(a)
      const sa = Math.sin(a)
      return (x, y, out) => {
        const n = fbm(x / 520, y / 520, seed, 5)
        const d = (x * ca + y * sa) / 210 + 5.5 * n
        const vein = Math.pow(1 - Math.abs(Math.sin(d)), 10)
        const fine = Math.pow(1 - Math.abs(Math.sin(d * 2.3 + 3 * fbm(x / 260, y / 260, seed + 9, 3))), 24)
        mixInto(out, c[0], c[1], 0.6 * fbm(x / 900, y / 900, seed + 5, 3))
        blend(out, c[2], clamp01(0.75 * vein + 0.4 * fine))
      }
    },
    detail: (_, seed) => grainTile(seed, 0.04, 0.03),
  },
  terrazzo: {
    shade: (c, seed) => (x, y, out) => mixInto(out, c[0], [c[0][0] * 0.93, c[0][1] * 0.93, c[0][2] * 0.93], 0.5 * fbm(x / 500, y / 500, seed, 3)),
    detail: (c, seed) => {
      const size = 768
      return tile(size, (ctx, wrap) => {
        const r = rng(seed)
        const chips = c.slice(1)
        for (let i = 0; i < 120; i++) {
          const pick = r()
          const rad = pick < 0.7 ? 3 + r() * 6 : pick < 0.95 ? 10 + r() * 10 : 22 + r() * 14
          const x = r() * size
          const y = r() * size
          const n = 5 + Math.floor(r() * 4)
          const rot = r() * Math.PI * 2
          const pts = Array.from({ length: n }, (_, k) => {
            const a = rot + (k / n) * Math.PI * 2
            const rr = rad * (0.6 + 0.4 * r())
            return [Math.cos(a) * rr, Math.sin(a) * rr]
          })
          const [cr, cg, cb] = chips[i % chips.length]
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`
          wrap((dx, dy) => {
            if (x + dx < -40 || x + dx > size + 40 || y + dy < -40 || y + dy > size + 40) return
            ctx.beginPath()
            pts.forEach(([px, py], k) => (k ? ctx.lineTo(x + dx + px, y + dy + py) : ctx.moveTo(x + dx + px, y + dy + py)))
            ctx.closePath()
            ctx.fill()
          })
        }
        grain(ctx, seed + 1, size, 0.05, 0.05)
      })
    },
  },
  concrete: {
    shade: (c, seed) => (x, y, out) => {
      const t = clamp01(0.5 + 1.4 * (fbm(x / 380, y / 380, seed, 5) - 0.5) + 0.5 * (fbm(x / 70, y / 70, seed + 3, 3) - 0.5))
      mixInto(out, c[0], c[1], t)
      blend(out, c[2], 0.3 * smooth(0.6, 0.8, fbm(x / 200, y / 200, seed + 9, 3)))
    },
    detail: (_, seed) =>
      tile(TILE, (ctx, wrap) => {
        specks(ctx, wrap, seed, 90, 'rgba(30,30,30,0.28)', 1.6)
        specks(ctx, wrap, seed + 1, 50, 'rgba(255,255,255,0.18)', 1.1)
        grain(ctx, seed + 2, TILE, 0.12, 0.1)
      }),
  },
  clouds: {
    shade: (c, seed, _w, h) => (x, y, out) => {
      mixInto(out, c[0], c[1], Math.pow(clamp01(y / h), 1.3))
      const v = fbm(x / 650, y / 380, seed, 6)
      blend(out, c[2], 0.95 * smooth(0.46, 0.76, v))
      blend(out, c[3], 0.3 * smooth(0.68, 0.92, v))
    },
  },
  mesh: {
    shade: (c, seed, w, h) => {
      const r = rng(seed)
      const n = 2 + Math.ceil(w / 1080) * 2
      const pts = Array.from({ length: n }, (_, i) => ({ x: ((i + 0.2 + 0.6 * r()) / n) * w, y: (0.1 + 0.8 * r()) * h, c: c[i % c.length] }))
      const R2 = 600 * 600
      return (x, y, out) => {
        const wx = x + 360 * (fbm(x / 700, y / 700, seed, 3) - 0.5)
        const wy = y + 360 * (fbm(x / 700, y / 700, seed + 17, 3) - 0.5)
        let sum = 0
        out[0] = out[1] = out[2] = 0
        for (const p of pts) {
          const d2 = ((wx - p.x) ** 2 + (wy - p.y) ** 2) / R2
          const k = 1 / Math.pow(d2 + 0.05, 1.6)
          sum += k
          out[0] += p.c[0] * k
          out[1] += p.c[1] * k
          out[2] += p.c[2] * k
        }
        out[0] /= sum
        out[1] /= sum
        out[2] /= sum
      }
    },
    detail: (_, seed) => grainTile(seed, 0.05, 0.05),
  },
  bokeh: {
    shade: (c, seed, _w, h) => (x, y, out) => mixInto(out, c[0], c[1], clamp01(0.7 * (y / h) + 0.6 * (fbm(x / 800, y / 800, seed, 3) - 0.5))),
    paint: (ctx, c, seed, w, h) => {
      const r = rng(seed)
      const n = Math.round((w * h) / 45000)
      ctx.globalCompositeOperation = 'screen'
      for (let i = 0; i < n; i++) {
        const x = r() * w
        const y = r() * h
        const rad = 18 + 110 * r() ** 2
        const a = 0.12 + 0.35 * r()
        const [cr, cg, cb] = c[2 + (i % 2)]
        const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${a * 0.7})`)
        g.addColorStop(0.8, `rgba(${cr},${cg},${cb},${a})`)
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`)
        ctx.fillStyle = g
        ctx.beginPath()
        ctx.arc(x, y, rad, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalCompositeOperation = 'source-over'
    },
  },
  watercolor: {
    shade: (c, seed, w, h) => {
      const r = rng(seed)
      const n = 4 + Math.ceil(w / 1080) * 2
      const washes = Array.from({ length: n }, (_, i) => ({
        x: ((i + r()) / n) * w,
        y: (0.15 + 0.7 * r()) * h,
        rad: 300 + 350 * r(),
        k: 0.35 + 0.3 * r(),
        sign: r() < 0.5 ? -1 : 1,
        c: c[1 + (i % (c.length - 1))].map((v) => v / 255),
      }))
      return (x, y, out) => {
        const n0 = fbm(x / 260, y / 260, seed, 4) - 0.5
        out[0] = c[0][0]
        out[1] = c[0][1]
        out[2] = c[0][2]
        for (const p of washes) {
          const d = Math.hypot(x - p.x, y - p.y) / p.rad + p.sign * 0.7 * n0
          const a = p.k * (smooth(1, 0.55, d) + 0.35 * Math.exp(-(((d - 0.97) / 0.05) ** 2)))
          if (a <= 0.001) continue
          out[0] *= 1 + (p.c[0] - 1) * a
          out[1] *= 1 + (p.c[1] - 1) * a
          out[2] *= 1 + (p.c[2] - 1) * a
        }
      }
    },
    detail: (_, seed) => paperTile(seed, 0.6),
  },
  plaster: {
    shade: (c, seed) => (x, y, out) => {
      const t = fbm(x / 240, y / 160, seed, 4)
      const v = Math.abs(fbm(x / 120 + 2 * t, y / 120, seed + 5, 3) - 0.5) * 2
      mixInto(out, c[0], c[1], clamp01(0.2 + 0.8 * (t - 0.5) + 0.45 * (1 - v) ** 3))
    },
    detail: (_, seed) => grainTile(seed, 0.07, 0.07),
  },
}

class Lru {
  private map = new Map<string, HTMLCanvasElement>()
  private budget: number
  constructor(budget: number) {
    this.budget = budget
  }
  get(key: string): HTMLCanvasElement | undefined {
    const hit = this.map.get(key)
    if (hit) {
      this.map.delete(key)
      this.map.set(key, hit)
    }
    return hit
  }
  set(key: string, value: HTMLCanvasElement): HTMLCanvasElement {
    this.map.set(key, value)
    let total = 0
    for (const c of this.map.values()) total += c.width * c.height
    for (const [k, c] of this.map) {
      if (total <= this.budget || this.map.size <= 1) break
      this.map.delete(k)
      total -= c.width * c.height
    }
    return value
  }
}

const bases = new Lru(4_000_000)
const tiles = new Lru(6_000_000)

function palette(colors: string[]): RGB[] {
  const list = (colors.length ? colors : ['#eeeeee']).map(rgb)
  return Array.from({ length: Math.max(4, list.length) }, (_, i) => list[i < list.length ? i : list.length > 1 ? 1 + ((i - 1) % (list.length - 1)) : 0])
}

function level(ctx: Ctx, w: number, h: number): number {
  const m = ctx.getTransform()
  const k = Math.max(1 / 64, Math.hypot(m.a, m.b))
  return Math.min(Math.sqrt(BASE_PIXELS / (w * h)), 1, 2 ** Math.ceil(Math.log2(k)))
}

function buildBase(recipe: Recipe, c: RGB[], seed: number, w: number, h: number, s: number): HTMLCanvasElement {
  const bw = Math.max(1, Math.round(w * s))
  const bh = Math.max(1, Math.round(h * s))
  const canvas = document.createElement('canvas')
  canvas.width = bw
  canvas.height = bh
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(bw, bh)
  const d = img.data
  const shade = recipe.shade(c, seed, w, h)
  const out: RGB = [0, 0, 0]
  const sx = w / bw
  const sy = h / bh
  for (let j = 0, i = 0; j < bh; j++) {
    const y = (j + 0.5) * sy
    for (let k = 0; k < bw; k++, i += 4) {
      shade((k + 0.5) * sx, y, out)
      d[i] = out[0]
      d[i + 1] = out[1]
      d[i + 2] = out[2]
      d[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  if (recipe.paint) {
    ctx.scale(bw / w, bh / h)
    recipe.paint(ctx, c, seed, w, h)
  }
  return canvas
}

export function drawTexture(ctx: Ctx, bg: Pattern & { style: TextureStyle }, w: number, h: number): void {
  const recipe = RECIPES[bg.style]
  const c = palette(bg.colors)
  const s = level(ctx, w, h)
  const look = `${bg.style}|${bg.colors.join()}|${bg.seed}`
  const key = `${look}|${w}x${h}|${s}`
  const base = bases.get(key) ?? bases.set(key, buildBase(recipe, c, bg.seed, w, h, s))
  ctx.drawImage(base, 0, 0, w, h)
  if (!recipe.detail) return
  const detail = tiles.get(look) ?? tiles.set(look, recipe.detail(c, bg.seed))
  const pattern = ctx.createPattern(detail, 'repeat')
  if (!pattern) return
  ctx.fillStyle = pattern
  ctx.fillRect(0, 0, w, h)
}

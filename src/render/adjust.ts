import type { Adjustments } from '../model/types'

export const ZERO_ADJUST: Adjustments = {
  exposure: 0,
  contrast: 0,
  saturation: 0,
  warmth: 0,
  tint: 0,
  highlights: 0,
  shadows: 0,
  fade: 0,
  vignette: 0,
  sharpen: 0,
  grain: 0,
}

export const ADJUST_KEYS = Object.keys(ZERO_ADJUST) as (keyof Adjustments)[]

const UNSIGNED = new Set<keyof Adjustments>(['fade', 'vignette', 'sharpen', 'grain'])

export const adjustRange = (k: keyof Adjustments): [number, number] => (UNSIGNED.has(k) ? [0, 100] : [-100, 100])

const PIXEL_KEYS = ADJUST_KEYS.filter((k) => k !== 'vignette')

export function adjustKey(a: Adjustments, mono: number): string {
  if (mono === 0 && PIXEL_KEYS.every((k) => a[k] === 0)) return ''
  return [mono, ...PIXEL_KEYS.map((k) => a[k])].join(',')
}

const LR = 0.2126
const LG = 0.7152
const LB = 0.0722

const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v)

function noise(seed: number, i: number): number {
  let x = (Math.imul(i, 374761393) + Math.imul(seed, 668265263)) | 0
  x = Math.imul(x ^ (x >>> 13), 1274126177)
  x ^= x >>> 16
  return (x & 0xffff) / 32767.5 - 1
}

function sharpen(data: Uint8ClampedArray, w: number, h: number, amount: number) {
  const src = data.slice()
  for (let y = 0; y < h; y++) {
    const rows = [Math.max(0, y - 1), y, Math.min(h - 1, y + 1)].map((r) => r * w)
    for (let x = 0; x < w; x++) {
      const cols = [Math.max(0, x - 1), x, Math.min(w - 1, x + 1)]
      const i = (y * w + x) * 4
      for (let c = 0; c < 3; c++) {
        let sum = 0
        for (const r of rows) for (const col of cols) sum += src[(r + col) * 4 + c]
        const v = src[i + c]
        data[i + c] = v + amount * (v - sum / 9)
      }
    }
  }
}

export function adjustPixels(data: Uint8ClampedArray, w: number, h: number, a: Adjustments, mono: number, seed: number): void {
  if (a.sharpen > 0) sharpen(data, w, h, a.sharpen / 50)
  const exp = 2 ** (a.exposure / 50)
  const con = 1 + a.contrast / 100
  const hi = a.highlights * 0.64
  const sh = a.shadows * 0.64
  const warm = a.warmth * 0.4
  const tg = a.tint * 0.3
  const trb = a.tint * 0.15
  const sat = 1 + a.saturation / 100
  const fade = (a.fade / 100) * 40
  const grain = a.grain * 0.4
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    let r = (data[i] * exp - 128) * con + 128
    let g = (data[i + 1] * exp - 128) * con + 128
    let b = (data[i + 2] * exp - 128) * con + 128
    if (hi !== 0 || sh !== 0) {
      const l = clamp(LR * r + LG * g + LB * b) / 255
      const d = hi * l * l + sh * (1 - l) * (1 - l)
      r += d
      g += d
      b += d
    }
    r += warm - trb
    g += tg
    b -= warm + trb
    if (sat !== 1) {
      const l = LR * r + LG * g + LB * b
      r = l + (r - l) * sat
      g = l + (g - l) * sat
      b = l + (b - l) * sat
    }
    if (mono !== 0) {
      const l = LR * r + LG * g + LB * b
      r += (l - r) * mono
      g += (l - g) * mono
      b += (l - b) * mono
    }
    if (fade !== 0) {
      r = clamp(r)
      g = clamp(g)
      b = clamp(b)
      r += fade * (1 - r / 255)
      g += fade * (1 - g / 255)
      b += fade * (1 - b / 255)
    }
    if (grain !== 0) {
      const n = noise(seed, p) * grain
      r += n
      g += n
      b += n
    }
    data[i] = r
    data[i + 1] = g
    data[i + 2] = b
  }
}

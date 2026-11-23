import { describe, expect, it } from 'vitest'
import type { Adjustments } from '../../model/types'
import { adjustKey, adjustPixels, ZERO_ADJUST } from '../adjust'
import { effectiveAdjust, FILTER_PRESETS } from '../filters'

const px = (...rgb: number[]) => new Uint8ClampedArray(rgb.flatMap((v, i) => (i % 3 === 2 ? [v, 255] : [v])))
const run = (data: Uint8ClampedArray, a: Partial<Adjustments>, mono = 0, seed = 1, w = data.length / 4, h = 1) => {
  adjustPixels(data, w, h, { ...ZERO_ADJUST, ...a }, mono, seed)
  return [...data]
}

describe('adjustPixels', () => {
  it('leaves pixels unchanged for the identity', () => {
    const data = px(10, 20, 30, 200, 100, 50, 0, 255, 128)
    expect(run(data.slice(), {})).toEqual([...data])
  })

  it('doubles mid grey at exposure +50', () => {
    expect(run(px(64, 64, 64), { exposure: 50 }).slice(0, 3)).toEqual([128, 128, 128])
  })

  it('gives equal channels at saturation -100', () => {
    const [r, g, b] = run(px(200, 100, 50), { saturation: -100 })
    expect(r).toBe(g)
    expect(g).toBe(b)
  })

  it('raises red and lowers blue with warmth', () => {
    const [r, g, b] = run(px(100, 100, 100), { warmth: 50 })
    expect(r).toBeGreaterThan(100)
    expect(g).toBe(100)
    expect(b).toBeLessThan(100)
  })

  it('turns bw into Rec. 709 luma', () => {
    const luma = Math.round(0.2126 * 200 + 0.7152 * 100 + 0.0722 * 50)
    expect(run(px(200, 100, 50), {}, 1).slice(0, 3)).toEqual([luma, luma, luma])
  })

  it('repeats grain for the same seed and varies it for another', () => {
    const grey = () => px(...Array(48).fill(128))
    const a = run(grey(), { grain: 60 }, 0, 7)
    expect(run(grey(), { grain: 60 }, 0, 7)).toEqual(a)
    expect(run(grey(), { grain: 60 }, 0, 8)).not.toEqual(a)
    expect(new Set(a.filter((_, i) => i % 4 === 0)).size).toBeGreaterThan(1)
  })

  it('keeps values within 0 to 255 at the extremes', () => {
    const out = run(px(250, 5, 128, 0, 255, 30), { exposure: 100, contrast: 100, saturation: 100, warmth: 100, tint: -100, highlights: 100, shadows: -100, fade: 100, grain: 100, sharpen: 100 }, 0, 3, 2, 1)
    expect(out.every((v) => v >= 0 && v <= 255)).toBe(true)
    expect(run(px(250, 5, 128), { exposure: 100 }).slice(0, 3)).toEqual([255, 20, 255])
  })

  it('sharpens an edge without touching a flat area', () => {
    const row = [50, 50, 50, 200, 200, 200]
    const data = px(...row.flatMap((v) => [v, v, v]))
    const out = run(data, { sharpen: 100 }, 0, 1, 6, 1)
    expect(out[0]).toBe(50)
    expect(out[8]).toBeLessThan(50)
    expect(out[12]).toBeGreaterThan(200)
  })
})

describe('adjustKey', () => {
  it('is empty for the identity and set otherwise', () => {
    expect(adjustKey(ZERO_ADJUST, 0)).toBe('')
    expect(adjustKey({ ...ZERO_ADJUST, vignette: 40 }, 0)).toBe('')
    expect(adjustKey(ZERO_ADJUST, 1)).not.toBe('')
    expect(adjustKey({ ...ZERO_ADJUST, exposure: 10 }, 0)).not.toBe(adjustKey({ ...ZERO_ADJUST, exposure: 11 }, 0))
  })
})

describe('effectiveAdjust', () => {
  it('has at least ten presets including the named ones', () => {
    expect(FILTER_PRESETS.length).toBeGreaterThanOrEqual(10)
    for (const id of ['none', 'bw', 'noir', 'warm', 'cool', 'film', 'vivid', 'fade', 'vintage', 'matte']) expect(FILTER_PRESETS.some((p) => p.id === id)).toBe(true)
  })

  it('scales a preset by its amount', () => {
    const film = FILTER_PRESETS.find((p) => p.id === 'film')!
    const { adjust, mono } = effectiveAdjust({ filter: 'film', filterAmount: 50 })
    for (const [k, v] of Object.entries(film.adjust)) expect(adjust[k as keyof Adjustments]).toBeCloseTo(v / 2)
    expect(adjust.exposure).toBe(0)
    expect(mono).toBe(0)
  })

  it('defaults to full amount and treats bw as mono', () => {
    expect(effectiveAdjust({ filter: 'bw' })).toEqual({ adjust: ZERO_ADJUST, mono: 1 })
    expect(effectiveAdjust({ filter: 'noir', filterAmount: 40 }).mono).toBeCloseTo(0.4)
  })

  it('adds the user adjustments and clamps to range', () => {
    const { adjust } = effectiveAdjust({ filter: 'vivid', adjust: { saturation: 90, fade: -20, grain: 300 } })
    expect(adjust.saturation).toBe(100)
    expect(adjust.contrast).toBe(15)
    expect(adjust.fade).toBe(0)
    expect(adjust.grain).toBe(100)
  })
})

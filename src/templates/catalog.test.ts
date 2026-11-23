import { describe, expect, it } from 'vitest'
import { canvasSize, FORMATS, SLIDE_WIDTH } from '../model/formats'
import { rotatedBounds } from '../model/geometry'
import { item } from '../model/testHelpers'
import type { Format } from '../model/types'
import { listTemplates } from './catalog'
import type { SlotRect } from './types'

const FORMAT_KEYS = Object.keys(FORMATS) as Format[]

function supported(cb: (n: number, slides: number, format: Format) => void, slideCounts = Array.from({ length: 20 }, (_, i) => i + 1)) {
  for (const format of FORMAT_KEYS)
    for (const slides of slideCounts)
      for (let n = 1; n <= 40; n++) if (n / slides >= 0.5 && n / slides <= 4) cb(n, slides, format)
}

const SAMPLED = [1, 2, 3, 4, 5, 6, 8, 11, 15, 20]

const overlap = (a: SlotRect, b: SlotRect) =>
  Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y))

describe('listTemplates', () => {
  it('at least 30 visibly distinct templates for travel and party dumps', () => {
    expect(listTemplates(10, 4, 'portrait').length).toBeGreaterThanOrEqual(30)
    expect(listTemplates(8, 3, 'portrait').length).toBeGreaterThanOrEqual(30)
    expect(listTemplates(15, 6, 'portrait').length).toBeGreaterThanOrEqual(30)
    expect(listTemplates(12, 5, 'square').length).toBeGreaterThanOrEqual(30)
  })

  it('every template has exactly N slots and several options across the supported range', () => {
    const bad: string[] = []
    supported((n, slides, format) => {
      const list = listTemplates(n, slides, format)
      if (list.length < 5) bad.push(`${n}/${slides} ${format}: ${list.length} options`)
      for (const t of list) if (t.layout.slots.length !== n) bad.push(`${t.id} ${n}/${slides} ${format}: ${t.layout.slots.length} slots`)
    })
    expect(bad).toEqual([])
  })

  it('always offers at least one option', () => {
    expect(listTemplates(40, 1, 'portrait').length).toBeGreaterThanOrEqual(1)
    expect(listTemplates(40, 1, 'landscape').length).toBeGreaterThanOrEqual(1)
  })

  it('slots stay inside the canvas and are big enough to see', () => {
    const bad = new Set<string>()
    supported((n, slides, format) => {
      const { width: W, height: H } = canvasSize({ slides, format })
      for (const t of listTemplates(n, slides, format))
        for (const s of t.layout.slots) {
          const b = rotatedBounds(item({ x: s.x, y: s.y, width: s.width, height: s.height, rotation: s.rotation }))
          const where = `${t.id} ${n}/${slides} ${format}`
          if (b.minX < -1 || b.minY < -1 || b.maxX > W + 1 || b.maxY > H + 1) bad.add(`${where} outside`)
          if (Math.min(s.width, s.height) < 60) bad.add(`${where} too small`)
        }
    }, SAMPLED)
    expect([...bad].slice(0, 20)).toEqual([])
  })

  it('non-overlay families do not overlap', () => {
    const bad = new Set<string>()
    supported((n, slides, format) => {
      for (const t of listTemplates(n, slides, format)) {
        if (t.family === 'scattered' || t.family === 'fullbleed') continue
        const s = t.layout.slots
        for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) if (overlap(s[i], s[j]) > 1) bad.add(`${t.id} ${n}/${slides} ${format}`)
      }
    }, SAMPLED)
    expect([...bad].slice(0, 20)).toEqual([])
  })

  it('panorama layouts cross slide cuts', () => {
    for (const [n, slides] of [
      [10, 4],
      [15, 6],
      [8, 3],
    ])
      for (const t of listTemplates(n, slides, 'portrait').filter((t) => t.family === 'panorama'))
        expect(
          t.layout.slots.some((s) => Array.from({ length: slides - 1 }, (_, k) => (k + 1) * SLIDE_WIDTH).some((c) => s.x < c && c < s.x + s.width)),
          t.id,
        ).toBe(true)
  })

  it('no frame crosses a slide cut by a sliver', () => {
    const bad = new Set<string>()
    supported((n, slides, format) => {
      for (const t of listTemplates(n, slides, format))
        for (const s of t.layout.slots) {
          const b = rotatedBounds(item({ x: s.x, y: s.y, width: s.width, height: s.height, rotation: s.rotation }))
          for (let k = 1; k < slides; k++) {
            const c = k * SLIDE_WIDTH
            const over = Math.min(c - b.minX, b.maxX - c)
            if (over > 1 && over < 40) bad.add(`${t.id} ${n}/${slides} ${format}`)
          }
        }
    }, SAMPLED)
    expect([...bad].slice(0, 20)).toEqual([])
  })

  it('hero puts one big photo on every slide', () => {
    const bad: string[] = []
    supported((n, slides, format) => {
      const { height: H } = canvasSize({ slides, format })
      for (const t of listTemplates(n, slides, format).filter((t) => t.family === 'hero')) {
        const big = t.layout.slots.filter((s) => s.height >= 0.6 * H - 100)
        const covered = new Set(big.map((s) => Math.floor((s.x + s.width / 2) / SLIDE_WIDTH)))
        if (covered.size !== slides) bad.push(`${t.id} ${n}/${slides} ${format}`)
      }
    }, SAMPLED)
    expect(bad.slice(0, 20)).toEqual([])
  })

  it('hero band crosses slide cuts', () => {
    for (const [n, slides] of [
      [9, 3],
      [12, 4],
      [8, 4],
    ]) {
      const band = (t: { layout: { slots: SlotRect[] } }) => t.layout.slots.slice(slides)
      for (const t of listTemplates(n, slides, 'portrait').filter((t) => t.family === 'hero'))
        expect(
          band(t).some((s) => Array.from({ length: slides - 1 }, (_, k) => (k + 1) * SLIDE_WIDTH).some((c) => s.x < c && c < s.x + s.width)),
          t.id,
        ).toBe(true)
    }
  })

  it('film frames are never thinner than 1:2', () => {
    const bad: string[] = []
    supported((n, slides, format) => {
      for (const t of listTemplates(n, slides, format).filter((t) => t.family === 'film'))
        if (t.layout.slots.some((s) => s.height > 2 * s.width + 1)) bad.push(`${t.id} ${n}/${slides} ${format}`)
    }, SAMPLED)
    expect(bad.slice(0, 20)).toEqual([])
  })

  it('is deterministic', () => {
    expect(listTemplates(12, 5, 'portrait')).toEqual(listTemplates(12, 5, 'portrait'))
  })

  it('is fast enough', () => {
    const t0 = performance.now()
    listTemplates(40, 20, 'story')
    expect(performance.now() - t0).toBeLessThan(300)
  })
})

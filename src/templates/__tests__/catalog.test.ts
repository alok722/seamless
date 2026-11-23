import { describe, expect, it } from 'vitest'
import { canvasSize, FORMATS, SLIDE_WIDTH } from '../../model/formats'
import { rotatedBounds } from '../../model/geometry'
import { item } from '../../model/testHelpers'
import type { Format, ShapeItem } from '../../model/types'
import { FAMILIES, listLayouts, listTemplates, templateById } from '../catalog'
import type { SlotRect, TemplateOption } from '../types'

const FORMAT_KEYS = Object.keys(FORMATS) as Format[]

function supported(cb: (n: number, slides: number, format: Format) => void, slideCounts = Array.from({ length: 20 }, (_, i) => i + 1)) {
  for (const format of FORMAT_KEYS)
    for (const slides of slideCounts)
      for (let n = 1; n <= 40; n++) if (n / slides >= 0.5 && n / slides <= 4) cb(n, slides, format)
}

const SAMPLED = [1, 2, 3, 4, 5, 6, 8, 11, 15, 20]

const OVERLAY = new Set<string>(FAMILIES.filter((f) => f.overlay).map((f) => f.id))
const NEW_FAMILIES = ['curves', 'tornBands', 'insetPrints', 'polaroidWall']
const DUMPS = [
  [8, 3],
  [10, 4],
  [15, 6],
]

function polygons(d: string): [number, number][][] {
  const tokens = d.match(/[MLCZ]|-?\d*\.?\d+(?:e[-+]?\d+)?/gi) ?? []
  const out: [number, number][][] = []
  let cur: [number, number][] = []
  let cmd = ''
  let i = 0
  const num = () => Number(tokens[i++])
  while (i < tokens.length) {
    if (/^[MLCZ]$/i.test(tokens[i])) cmd = tokens[i++].toUpperCase()
    if (cmd === 'Z') {
      if (cur.length) out.push(cur)
      cur = []
      continue
    }
    if (cmd === 'M') {
      if (cur.length) out.push(cur)
      cur = [[num(), num()]]
      cmd = 'L'
    } else if (cmd === 'L') cur.push([num(), num()])
    else if (cmd === 'C') {
      const [x0, y0] = cur[cur.length - 1]
      const [x1, y1, x2, y2, x3, y3] = [num(), num(), num(), num(), num(), num()]
      for (let k = 1; k <= 32; k++) {
        const t = k / 32
        const u = 1 - t
        cur.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3])
      }
    }
  }
  if (cur.length) out.push(cur)
  return out
}

function spans(polys: [number, number][][], x: number): [number, number][] {
  const ys: number[] = []
  for (const poly of polys)
    for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
      const [xa, ya] = poly[a]
      const [xb, yb] = poly[b]
      if (xa > x !== xb > x) ys.push(ya + ((yb - ya) * (x - xa)) / (xb - xa))
    }
  ys.sort((p, q) => p - q)
  return Array.from({ length: ys.length / 2 }, (_, i) => [ys[2 * i], ys[2 * i + 1]])
}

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
      const list = listLayouts(n, slides, format)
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
      for (const t of listLayouts(n, slides, format))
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
      for (const t of listLayouts(n, slides, format)) {
        if (OVERLAY.has(t.family)) continue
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
      for (const t of listLayouts(n, slides, format))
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
      for (const t of listLayouts(n, slides, format).filter((t) => t.family === 'hero')) {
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
      for (const t of listLayouts(n, slides, format).filter((t) => t.family === 'film'))
        if (t.layout.slots.some((s) => s.height > 2 * s.width + 1)) bad.push(`${t.id} ${n}/${slides} ${format}`)
    }, SAMPLED)
    expect(bad.slice(0, 20)).toEqual([])
  })

  it('new families yield a layout for travel and party dumps', () => {
    for (const [n, slides] of DUMPS) {
      const families = new Set(listTemplates(n, slides, 'portrait').map((t) => t.family))
      for (const id of NEW_FAMILIES) expect(families.has(id as TemplateOption['family']), `${id} ${n}/${slides}`).toBe(true)
    }
  })

  it('curves bands fill the canvas without overlapping', () => {
    const bad: string[] = []
    for (const [n, slides, format] of [...DUMPS.map(([n, s]) => [n, s, 'portrait'] as const), [5, 2, 'landscape'] as const, [12, 5, 'story'] as const]) {
      const { width: W, height: H } = canvasSize({ slides, format })
      for (const t of listLayouts(n, slides, format).filter((t) => t.family === 'curves')) {
        const masks = t.layout.slots.map((s) => {
          const m = s.style?.mask
          return m?.kind === 'path' ? polygons(m.d) : []
        })
        if (masks.some((m) => m.length === 0)) bad.push(`${t.id} ${n}/${slides} ${format}: missing path mask`)
        let total = 0
        let covered = 0
        for (let x = 6.5; x < W; x += 13) {
          const columns = t.layout.slots.map((s, i) => (x < s.x || x >= s.x + s.width ? [] : spans(masks[i], (x - s.x) / s.width).map(([a, b]) => [s.y + a * s.height, s.y + b * s.height])))
          for (let y = 6.5; y < H; y += 13) {
            total++
            const hits = columns.filter((c) => c.some(([a, b]) => a < y && y < b)).length
            if (hits > 1) bad.push(`${t.id} ${n}/${slides} ${format}: overlap at ${x},${y}`)
            if (hits > 0) covered++
          }
        }
        const solid = Number(t.id.split(':')[1]) % 3 === 0
        if (covered / total < (solid ? 0.995 : 0.8)) bad.push(`${t.id} ${n}/${slides} ${format}: covers ${covered / total}`)
      }
    }
    expect(bad.slice(0, 20)).toEqual([])
  })

  it('torn bands have torn inner edges and a paper strip on every seam', () => {
    for (const [n, slides] of DUMPS) {
      const W = slides * SLIDE_WIDTH
      const list = listLayouts(n, slides, 'portrait').filter((t) => t.family === 'tornBands')
      expect(list.length).toBeGreaterThan(0)
      for (const t of list) {
        const rows = [...new Set(t.layout.slots.map((s) => Math.round(s.y)))].sort((a, b) => a - b)
        const strips = t.layout.decorations.filter((d): d is ShapeItem => d.kind === 'shape' && d.shape === 'torn-strip')
        expect(strips).toHaveLength(rows.length - 1)
        expect(t.layout.decorations).toHaveLength(strips.length)
        for (const d of strips) {
          expect(d.x, t.id).toBeLessThanOrEqual(0)
          expect(d.x + d.width, t.id).toBeGreaterThanOrEqual(W)
          expect(Math.abs(d.rotation)).toBeLessThanOrEqual(1.5)
        }
        for (const s of t.layout.slots) {
          const m = s.style?.mask
          expect(m?.kind, t.id).toBe('torn')
          if (m?.kind !== 'torn') continue
          const row = rows.indexOf(Math.round(s.y))
          expect([...m.edges].sort(), t.id).toEqual([...(row > 0 ? ['top'] : []), ...(row < rows.length - 1 ? ['bottom'] : [])].sort())
        }
      }
    }
  })

  it('inset prints sit on a full-bleed photo and some straddle a cut', () => {
    for (const [n, slides] of DUMPS) {
      for (const t of listTemplates(n, slides, 'portrait').filter((t) => t.family === 'insetPrints')) {
        const [base, ...prints] = t.layout.slots
        expect(base, t.id).toMatchObject({ x: 0, y: 0, style: { frame: 'none', borderWidth: 0, cornerRadius: 0 } })
        expect(['print', 'keyline']).toContain(t.layout.slotStyle.frame)
        const cuts = Array.from({ length: slides - 1 }, (_, k) => (k + 1) * SLIDE_WIDTH)
        expect(
          prints.some((s) => cuts.some((c) => c - s.x >= 80 && s.x + s.width - c >= 80)),
          t.id,
        ).toBe(true)
        for (let i = 0; i < prints.length; i++) for (let j = i + 1; j < prints.length; j++) expect(overlap(prints[i], prints[j]), t.id).toBe(0)
      }
    }
  })

  it('polaroid wall prints barely overlap and each has tape', () => {
    const bad = new Set<string>()
    supported((n, slides, format) => {
      for (const t of listLayouts(n, slides, format).filter((t) => t.family === 'polaroidWall')) {
        const s = t.layout.slots
        const tape = t.layout.decorations.filter((d) => d.kind === 'shape' && d.shape === 'tape')
        if (tape.length !== n || t.layout.slotStyle.frame !== 'polaroid') bad.add(`${t.id} ${n}/${slides} ${format}: style`)
        if (s.some((r) => Math.abs(r.rotation) > 7)) bad.add(`${t.id} ${n}/${slides} ${format}: tilt`)
        for (let i = 0; i < s.length; i++)
          for (let j = i + 1; j < s.length; j++)
            if (overlap(s[i], s[j]) > 0.25 * Math.min(s[i].width * s[i].height, s[j].width * s[j].height)) bad.add(`${t.id} ${n}/${slides} ${format}`)
      }
    }, SAMPLED)
    expect([...bad].slice(0, 20)).toEqual([])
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

describe('themed templates', () => {
  it('lists at least 200 distinct templates for a 10 photo, 4 slide dump quickly', () => {
    const t0 = performance.now()
    const list = listTemplates(10, 4, 'portrait')
    expect(performance.now() - t0).toBeLessThan(400)
    expect(list.length).toBeGreaterThanOrEqual(200)
    expect(new Set(list.map((t) => t.id)).size).toBe(list.length)
    expect(list.filter((t) => t.theme).length).toBeGreaterThan(list.filter((t) => !t.theme).length)
  })

  it('themed ids round-trip through templateById', () => {
    for (const t of listTemplates(8, 3, 'portrait').filter((o) => o.theme).slice(0, 40)) {
      const again = templateById(t.id, 8, 3, 'portrait')
      expect(again?.layout, t.id).toEqual(t.layout)
      expect(again?.theme).toBe(t.theme)
    }
    expect(templateById('grid:0@nope', 8, 3, 'portrait')).toBeNull()
  })
})

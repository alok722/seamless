import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, test } from 'vitest'
import { FORMATS, SLIDE_WIDTH } from '../../../model/formats'
import type { Item } from '../../../model/types'
import library from '../../../backgrounds/library.json'
import { findSticker } from '../../../stickers/builtin'
import { FONTS } from '../../../text/fonts'
import { IDEAS } from '../index'
import { OCCASIONS } from '../occasions'

const H = FORMATS.portrait.height
const sampleFile = (p: string) => resolve(__dirname, '../../../../public/samples/themes', p)

test('idea ids are unique', () => {
  const ids = IDEAS.map((d) => d.id)
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
})

describe.each(IDEAS.map((d) => [`${d.occasion}/${d.id}`, d] as const))('%s', (_, d) => {
  const layout = d.build(d.slides, 'portrait')
  const items: Item[] = [...(layout.underlay ?? []), ...layout.decorations]
  const W = d.slides * SLIDE_WIDTH

  test('has a known occasion, kebab id and 2 to 10 slides', () => {
    expect(OCCASIONS.map((o) => o.id)).toContain(d.occasion)
    expect(d.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect(d.slides).toBeGreaterThanOrEqual(2)
    expect(d.slides).toBeLessThanOrEqual(10)
  })

  test('declares its slot count and ships a sample photo per slot', () => {
    expect(layout.slots).toHaveLength(d.slots)
    expect(d.samples.length).toBeGreaterThanOrEqual(d.slots)
    expect(d.samples.filter((p) => !existsSync(sampleFile(p)))).toEqual([])
    expect(d.samples.filter((p, i) => d.samples.indexOf(p) !== i)).toEqual([])
  })

  test('uses only shipped stickers, fonts and library backgrounds', () => {
    const stickers = items.flatMap((it) => (it.kind === 'sticker' && it.ref.set === 'builtin' ? [it.ref.id] : []))
    expect(stickers.filter((id) => !findSticker(id))).toEqual([])
    const fonts = items.flatMap((it) => (it.kind === 'text' ? [it.style.fontFamily] : []))
    expect(fonts.filter((f) => !FONTS.some((x) => x.family === f))).toEqual([])
    const bg = layout.background
    if (bg?.kind === 'image') expect(library.map((l) => l.id)).toContain(bg.source.id)
  })

  test('has text and keeps every element on the canvas', () => {
    expect(items.some((it) => it.kind === 'text' && it.text.trim().length > 0)).toBe(true)
    const off = [...layout.slots, ...items].filter((r) => r.x + r.width <= 0 || r.x >= W || r.y + r.height <= 0 || r.y >= H)
    expect(off).toEqual([])
  })

  test('gives photos at least 45% of the canvas', () => {
    const G = 8
    const cols = Math.ceil(W / G), rows = Math.ceil(H / G)
    const grid = new Uint8Array(cols * rows)
    for (const s of layout.slots) for (let x = Math.max(0, Math.floor(s.x / G)); x < Math.min(cols, Math.ceil((s.x + s.width) / G)); x++) for (let y = Math.max(0, Math.floor(s.y / G)); y < Math.min(rows, Math.ceil((s.y + s.height) / G)); y++) grid[y * cols + x] = 1
    expect(grid.reduce((a, v) => a + v, 0) / grid.length).toBeGreaterThanOrEqual(0.45)
  })

  test('bridges every cut between slides', () => {
    const spans = [...layout.slots, ...items].map((r) => [r.x, r.x + r.width])
    const open = Array.from({ length: d.slides - 1 }, (_, i) => (i + 1) * SLIDE_WIDTH).filter((cut) => !spans.some(([a, b]) => a < cut - 20 && b > cut + 20))
    expect(open).toEqual([])
  })
})

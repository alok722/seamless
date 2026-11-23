import { describe, expect, it } from 'vitest'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import { rotatedBounds } from '../../model/geometry'
import { item } from '../../model/testHelpers'
import type { Format } from '../../model/types'
import { listDesigned, signature, templateById } from '../catalog'
import { DESIGNED } from '../designed'

const FORMAT_KEYS = Object.keys(FORMATS) as Format[]

function each(cb: (id: string, slides: number, format: Format, declared: number) => void) {
  for (const d of DESIGNED)
    for (const format of FORMAT_KEYS)
      for (const slides of [d.slides - 1, d.slides, d.slides + 1].filter((n) => n >= 1)) cb(d.id, slides, format, d.slides)
}

describe('designed templates', () => {
  it('has at least 30 entries with unique ids, tags and a target photo count', () => {
    expect(DESIGNED.length).toBeGreaterThanOrEqual(30)
    expect(new Set(DESIGNED.map((d) => d.id)).size).toBe(DESIGNED.length)
    for (const d of DESIGNED) {
      expect(d.tags.length).toBeGreaterThan(0)
      expect(d.build(d.slides, 'portrait').slots).toHaveLength(d.slots)
    }
  })

  it('keeps every slot inside the canvas', () => {
    const bad: string[] = []
    each((id, slides, format) => {
      const H = FORMATS[format].height
      const W = slides * SLIDE_WIDTH
      for (const s of DESIGNED.find((d) => d.id === id)!.build(slides, format).slots) {
        const b = rotatedBounds(item(s))
        if (b.minX < -0.5 || b.minY < -0.5 || b.maxX > W + 0.5 || b.maxY > H + 0.5) bad.push(`${id} ${slides} ${format}`)
      }
    })
    expect(bad.slice(0, 10)).toEqual([])
  })

  it('never crosses a cut by less than 40 px', () => {
    const bad: string[] = []
    each((id, slides, format) => {
      for (const s of DESIGNED.find((d) => d.id === id)!.build(slides, format).slots) {
        const b = rotatedBounds(item(s))
        for (let k = 1; k < slides; k++) {
          const cut = k * SLIDE_WIDTH
          if (b.minX < cut && b.maxX > cut && Math.min(cut - b.minX, b.maxX - cut) < 40) bad.push(`${id} ${slides} ${format}`)
        }
      }
    })
    expect(bad.slice(0, 10)).toEqual([])
  })

  it('has unique signatures', () => {
    const sigs = DESIGNED.map((d) => signature(d.build(d.slides, 'portrait')))
    expect(new Set(sigs).size).toBe(sigs.length)
  })

  it('is listed within two photos of its slot count at its declared slide count only', () => {
    const d = DESIGNED[0]
    const ids = (n: number, slides: number) => listDesigned(n, slides, 'portrait').map((o) => o.id)
    expect(ids(d.slots, d.slides)).toContain(`designed:${d.id}`)
    expect(ids(d.slots + 2, d.slides)).toContain(`designed:${d.id}`)
    expect(ids(d.slots + 3, d.slides)).not.toContain(`designed:${d.id}`)
    expect(ids(d.slots, d.slides + 1)).not.toContain(`designed:${d.id}`)
    expect(listDesigned(d.slots, d.slides, 'portrait').every((o) => o.family === 'designed' && o.tags!.length > 0)).toBe(true)
  })

  it('resolves by id at any slide count for re-layout', () => {
    const d = DESIGNED[0]
    const o = templateById(`designed:${d.id}`, d.slots, d.slides + 2, 'square')
    expect(o?.id).toBe(`designed:${d.id}`)
    expect(o?.layout.slots).toHaveLength(d.slots)
    expect(templateById('designed:nope', 3, 2, 'portrait')).toBeNull()
  })
})

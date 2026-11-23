import { describe, expect, it, test } from 'vitest'
import { canvasSize, FORMATS } from '../formats'
import { coverSourceRect, hitPhotoSlot, isParked, itemsOnSlide, panCrop, readingOrder, rotatedBounds, zoomCrop } from '../geometry'
import { item } from '../testHelpers'

test('canvasSize: 4 portrait slides', () => {
  expect(canvasSize({ format: 'portrait', slides: 4 })).toEqual({ width: 4320, height: 1350 })
})

test('FORMATS heights', () => {
  expect([FORMATS.portrait.height, FORMATS.square.height, FORMATS.story.height, FORMATS.landscape.height]).toEqual([
    1350, 1080, 1920, 566,
  ])
})

test('coverSourceRect: wide image into square box, centered', () => {
  expect(coverSourceRect({ width: 2000, height: 1000 }, { width: 500, height: 500 }, { focusX: 0.5, focusY: 0.5, zoom: 1 })).toEqual({
    sx: 500,
    sy: 0,
    sw: 1000,
    sh: 1000,
  })
})

test('coverSourceRect: focus at left edge clamps', () => {
  expect(coverSourceRect({ width: 2000, height: 1000 }, { width: 500, height: 500 }, { focusX: 0, focusY: 0.5, zoom: 1 }).sx).toBe(0)
})

test('coverSourceRect: zoom 2 halves source', () => {
  expect(coverSourceRect({ width: 2000, height: 1000 }, { width: 500, height: 500 }, { focusX: 0.5, focusY: 0.5, zoom: 2 })).toEqual({
    sx: 750,
    sy: 250,
    sw: 500,
    sh: 500,
  })
})

test('rotatedBounds: 90deg swaps extents around center', () => {
  const b = rotatedBounds(item({ x: 0, y: 0, width: 200, height: 100, rotation: 90 }))
  expect(b.minX).toBeCloseTo(50)
  expect(b.maxX).toBeCloseTo(150)
  expect(b.minY).toBeCloseTo(-50)
  expect(b.maxY).toBeCloseTo(150)
})

test('isParked: item starting at canvas edge', () => {
  expect(isParked(item({ x: 2160, y: 0, width: 100, height: 100 }), 2160)).toBe(true)
})

test('isParked: item straddling edge is not parked', () => {
  expect(isParked(item({ x: 2100, y: 0, width: 100, height: 100 }), 2160)).toBe(false)
})

test('itemsOnSlide: straddling item appears on both slides', () => {
  const it = item({ x: 1000, y: 0, width: 200, height: 100 })
  expect(itemsOnSlide([it], 0, 1350)).toContain(it)
  expect(itemsOnSlide([it], 1, 1350)).toContain(it)
})

test('coverSourceRect: zero-size box returns finite full-image rect', () => {
  const r = coverSourceRect({ width: 200, height: 100 }, { width: 0, height: 0 }, { focusX: 0.5, focusY: 0.5, zoom: 1 })
  expect(r).toEqual({ sx: 0, sy: 0, sw: 200, sh: 100 })
})

describe('crop inside a frame', () => {
  const img = { width: 2000, height: 1000 }
  const box = { width: 500, height: 500 }
  const center = { focusX: 0.5, focusY: 0.5, zoom: 1 }

  it('panCrop moves focus opposite to drag', () => {
    expect(panCrop(img, box, center, 100, 0).focusX).toBeLessThan(0.5)
  })

  it('panCrop clamps at the image edge', () => {
    const c = panCrop(img, box, center, 100000, 0)
    expect(coverSourceRect(img, box, c).sx).toBe(0)
    expect(c.focusX).toBeCloseTo(0.25)
  })

  it('panning back from a clamped edge moves immediately', () => {
    const edge = panCrop(img, box, center, 100000, 0)
    expect(panCrop(img, box, edge, -10, 0).focusX).toBeGreaterThan(edge.focusX)
  })

  it('zoomCrop clamps to 1..5', () => {
    expect(zoomCrop(img, box, center, 100).zoom).toBe(5)
    expect(zoomCrop(img, box, center, 0.01).zoom).toBe(1)
  })

  it('zooming out re-clamps the focus', () => {
    const zoomed = panCrop(img, box, { ...center, zoom: 4 }, 100000, 0)
    const out = zoomCrop(img, box, zoomed, 0.25)
    expect(coverSourceRect(img, box, out).sx).toBe(0)
    expect(out.focusX).toBeCloseTo(0.25)
  })
})

describe('hitPhotoSlot', () => {
  it('returns the topmost frame and skips parked ones', () => {
    const a = item({ id: 'a', x: 0, y: 0, width: 400, height: 400 })
    const b = item({ id: 'b', x: 200, y: 0, width: 400, height: 400 })
    const parked = item({ id: 'p', x: 3000, y: 0, width: 400, height: 400 })
    expect(hitPhotoSlot([a, b], 2160, { x: 300, y: 100 })?.id).toBe('b')
    expect(hitPhotoSlot([a, b], 2160, { x: 100, y: 100 })?.id).toBe('a')
    expect(hitPhotoSlot([parked], 2160, { x: 3100, y: 100 })).toBeNull()
    expect(hitPhotoSlot([a], 2160, { x: 900, y: 100 })).toBeNull()
  })

  it('respects rotation', () => {
    const r = item({ id: 'r', x: 0, y: 0, width: 400, height: 100, rotation: 90 })
    expect(hitPhotoSlot([r], 2160, { x: 200, y: 200 })?.id).toBe('r')
    expect(hitPhotoSlot([r], 2160, { x: 20, y: 50 })).toBeNull()
  })
})

describe('readingOrder', () => {
  it('sorts by 100px row band, then x', () => {
    const items = [item({ id: 'c', x: 0, y: 700 }), item({ id: 'b', x: 500, y: 40 }), item({ id: 'a', x: 100, y: 60 })]
    expect(readingOrder(items).map((i) => i.id)).toEqual(['a', 'b', 'c'])
  })
})

test('hitPhotoSlot skips hidden frames', () => {
  const below = item({ id: 'below', x: 0, y: 0, width: 200, height: 200 })
  const hidden = item({ id: 'hidden', x: 0, y: 0, width: 200, height: 200, hidden: true })
  expect(hitPhotoSlot([below, hidden], 1080, { x: 100, y: 100 })?.id).toBe('below')
})

test('hitPhotoSlot never returns a locked frame and does not reach through it', () => {
  const below = item({ id: 'below', x: 0, y: 0, width: 200, height: 200 })
  const locked = item({ id: 'locked', x: 0, y: 0, width: 200, height: 200, locked: true })
  expect(hitPhotoSlot([locked], 1080, { x: 100, y: 100 })).toBeNull()
  expect(hitPhotoSlot([below, locked], 1080, { x: 100, y: 100 })).toBeNull()
  expect(hitPhotoSlot([locked, below], 1080, { x: 100, y: 100 })?.id).toBe('below')
})

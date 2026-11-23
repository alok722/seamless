import { expect, test } from 'vitest'
import { canvasSize, FORMATS } from './formats'
import { coverSourceRect, isParked, itemsOnSlide, rotatedBounds } from './geometry'
import { item } from './testHelpers'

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

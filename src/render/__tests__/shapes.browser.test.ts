import { expect, test } from 'vitest'
import type { ShapeItem } from '../../model/types'
import { assetsOf } from '../assets'
import { drawItem, shapeHitPath } from '../draw'

function shape(partial: Partial<ShapeItem>): ShapeItem {
  return { id: 'sh', kind: 'shape', shape: 'rect', fill: '#ff0000', seed: 1, x: 0, y: 0, width: 200, height: 100, rotation: 0, opacity: 1, origin: 'user', ...partial }
}

function render(item: ShapeItem) {
  const c = document.createElement('canvas')
  c.width = 200
  c.height = 100
  drawItem(c.getContext('2d')!, item, assetsOf())
  return (x: number, y: number) => [...c.getContext('2d')!.getImageData(x, y, 1, 1).data]
}

test('rect fills its box and rounds its corners', () => {
  const px = render(shape({ cornerRadius: 30 }))
  expect(px(100, 50)).toEqual([255, 0, 0, 255])
  expect(px(1, 1)[3]).toBe(0)
  expect(px(100, 1)).toEqual([255, 0, 0, 255])
})

test('rect with no fill draws only its stroke inside the box', () => {
  const px = render(shape({ fill: 'none', stroke: { color: '#0000ff', width: 10 } }))
  expect(px(100, 50)[3]).toBe(0)
  expect(px(100, 2)).toEqual([0, 0, 255, 255])
  expect(px(2, 50)).toEqual([0, 0, 255, 255])
})

test('ellipse fills its centre and leaves the corners clear', () => {
  const px = render(shape({ shape: 'ellipse', fill: '#00ff00' }))
  expect(px(100, 50)).toEqual([0, 255, 0, 255])
  expect(px(3, 3)[3]).toBe(0)
})

test('line draws along the horizontal midline', () => {
  const px = render(shape({ shape: 'line', stroke: { color: '#0000ff', width: 8 } }))
  expect(px(100, 50)).toEqual([0, 0, 255, 255])
  expect(px(100, 40)[3]).toBe(0)
  expect(px(100, 60)[3]).toBe(0)
})

test('arrow has a head three times the stroke width', () => {
  const px = render(shape({ shape: 'arrow', stroke: { color: '#0000ff', width: 8 } }))
  expect(px(40, 50)).toEqual([0, 0, 255, 255])
  expect(px(40, 40)[3]).toBe(0)
  expect(px(190, 50)).toEqual([0, 0, 255, 255])
  expect(px(180, 41)[3]).toBeGreaterThan(0)
  expect(px(165, 50)[3]).toBeGreaterThan(0)
  expect(px(160, 41)[3]).toBe(0)
})

test('a thick arrow or line stays inside its box', () => {
  for (const kind of ['arrow', 'line'] as const) {
    const c = document.createElement('canvas')
    c.width = 400
    c.height = 400
    const ctx = c.getContext('2d')!
    drawItem(ctx, shape({ shape: kind, x: 100, y: 160, width: 200, height: 80, stroke: { color: '#0000ff', width: 60 } }), assetsOf())
    const d = ctx.getImageData(0, 0, 400, 400).data
    let outside = 0
    for (let y = 0; y < 400; y++) for (let x = 0; x < 400; x++) if (d[(y * 400 + x) * 4 + 3] > 0 && (y < 160 || y >= 240 || x < 100 || x >= 300)) outside++
    expect(outside, kind).toBe(0)
  }
})

test('outline shapes and lines are hit only near their stroke', () => {
  const c = document.createElement('canvas').getContext('2d')!
  const outline = shapeHitPath(shape({ fill: 'none', stroke: { color: '#000000', width: 4 } }), 12)
  expect(c.isPointInPath(outline, 100, 50)).toBe(false)
  expect(c.isPointInPath(outline, 100, 3)).toBe(true)
  const ring = shapeHitPath(shape({ shape: 'ellipse', fill: 'none', stroke: { color: '#000000', width: 4 } }), 12)
  expect(c.isPointInPath(ring, 100, 50)).toBe(false)
  expect(c.isPointInPath(ring, 100, 3)).toBe(true)
  const line = shapeHitPath(shape({ shape: 'line', stroke: { color: '#000000', width: 4 } }), 12)
  expect(c.isPointInPath(line, 100, 50)).toBe(true)
  expect(c.isPointInPath(line, 100, 20)).toBe(false)
  expect(c.isPointInPath(shapeHitPath(shape({}), 12), 100, 50)).toBe(true)
})

import { expect, test } from 'vitest'
import type { ShapeItem } from '../model/types'
import { assetsOf } from './assets'
import { drawItem } from './draw'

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

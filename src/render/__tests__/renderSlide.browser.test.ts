import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item } from '../../model/testHelpers'
import type { Item, PhotoItem, ProjectDoc } from '../../model/types'
import { assetsOf } from '../assets'
import { renderSlide, renderStrip, type ImageSource } from '../renderSlide'

function solid(color: string, w = 100, h = 100) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, w, h)
  return c
}

function gradient(w = 400, h = 100) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, w, 0)
  g.addColorStop(0, '#000')
  g.addColorStop(1, '#fff')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  return c
}

const red = solid('#ff0000')
const grad = gradient()

function photo(photoId: string, p: Partial<PhotoItem>): Item {
  return item({ photoId, ...p })
}

function doc2Slides(items: Item[]): ProjectDoc {
  return { ...createProject({ slides: 2 }), items }
}

function imgs(map: Record<string, ImageSource>) {
  return assetsOf(new Map(Object.entries(map)))
}

function rgb(c: HTMLCanvasElement, x: number, y: number) {
  const d = c.getContext('2d')!.getImageData(x, y, 1, 1).data
  return [d[0], d[1], d[2]]
}

test('slide canvas has export size', () => {
  const c = renderSlide(doc2Slides([]), imgs({}), 0)
  expect([c.width, c.height]).toEqual([1080, 1350])
  expect(rgb(c, 500, 500)).toEqual([255, 255, 255])
})

test('no seam: photo straddling cut fills both edge columns', () => {
  const d = doc2Slides([photo('r', { x: 540, y: 0, width: 1080, height: 1350 })])
  const s0 = renderSlide(d, imgs({ r: red }), 0)
  const s1 = renderSlide(d, imgs({ r: red }), 1)
  for (const y of [0, 675, 1349]) {
    expect(rgb(s0, 1079, y)).toEqual([255, 0, 0])
    expect(rgb(s1, 0, y)).toEqual([255, 0, 0])
  }
  expect(rgb(s0, 539, 675)).toEqual([255, 255, 255])
})

test('gradient is continuous across the cut', () => {
  const d = doc2Slides([photo('g', { x: 0, y: 0, width: 2160, height: 1350 })])
  const a = rgb(renderSlide(d, imgs({ g: grad }), 0), 1079, 675)[0]
  const b = rgb(renderSlide(d, imgs({ g: grad }), 1), 0, 675)[0]
  expect(Math.abs(a - b)).toBeLessThanOrEqual(3)
})

test('parked item is not rendered', () => {
  const d = doc2Slides([photo('r', { x: 2160, y: 0, width: 500, height: 500 })])
  expect(rgb(renderSlide(d, imgs({ r: red }), 1), 1079, 250)).toEqual([255, 255, 255])
})

test('hidden item is not rendered in slides or strip', () => {
  const d = doc2Slides([photo('r', { x: 0, y: 0, width: 500, height: 500, hidden: true })])
  expect(rgb(renderSlide(d, imgs({ r: red }), 0), 250, 250)).toEqual([255, 255, 255])
  expect(rgb(renderStrip(d, imgs({ r: red }), 1350), 250, 250)).toEqual([255, 255, 255])
})

test('flipX mirrors the photo', () => {
  const d = doc2Slides([photo('g', { x: 0, y: 0, width: 400, height: 100, flipX: true })])
  const c = renderSlide(d, imgs({ g: grad }), 0)
  expect(rgb(c, 10, 50)[0]).toBeGreaterThan(200)
  expect(rgb(c, 390, 50)[0]).toBeLessThan(50)
})

test('rotation 90 about center', () => {
  const d = doc2Slides([photo('r', { x: 0, y: 0, width: 400, height: 100, rotation: 90 })])
  const c = renderSlide(d, imgs({ r: red }), 0)
  expect(rgb(c, 200, 200)).toEqual([255, 0, 0])
  expect(rgb(c, 10, 50)).toEqual([255, 255, 255])
})

test('later items draw on top', () => {
  const blue = solid('#0000ff')
  const d = doc2Slides([photo('r', { x: 0, y: 0, width: 200, height: 200 }), photo('b', { x: 100, y: 0, width: 200, height: 200 })])
  expect(rgb(renderSlide(d, imgs({ r: red, b: blue }), 0), 150, 100)).toEqual([0, 0, 255])
})

test('missing image and null photoId draw nothing', () => {
  const d = doc2Slides([photo('gone', { x: 0, y: 0, width: 200, height: 200 }), item({ x: 300, y: 0, width: 200, height: 200 })])
  const c = renderSlide(d, imgs({}), 0)
  expect(rgb(c, 100, 100)).toEqual([255, 255, 255])
  expect(rgb(c, 400, 100)).toEqual([255, 255, 255])
})

test('background color fills slide', () => {
  const d = { ...doc2Slides([]), background: { kind: 'solid' as const, color: '#00ff00' } }
  expect(rgb(renderSlide(d, imgs({}), 1), 10, 10)).toEqual([0, 255, 0])
})

test('cover crop uses image center for mismatched aspect', () => {
  const half = document.createElement('canvas')
  half.width = 200
  half.height = 100
  const ctx = half.getContext('2d')!
  ctx.fillStyle = '#ff0000'
  ctx.fillRect(0, 0, 50, 100)
  ctx.fillStyle = '#0000ff'
  ctx.fillRect(50, 0, 150, 100)
  const d = doc2Slides([photo('h', { x: 0, y: 0, width: 100, height: 100 })])
  expect(rgb(renderSlide(d, imgs({ h: half }), 0), 2, 50)).toEqual([0, 0, 255])
})

test('renderStrip background reaches the last column when width rounds up', () => {
  const d: ProjectDoc = { ...createProject({ slides: 2, format: 'landscape' }), background: { kind: 'solid', color: '#00ff00' } }
  const c = renderStrip(d, imgs({}), 160)
  expect(c.width).toBe(611)
  const a = c.getContext('2d')!.getImageData(610, 80, 1, 1).data
  expect([a[0], a[1], a[2], a[3]]).toEqual([0, 255, 0, 255])
})

test('renderStrip is whole canvas scaled to target height', () => {
  const d = doc2Slides([photo('r', { x: 1080, y: 0, width: 1080, height: 1350 })])
  const c = renderStrip(d, imgs({ r: red }), 135)
  expect([c.width, c.height]).toEqual([216, 135])
  expect(rgb(c, 200, 60)).toEqual([255, 0, 0])
  expect(rgb(c, 50, 60)).toEqual([255, 255, 255])
})

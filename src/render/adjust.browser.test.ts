import { expect, test } from 'vitest'
import { item } from '../model/testHelpers'
import type { PhotoItem } from '../model/types'
import { adjustedSource } from './adjustCache'
import { assetsOf } from './assets'
import { drawItem } from './draw'

function source(w = 120, h = 90) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, '#c86432')
  g.addColorStop(0.5, '#5a8cc8')
  g.addColorStop(1, '#e6d250')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  return c
}

function render(it: PhotoItem, img: HTMLCanvasElement, scale = 1) {
  const c = document.createElement('canvas')
  c.width = Math.round(it.width * scale)
  c.height = Math.round(it.height * scale)
  const ctx = c.getContext('2d')!
  ctx.scale(scale, scale)
  drawItem(ctx, it, assetsOf(new Map([['p', img]])))
  return c
}

function px(c: HTMLCanvasElement, x: number, y: number) {
  return [...c.getContext('2d')!.getImageData(Math.round(x), Math.round(y), 1, 1).data].slice(0, 3)
}

const flat = (color: string) => {
  const c = source(100, 100)
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 100, 100)
  return c
}

test('warm raises the red to blue ratio', () => {
  const img = flat('#808080')
  const [r0, , b0] = px(render(item({ photoId: 'p' }), img), 50, 50)
  const [r1, , b1] = px(render(item({ photoId: 'p', filter: 'warm' }), img), 50, 50)
  expect(r1 / b1).toBeGreaterThan(r0 / b0)
})

test('vignette darkens the corners and keeps the centre', () => {
  const img = flat('#c8c8c8')
  const plain = render(item({ photoId: 'p', width: 200, height: 200 }), img)
  const vig = render(item({ photoId: 'p', width: 200, height: 200, adjust: { vignette: 80 } }), img)
  expect(px(vig, 3, 3)[0]).toBeLessThan(px(plain, 3, 3)[0] - 40)
  for (let k = 0; k < 3; k++) expect(Math.abs(px(vig, 100, 100)[k] - px(plain, 100, 100)[k])).toBeLessThanOrEqual(2)
})

test('bw still gives equal channels and matches the old grayscale filter', () => {
  const img = source()
  const it = item({ photoId: 'p', width: 120, height: 90, filter: 'bw' })
  const out = render(it, img)
  const old = document.createElement('canvas')
  old.width = 120
  old.height = 90
  const octx = old.getContext('2d')!
  octx.filter = 'grayscale(1)'
  octx.drawImage(img, 0, 0)
  for (const [x, y] of [[10, 10], [60, 45], [110, 80]]) {
    const [r, g, b] = px(out, x, y)
    expect(Math.max(Math.abs(r - g), Math.abs(g - b))).toBeLessThanOrEqual(1)
    const o = px(old, x, y)
    for (let k = 0; k < 3; k++) expect(Math.abs(px(out, x, y)[k] - o[k])).toBeLessThanOrEqual(1)
  }
})

test('scale 1 and scale 0.5 agree at the same relative points', () => {
  const img = source(400, 300)
  const it = item({ photoId: 'p', width: 400, height: 300, filter: 'film', filterAmount: 60, adjust: { exposure: 30, vignette: 40 } })
  const big = render(it, img, 1)
  const small = render(it, img, 0.5)
  for (const [fx, fy] of [[0.2, 0.3], [0.5, 0.5], [0.8, 0.7], [0.1, 0.9]]) {
    const a = px(big, fx * 400, fy * 300)
    const b = px(small, fx * 200, fy * 150)
    for (let k = 0; k < 3; k++) expect(Math.abs(a[k] - b[k])).toBeLessThanOrEqual(6)
  }
})

test('the cache reuses canvases and keeps two keys per source', () => {
  const img = source()
  const base = item({ photoId: 'p' })
  expect(adjustedSource(img, base)).toBe(img)
  const a = adjustedSource(img, { ...base, filter: 'warm' })
  expect(a).not.toBe(img)
  expect(adjustedSource(img, { ...base, filter: 'warm' })).toBe(a)
  const b = adjustedSource(img, { ...base, filter: 'cool' })
  expect(adjustedSource(img, { ...base, filter: 'warm' })).toBe(a)
  expect(adjustedSource(img, { ...base, filter: 'cool' })).toBe(b)
  adjustedSource(img, { ...base, filter: 'vivid' })
  expect(adjustedSource(img, { ...base, filter: 'cool' })).toBe(b)
  expect(adjustedSource(img, { ...base, filter: 'warm' })).not.toBe(a)
})

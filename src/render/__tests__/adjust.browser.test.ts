import { expect, test } from 'vitest'
import { item } from '../../model/testHelpers'
import type { PhotoItem } from '../../model/types'
import { adjustedPatch } from '../adjustCache'
import { assetsOf } from '../assets'
import { drawItem } from '../draw'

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

function scaled(src: HTMLCanvasElement, k: number) {
  const c = document.createElement('canvas')
  c.width = src.width * k
  c.height = src.height * k
  c.getContext('2d')!.drawImage(src, 0, 0, c.width, c.height)
  return c
}

test('grain and sharpen look the same from a preview and from a large original', () => {
  const preview = source(400, 300)
  const original = scaled(preview, 4)
  const it = item({ photoId: 'p', width: 400, height: 300, filter: 'film', adjust: { grain: 80, sharpen: 60 } })
  const a = render(it, preview)
  const b = render(it, original)
  let worst = 0
  for (let y = 20; y < 280; y += 37) for (let x = 20; x < 380; x += 41) for (let k = 0; k < 3; k++) worst = Math.max(worst, Math.abs(px(a, x, y)[k] - px(b, x, y)[k]))
  expect(worst).toBeLessThanOrEqual(8)
})

test('the adjusted patch is sized to the drawn output, not the source', () => {
  const original = scaled(source(400, 300), 4)
  const it = item({ photoId: 'p', width: 400, height: 300, filter: 'warm' })
  const patch = adjustedPatch(original, it, { sx: 0, sy: 0, sw: 1600, sh: 1200 }, 400, 300, 0.5)
  expect(patch && [patch.width, patch.height]).toEqual([200, 150])
  expect(adjustedPatch(original, it, { sx: 0, sy: 0, sw: 1600, sh: 1200 }, 400, 300, 0.5)).toBe(patch)
  expect(adjustedPatch(original, item({ photoId: 'p', width: 400, height: 300 }), { sx: 0, sy: 0, sw: 1600, sh: 1200 }, 400, 300, 0.5)).toBeNull()
})

import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import type { Background, ProjectDoc, TextureStyle } from '../../model/types'
import { rng } from '../../templates/random'
import { assetsOf, backgroundCanvas } from '../assets'
import { drawBackground } from '../draw'
import { renderSlide, renderStrip } from '../renderSlide'
import { TEXTURE_STYLES } from '../textures'

const px = (c: HTMLCanvasElement, x: number, y: number) => [...c.getContext('2d')!.getImageData(x, y, 1, 1).data]
const column = (c: HTMLCanvasElement, x: number) => [...c.getContext('2d')!.getImageData(x, 0, 1, c.height).data]
const within = (a: number[], b: number[], tol: number) => a.every((v, i) => Math.abs(v - b[i]) <= tol)

function gradientImage(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  const g = ctx.createLinearGradient(0, 0, w, 0)
  g.addColorStop(0, '#ff0000')
  g.addColorStop(1, '#0000ff')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  return c
}

function noiseTile(size: number) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const data = ctx.createImageData(size, size)
  const r = rng(42)
  for (let i = 0; i < data.data.length; i += 4) {
    data.data[i] = r() * 255
    data.data[i + 1] = r() * 255
    data.data[i + 2] = r() * 255
    data.data[i + 3] = 255
  }
  ctx.putImageData(data, 0, 0)
  return c
}

const image = (fit: 'cover' | 'tile', extra: Partial<Extract<Background, { kind: 'image' }>> = {}): Background => ({
  kind: 'image',
  source: { set: 'library', id: 'x' },
  fit,
  scale: 1,
  blur: 0,
  dim: 0,
  ...extra,
})

function render(doc: ProjectDoc, img: HTMLCanvasElement) {
  const assets = assetsOf(new Map(), backgroundCanvas(doc, new Map(), Infinity, img))
  return Array.from({ length: doc.slides }, (_, i) => renderSlide(doc, assets, i))
}

test('a cover image spans the whole canvas with no seam at the cuts', () => {
  const doc: ProjectDoc = { ...createProject({ slides: 4 }), background: image('cover') }
  const slides = render(doc, gradientImage(1200, 400))
  const left = px(slides[0], 0, 675)
  const right = px(slides[3], 1079, 675)
  expect(left[0]).toBeGreaterThan(240)
  expect(left[2]).toBeLessThan(15)
  expect(right[2]).toBeGreaterThan(240)
  expect(right[0]).toBeLessThan(15)
  for (let i = 0; i < 3; i++) expect(within(column(slides[i], 1079), column(slides[i + 1], 0), 6), `cut ${i + 1}`).toBe(true)
})

test('an image background without its image draws white and dims like a photo', () => {
  const doc: ProjectDoc = { ...createProject({ slides: 1 }), background: image('cover', { dim: 0.5 }) }
  const c = document.createElement('canvas')
  c.width = 1080
  c.height = 1350
  drawBackground(c.getContext('2d')!, doc, assetsOf(), 1080, 1350)
  expect(within(px(c, 500, 500), [128, 128, 128, 255], 2)).toBe(true)
})

test('blur and dim apply to an image background the same in every slide', () => {
  const doc: ProjectDoc = { ...createProject({ slides: 2 }), background: image('cover', { blur: 30, dim: 0.4 }) }
  const slides = render(doc, gradientImage(1200, 400))
  const sharp = render({ ...doc, background: image('cover') }, gradientImage(1200, 400))
  expect(px(slides[0], 0, 675)[0]).toBeLessThan(px(sharp[0], 0, 675)[0] * 0.7)
  expect(within(column(slides[0], 1079), column(slides[1], 0), 6)).toBe(true)
})

test('a tiled image repeats exactly one tile apart, across the cuts too', () => {
  const doc: ProjectDoc = { ...createProject({ slides: 4 }), background: image('tile', { scale: 1.5 }) }
  const tile = noiseTile(64)
  const assets = assetsOf(new Map(), backgroundCanvas(doc, new Map(), Infinity, tile))
  const strip = renderStrip(doc, assets, 1350)
  for (const [x, y] of [[10, 10], [1050, 300], [2150, 777], [3000, 1300]]) expect(within(px(strip, x, y), px(strip, x + 96, y), 2), `${x},${y}`).toBe(true)
  expect(within(px(strip, 10, 10), px(strip, 10, 10 + 96), 2)).toBe(true)
  const slide1 = renderSlide(doc, assets, 1)
  expect(within(column(slide1, 0), column(strip, 1080), 2)).toBe(true)
  expect(px(strip, 10, 10).join()).not.toBe(px(strip, 40, 10).join())
})

const texture = (style: TextureStyle, seed: number): Background => ({ kind: 'pattern', style, colors: ['#e8ddd0', '#b9a58f', '#6d5a48', '#f4efe8'], seed })

test('every generated texture is deterministic for a seed and differs for another', () => {
  expect(TEXTURE_STYLES.length).toBeGreaterThanOrEqual(10)
  for (const style of TEXTURE_STYLES) {
    const draw = (seed: number) => {
      const c = document.createElement('canvas')
      c.width = 400
      c.height = 200
      drawBackground(c.getContext('2d')!, { ...createProject({ slides: 1 }), background: texture(style, seed) }, assetsOf(), 400, 200)
      return [...c.getContext('2d')!.getImageData(0, 0, 400, 200).data]
    }
    const a = draw(11)
    expect(a.some((v, i) => i % 4 !== 3 && v !== a[0]), style).toBe(true)
    expect(a.join() === draw(11).join(), style).toBe(true)
    expect(a.join() !== draw(12).join(), style).toBe(true)
  }
})

test('generated textures continue across the cuts', () => {
  for (const style of TEXTURE_STYLES) {
    const doc: ProjectDoc = { ...createProject({ slides: 2 }), background: texture(style, 5) }
    const strip = renderStrip(doc, assetsOf(), 1350)
    expect(within(column(renderSlide(doc, assetsOf(), 0), 1079), column(strip, 1079), 2), style).toBe(true)
    expect(within(column(renderSlide(doc, assetsOf(), 1), 0), column(strip, 1080), 2), style).toBe(true)
  }
})

test('a texture for 4 slides generates within 200 ms and redraws from cache', () => {
  for (const [i, style] of TEXTURE_STYLES.entries()) {
    const doc: ProjectDoc = { ...createProject({ slides: 4 }), background: texture(style, 900 + i) }
    const t0 = performance.now()
    renderSlide(doc, assetsOf(), 0)
    const first = performance.now() - t0
    const t1 = performance.now()
    renderSlide(doc, assetsOf(), 1)
    const again = performance.now() - t1
    expect(first, style).toBeLessThan(200)
    expect(again, style).toBeLessThan(40)
  }
})

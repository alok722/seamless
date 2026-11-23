import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item } from '../../model/testHelpers'
import type { Background, ProjectDoc, ShapeItem } from '../../model/types'
import { assetsOf } from '../assets'
import { drawBackground, drawItem } from '../draw'
import { renderSlide, renderStrip } from '../renderSlide'

function solid(color: string, w = 200, h = 200) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, w, h)
  return c
}

function stripes(w = 400, h = 400) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  for (let x = 0; x < w; x += 20) {
    ctx.fillStyle = (x / 20) % 2 ? '#2266dd' : '#ee8833'
    ctx.fillRect(x, 0, 20, h)
  }
  return c
}

function surface(w: number, h: number, fill?: string) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  if (fill) {
    ctx.fillStyle = fill
    ctx.fillRect(0, 0, w, h)
  }
  return { c, ctx }
}

const px = (c: HTMLCanvasElement, x: number, y: number) => [...c.getContext('2d')!.getImageData(x, y, 1, 1).data]
const column = (c: HTMLCanvasElement, x: number) => [...c.getContext('2d')!.getImageData(x, 0, 1, c.height).data]
const near = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]) <= 2)
const edgePixelsOff = (a: number[], b: number[]) => new Set(a.flatMap((v, i) => (Math.abs(v - b[i]) > 2 ? [i >> 2] : []))).size

function seamCheck(doc: ProjectDoc, assets = assetsOf(new Map([['s', stripes()]]))) {
  if (doc.background.kind === 'pattern') {
    const strip = renderStrip(doc, assets, 1350)
    expect(near(column(renderSlide(doc, assets, 0), 1079), column(strip, 1079))).toBe(true)
    expect(near(column(renderSlide(doc, assets, 1), 0), column(strip, 1080))).toBe(true)
    return
  }
  const shifted = renderSlide({ ...doc, items: doc.items.map((i) => ({ ...i, x: i.x - 1079 })) }, assets, 0)
  expect(edgePixelsOff(column(renderSlide(doc, assets, 0), 1079), column(shifted, 0))).toBeLessThanOrEqual(8)
  expect(edgePixelsOff(column(renderSlide(doc, assets, 1), 0), column(shifted, 1))).toBeLessThanOrEqual(8)
}

test('torn mask photo across a cut lines up', () => {
  const doc: ProjectDoc = {
    ...createProject({ slides: 2 }),
    items: [item({ photoId: 's', x: 700, y: 300, width: 800, height: 600, mask: { kind: 'torn', seed: 7, edges: ['top', 'bottom'] } })],
  }
  seamCheck(doc)
})

test('path mask photo across a cut lines up', () => {
  const d = 'M0 0.2 C0.3 0 0.7 0.4 1 0.1 L1 0.9 C0.7 1 0.3 0.6 0 0.85 Z'
  const doc: ProjectDoc = { ...createProject({ slides: 2 }), items: [item({ photoId: 's', x: 500, y: 200, width: 1100, height: 800, mask: { kind: 'path', d } })] }
  seamCheck(doc)
})

test('ellipse mask leaves corners transparent', () => {
  const { c, ctx } = surface(200, 200)
  drawItem(ctx, item({ photoId: 'r', width: 200, height: 200, mask: { kind: 'ellipse' } }), assetsOf(new Map([['r', solid('#ff0000')]])))
  expect(px(c, 4, 4)[3]).toBe(0)
  expect(px(c, 100, 100).slice(0, 3)).toEqual([255, 0, 0])
})

test('every mask kind draws the photo at the centre and nothing in a corner', () => {
  for (const mask of [{ kind: 'arch' }, { kind: 'heart' }, { kind: 'blob', seed: 3 }] as const) {
    const { c, ctx } = surface(200, 200)
    drawItem(ctx, item({ photoId: 'r', width: 200, height: 200, mask }), assetsOf(new Map([['r', solid('#ff0000')]])))
    expect(px(c, 100, 110).slice(0, 3), mask.kind).toEqual([255, 0, 0])
    expect(px(c, 2, 2)[3], mask.kind).toBe(0)
  }
})

test('polaroid bottom margin is thicker than its top margin', () => {
  const { c, ctx } = surface(300, 400)
  drawItem(ctx, item({ photoId: 'r', width: 300, height: 400, frame: 'polaroid', borderColor: '#ffffff' }), assetsOf(new Map([['r', solid('#ff0000')]])))
  const red = (y: number) => {
    const [r, g] = px(c, 150, y)
    return r > 200 && g < 60
  }
  let top = 0
  while (top < 399 && !red(top)) top++
  let bottom = 399
  while (bottom > 0 && !red(bottom)) bottom--
  expect(px(c, 150, 2).slice(0, 3)).toEqual([255, 255, 255])
  expect(399 - bottom).toBeGreaterThan(2 * top)
})

test('keyline draws a dark line between paper and photo', () => {
  const { c, ctx } = surface(300, 300)
  drawItem(ctx, item({ photoId: 'r', width: 300, height: 300, frame: 'keyline', borderColor: '#ffffff' }), assetsOf(new Map([['r', solid('#ff0000')]])))
  const row = [...Array(150).keys()].map((x) => px(c, x, 150))
  const firstDark = row.findIndex(([r, g, b]) => r < 80 && g < 80 && b < 80)
  const firstRed = row.findIndex(([r, g]) => r > 200 && g < 60)
  expect(firstDark).toBeGreaterThan(0)
  expect(firstDark).toBeLessThan(firstRed)
})

test('film and filmstrip frames are dark around the photo', () => {
  for (const frame of ['film', 'filmstrip'] as const) {
    const { c, ctx } = surface(300, 400)
    drawItem(ctx, item({ photoId: 'r', width: 300, height: 400, frame }), assetsOf(new Map([['r', solid('#ff0000')]])))
    const [r, g, b] = px(c, 4, 200)
    expect(Math.max(r, g, b), frame).toBeLessThan(80)
    expect(px(c, 150, 200).slice(0, 3), frame).toEqual([255, 0, 0])
  }
})

test('bw filter removes colour', () => {
  const { c, ctx } = surface(100, 100)
  drawItem(ctx, item({ photoId: 'r', width: 100, height: 100, filter: 'bw' }), assetsOf(new Map([['r', solid('#ff2000')]])))
  const [r, g, b] = px(c, 50, 50)
  expect(Math.max(Math.abs(r - g), Math.abs(g - b))).toBeLessThanOrEqual(1)
})

test('photo shadow darkens pixels outside the frame', () => {
  const { c, ctx } = surface(300, 300, '#ffffff')
  drawItem(ctx, item({ photoId: 'r', x: 60, y: 60, width: 160, height: 160, shadow: { color: 'rgba(0,0,0,0.6)', blur: 20, offsetY: 16 } }), assetsOf(new Map([['r', solid('#ff0000')]])))
  expect(px(c, 140, 232)[0]).toBeLessThan(240)
})

const pattern = (style: 'waves' | 'blobs' | 'radial' | 'grain', seed: number): Background => ({ kind: 'pattern', style, colors: ['#e8ecf4', '#efe6df', '#d9dfd6', '#c9ccd3'], seed })

test('pattern backgrounds are seeded', () => {
  for (const style of ['waves', 'blobs', 'radial', 'grain'] as const) {
    const draw = (seed: number) => {
      const { ctx } = surface(400, 200)
      drawBackground(ctx, { ...createProject({ slides: 1 }), background: pattern(style, seed) }, assetsOf(), 400, 200)
      return [...ctx.getImageData(0, 0, 400, 200).data]
    }
    const a = draw(1)
    const b = draw(2)
    expect(a.join() === draw(1).join(), style).toBe(true)
    expect(a.some((v) => v !== 0), style).toBe(true)
    expect(a.join() !== b.join(), style).toBe(true)
  }
})

test('waves and grain continue across a cut', () => {
  for (const style of ['waves', 'grain'] as const) {
    seamCheck({ ...createProject({ slides: 2 }), background: pattern(style, 4) })
  }
})

test('torn strip shape across a cut lines up', () => {
  const strip: ShapeItem = { id: 'sh', kind: 'shape', shape: 'torn-strip', fill: '#f4efe6', seed: 5, x: 600, y: 600, width: 900, height: 160, rotation: -4, opacity: 1, origin: 'user' }
  const doc: ProjectDoc = { ...createProject({ slides: 2 }), background: { kind: 'solid', color: '#334455' }, items: [strip] }
  seamCheck(doc)
  const { c, ctx } = surface(1000, 400, '#334455')
  drawItem(ctx, { ...strip, x: 50, y: 120, rotation: 0 }, assetsOf())
  expect(px(c, 500, 200).slice(0, 3)).toEqual([244, 239, 230])
})

test('a shadow never darkens a half transparent photo', () => {
  const { c, ctx } = surface(300, 300, '#ffffff')
  drawItem(ctx, item({ photoId: 'r', x: 60, y: 60, width: 160, height: 160, opacity: 0.5, shadow: { color: 'rgba(0,0,0,0.6)', blur: 20, offsetY: 16 } }), assetsOf(new Map([['r', solid('#ffffff')]])))
  expect(px(c, 140, 140)[0]).toBeGreaterThanOrEqual(253)
  expect(px(c, 140, 232)[0]).toBeLessThan(250)
})

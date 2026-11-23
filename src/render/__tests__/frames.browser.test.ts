import { expect, test } from 'vitest'
import { item } from '../../model/testHelpers'
import type { FrameStyle, PhotoItem } from '../../model/types'
import { assetsOf } from '../assets'
import { drawItem } from '../draw'
import { frameInsets, photoBox } from '../masks'

const NEW_FRAMES = ['tape', 'matte', 'stamp', 'negative', 'corners', 'card', 'instant'] as const satisfies readonly FrameStyle[]

function solid(color: string, w = 200, h = 200) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, w, h)
  return c
}

function surface(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return { c, ctx: c.getContext('2d')! }
}

const px = (c: HTMLCanvasElement, x: number, y: number) => [...c.getContext('2d')!.getImageData(Math.round(x), Math.round(y), 1, 1).data]
const isRed = ([r, g, b, a]: number[]) => r > 200 && g < 60 && b < 60 && a > 200
const isWhite = ([r, g, b, a]: number[]) => r > 245 && g > 245 && b > 245 && a > 245

function draw(frame: FrameStyle, partial: Partial<PhotoItem> = {}, size = { w: 400, h: 500 }, pad = 0) {
  const { c, ctx } = surface(size.w + 2 * pad, size.h + 2 * pad)
  const it = item({ photoId: 'r', x: pad, y: pad, width: size.w, height: size.h, frame, borderColor: '#ffffff', ...partial })
  drawItem(ctx, it, assetsOf(new Map([['r', solid('#ff0000')]])))
  return { c, it, box: photoBox(it), ins: frameInsets(frame, size.w, size.h) }
}

test('every new frame leaves a visible margin and keeps the photo inside its insets', () => {
  for (const frame of NEW_FRAMES) {
    const { c, box, ins } = draw(frame)
    expect(Math.min(ins.l, ins.t, ins.r, ins.b), frame).toBeGreaterThan(5)
    expect(box.x + box.width, frame).toBeLessThan(400)
    expect(box.y + box.height, frame).toBeLessThan(500)
    expect(isRed(px(c, box.x + box.width / 2, box.y + box.height / 2)), frame).toBe(true)
    expect(isRed(px(c, box.x + box.width / 2, box.y + box.height - 3)), frame).toBe(true)
    expect(isRed(px(c, box.x + box.width / 2, box.y - 3)), frame).toBe(false)
    expect(isRed(px(c, box.x - 3, box.y + box.height / 2)), frame).toBe(false)
    expect(isRed(px(c, box.x + box.width + 3, box.y + box.height / 2)), frame).toBe(false)
    expect(isRed(px(c, box.x + box.width / 2, box.y + box.height + 3)), frame).toBe(false)
  }
})

test('every new frame draws frame pixels on an empty slot', () => {
  for (const frame of NEW_FRAMES) {
    const { c, ctx } = surface(400, 500)
    drawItem(ctx, item({ width: 400, height: 500, frame, borderColor: '#ffffff' }), assetsOf())
    const data = ctx.getImageData(0, 0, 400, 500).data
    let painted = 0
    for (let i = 3; i < data.length; i += 4) if (data[i] > 0) painted++
    expect(painted, frame).toBeGreaterThan(400)
    expect(c.width).toBe(400)
  }
})

test('tape puts translucent strips over the two top corners only', () => {
  const { c, box } = draw('tape')
  const tl = px(c, box.x + 2, box.y + 2)
  const tr = px(c, box.x + box.width - 2, box.y + 2)
  expect(isRed(tl)).toBe(false)
  expect(isRed(tr)).toBe(false)
  expect(tl[0]).toBeGreaterThan(150)
  expect(isRed(px(c, box.x + 3, box.y + box.height - 3))).toBe(true)
  expect(isRed(px(c, box.x + box.width - 3, box.y + box.height - 3))).toBe(true)
  expect(px(c, 2, box.y + box.height / 2)[3]).toBe(0)
  const padded = draw('tape', {}, { w: 400, h: 500 }, 30).c
  const data = padded.getContext('2d')!.getImageData(0, 0, 460, 560).data
  let outside = 0
  for (let y = 0; y < 560; y++)
    for (let x = 0; x < 460; x++) if (data[(y * 460 + x) * 4 + 3] > 0 && (x < 29 || x > 431 || y < 29 || y > 531)) outside++
  expect(outside).toBe(0)
})

test('matte is a thick paper mat with a thin keyline next to the photo', () => {
  const { c, box, ins } = draw('matte')
  expect(ins.l).toBeGreaterThanOrEqual(0.12 * 400)
  expect(isWhite(px(c, ins.l / 3, 250))).toBe(true)
  const row = [...Array(Math.ceil(box.x)).keys()].map((x) => px(c, x, 250))
  const firstLine = row.findIndex(([r, g, b]) => Math.max(r, g, b) < 225)
  expect(firstLine).toBeGreaterThan(ins.l / 2)
  expect(firstLine).toBeLessThan(box.x)
  expect(isWhite(px(c, box.x - 1, 250)) || isWhite(px(c, box.x - 2, 250))).toBe(true)
})

test('stamp has perforations along its edges', () => {
  const { c, box } = draw('stamp', {}, { w: 400, h: 500 })
  const top = [...Array(400).keys()].map((x) => px(c, x, 2)[3])
  const holes = top.filter((a, i) => a === 0 && i > 0 && top[i - 1] !== 0).length + (top[0] === 0 ? 1 : 0)
  expect(holes).toBeGreaterThanOrEqual(8)
  expect(top.filter((a) => a > 245).length).toBeGreaterThan(100)
  const left = [...Array(500).keys()].map((y) => px(c, 2, y)[3])
  expect(left.filter((a) => a === 0).length).toBeGreaterThan(50)
  expect(isWhite(px(c, box.x - 4, box.y + box.height / 2))).toBe(true)
})

test('negative is an orange border with light sprocket holes', () => {
  const { c, ins } = draw('negative', {}, { w: 600, h: 400 })
  const [r, g, b] = px(c, 300, ins.t * 0.12)
  expect(r).toBeGreaterThan(150)
  expect(r).toBeGreaterThan(g + 40)
  expect(g).toBeGreaterThan(b)
  const band = [...Array(600).keys()].map((x) => px(c, x, ins.t / 2))
  const light = band.filter(([lr, lg, lb]) => lr > 220 && lg > 200 && lb > 170).length
  const orange = band.filter(([lr, lg, lb]) => lr > 150 && lr > lg + 40 && lg > lb).length
  expect(light).toBeGreaterThan(60)
  expect(orange).toBeGreaterThan(200)
  const tall = draw('negative', {}, { w: 400, h: 600 })
  expect(tall.ins.l).toBeGreaterThan(tall.ins.t)
})

test('corners covers the four photo corners with dark mounts', () => {
  const { c, box } = draw('corners')
  for (const [x, y] of [
    [box.x + 3, box.y + 3],
    [box.x + box.width - 3, box.y + 3],
    [box.x + 3, box.y + box.height - 3],
    [box.x + box.width - 3, box.y + box.height - 3],
  ]) {
    const [r, g, b, a] = px(c, x, y)
    expect(Math.max(r, g, b)).toBeLessThan(90)
    expect(a).toBe(255)
  }
  expect(isRed(px(c, box.x + box.width / 2, box.y + 3))).toBe(true)
  expect(isRed(px(c, box.x + 3, box.y + box.height / 2))).toBe(true)
})

test('card is a rounded paper card with a soft shadow', () => {
  const pad = 60
  const { c, ins } = draw('card', { shadow: null }, { w: 400, h: 500 }, pad)
  expect(isWhite(px(c, pad + ins.l / 2, pad + 250))).toBe(true)
  expect(isWhite(px(c, pad + 1, pad + 1))).toBe(false)
  const below = px(c, pad + 200, pad + 500 + 8)
  expect(below[3]).toBeGreaterThan(10)
  expect(px(c, pad + 200, pad + 500 + 55)[3]).toBeLessThan(below[3])
})

test('instant has a square photo window and a wide bottom', () => {
  const { box, ins } = draw('instant', {}, { w: 640, h: 760 })
  expect(Math.abs(box.width - box.height)).toBeLessThan(1)
  expect(ins.b).toBeGreaterThan(2.5 * ins.t)
  expect(ins.l).toBeCloseTo(ins.r)
  const wide = frameInsets('instant', 800, 500)
  expect(wide.b).toBeLessThanOrEqual(0.45 * 500)
  expect(500 - wide.t - wide.b).toBeGreaterThan(200)
})

test('old frames keep their insets', () => {
  expect(frameInsets('print', 400, 500)).toEqual({ l: 20, t: 20, r: 20, b: 20 })
  expect(frameInsets('polaroid', 400, 500)).toEqual({ l: 22, t: 22, r: 22, b: 80 })
  expect(frameInsets('none', 400, 500)).toEqual({ l: 0, t: 0, r: 0, b: 0 })
  expect(frameInsets('line', 400, 500)).toEqual({ l: 0, t: 0, r: 0, b: 0 })
})

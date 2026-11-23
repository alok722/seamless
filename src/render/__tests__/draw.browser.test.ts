import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { unzipSync } from 'fflate'
import { exportZip } from '../../export/exportZip'
import { item, textItem } from '../../model/testHelpers'
import type { ProjectDoc, StickerItem } from '../../model/types'
import { loadStickerImage } from '../../stickers/builtin'
import { assetsOf, backgroundCanvas, blurredCover, stickerKey } from '../assets'
import { drawBackground, drawItem } from '../draw'
import { renderSlide, renderStrip } from '../renderSlide'

function solid(color: string, w = 100, h = 100) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, w, h)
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

function px(c: HTMLCanvasElement, x: number, y: number) {
  return [...c.getContext('2d')!.getImageData(x, y, 1, 1).data]
}

const red = solid('#ff0000')

test('rounded corner leaves background pixels', () => {
  const { c, ctx } = surface(100, 100, '#ffffff')
  drawItem(ctx, item({ photoId: 'r', width: 100, height: 100, cornerRadius: 40 }), assetsOf(new Map([['r', red]])))
  expect(px(c, 2, 2).slice(0, 3)).toEqual([255, 255, 255])
  expect(px(c, 50, 50).slice(0, 3)).toEqual([255, 0, 0])
})

test('border is drawn inside the frame', () => {
  const { c, ctx } = surface(140, 140, '#ffffff')
  drawItem(ctx, item({ photoId: 'r', x: 20, y: 20, width: 100, height: 100, borderWidth: 10, borderColor: '#000000' }), assetsOf(new Map([['r', red]])))
  expect(px(c, 25, 70).slice(0, 3)).toEqual([0, 0, 0])
  expect(px(c, 19, 70).slice(0, 3)).toEqual([255, 255, 255])
  expect(px(c, 70, 70).slice(0, 3)).toEqual([255, 0, 0])
})

test('opacity 0.5 halves the alpha', () => {
  const { c, ctx } = surface(100, 100)
  drawItem(ctx, item({ photoId: 'r', width: 100, height: 100, opacity: 0.5 }), assetsOf(new Map([['r', red]])))
  expect(Math.abs(px(c, 50, 50)[3] - 128)).toBeLessThanOrEqual(2)
})

test('linear gradient spans the whole canvas', () => {
  const d: ProjectDoc = {
    ...createProject({ slides: 3 }),
    background: { kind: 'linear', angle: 0, stops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#ffffff' }] },
  }
  const a = assetsOf()
  expect(px(renderSlide(d, a, 0), 0, 675)[0]).toBeLessThanOrEqual(2)
  expect(px(renderSlide(d, a, 2), 1079, 675)[0]).toBeGreaterThanOrEqual(253)
  expect(Math.abs(px(renderSlide(d, a, 1), 540, 675)[0] - 128)).toBeLessThanOrEqual(4)
})

test('blurred photo background has no dark fade at the edges', () => {
  const d: ProjectDoc = { ...createProject({ slides: 2 }), background: { kind: 'photo', photoId: 'r', blur: 60, dim: 0 } }
  const bg = blurredCover(red, 2160, 1350, 60)
  const { c, ctx } = surface(2160, 1350)
  drawBackground(ctx, d, assetsOf(new Map(), bg), 2160, 1350)
  const center = px(c, 1080, 675)
  for (const [x, y] of [
    [0, 0],
    [2159, 1349],
    [0, 1349],
  ]) {
    const p = px(c, x, y)
    for (let i = 0; i < 4; i++) expect(Math.abs(p[i] - center[i])).toBeLessThanOrEqual(3)
  }
})

test('backgroundCanvas builds the blurred photo only for photo backgrounds with a loaded photo', () => {
  const solidDoc = createProject()
  expect(backgroundCanvas(solidDoc, new Map([['r', red]]))).toBeNull()
  const photoDoc: ProjectDoc = { ...createProject(), background: { kind: 'photo', photoId: 'r', blur: 10, dim: 0 } }
  expect(backgroundCanvas(photoDoc, new Map())).toBeNull()
  const c = backgroundCanvas(photoDoc, new Map([['r', red]]))!
  expect(px(c, Math.floor(c.width / 2), Math.floor(c.height / 2)).slice(0, 3)).toEqual([255, 0, 0])
})

function checkerboard(w: number, h: number) {
  const { c, ctx } = surface(w, h, '#ffffff')
  ctx.fillStyle = '#000000'
  for (let y = 0; y < h; y++) for (let x = y % 2; x < w; x += 2) ctx.fillRect(x, y, 1, 1)
  return c
}

test('unblurred photo background on a 4-slide doc keeps the source resolution', () => {
  const src = checkerboard(2160, 675)
  const c = blurredCover(src, 4320, 1350, 0)
  expect([c.width, c.height]).toEqual([2160, 675])
  expect(px(c, 1000, 300)[0]).toBeLessThanOrEqual(5)
  expect(px(c, 1001, 300)[0]).toBeGreaterThanOrEqual(250)
})

test('unblurred photo background never exceeds the target size', () => {
  const c = blurredCover(checkerboard(5000, 2000), 4320, 1350, 0)
  expect([c.width, c.height]).toEqual([4320, 1350])
})

test('heavily blurred photo background is capped at 1600 px', () => {
  const c = blurredCover(checkerboard(2160, 675), 4320, 1350, 20)
  expect([c.width, c.height]).toEqual([1600, 500])
})

test('backgroundCanvas can be built at thumbnail size', () => {
  const doc: ProjectDoc = { ...createProject({ slides: 4 }), background: { kind: 'photo', photoId: 'r', blur: 60, dim: 0 } }
  const c = backgroundCanvas(doc, new Map([['r', checkerboard(4000, 1250)]]), 512)!
  expect([c.width, c.height]).toEqual([512, 160])
})

test('photo background dim darkens it', () => {
  const d: ProjectDoc = { ...createProject(), background: { kind: 'photo', photoId: 'r', blur: 0, dim: 0.5 } }
  const { c, ctx } = surface(1080, 1350)
  drawBackground(ctx, d, assetsOf(new Map(), blurredCover(red, 1080, 1350, 0)), 1080, 1350)
  expect(Math.abs(px(c, 540, 675)[0] - 128)).toBeLessThanOrEqual(3)
})

async function pixels(blob: Blob) {
  const bmp = await createImageBitmap(blob)
  const { c, ctx } = surface(bmp.width, bmp.height)
  ctx.drawImage(bmp, 0, 0)
  return [...ctx.getImageData(0, 0, c.width, c.height).data]
}

test('export waits for fonts', async () => {
  const doc: ProjectDoc = {
    ...createProject({ slides: 1 }),
    items: [textItem({ x: 100, y: 400, width: 880, height: 200, text: 'Pacifico waits', style: { fontFamily: 'Pacifico', fontSize: 120 } })],
  }
  const zip = await exportZip(doc, () => Promise.reject(new Error('no photos')), { type: 'png', quality: 1 })
  const exported = unzipSync(new Uint8Array(await zip.arrayBuffer()))['01.png']
  await document.fonts.load('400 64px "Pacifico"')
  const reference = renderSlide(doc, assetsOf(new Map()), 0)
  const ref = await new Promise<Blob>((r) => reference.toBlob((b) => r(b!), 'image/png'))
  const a = await pixels(new Blob([exported as BlobPart], { type: 'image/png' }))
  const b = await pixels(ref)
  expect(a.length).toBe(b.length)
  expect(a.filter((v, i) => v !== b[i]).length).toBe(0)
})

test('text across a cut lines up', () => {
  const doc: ProjectDoc = {
    ...createProject({ slides: 2 }),
    items: [textItem({ x: 900, y: 500, width: 400, height: 200, text: 'ACROSS', style: { fontSize: 140, color: '#d01010' } })],
  }
  const assets = assetsOf(new Map())
  const strip = renderStrip(doc, assets, 1350)
  const column = (c: HTMLCanvasElement, x: number) => [...c.getContext('2d')!.getImageData(x, 0, 1, 1350).data]
  const near = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]) <= 2)
  const left = column(renderSlide(doc, assets, 0), 1079)
  const right = column(renderSlide(doc, assets, 1), 0)
  expect(left.some((v, i) => i % 4 === 1 && v < 200)).toBe(true)
  expect(near(left, column(strip, 1079))).toBe(true)
  expect(near(right, column(strip, 1080))).toBe(true)
})

const sticker = (partial: Partial<StickerItem> = {}): StickerItem => ({
  id: crypto.randomUUID(),
  kind: 'sticker',
  x: 0,
  y: 0,
  width: 200,
  height: 200,
  rotation: 0,
  opacity: 1,
  origin: 'user',
  ref: { set: 'builtin', id: 'arrow-right' },
  flipX: false,
  ...partial,
})

async function stickerAssets(item: StickerItem) {
  const img = await loadStickerImage(item.ref, 256)
  return assetsOf(new Map(), null, new Map([[stickerKey(item.ref), img]]))
}

test('sticker across a cut lines up', async () => {
  const s = sticker({ x: 980, y: 500, width: 200, height: 200, ref: { set: 'builtin', id: 'heart' } })
  const doc: ProjectDoc = { ...createProject({ slides: 2 }), items: [s] }
  const assets = await stickerAssets(s)
  const strip = renderStrip(doc, assets, 1350)
  const column = (c: HTMLCanvasElement, x: number) => [...c.getContext('2d')!.getImageData(x, 0, 1, 1350).data]
  const near = (a: number[], b: number[]) => a.every((v, i) => Math.abs(v - b[i]) <= 2)
  const left = column(renderSlide(doc, assets, 0), 1079)
  expect(left.some((v, i) => i % 4 === 1 && v < 150)).toBe(true)
  expect(near(left, column(strip, 1079))).toBe(true)
  expect(near(column(renderSlide(doc, assets, 1), 0), column(strip, 1080))).toBe(true)
})

test('flipX mirrors the sticker', async () => {
  const dark = (c: HTMLCanvasElement, x0: number, x1: number) => {
    const d = c.getContext('2d')!.getImageData(x0, 0, x1 - x0, 200).data
    let n = 0
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && d[i] < 60) n++
    return n
  }
  const draw = async (flipX: boolean) => {
    const s = sticker({ flipX })
    const { c, ctx } = surface(200, 200)
    drawItem(ctx, s, await stickerAssets(s))
    return c
  }
  const plain = await draw(false)
  const flipped = await draw(true)
  expect(dark(plain, 150, 200)).toBeGreaterThan(dark(plain, 0, 50))
  expect(dark(flipped, 0, 50)).toBeGreaterThan(dark(flipped, 150, 200))
})

test('text baseline matches CSS line box placement', async () => {
  await document.fonts.load('400 64px "Anton"')
  const t = textItem({ x: 0, y: 0, width: 600, height: 300, text: 'HH', style: { fontFamily: 'Anton', fontSize: 120, lineHeight: 1.6, color: '#000000', align: 'left' } })
  const { c, ctx } = surface(600, 300, '#ffffff')
  drawItem(ctx, t, assetsOf(new Map()))
  ctx.font = '400 120px "Anton"'
  const m = ctx.measureText('HH')
  const lh = 120 * 1.6
  const baseline = (lh - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent
  const d = ctx.getImageData(0, 0, c.width, c.height).data
  let bottom = 0
  for (let y = 0; y < c.height; y++) for (let x = 0; x < 200; x++) if (d[(y * c.width + x) * 4] < 100) bottom = y
  expect(Math.abs(bottom + 1 - baseline)).toBeLessThanOrEqual(1.5)
})

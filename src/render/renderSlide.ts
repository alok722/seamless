import { canvasSize, SLIDE_WIDTH } from '../model/formats'
import { coverSourceRect, isParked } from '../model/geometry'
import type { Item, ProjectDoc } from '../model/types'

export type ImageSource = ImageBitmap | HTMLImageElement | HTMLCanvasElement

function sizeOf(img: ImageSource) {
  return img instanceof HTMLImageElement ? { width: img.naturalWidth, height: img.naturalHeight } : { width: img.width, height: img.height }
}

function drawItems(ctx: CanvasRenderingContext2D, items: Item[], images: Map<string, ImageSource>, canvasWidth: number) {
  for (const it of items) {
    if (isParked(it, canvasWidth) || !it.photoId) continue
    const img = images.get(it.photoId)
    if (!img) continue
    const { sx, sy, sw, sh } = coverSourceRect(sizeOf(img), it, it.crop)
    if (sw <= 0 || sh <= 0 || it.width <= 0 || it.height <= 0) continue
    ctx.save()
    ctx.translate(it.x + it.width / 2, it.y + it.height / 2)
    ctx.rotate((it.rotation * Math.PI) / 180)
    ctx.drawImage(img, sx, sy, sw, sh, -it.width / 2, -it.height / 2, it.width, it.height)
    ctx.restore()
  }
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingQuality = 'high'
  return { canvas, ctx }
}

export function renderSlide(doc: ProjectDoc, images: Map<string, ImageSource>, index: number, scale = 1): HTMLCanvasElement {
  const { width, height } = canvasSize(doc)
  const { canvas, ctx } = makeCanvas(Math.round(SLIDE_WIDTH * scale), Math.round(height * scale))
  ctx.fillStyle = doc.background.color
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.scale(scale, scale)
  ctx.translate(-index * SLIDE_WIDTH, 0)
  drawItems(ctx, doc.items, images, width)
  return canvas
}

export function renderStrip(doc: ProjectDoc, images: Map<string, ImageSource>, targetHeight: number): HTMLCanvasElement {
  const { width, height } = canvasSize(doc)
  const scale = targetHeight / height
  const { canvas, ctx } = makeCanvas(Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(targetHeight)))
  ctx.fillStyle = doc.background.color
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.scale(scale, scale)
  drawItems(ctx, doc.items, images, width)
  return canvas
}

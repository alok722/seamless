import { coverSourceRect } from '../model/geometry'
import { canvasSize } from '../model/formats'
import type { Background, ProjectDoc, StickerRef } from '../model/types'

export type ImageSource = ImageBitmap | HTMLImageElement | HTMLCanvasElement

export interface Assets {
  photos: Map<string, ImageSource>
  stickers: Map<string, ImageSource>
  background: HTMLCanvasElement | null
}

export function assetsOf(
  photos: Map<string, ImageSource> = new Map(),
  background: HTMLCanvasElement | null = null,
  stickers: Map<string, ImageSource> = new Map(),
): Assets {
  return { photos, stickers, background }
}

export function stickerKey(ref: StickerRef): string {
  return ref.set === 'emoji' ? `emoji:${ref.code}` : `${ref.set}:${ref.id}`
}

export function sizeOf(img: ImageSource): { width: number; height: number } {
  return img instanceof HTMLImageElement ? { width: img.naturalWidth, height: img.naturalHeight } : { width: img.width, height: img.height }
}

export function backgroundCanvas(doc: ProjectDoc, photos: Map<string, ImageSource>, maxEdge = Infinity, image: ImageSource | null = null): HTMLCanvasElement | null {
  const bg = doc.background
  const img = bg.kind === 'photo' ? photos.get(bg.photoId) : bg.kind === 'image' ? image : null
  if (!img) return null
  const { width, height } = canvasSize(doc)
  return backgroundLayer(bg, img, width, height, maxEdge)
}

export function backgroundLayer(bg: Background, img: ImageSource, w: number, h: number, maxEdge = Infinity): HTMLCanvasElement | null {
  if (bg.kind === 'photo') return blurredCover(img, w, h, bg.blur, maxEdge)
  if (bg.kind !== 'image') return null
  return bg.fit === 'tile' ? blurredTile(img, w, h, bg.scale, bg.blur, maxEdge) : blurredCover(img, w, h, bg.blur, maxEdge)
}

const MAX_EDGE = 1600

const SOFT_BLUR = 20

export function blurredCover(img: ImageSource, w: number, h: number, blur: number, maxEdge = Infinity): HTMLCanvasElement {
  const src = sizeOf(img)
  const limit = Math.min(maxEdge, blur >= SOFT_BLUR ? MAX_EDGE : Math.max(src.width, src.height))
  const scale = Math.min(1, limit / Math.max(w, h))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w * scale))
  canvas.height = Math.max(1, Math.round(h * scale))
  const ctx = canvas.getContext('2d')!
  const extra = 3 * blur * scale
  const dw = canvas.width + 2 * extra
  const dh = canvas.height + 2 * extra
  const { sx, sy, sw, sh } = coverSourceRect(sizeOf(img), { width: dw, height: dh }, { focusX: 0.5, focusY: 0.5, zoom: 1 })
  if (blur > 0) ctx.filter = `blur(${blur * scale}px)`
  ctx.drawImage(img, sx, sy, sw, sh, -extra, -extra, dw, dh)
  return canvas
}

export function blurredTile(img: ImageSource, w: number, h: number, tileScale: number, blur: number, maxEdge = Infinity): HTMLCanvasElement {
  const src = sizeOf(img)
  const scale = Math.min(1, Math.min(maxEdge, blur >= SOFT_BLUR ? MAX_EDGE : Infinity) / Math.max(w, h))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(w * scale))
  canvas.height = Math.max(1, Math.round(h * scale))
  const ctx = canvas.getContext('2d')!
  const tw = Math.max(1, Math.round(src.width * tileScale * scale))
  const pattern = ctx.createPattern(img, 'repeat')
  if (!pattern) return canvas
  pattern.setTransform(new DOMMatrix().scale(tw / src.width, (tw * src.height) / src.width / src.height))
  const extra = 3 * blur * scale
  if (blur > 0) ctx.filter = `blur(${blur * scale}px)`
  ctx.fillStyle = pattern
  ctx.fillRect(-extra, -extra, canvas.width + 2 * extra, canvas.height + 2 * extra)
  return canvas
}

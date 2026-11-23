import { zipSync } from 'fflate'
import { canvasSize } from '../model/formats'
import { isParked, itemsOnSlide } from '../model/geometry'
import type { Item, ProjectDoc, StickerRef } from '../model/types'
import { assetsOf, backgroundLayer, stickerKey } from '../render/assets'
import { loadBackgroundImage } from '../backgrounds/load'
import { loadStickerImage, stickerPx } from '../stickers/builtin'
import { renderSlide, type ImageSource } from '../render/renderSlide'
import { ensureFonts } from '../text/fonts'

export interface ExportOptions {
  type: 'jpeg' | 'png'
  quality: number
  maxBytes?: number
  onProgress?: (done: number, total: number) => void
}

export const INSTAGRAM_MAX_BYTES = 8 * 1024 * 1024
const MIN_JPEG_QUALITY = 0.8

export function slideFileName(index: number, ext: 'jpg' | 'png'): string {
  return `${String(index + 1).padStart(2, '0')}.${ext}`
}

export function zipFileName(projectName: string): string {
  const base = projectName.replace(/[^A-Za-z0-9 _-]/g, '-').trim()
  return `${base || 'seamless'}.zip`
}

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not encode slide'))), type, quality),
  )
}

export async function loadBackground(
  doc: ProjectDoc,
  loadImage: (photoId: string) => Promise<ImageBitmap>,
  width: number,
  height: number,
): Promise<HTMLCanvasElement | null> {
  const bg = doc.background
  if (bg.kind !== 'photo' && bg.kind !== 'image') return null
  let bmp: ImageBitmap
  try {
    bmp = await (bg.kind === 'photo' ? loadImage(bg.photoId) : loadBackgroundImage(bg.source))
  } catch (err) {
    throw new Error(bg.kind === 'photo' ? 'Could not load the background photo' : 'Could not load the background image', { cause: err })
  }
  try {
    return backgroundLayer(bg, bmp, width, height)
  } finally {
    bmp.close()
  }
}

export async function loadStickers(items: Item[]): Promise<Map<string, HTMLCanvasElement>> {
  const wanted = new Map<string, { ref: StickerRef; px: number }>()
  for (const it of items) {
    if (it.kind !== 'sticker') continue
    const key = stickerKey(it.ref)
    const px = stickerPx(it.width, it.height)
    if ((wanted.get(key)?.px ?? 0) < px) wanted.set(key, { ref: it.ref, px })
  }
  const out = new Map<string, HTMLCanvasElement>()
  for (const [key, { ref, px }] of wanted) {
    try {
      out.set(key, await loadStickerImage(ref, px))
    } catch (err) {
      throw new Error('Could not load a sticker', { cause: err })
    }
  }
  return out
}

export async function exportZip(
  doc: ProjectDoc,
  loadImage: (photoId: string) => Promise<ImageBitmap>,
  opts: ExportOptions,
): Promise<Blob> {
  const { width, height } = canvasSize(doc)
  const live = doc.items.filter((it) => !isParked(it, width))
  const mime = opts.type === 'jpeg' ? 'image/jpeg' : 'image/png'
  const ext = opts.type === 'jpeg' ? 'jpg' : 'png'
  const files: Record<string, Uint8Array> = {}
  const cache = new Map<string, ImageBitmap>()
  await ensureFonts(doc)
  const background = await loadBackground(doc, loadImage, width, height)
  const stickers = await loadStickers(live)
  try {
    for (let i = 0; i < doc.slides; i++) {
      const ids = new Set(itemsOnSlide(live, i, height).flatMap((it) => (it.kind === 'photo' && it.photoId ? [it.photoId] : [])))
      for (const [id, bmp] of cache)
        if (!ids.has(id)) {
          bmp.close()
          cache.delete(id)
        }
      for (const id of ids) {
        if (cache.has(id)) continue
        try {
          cache.set(id, await loadImage(id))
        } catch (err) {
          throw new Error(`Could not load a photo on slide ${i + 1}`, { cause: err })
        }
      }
      const canvas = renderSlide(doc, assetsOf(cache as Map<string, ImageSource>, background, stickers), i)
      const maxBytes = opts.maxBytes ?? INSTAGRAM_MAX_BYTES
      let quality = opts.quality
      let blob = await toBlob(canvas, mime, quality)
      while (opts.type === 'jpeg' && blob.size > maxBytes && quality > MIN_JPEG_QUALITY) {
        quality = Math.max(MIN_JPEG_QUALITY, quality - 0.05)
        blob = await toBlob(canvas, mime, quality)
      }
      files[slideFileName(i, ext)] = new Uint8Array(await blob.arrayBuffer())
      opts.onProgress?.(i + 1, doc.slides)
    }
  } finally {
    for (const bmp of cache.values()) bmp.close()
  }
  const zipped = zipSync(files, { level: 0 })
  return new Blob([zipped as BlobPart], { type: 'application/zip' })
}

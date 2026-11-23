import type { PhotoItem } from '../model/types'
import { adjustKey, adjustPixels } from './adjust'
import type { ImageSource } from './assets'
import { effectiveAdjust } from './filters'
import { hashString } from './masks'

const MAX_PIXELS = 16_000_000
const cache = new WeakMap<ImageSource, Map<string, { key: string; canvas: HTMLCanvasElement }>>()

export interface SourceRect {
  sx: number
  sy: number
  sw: number
  sh: number
}

export function adjustResolution(scale: number): number {
  return Math.min(1, 2 ** Math.ceil(Math.log2(Math.max(scale, 1 / 64))))
}

export function adjustedPatch(
  img: ImageSource,
  item: Pick<PhotoItem, 'id' | 'photoId' | 'filter' | 'filterAmount' | 'adjust'>,
  src: SourceRect,
  w: number,
  h: number,
  res: number,
): HTMLCanvasElement | null {
  const { adjust, mono } = effectiveAdjust(item)
  const base = adjustKey(adjust, mono)
  if (!base) return null
  const fit = Math.min(res, Math.sqrt(MAX_PIXELS / Math.max(1, w * h)))
  const pw = Math.max(1, Math.round(w * fit))
  const ph = Math.max(1, Math.round(h * fit))
  const seed = adjust.grain > 0 ? hashString(item.photoId ?? item.id) : 0
  const key = [base, seed, pw, ph, src.sx.toFixed(2), src.sy.toFixed(2), src.sw.toFixed(2), src.sh.toFixed(2)].join('|')
  let entries = cache.get(img)
  if (!entries) cache.set(img, (entries = new Map()))
  const slot = `${item.id}@${res}`
  const hit = entries.get(slot)
  if (hit?.key === key) return hit.canvas
  const canvas = hit?.canvas ?? document.createElement('canvas')
  canvas.width = pw
  canvas.height = ph
  const ctx = canvas.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' })
  if (!ctx) return null
  ctx.drawImage(img, src.sx, src.sy, src.sw, src.sh, 0, 0, pw, ph)
  const data = ctx.getImageData(0, 0, pw, ph)
  adjustPixels(data.data, pw, ph, { ...adjust, grain: adjust.grain * fit, sharpen: adjust.sharpen * fit }, mono, seed)
  ctx.putImageData(data, 0, 0)
  entries.set(slot, { key, canvas })
  return canvas
}

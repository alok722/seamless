import type { PhotoItem } from '../model/types'
import { adjustKey, adjustPixels } from './adjust'
import { sizeOf, type ImageSource } from './assets'
import { effectiveAdjust } from './filters'
import { hashString } from './masks'

const PER_SOURCE = 2
const cache = new WeakMap<ImageSource, Map<string, HTMLCanvasElement>>()

export function adjustedSource(img: ImageSource, item: Pick<PhotoItem, 'id' | 'filter' | 'filterAmount' | 'adjust'>): ImageSource {
  const { adjust, mono } = effectiveAdjust(item)
  const base = adjustKey(adjust, mono)
  if (!base) return img
  const seed = adjust.grain > 0 ? hashString(item.id) : 0
  const key = `${base}|${seed}`
  let entries = cache.get(img)
  if (!entries) cache.set(img, (entries = new Map()))
  const hit = entries.get(key)
  if (hit) {
    entries.delete(key)
    entries.set(key, hit)
    return hit
  }
  const { width, height } = sizeOf(img)
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, width)
  canvas.height = Math.max(1, height)
  const ctx = canvas.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' })!
  ctx.drawImage(img, 0, 0)
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height)
  adjustPixels(data.data, canvas.width, canvas.height, adjust, mono, seed)
  ctx.putImageData(data, 0, 0)
  while (entries.size >= PER_SOURCE) entries.delete(entries.keys().next().value!)
  entries.set(key, canvas)
  return canvas
}

import { SLIDE_WIDTH } from './formats'
import type { Crop, Item } from './types'

interface Size {
  width: number
  height: number
}

export interface Bounds {
  minX: number
  minY: number
  maxX: number
  maxY: number
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export function coverSourceRect(img: Size, box: Size, crop: Crop): { sx: number; sy: number; sw: number; sh: number } {
  if (!(img.width > 0 && img.height > 0 && box.width > 0 && box.height > 0))
    return { sx: 0, sy: 0, sw: Math.max(0, img.width), sh: Math.max(0, img.height) }
  const boxAspect = box.width / box.height
  let sw = img.width
  let sh = img.width / boxAspect
  if (sh > img.height) {
    sh = img.height
    sw = img.height * boxAspect
  }
  const zoom = Math.max(1, crop.zoom)
  sw /= zoom
  sh /= zoom
  const sx = clamp(crop.focusX * img.width - sw / 2, 0, img.width - sw)
  const sy = clamp(crop.focusY * img.height - sh / 2, 0, img.height - sh)
  return { sx, sy, sw, sh }
}

export function rotatedBounds(item: Item): Bounds {
  const cx = item.x + item.width / 2
  const cy = item.y + item.height / 2
  const rad = (item.rotation * Math.PI) / 180
  const cos = Math.abs(Math.cos(rad))
  const sin = Math.abs(Math.sin(rad))
  const hw = (item.width * cos + item.height * sin) / 2
  const hh = (item.width * sin + item.height * cos) / 2
  return { minX: cx - hw, minY: cy - hh, maxX: cx + hw, maxY: cy + hh }
}

export function isParked(item: Item, canvasWidth: number): boolean {
  return rotatedBounds(item).minX >= canvasWidth
}

export function itemsOnSlide(items: Item[], index: number, height: number): Item[] {
  const left = index * SLIDE_WIDTH
  const right = left + SLIDE_WIDTH
  return items.filter((it) => {
    const b = rotatedBounds(it)
    return b.maxX > left && b.minX < right && b.maxY > 0 && b.minY < height
  })
}

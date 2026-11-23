import { SLIDE_WIDTH } from './formats'
import type { Crop, Item, PhotoItem } from './types'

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

const MAX_ZOOM = 5

function clampFocus(img: Size, box: Size, crop: Crop, cx: number, cy: number): Crop {
  const { sw, sh } = coverSourceRect(img, box, crop)
  const hx = sw / 2 / img.width
  const hy = sh / 2 / img.height
  return { focusX: clamp(cx, hx, 1 - hx), focusY: clamp(cy, hy, 1 - hy), zoom: crop.zoom }
}

export function panCrop(img: Size, box: Size, crop: Crop, dx: number, dy: number): Crop {
  if (!(img.width > 0 && img.height > 0 && box.width > 0 && box.height > 0)) return crop
  const r = coverSourceRect(img, box, crop)
  const k = r.sw / box.width
  const cx = (r.sx + r.sw / 2 - dx * k) / img.width
  const cy = (r.sy + r.sh / 2 - dy * k) / img.height
  return clampFocus(img, box, crop, cx, cy)
}

export function zoomCrop(img: Size, box: Size, crop: Crop, factor: number): Crop {
  if (!(img.width > 0 && img.height > 0 && box.width > 0 && box.height > 0)) return crop
  const r = coverSourceRect(img, box, crop)
  const zoom = clamp(Math.max(1, crop.zoom) * factor, 1, MAX_ZOOM)
  return clampFocus(img, box, { ...crop, zoom }, (r.sx + r.sw / 2) / img.width, (r.sy + r.sh / 2) / img.height)
}

export function hitPhotoSlot(items: Item[], canvasWidth: number, p: { x: number; y: number }): PhotoItem | null {
  for (let i = items.length - 1; i >= 0; i--) {
    const it = items[i]
    if (it.kind !== 'photo' || it.hidden || isParked(it, canvasWidth)) continue
    const rad = (-it.rotation * Math.PI) / 180
    const dx = p.x - (it.x + it.width / 2)
    const dy = p.y - (it.y + it.height / 2)
    const lx = dx * Math.cos(rad) - dy * Math.sin(rad)
    const ly = dx * Math.sin(rad) + dy * Math.cos(rad)
    if (Math.abs(lx) <= it.width / 2 && Math.abs(ly) <= it.height / 2) return it.locked ? null : it
  }
  return null
}

const ROW_BAND = 100

export function readingOrder<T extends { x: number; y: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => Math.floor(a.y / ROW_BAND) - Math.floor(b.y / ROW_BAND) || a.x - b.x)
}

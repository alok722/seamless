import { scaleTextStyle } from '../text/style'
import { canvasSize, FORMATS, MAX_SLIDES } from './formats'
import { isParked } from './geometry'
import type { Format, Item, PhotoItem, ProjectDoc } from './types'

interface PhotoSize {
  id: string
  width: number
  height: number
}

export const PHOTO_STYLE: Pick<PhotoItem, 'opacity' | 'cornerRadius' | 'borderWidth' | 'borderColor' | 'mask' | 'frame' | 'shadow' | 'filter'> = {
  opacity: 1,
  cornerRadius: 0,
  borderWidth: 0,
  borderColor: '#ffffff',
  mask: { kind: 'rect' },
  frame: 'none',
  shadow: null,
  filter: 'none',
}

export function photoIdOf(it: Item): string | null {
  return it.kind === 'photo' ? it.photoId : null
}

export function usedPhotoIds(doc: Pick<ProjectDoc, 'items' | 'background'>): Set<string> {
  const ids = new Set<string>()
  for (const it of doc.items) if (it.kind === 'photo' && it.photoId) ids.add(it.photoId)
  if (doc.background.kind === 'photo') ids.add(doc.background.photoId)
  return ids
}

const clampSlides = (n: number) => (Number.isFinite(n) ? Math.min(MAX_SLIDES, Math.max(1, Math.round(n))) : 1)

export function createProject(init: { name?: string; format?: Format; slides?: number } = {}): ProjectDoc {
  const now = Date.now()
  return {
    id: crypto.randomUUID(),
    schemaVersion: 3,
    name: init.name ?? 'Untitled',
    format: init.format ?? 'portrait',
    slides: clampSlides(init.slides ?? 1),
    background: { kind: 'solid', color: '#ffffff' },
    items: [],
    templateRef: null,
    createdAt: now,
    modifiedAt: now,
  }
}

export function suggestSlides(photoCount: number): number {
  return clampSlides(Math.ceil(photoCount / 2.5))
}

export function resizeProject(doc: ProjectDoc, change: { slides?: number; format?: Format }): ProjectDoc {
  let next = doc
  if (change.slides !== undefined) next = { ...next, slides: clampSlides(change.slides) }
  if (change.format !== undefined && change.format !== next.format) {
    const oldH = FORMATS[next.format].height
    const newH = FORMATS[change.format].height
    const w = canvasSize(next).width
    const s = Math.min(newH / oldH, 1)
    const dx = (w - w * s) / 2
    const dy = (newH - oldH * s) / 2
    next = {
      ...next,
      format: change.format,
      items: next.items.map((it) => {
        const moved = {
          ...it,
          x: isParked(it, w) ? w + (it.x - w) * s : it.x * s + dx,
          y: it.y * s + dy,
          width: it.width * s,
          height: it.height * s,
        }
        return moved.kind === 'text' ? { ...moved, style: scaleTextStyle(moved.style, s) } : moved
      }),
    }
  }
  return next
}

export function newPhotoItem(photo: PhotoSize, center: { x: number; y: number }, slideHeight: number): PhotoItem {
  const height = 0.6 * slideHeight
  const aspect = photo.width > 0 && photo.height > 0 ? photo.width / photo.height : 1
  const width = height * aspect
  return {
    id: crypto.randomUUID(),
    kind: 'photo',
    x: center.x - width / 2,
    y: center.y - height / 2,
    width,
    height,
    rotation: 0,
    photoId: photo.id,
    crop: { focusX: 0.5, focusY: 0.5, zoom: 1 },
    origin: 'user',
    ...PHOTO_STYLE,
  }
}

export function stripLayout(photos: PhotoSize[], doc: ProjectDoc): PhotoItem[] {
  if (photos.length === 0) return []
  const { width, height } = canvasSize(doc)
  const col = width / photos.length
  return photos.map((photo, i) => ({
    id: crypto.randomUUID(),
    kind: 'photo',
    x: i * col,
    y: 0,
    width: col,
    height,
    rotation: 0,
    photoId: photo.id,
    crop: { focusX: 0.5, focusY: 0.5, zoom: 1 },
    origin: 'user',
    ...PHOTO_STYLE,
  }))
}

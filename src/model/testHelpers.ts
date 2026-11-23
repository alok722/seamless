import { PHOTO_STYLE } from './project'
import type { PhotoItem } from './types'

export function item(partial: Partial<PhotoItem> = {}): PhotoItem {
  return {
    id: partial.id ?? crypto.randomUUID(),
    kind: 'photo',
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    rotation: 0,
    photoId: null,
    crop: { focusX: 0.5, focusY: 0.5, zoom: 1 },
    origin: 'user',
    ...PHOTO_STYLE,
    ...partial,
  }
}

export function p(id: string) {
  return { id, width: 1000, height: 1000 }
}

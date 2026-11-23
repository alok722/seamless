import { PHOTO_STYLE } from './project'
import type { PhotoItem, TextItem, TextStyle } from './types'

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

export const TEXT_STYLE: TextStyle = {
  fontFamily: 'Inter',
  fontSize: 40,
  fontWeight: 400,
  color: '#000000',
  align: 'left',
  letterSpacing: 0,
  lineHeight: 1.2,
  uppercase: false,
  stroke: null,
  shadow: null,
  pill: null,
}

export function textItem(partial: Partial<Omit<TextItem, 'style'>> & { style?: Partial<TextStyle> } = {}): TextItem {
  const { style, ...rest } = partial
  return {
    id: crypto.randomUUID(),
    kind: 'text',
    x: 0,
    y: 0,
    width: 400,
    height: 48,
    rotation: 0,
    opacity: 1,
    origin: 'user',
    text: 'Hello',
    ...rest,
    style: { ...TEXT_STYLE, ...style },
  }
}

export type Format = 'portrait' | 'square' | 'story' | 'landscape'

export interface Crop {
  focusX: number
  focusY: number
  zoom: number
}

export interface BaseItem {
  id: string
  x: number
  y: number
  width: number
  height: number
  rotation: number
  opacity: number
  origin: 'template' | 'user'
}

export interface PhotoItem extends BaseItem {
  kind: 'photo'
  photoId: string | null
  crop: Crop
  cornerRadius: number
  borderWidth: number
  borderColor: string
}

export interface TextStyle {
  fontFamily: string
  fontSize: number
  fontWeight: 400 | 700
  color: string
  align: 'left' | 'center' | 'right'
  letterSpacing: number
  lineHeight: number
  uppercase: boolean
  stroke: { color: string; width: number } | null
  shadow: { color: string; blur: number; offsetX: number; offsetY: number } | null
  pill: { color: string; padding: number } | null
}

export interface TextItem extends BaseItem {
  kind: 'text'
  text: string
  style: TextStyle
}

export type StickerRef = { set: 'emoji'; code: string } | { set: 'builtin'; id: string }

export interface StickerItem extends BaseItem {
  kind: 'sticker'
  ref: StickerRef
  flipX: boolean
}

export type Item = PhotoItem | TextItem | StickerItem

export type Background =
  | { kind: 'solid'; color: string }
  | { kind: 'linear'; angle: number; stops: { offset: number; color: string }[] }
  | { kind: 'photo'; photoId: string; blur: number; dim: number }

export interface TemplateRef {
  templateId: string
  background: Background | null
}

export interface ProjectDoc {
  id: string
  schemaVersion: 2
  name: string
  format: Format
  slides: number
  background: Background
  items: Item[]
  templateRef: TemplateRef | null
  createdAt: number
  modifiedAt: number
}

export interface PhotoRecord {
  id: string
  projectId: string
  name: string
  blob: Blob
  preview: Blob
  thumb: Blob
  width: number
  height: number
  importedAt: number
}

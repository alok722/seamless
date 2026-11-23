export type Format = 'portrait' | 'square' | 'story' | 'landscape'

export interface Crop {
  focusX: number
  focusY: number
  zoom: number
}

export interface PhotoItem {
  id: string
  kind: 'photo'
  x: number
  y: number
  width: number
  height: number
  rotation: number
  photoId: string | null
  crop: Crop
  origin: 'template' | 'user'
}

export type Item = PhotoItem

export interface Background {
  kind: 'solid'
  color: string
}

export interface ProjectDoc {
  id: string
  schemaVersion: 1
  name: string
  format: Format
  slides: number
  background: Background
  items: Item[]
  templateRef: null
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

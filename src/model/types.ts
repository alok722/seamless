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
  groupId?: string
  locked?: boolean
  hidden?: boolean
  name?: string
}

export type Edge = 'top' | 'right' | 'bottom' | 'left'

export type Mask =
  | { kind: 'rect' }
  | { kind: 'ellipse' }
  | { kind: 'arch' }
  | { kind: 'heart' }
  | { kind: 'blob'; seed: number }
  | { kind: 'torn'; seed: number; edges: Edge[] }
  | { kind: 'path'; d: string }

export type FrameStyle =
  | 'none'
  | 'print'
  | 'polaroid'
  | 'keyline'
  | 'line'
  | 'film'
  | 'filmstrip'
  | 'tape'
  | 'matte'
  | 'stamp'
  | 'negative'
  | 'corners'
  | 'card'
  | 'instant'

export interface PhotoShadow {
  color: string
  blur: number
  offsetY: number
}

export type FilterId = 'none' | 'bw' | 'noir' | 'warm' | 'cool' | 'film' | 'vivid' | 'fade' | 'vintage' | 'matte'

export interface Adjustments {
  exposure: number
  contrast: number
  saturation: number
  warmth: number
  tint: number
  highlights: number
  shadows: number
  fade: number
  vignette: number
  sharpen: number
  grain: number
}

export interface PhotoItem extends BaseItem {
  kind: 'photo'
  photoId: string | null
  crop: Crop
  cornerRadius: number
  borderWidth: number
  borderColor: string
  mask: Mask
  frame: FrameStyle
  shadow: PhotoShadow | null
  filter: FilterId
  filterAmount?: number
  filterSource?: 'user'
  adjust?: Partial<Adjustments>
  flipX?: boolean
}

export interface ShapeItem extends BaseItem {
  kind: 'shape'
  shape: 'torn-strip' | 'paper' | 'tape' | 'rect' | 'ellipse' | 'line' | 'arrow'
  fill: string
  seed: number
  stroke?: { color: string; width: number }
  cornerRadius?: number
}

export interface TextStyle {
  fontFamily: string
  fontSize: number
  fontWeight: 400 | 700
  italic?: boolean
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

export type StickerRef = { set: 'emoji'; code: string } | { set: 'builtin'; id: string } | { set: 'user'; id: string }

export interface StickerItem extends BaseItem {
  kind: 'sticker'
  ref: StickerRef
  flipX: boolean
  tint?: string
}

export type Item = PhotoItem | TextItem | StickerItem | ShapeItem

export type Background =
  | { kind: 'solid'; color: string }
  | { kind: 'linear'; angle: number; stops: { offset: number; color: string }[] }
  | { kind: 'photo'; photoId: string; blur: number; dim: number }
  | { kind: 'pattern'; style: PatternStyle; colors: string[]; seed: number }
  | { kind: 'image'; source: BackgroundSource; fit: 'cover' | 'tile'; scale: number; blur: number; dim: number }

export interface BackgroundSource {
  set: 'library' | 'user'
  id: string
}

export type TextureStyle = 'paper' | 'linen' | 'kraft' | 'marble' | 'terrazzo' | 'concrete' | 'clouds' | 'mesh' | 'bokeh' | 'watercolor' | 'plaster'

export type PatternStyle = 'waves' | 'blobs' | 'radial' | 'grain' | TextureStyle

export interface TemplateRef {
  templateId: string
  background: Background | null
}

export interface ProjectDoc {
  id: string
  schemaVersion: 3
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
  hidden?: boolean
}

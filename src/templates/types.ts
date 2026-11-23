import type { Background, Format, Item } from '../model/types'

export type Style = 'panorama' | 'hero' | 'grid' | 'film' | 'scattered' | 'staggered' | 'fullbleed'

export interface GenParams {
  photoCount: number
  slides: number
  format: Format
  variant: number
}

export interface SlotStyle {
  cornerRadius: number
  borderWidth: number
  borderColor: string
}

export interface SlotRect {
  x: number
  y: number
  width: number
  height: number
  rotation: number
  style?: Partial<SlotStyle>
}

export interface TemplateLayout {
  slots: SlotRect[]
  slotStyle: SlotStyle
  background: Background | null
  decorations: Item[]
}

export interface TemplateFamily {
  id: Style
  name: string
  variants: number
  generate(p: GenParams): TemplateLayout | null
}

export interface TemplateOption {
  id: string
  family: Style
  name: string
  layout: TemplateLayout
}

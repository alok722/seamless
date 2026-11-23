import type { Background, Format, Item, PhotoItem } from '../model/types'

export type Style = 'panorama' | 'hero' | 'grid' | 'film' | 'scattered' | 'staggered' | 'fullbleed' | 'curves' | 'tornBands' | 'insetPrints' | 'polaroidWall'

export interface GenParams {
  photoCount: number
  slides: number
  format: Format
  variant: number
}

export interface SlotStyle extends Partial<Pick<PhotoItem, 'mask' | 'frame' | 'shadow' | 'filter'>> {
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
  underlay?: Item[]
}

export interface TemplateFamily {
  id: Style
  name: string
  variants: number
  overlay?: boolean
  generate(p: GenParams): TemplateLayout | null
}

export interface TemplateOption {
  id: string
  family: Style | 'mine' | 'designed' | 'idea'
  theme?: string
  tags?: string[]
  slides?: number
  occasion?: string
  samples?: string[]
  name: string
  layout: TemplateLayout
}

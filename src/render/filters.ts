import type { Adjustments, FilterId, PhotoItem } from '../model/types'
import { ADJUST_KEYS, adjustRange, ZERO_ADJUST } from './adjust'

export interface FilterPreset {
  id: FilterId
  name: string
  adjust: Partial<Adjustments>
  mono?: boolean
}

export const FILTER_PRESETS: FilterPreset[] = [
  { id: 'none', name: 'Original', adjust: {} },
  { id: 'bw', name: 'B&W', adjust: {}, mono: true },
  { id: 'noir', name: 'Noir', adjust: { contrast: 35 }, mono: true },
  { id: 'warm', name: 'Warm', adjust: { warmth: 35, saturation: 8 } },
  { id: 'cool', name: 'Cool', adjust: { warmth: -30, tint: -6 } },
  { id: 'film', name: 'Film', adjust: { fade: 25, grain: 20, warmth: 10, contrast: -10 } },
  { id: 'vivid', name: 'Vivid', adjust: { saturation: 35, contrast: 15 } },
  { id: 'fade', name: 'Fade', adjust: { fade: 45, contrast: -20, saturation: -15 } },
  { id: 'vintage', name: 'Vintage', adjust: { warmth: 25, fade: 30, saturation: -25, vignette: 30, grain: 10 } },
  { id: 'matte', name: 'Matte', adjust: { fade: 35, contrast: -15, shadows: 15 } },
]

export function effectiveAdjust(item: Pick<PhotoItem, 'filter' | 'filterAmount' | 'adjust'>): { adjust: Adjustments; mono: number } {
  const preset = FILTER_PRESETS.find((p) => p.id === item.filter)
  const k = (item.filterAmount ?? 100) / 100
  const adjust = { ...ZERO_ADJUST }
  for (const key of ADJUST_KEYS) {
    const [lo, hi] = adjustRange(key)
    adjust[key] = Math.min(hi, Math.max(lo, (preset?.adjust[key] ?? 0) * k + (item.adjust?.[key] ?? 0)))
  }
  return { adjust, mono: preset?.mono ? k : 0 }
}

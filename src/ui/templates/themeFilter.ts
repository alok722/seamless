import { FAMILIES } from '../../templates/catalog'
import type { Style, TemplateOption } from '../../templates/types'

export type Look = 'all' | 'plain' | string

export function matchesLook(o: TemplateOption, look: Look): boolean {
  return look === 'all' || (look === 'plain' ? !o.theme : o.theme === look)
}

export interface TemplateFilter {
  family: TemplateOption['family'] | 'all'
  look: Look
  tag: string | null
  count: number
}

export function isShown(o: TemplateOption, f: TemplateFilter): boolean {
  if (f.family !== 'all' && o.family !== f.family) return false
  if (o.family === 'mine') return true
  if (o.family === 'designed') return f.family === 'designed' ? !f.tag || !!o.tags?.includes(f.tag) : f.look === 'all' && o.layout.slots.length === f.count
  return matchesLook(o, f.look)
}

export function familyChips(options: TemplateOption[]): Style[] {
  return FAMILIES.map((f) => f.id).filter((id) => options.some((o) => o.family === id))
}

export function activeFamily<F extends string>(filter: F, families: Style[]): F | 'all' {
  return FAMILIES.some((f) => f.id === filter) && !families.some((id) => id === filter) ? 'all' : filter
}

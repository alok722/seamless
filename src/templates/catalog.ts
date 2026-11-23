import type { Format } from '../model/types'
import { curves } from './families/curves'
import { film } from './families/film'
import { fullbleed } from './families/fullbleed'
import { grid } from './families/grid'
import { hero } from './families/hero'
import { insetPrints } from './families/insetPrints'
import { panorama } from './families/panorama'
import { polaroidWall } from './families/polaroidWall'
import { scattered } from './families/scattered'
import { staggered } from './families/staggered'
import { tornBands } from './families/tornBands'
import type { TemplateFamily, TemplateLayout, TemplateOption } from './types'

export const FAMILIES: TemplateFamily[] = [panorama, hero, grid, staggered, fullbleed, film, scattered, curves, tornBands, insetPrints, polaroidWall]

const STEP = 20

function signature(layout: TemplateLayout): string {
  const r = (v: number) => Math.round(v / STEP)
  const slots = layout.slots.map((s) => [r(s.x), r(s.y), r(s.width), r(s.height), Math.round(s.rotation)].join(',')).join(';')
  const style = layout.slotStyle
  return `${slots}|${style.cornerRadius},${style.borderWidth}|${JSON.stringify(layout.background)}`
}

export function listTemplates(photoCount: number, slides: number, format: Format): TemplateOption[] {
  const seen = new Set<string>()
  const out: TemplateOption[] = []
  for (const family of FAMILIES)
    for (let variant = 0; variant < family.variants; variant++) {
      const layout = family.generate({ photoCount, slides, format, variant })
      if (!layout || layout.slots.length !== photoCount) continue
      const sig = signature(layout)
      if (seen.has(sig)) continue
      seen.add(sig)
      out.push({ id: `${family.id}:${variant}`, family: family.id, name: `${family.name} ${variant + 1}`, layout })
    }
  return out
}

export function templateById(id: string, photoCount: number, slides: number, format: Format): TemplateOption | null {
  const [familyId, v] = id.split(':')
  const family = FAMILIES.find((f) => f.id === familyId)
  const variant = Number(v)
  if (!family || !Number.isInteger(variant)) return null
  const layout = family.generate({ photoCount, slides, format, variant })
  return layout ? { id, family: family.id, name: `${family.name} ${variant + 1}`, layout } : null
}

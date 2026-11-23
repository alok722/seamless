import type { Format } from '../model/types'
import type { UserTemplateRecord } from '../storage/db'
import { DESIGNED, type DesignedTemplate } from './designed'
import { IDEAS, type Idea } from './ideas'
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
import { applyTheme, THEMES, themeById, type Theme } from './themes'
import type { GenParams, TemplateFamily, TemplateLayout, TemplateOption } from './types'

export const FAMILIES: TemplateFamily[] = [panorama, hero, grid, staggered, fullbleed, film, scattered, curves, tornBands, insetPrints, polaroidWall]

const STEP = 20

export function signature(layout: TemplateLayout): string {
  const r = (v: number) => Math.round(v / STEP)
  const slots = layout.slots
    .map((s) => [r(s.x), r(s.y), r(s.width), r(s.height), Math.round(s.rotation), s.style ? JSON.stringify(s.style) : ''].join(','))
    .join(';')
  return `${slots}|${JSON.stringify(layout.slotStyle)}|${JSON.stringify(layout.background)}|${layout.decorations.length}`
}

function plain(family: TemplateFamily, p: GenParams): TemplateOption | null {
  const layout = family.generate(p)
  if (!layout || layout.slots.length !== p.photoCount) return null
  return { id: `${family.id}:${p.variant}`, family: family.id, name: `${family.name} ${p.variant + 1}`, layout }
}

function themed(option: TemplateOption, theme: Theme, p: GenParams): TemplateOption {
  return { ...option, id: `${option.id}@${theme.id}`, theme: theme.id, name: `${option.name} · ${theme.name}`, layout: applyTheme(option.layout, theme, p) }
}

function dedupe(options: TemplateOption[]): TemplateOption[] {
  const seen = new Set<string>()
  return options.filter((o) => {
    const sig = signature(o.layout)
    if (seen.has(sig)) return false
    seen.add(sig)
    return true
  })
}

export function listLayouts(photoCount: number, slides: number, format: Format): TemplateOption[] {
  const out: TemplateOption[] = []
  for (const family of FAMILIES)
    for (let variant = 0; variant < family.variants; variant++) {
      const o = plain(family, { photoCount, slides, format, variant })
      if (o) out.push(o)
    }
  return dedupe(out)
}

export function listTemplates(photoCount: number, slides: number, format: Format): TemplateOption[] {
  const layouts = listLayouts(photoCount, slides, format)
  const out = [...layouts]
  for (const theme of THEMES)
    for (const o of layouts) out.push(themed(o, theme, { photoCount, slides, format, variant: Number(o.id.split(':')[1]) }))
  return dedupe(out)
}

export function userTemplateOptions(records: UserTemplateRecord[], slides: number, format: Format): TemplateOption[] {
  return records
    .filter((r) => r.slides === slides && r.format === format)
    .map((r) => ({ id: r.id, family: 'mine', name: r.name, layout: r.layout }))
}

function designedOption(d: DesignedTemplate, slides: number, format: Format): TemplateOption {
  return { id: `designed:${d.id}`, family: 'designed', name: d.name, tags: d.tags, layout: d.build(slides, format) }
}

export function familyName(key: TemplateOption['family'] | 'all'): string {
  if (key === 'all') return 'All'
  if (key === 'mine') return 'Mine'
  if (key === 'designed') return 'Designed'
  if (key === 'idea') return 'Ideas'
  return FAMILIES.find((f) => f.id === key)!.name
}

export const DESIGNED_TAGS = [...new Set(DESIGNED.flatMap((d) => d.tags))]

export function listDesigned(photoCount: number, slides: number, format: Format): TemplateOption[] {
  return DESIGNED.filter((d) => d.slides === slides && Math.abs(photoCount - d.slots) <= 2).map((d) => designedOption(d, slides, format))
}

function ideaOption(d: Idea, slides: number, format: Format): TemplateOption {
  return { id: `idea:${d.id}`, family: 'idea', name: d.name, tags: d.tags, occasion: d.occasion, samples: d.samples, layout: d.build(slides, format) }
}

export function ideaOptions(ideas: Idea[], format: Format): TemplateOption[] {
  return ideas.map((d) => ({ ...ideaOption(d, d.slides, format), slides: d.slides }))
}

export function templateById(id: string, photoCount: number, slides: number, format: Format, ideas: Idea[] = IDEAS): TemplateOption | null {
  if (id.startsWith('idea:')) {
    const d = ideas.find((t) => `idea:${t.id}` === id)
    return d ? ideaOption(d, slides, format) : null
  }
  if (id.startsWith('designed:')) {
    const d = DESIGNED.find((t) => `designed:${t.id}` === id)
    return d ? designedOption(d, slides, format) : null
  }
  const [base, themeId] = id.split('@')
  const [familyId, v] = base.split(':')
  const family = FAMILIES.find((f) => f.id === familyId)
  const variant = Number(v)
  const theme = themeId ? themeById(themeId) : undefined
  if (!family || !Number.isInteger(variant) || (themeId && !theme)) return null
  const p = { photoCount, slides, format, variant }
  const o = plain(family, p)
  if (!o) return null
  return theme ? themed(o, theme, p) : o
}

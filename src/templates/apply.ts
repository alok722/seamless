import { readingOrder } from '../model/geometry'
import { PHOTO_STYLE } from '../model/project'
import type { Background, Crop, PhotoItem, ProjectDoc } from '../model/types'
import { themeById } from './themes'
import type { TemplateOption } from './types'

const WHITE: Background = { kind: 'solid', color: '#ffffff' }
const DEFAULT_CROP: Crop = { focusX: 0.5, focusY: 0.5, zoom: 1 }

const same = (a: Background, b: Background) => JSON.stringify(a) === JSON.stringify(b)

export function photoOrder(doc: ProjectDoc, allPhotoIds: string[]): string[] {
  const allowed = new Set(allPhotoIds)
  const framed = readingOrder(doc.items.filter((i): i is PhotoItem => i.kind === 'photo' && !i.hidden && !!i.photoId && allowed.has(i.photoId)))
  const out: string[] = []
  for (const id of [...framed.map((i) => i.photoId!), ...allPhotoIds]) if (!out.includes(id)) out.push(id)
  return out
}

export function templatePhotos(doc: ProjectDoc, allPhotoIds: string[]): { ids: string[]; count: number } {
  const frames = doc.items.filter((i): i is PhotoItem => i.kind === 'photo')
  const framed = new Set(frames.map((i) => i.photoId))
  const bg = doc.background.kind === 'photo' ? doc.background.photoId : null
  const ids = photoOrder(doc, allPhotoIds.filter((id) => id !== bg || framed.has(id)))
  return { ids, count: Math.max(1, ids.length, frames.length) }
}

function carry(slot: PhotoItem, from: PhotoItem | undefined, themeFilter: PhotoItem['filter'] | undefined): PhotoItem {
  if (!from) return slot
  const out = { ...slot, crop: from.crop }
  if (from.filterSource === 'user' || (from.filter !== 'none' && from.filter !== themeFilter)) {
    out.filter = from.filter
    if (from.filterAmount !== undefined) out.filterAmount = from.filterAmount
    if (from.filterSource) out.filterSource = from.filterSource
  }
  if (from.flipX) out.flipX = true
  if (from.adjust) out.adjust = from.adjust
  return out
}

export function applyTemplate(doc: ProjectDoc, option: TemplateOption, photoIds: (string | null)[]): ProjectDoc {
  const { layout } = option
  const unique = [...new Set(photoIds.filter((id): id is string => !!id))].slice(0, layout.slots.length)
  const placed = new Set(unique)
  const carried = new Map<string, PhotoItem>()
  for (const it of doc.items) if (it.kind === 'photo' && it.photoId) carried.set(it.photoId, it)
  const oldTheme = doc.templateRef?.templateId.split('@')[1]
  const themeFilter = oldTheme ? themeById(oldTheme)?.slot.filter : undefined
  const kept = doc.items.filter((it) => it.origin !== 'template' && !(it.kind === 'photo' && it.photoId && placed.has(it.photoId)))
  const rank = new Map(readingOrder(layout.slots.map((s, i) => ({ x: s.x, y: s.y, i }))).map((s, r) => [s.i, r]))
  const slots: PhotoItem[] = layout.slots.map((s, i) => {
    const photoId = unique[rank.get(i)!] ?? null
    const slot: PhotoItem = {
      id: crypto.randomUUID(),
      kind: 'photo',
      x: s.x,
      y: s.y,
      width: s.width,
      height: s.height,
      rotation: s.rotation,
      origin: 'template',
      photoId,
      crop: DEFAULT_CROP,
      ...PHOTO_STYLE,
      ...layout.slotStyle,
      ...s.style,
    }
    return carry(slot, photoId ? carried.get(photoId) : undefined, themeFilter)
  })
  const decorations = layout.decorations.map((d) => ({ ...d, id: crypto.randomUUID(), origin: 'template' as const }))
  const underlay = (layout.underlay ?? []).map((d) => ({ ...d, id: crypto.randomUUID(), origin: 'template' as const }))
  const userChanged = !same(doc.background, doc.templateRef?.background ?? WHITE)
  return {
    ...doc,
    items: [...underlay, ...slots, ...decorations, ...kept],
    background: userChanged ? doc.background : (layout.background ?? WHITE),
    templateRef: { templateId: option.id, background: layout.background },
  }
}

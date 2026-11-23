import { readingOrder } from '../model/geometry'
import { PHOTO_STYLE } from '../model/project'
import type { Background, Crop, PhotoItem, ProjectDoc } from '../model/types'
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

export function applyTemplate(doc: ProjectDoc, option: TemplateOption, photoIds: (string | null)[]): ProjectDoc {
  const { layout } = option
  const unique = [...new Set(photoIds.filter((id): id is string => !!id))].slice(0, layout.slots.length)
  const placed = new Set(unique)
  const crops = new Map<string, Crop>()
  for (const it of doc.items) if (it.kind === 'photo' && it.photoId) crops.set(it.photoId, it.crop)
  const kept = doc.items.filter((it) => it.origin !== 'template' && !(it.kind === 'photo' && it.photoId && placed.has(it.photoId)))
  const rank = new Map(readingOrder(layout.slots.map((s, i) => ({ x: s.x, y: s.y, i }))).map((s, r) => [s.i, r]))
  const slots: PhotoItem[] = layout.slots.map((s, i) => {
    const photoId = unique[rank.get(i)!] ?? null
    return {
      id: crypto.randomUUID(),
      kind: 'photo',
      x: s.x,
      y: s.y,
      width: s.width,
      height: s.height,
      rotation: s.rotation,
      origin: 'template',
      photoId,
      crop: (photoId && crops.get(photoId)) || DEFAULT_CROP,
      ...PHOTO_STYLE,
      ...layout.slotStyle,
      ...s.style,
    }
  })
  const decorations = layout.decorations.map((d) => ({ ...d, id: crypto.randomUUID(), origin: 'template' as const }))
  const userChanged = !same(doc.background, doc.templateRef?.background ?? WHITE)
  return {
    ...doc,
    items: [...slots, ...decorations, ...kept],
    background: userChanged ? doc.background : (layout.background ?? WHITE),
    templateRef: { templateId: option.id, background: layout.background },
  }
}

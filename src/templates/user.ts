import { canvasSize } from '../model/formats'
import { isParked } from '../model/geometry'
import type { Item, PhotoItem, ProjectDoc } from '../model/types'
import { db, type UserTemplateRecord } from '../storage/db'
import type { SlotRect, SlotStyle, TemplateLayout } from './types'

const BASE_STYLE: SlotStyle = { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' }

function slotOf(it: PhotoItem): SlotRect {
  const style: Partial<SlotStyle> = {
    cornerRadius: it.cornerRadius,
    borderWidth: it.borderWidth,
    borderColor: it.borderColor,
    mask: it.mask,
    frame: it.frame,
    shadow: it.shadow,
  }
  if (it.filterSource !== 'user') style.filter = it.filter
  return { x: it.x, y: it.y, width: it.width, height: it.height, rotation: it.rotation, style }
}

function decorationOf(it: Exclude<Item, PhotoItem>): Item {
  const { groupId: _, ...rest } = it
  return rest
}

export function layoutFromDoc(doc: ProjectDoc): TemplateLayout {
  const width = canvasSize(doc).width
  const live = doc.items.filter((it) => !it.hidden && !isParked(it, width))
  return {
    slots: live.filter((it): it is PhotoItem => it.kind === 'photo').map(slotOf),
    slotStyle: BASE_STYLE,
    background: doc.background.kind === 'photo' ? null : doc.background,
    decorations: live.flatMap((it) => (it.kind === 'photo' ? [] : [decorationOf(it)])),
  }
}

export async function saveUserTemplate(doc: ProjectDoc, name: string): Promise<UserTemplateRecord> {
  const rec: UserTemplateRecord = {
    id: `user:${crypto.randomUUID()}`,
    name: name.trim() || doc.name,
    slides: doc.slides,
    format: doc.format,
    layout: layoutFromDoc(doc),
    createdAt: Date.now(),
  }
  await db.userTemplates.put(rec)
  return rec
}

export function listUserTemplates(): Promise<UserTemplateRecord[]> {
  return db.userTemplates.orderBy('createdAt').reverse().toArray()
}

export async function deleteUserTemplate(id: string): Promise<void> {
  await db.userTemplates.delete(id)
}

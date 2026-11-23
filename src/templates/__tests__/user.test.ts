import Dexie from 'dexie'
import { beforeEach, expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item, textItem } from '../../model/testHelpers'
import type { ProjectDoc, StickerItem } from '../../model/types'
import { db } from '../../storage/db'
import { getProject } from '../../storage/projectsRepo'
import { applyTemplate } from '../apply'
import { userTemplateOptions } from '../catalog'
import { deleteUserTemplate, layoutFromDoc, listUserTemplates, saveUserTemplate } from '../user'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

const sticker: StickerItem = { id: 's', kind: 'sticker', ref: { set: 'user', id: 'u1' }, flipX: false, x: 900, y: 80, width: 120, height: 120, rotation: 12, opacity: 1, origin: 'user', groupId: 'g' }

function source(): ProjectDoc {
  return {
    ...createProject({ slides: 2 }),
    background: { kind: 'solid', color: '#f3ece2' },
    items: [
      item({ id: 'a', photoId: 'p1', x: 1200, y: 100, width: 500, height: 600, cornerRadius: 24, frame: 'polaroid', mask: { kind: 'arch' }, adjust: { exposure: 0.3 }, flipX: true }),
      item({ id: 'b', photoId: 'p2', x: 100, y: 100, width: 800, height: 900, rotation: 4, borderWidth: 12, borderColor: '#111111', origin: 'template' }),
      item({ id: 'c', photoId: null, x: 100, y: 1050, width: 300, height: 200 }),
      item({ id: 'parked', photoId: 'p3', x: 2400, y: 0, width: 100, height: 100 }),
      item({ id: 'hid', photoId: 'p4', x: 0, y: 0, width: 100, height: 100, hidden: true }),
      textItem({ id: 't', x: 300, y: 1200, text: 'Goa', origin: 'template' }),
      sticker,
    ],
  }
}

test('photo frames become slots with their style and no photos', () => {
  const layout = layoutFromDoc(source())
  expect(layout.slots).toHaveLength(3)
  expect(JSON.stringify(layout)).not.toMatch(/p1|p2|p3|p4/)
  expect(layout.slots[0]).toMatchObject({ x: 1200, y: 100, width: 500, height: 600, rotation: 0, style: { cornerRadius: 24, frame: 'polaroid', mask: { kind: 'arch' } } })
  expect(layout.slots[1]).toMatchObject({ rotation: 4, style: { borderWidth: 12, borderColor: '#111111' } })
  expect(JSON.stringify(layout.slots)).not.toMatch(/exposure|flipX/)
})

test('decorations and background are kept, groups dropped', () => {
  const layout = layoutFromDoc(source())
  expect(layout.background).toEqual({ kind: 'solid', color: '#f3ece2' })
  expect(layout.decorations.map((d) => d.kind)).toEqual(['text', 'sticker'])
  expect(layout.decorations[1]).toMatchObject({ ref: { set: 'user', id: 'u1' }, x: 900, rotation: 12 })
  expect(layout.decorations[1].groupId).toBeUndefined()
})

test('a photo background is not stored', () => {
  const doc = { ...source(), background: { kind: 'photo' as const, photoId: 'p1', blur: 0, dim: 0 } }
  expect(layoutFromDoc(doc).background).toBeNull()
})

test('round trip: applying the saved layout rebuilds the frames, decorations and background', () => {
  const doc = source()
  const option = { id: 'user:x', family: 'mine' as const, name: 'Mine', layout: layoutFromDoc(doc) }
  const out = applyTemplate(createProject({ slides: 2 }), option, ['q1', 'q2', 'q3'])
  const frames = out.items.filter((i) => i.kind === 'photo')
  const box = (i: { x: number; y: number; width: number; height: number; rotation: number }) => [i.x, i.y, i.width, i.height, i.rotation]
  expect(frames.map(box)).toEqual(doc.items.slice(0, 3).map(box))
  expect(frames.map((f) => f.kind === 'photo' && [f.photoId, f.cornerRadius, f.frame, f.borderWidth])).toEqual([
    ['q2', 24, 'polaroid', 0],
    ['q1', 0, 'none', 12],
    ['q3', 0, 'none', 0],
  ])
  expect(out.items.filter((i) => i.kind !== 'photo').map((i) => [i.kind, i.origin])).toEqual([
    ['text', 'template'],
    ['sticker', 'template'],
  ])
  expect(out.background).toEqual({ kind: 'solid', color: '#f3ece2' })
})

test('saved templates are listed for the same slide count and format only', async () => {
  const doc = source()
  const rec = await saveUserTemplate(doc, '  Beach  ')
  expect(rec.id).toMatch(/^user:/)
  expect(rec.name).toBe('Beach')
  const all = await listUserTemplates()
  expect(all.map((r) => r.id)).toEqual([rec.id])
  expect(userTemplateOptions(all, 2, 'portrait')).toMatchObject([{ id: rec.id, family: 'mine', name: 'Beach' }])
  expect(userTemplateOptions(all, 3, 'portrait')).toEqual([])
  expect(userTemplateOptions(all, 2, 'square')).toEqual([])
  await deleteUserTemplate(rec.id)
  expect(await listUserTemplates()).toEqual([])
})

test('version 3 keeps version 2 data', async () => {
  db.close()
  await Dexie.delete('seamless')
  const old = new Dexie('seamless')
  old.version(1).stores({ projects: 'id, modifiedAt', photos: 'id, projectId', thumbs: 'projectId' })
  old.version(2).stores({ stickers: 'id, createdAt', fonts: 'id, family' })
  const d = createProject({ name: 'Goa' })
  await old.table('projects').put(d)
  old.close()
  await db.open()
  expect((await getProject(d.id))?.name).toBe('Goa')
  await saveUserTemplate(source(), 'x')
  expect(await listUserTemplates()).toHaveLength(1)
})

import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item, textItem } from '../../model/testHelpers'
import type { ProjectDoc } from '../../model/types'
import { backupFileName, reidentify } from '../backup'

function source(): ProjectDoc {
  return {
    ...createProject({ name: 'Goa', slides: 2 }),
    background: { kind: 'photo', photoId: 'p2', blur: 4, dim: 0.1 },
    templateRef: { templateId: 'grid:0', background: null },
    items: [
      item({ id: 'a', photoId: 'p1', groupId: 'g1' }),
      item({ id: 'b', photoId: 'p2', groupId: 'g1' }),
      item({ id: 'c', photoId: 'gone' }),
      item({ id: 'd', photoId: null }),
      textItem({ id: 't', text: 'Hi', groupId: 'g2' }),
    ],
  }
}

test('re-ids the project, photos, items and groups and remaps photo references', () => {
  const src = source()
  const { doc, photoIds } = reidentify(src, ['p1', 'p2'])
  expect(doc.id).not.toBe(src.id)
  expect(photoIds.size).toBe(2)
  const p1 = photoIds.get('p1')!
  const p2 = photoIds.get('p2')!
  expect(new Set([p1, p2, 'p1', 'p2']).size).toBe(4)
  const ids = doc.items.map((i) => i.id)
  expect(ids.some((id) => ['a', 'b', 'c', 'd', 't'].includes(id))).toBe(false)
  expect(new Set(ids).size).toBe(5)
  expect(doc.items.map((i) => (i.kind === 'photo' ? i.photoId : 'text'))).toEqual([p1, p2, null, null, 'text'])
  expect(doc.background).toEqual({ kind: 'photo', photoId: p2, blur: 4, dim: 0.1 })
  const groups = doc.items.map((i) => i.groupId)
  expect(groups[0]).toBe(groups[1])
  expect(groups[0]).not.toBe('g1')
  expect(groups[4]).not.toBe('g2')
  expect(groups[4]).not.toBe(groups[0])
  expect(doc.name).toBe('Goa')
  expect(doc.templateRef).toEqual(src.templateRef)
})

test('two imports of the same backup never share ids', () => {
  const src = source()
  const a = reidentify(src, ['p1', 'p2'])
  const b = reidentify(src, ['p1', 'p2'])
  expect(a.doc.id).not.toBe(b.doc.id)
  expect([...a.photoIds.values()].some((id) => [...b.photoIds.values()].includes(id))).toBe(false)
  expect(a.doc.items.some((i) => b.doc.items.some((j) => j.id === i.id))).toBe(false)
})

test('a photo background whose photo is missing becomes white', () => {
  expect(reidentify(source(), ['p1']).doc.background).toEqual({ kind: 'solid', color: '#ffffff' })
})

test('an image background keeps its source', () => {
  const background = { kind: 'image' as const, source: { set: 'user' as const, id: 'u1' }, fit: 'tile' as const, scale: 0.5, blur: 0, dim: 0 }
  expect(reidentify({ ...source(), background }, ['p1']).doc.background).toEqual(background)
})

test('backup file name', () => {
  expect(backupFileName('Goa / 2026')).toBe('Goa - 2026.seamless')
  expect(backupFileName('')).toBe('seamless.seamless')
})

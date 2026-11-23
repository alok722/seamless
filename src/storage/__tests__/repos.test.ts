import { beforeEach, expect, test } from 'vitest'
import { createProject, photoIdOf } from '../../model/project'
import { item } from '../../model/testHelpers'
import type { PhotoRecord } from '../../model/types'
import { db } from '../db'
import { addPhotos, deletePhoto, getPhoto, getPhotos, setPhotoHidden } from '../photosRepo'
import {
  deleteProject,
  duplicateProject,
  getProject,
  getThumb,
  createProjectWithPhotos,
  listProjects,
  renameProject,
  saveExistingProject,
  saveProject,
  saveThumb,
} from '../projectsRepo'

function rec(id: string, projectId: string, importedAt = 1): PhotoRecord {
  return {
    id,
    projectId,
    name: `${id}.jpg`,
    blob: new Blob(['full']),
    preview: new Blob(['preview']),
    thumb: new Blob(['thumb']),
    width: 10,
    height: 10,
    importedAt,
  }
}

beforeEach(async () => {
  await db.delete()
  await db.open()
})

test('save then list newest first', async () => {
  await saveProject({ ...createProject({ name: 'a' }), modifiedAt: 1 })
  await saveProject({ ...createProject({ name: 'b' }), modifiedAt: 2 })
  expect((await listProjects()).map((p) => p.name)).toEqual(['b', 'a'])
})

test('getProject round trips', async () => {
  const d = createProject({ name: 'x' })
  await saveProject(d)
  expect(await getProject(d.id)).toEqual(d)
  expect(await getProject('missing')).toBeUndefined()
})

test('deleteProject removes photos and thumb', async () => {
  const d = createProject()
  await saveProject(d)
  await addPhotos([rec('x', d.id)])
  await saveThumb(d.id, new Blob(['t']))
  await deleteProject(d.id)
  expect(await getPhotos(d.id)).toEqual([])
  expect(await getThumb(d.id)).toBeUndefined()
  expect(await getProject(d.id)).toBeUndefined()
})

test('duplicateProject remaps photo ids', async () => {
  const d = { ...createProject({ name: 'Goa' }), items: [item({ photoId: 'x' })] }
  await saveProject(d)
  await addPhotos([rec('x', d.id)])
  const c = await duplicateProject(d.id)
  const ph = await getPhotos(c.id)
  expect(c.name).toBe('Goa copy')
  expect(c.id).not.toBe(d.id)
  expect(ph).toHaveLength(1)
  expect(photoIdOf(c.items[0])).toBe(ph[0].id)
  expect(ph[0].id).not.toBe('x')
  expect(await getPhotos(d.id)).toHaveLength(1)
})

test('getPhotos returns import order', async () => {
  await addPhotos([rec('b', 'p', 2), rec('a', 'p', 1), rec('c', 'p', 3)])
  expect((await getPhotos('p')).map((r) => r.id)).toEqual(['a', 'b', 'c'])
})

test('getPhoto and deletePhoto', async () => {
  await addPhotos([rec('a', 'p')])
  expect((await getPhoto('a'))?.name).toBe('a.jpg')
  await deletePhoto('a')
  expect(await getPhoto('a')).toBeUndefined()
})

test('setPhotoHidden persists the flag and clears it', async () => {
  await addPhotos([rec('a', 'p', 1), rec('b', 'p', 2)])
  await setPhotoHidden('a', true)
  expect((await getPhotos('p')).map((r) => [r.id, !!r.hidden])).toEqual([
    ['a', true],
    ['b', false],
  ])
  await setPhotoHidden('a', false)
  expect((await getPhoto('a'))?.hidden).toBe(false)
})

test('duplicateProject drops photo ids not owned by the project', async () => {
  const d = { ...createProject(), items: [item({ photoId: 'foreign' })] }
  await saveProject(d)
  const c = await duplicateProject(d.id)
  expect(photoIdOf(c.items[0])).toBeNull()
})

test('saveExistingProject does not resurrect a deleted project', async () => {
  const d = createProject()
  await saveProject(d)
  await deleteProject(d.id)
  expect(await saveExistingProject({ ...d, name: 'late' })).toBe(false)
  expect(await getProject(d.id)).toBeUndefined()
})

test('saveExistingProject updates an existing project', async () => {
  const d = createProject()
  await saveProject(d)
  expect(await saveExistingProject({ ...d, name: 'Goa' })).toBe(true)
  expect((await getProject(d.id))?.name).toBe('Goa')
})

test('renameProject updates only name and modifiedAt', async () => {
  const d = { ...createProject({ name: 'a' }), slides: 4 }
  await saveProject(d)
  await renameProject(d.id, 'Goa')
  const r = await getProject(d.id)
  expect([r?.name, r?.slides]).toEqual(['Goa', 4])
  expect(r!.modifiedAt).toBeGreaterThanOrEqual(d.modifiedAt)
})

test('createProjectWithPhotos stores both or neither', async () => {
  const d = createProject()
  await createProjectWithPhotos(d, [rec('x', d.id)])
  expect(await getProject(d.id)).toBeDefined()
  expect(await getPhotos(d.id)).toHaveLength(1)
})

test('deleteProject clears its unsaved-edits journal', async () => {
  const d = createProject()
  await saveProject(d)
  localStorage.setItem(`seamless:journal:${d.id}`, JSON.stringify(d))
  await deleteProject(d.id)
  expect(localStorage.getItem(`seamless:journal:${d.id}`)).toBeNull()
})

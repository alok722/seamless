import Dexie from 'dexie'
import { beforeEach, expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { addBackground, addFont, addSticker, deleteBackground, deleteSticker, getBackground, getSticker, listBackgrounds, listFonts, listStickers } from '../assetsRepo'
import { db, type UserBackgroundRecord, type UserStickerRecord } from '../db'
import { getProject } from '../projectsRepo'

const sticker = (id: string, createdAt: number): UserStickerRecord => ({ id, name: `${id}.png`, blob: new Blob(['png']), width: 10, height: 20, createdAt })

beforeEach(async () => {
  await db.delete()
  await db.open()
})

test('stickers list oldest first', async () => {
  await addSticker(sticker('b', 2))
  await addSticker(sticker('a', 1))
  expect((await listStickers()).map((s) => s.id)).toEqual(['a', 'b'])
})

test('a deleted sticker is hidden from the list but still loadable', async () => {
  await addSticker(sticker('a', 1))
  await deleteSticker('a')
  expect(await listStickers()).toEqual([])
  expect(await getSticker('a')).toMatchObject({ id: 'a', deleted: true, width: 10, height: 20 })
})

const background = (id: string, createdAt: number): UserBackgroundRecord => ({ id, name: `${id}.jpg`, blob: new Blob(['jpg']), width: 4000, height: 3000, createdAt })

test('user backgrounds list newest first and a deleted one stays loadable', async () => {
  await addBackground(background('a', 1))
  await addBackground(background('b', 2))
  expect((await listBackgrounds()).map((b) => b.id)).toEqual(['b', 'a'])
  await deleteBackground('a')
  expect((await listBackgrounds()).map((b) => b.id)).toEqual(['b'])
  expect(await getBackground('a')).toMatchObject({ id: 'a', deleted: true, width: 4000 })
})

test('version 4 keeps version 3 data', async () => {
  db.close()
  await Dexie.delete('seamless')
  const old = new Dexie('seamless')
  old.version(3).stores({ projects: 'id, modifiedAt', photos: 'id, projectId', thumbs: 'projectId', stickers: 'id, createdAt', fonts: 'id, family', userTemplates: 'id, createdAt' })
  const d = createProject({ name: 'Goa' })
  await old.table('projects').put(d)
  await old.table('stickers').put(sticker('s', 1))
  old.close()
  await db.open()
  expect((await getProject(d.id))?.name).toBe('Goa')
  expect(await listStickers()).toHaveLength(1)
  await addBackground(background('a', 1))
  expect(await listBackgrounds()).toHaveLength(1)
})

test('fonts round trip in upload order', async () => {
  await addFont({ id: 'f2', family: 'Beta', fileName: 'beta.woff2', blob: new Blob(['b']), createdAt: 2 })
  await addFont({ id: 'f1', family: 'Alpha', fileName: 'alpha.ttf', blob: new Blob(['a']), createdAt: 1 })
  expect((await listFonts()).map((f) => f.family)).toEqual(['Alpha', 'Beta'])
})

test('version 2 keeps version 1 data', async () => {
  db.close()
  await Dexie.delete('seamless')
  const old = new Dexie('seamless')
  old.version(1).stores({ projects: 'id, modifiedAt', photos: 'id, projectId', thumbs: 'projectId' })
  const d = createProject({ name: 'Goa' })
  await old.table('projects').put(d)
  old.close()
  await db.open()
  expect((await getProject(d.id))?.name).toBe('Goa')
  await addSticker(sticker('a', 1))
  expect(await listStickers()).toHaveLength(1)
})

import Dexie from 'dexie'
import { beforeEach, expect, test } from 'vitest'
import { createProject } from '../model/project'
import { addFont, addSticker, deleteSticker, getSticker, listFonts, listStickers } from './assetsRepo'
import { db, type UserStickerRecord } from './db'
import { getProject } from './projectsRepo'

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

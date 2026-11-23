import { beforeEach, expect, test } from 'vitest'
import { db } from '../../storage/db'
import { deleteBackground, listBackgrounds } from '../../storage/assetsRepo'
import { importBackgroundFile, loadBackgroundImage } from '../load'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

async function png(w: number, h: number, name: string): Promise<File> {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#3366cc'
  ctx.fillRect(0, 0, w, h)
  const blob = await new Promise<Blob>((resolve) => c.toBlob((b) => resolve(b!), 'image/png'))
  return new File([blob], name, { type: 'image/png' })
}

test('an upload within 6000 px is stored as is with a thumbnail', async () => {
  const file = await png(1200, 800, 'beach.png')
  const rec = await importBackgroundFile(file)
  expect(rec).toMatchObject({ name: 'beach.png', width: 1200, height: 800 })
  expect(rec.blob.size).toBe(file.size)
  const thumb = await createImageBitmap(rec.thumb!)
  expect([thumb.width, thumb.height]).toEqual([320, 213])
  expect((await listBackgrounds()).map((b) => b.id)).toEqual([rec.id])
})

test('a large upload is downscaled to 6000 px on the long edge', async () => {
  const rec = await importBackgroundFile(await png(8000, 1000, 'wide.png'))
  expect([rec.width, rec.height]).toEqual([6000, 750])
  const bmp = await createImageBitmap(rec.blob)
  expect([bmp.width, bmp.height]).toEqual([6000, 750])
})

test('other files and files over 25 MB are refused', async () => {
  await expect(importBackgroundFile(new File(['x'], 'notes.txt', { type: 'text/plain' }))).rejects.toThrow('not a JPG, PNG or WebP file')
  await expect(importBackgroundFile(new File([new Uint8Array(26 * 1024 * 1024)], 'huge.jpg', { type: 'image/jpeg' }))).rejects.toThrow('larger than 25 MB')
  await expect(importBackgroundFile(new File(['nope'], 'broken.jpg', { type: 'image/jpeg' }))).rejects.toThrow('could not be read')
  expect(await db.backgrounds.count()).toBe(0)
})

test('a deleted user background still loads for projects that use it', async () => {
  const rec = await importBackgroundFile(await png(300, 200, 'a.png'))
  await deleteBackground(rec.id)
  const bmp = await loadBackgroundImage({ set: 'user', id: rec.id })
  expect([bmp.width, bmp.height]).toEqual([300, 200])
})

test('a library background loads from the app origin', async () => {
  const bmp = await loadBackgroundImage({ set: 'library', id: 'white_stucco' })
  expect([bmp.width, bmp.height]).toEqual([1024, 1024])
})

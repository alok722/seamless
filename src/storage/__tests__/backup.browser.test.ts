import { zipSync } from 'fflate'
import { beforeEach, expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item, textItem } from '../../model/testHelpers'
import type { PhotoRecord, ProjectDoc, StickerItem } from '../../model/types'
import { exportBackup, importBackup, InvalidBackupError } from '../backup'
import { db } from '../db'
import { getPhotos } from '../photosRepo'
import { createProjectWithPhotos, getProject, getThumb, saveThumb } from '../projectsRepo'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

function png(color: string): Promise<Blob> {
  const c = document.createElement('canvas')
  c.width = c.height = 8
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 8, 8)
  return new Promise((resolve) => c.toBlob((b) => resolve(b!), 'image/png'))
}

async function photo(id: string, projectId: string, color: string, hidden = false): Promise<PhotoRecord> {
  const blob = await png(color)
  return { id, projectId, name: `${id}.png`, blob, preview: blob, thumb: blob, width: 8, height: 8, importedAt: 1, ...(hidden ? { hidden } : {}) }
}

const sticker: StickerItem = { id: 's', kind: 'sticker', ref: { set: 'user', id: 'u1' }, flipX: false, x: 0, y: 0, width: 50, height: 50, rotation: 0, opacity: 1, origin: 'user' }

async function seed(): Promise<ProjectDoc> {
  const doc: ProjectDoc = {
    ...createProject({ name: 'Goa', slides: 2 }),
    background: { kind: 'photo', photoId: 'p2', blur: 0, dim: 0 },
    items: [item({ id: 'a', photoId: 'p1' }), item({ id: 'b', photoId: 'p2' }), sticker, textItem({ id: 't', style: { fontFamily: 'Holiday' } })],
  }
  await createProjectWithPhotos(doc, [await photo('p1', doc.id, '#ff0000'), await photo('p2', doc.id, '#00ff00'), await photo('gone', doc.id, '#0000ff', true)])
  await db.stickers.put({ id: 'u1', name: 'u1.png', blob: await png('#123456'), width: 8, height: 8, createdAt: 1 })
  await db.fonts.put({ id: 'f1', family: 'Holiday', fileName: 'Holiday.woff2', blob: new Blob(['font'], { type: 'font/woff2' }), createdAt: 1 })
  await db.fonts.put({ id: 'f2', family: 'Unused', fileName: 'Unused.woff2', blob: new Blob(['x']), createdAt: 2 })
  await saveThumb(doc.id, await png('#999999'))
  return doc
}

test('a backup imports twice as two independent projects with their own photos', async () => {
  const src = await seed()
  const backup = await exportBackup(src.id)
  const a = await importBackup(backup)
  const b = await importBackup(backup)
  expect(new Set([src.id, a, b]).size).toBe(3)
  for (const id of [a, b]) {
    const doc = (await getProject(id))!
    const photos = await getPhotos(id)
    expect(doc.name).toBe('Goa')
    expect(photos).toHaveLength(2)
    expect(photos.some((p) => ['p1', 'p2', 'gone'].includes(p.id))).toBe(false)
    const ids = new Set(photos.map((p) => p.id))
    expect(doc.items.filter((i) => i.kind === 'photo').every((i) => i.kind === 'photo' && ids.has(i.photoId!))).toBe(true)
    expect(doc.background.kind === 'photo' && ids.has(doc.background.photoId)).toBe(true)
    expect(doc.items.find((i) => i.kind === 'sticker')).toMatchObject({ ref: { set: 'user', id: 'u1' } })
    expect(await getThumb(id)).toBeDefined()
    const bmp = await createImageBitmap(photos.find((p) => doc.items[0].kind === 'photo' && p.id === doc.items[0].photoId)!.blob)
    const c = document.createElement('canvas')
    c.getContext('2d')!.drawImage(bmp, 0, 0)
    expect([...c.getContext('2d')!.getImageData(1, 1, 1, 1).data].slice(0, 3)).toEqual([255, 0, 0])
  }
  const [pa, pb] = [await getPhotos(a), await getPhotos(b)]
  expect(pa.some((p) => pb.some((q) => q.id === p.id))).toBe(false)
  expect(await db.stickers.count()).toBe(1)
  expect((await db.fonts.toArray()).map((f) => f.family).sort()).toEqual(['Holiday', 'Unused'])
})

test('missing user stickers and fonts are restored from the backup', async () => {
  const src = await seed()
  const backup = await exportBackup(src.id)
  await db.stickers.clear()
  await db.fonts.clear()
  await importBackup(backup)
  expect(await db.stickers.get('u1')).toMatchObject({ name: 'u1.png', width: 8 })
  expect((await db.fonts.toArray()).map((f) => f.family)).toEqual(['Holiday'])
})

async function seedWithBackground(): Promise<ProjectDoc> {
  const doc: ProjectDoc = { ...createProject({ name: 'Sky', slides: 2 }), background: { kind: 'image', source: { set: 'user', id: 'bg1' }, fit: 'cover', scale: 1, blur: 8, dim: 0.2 } }
  await createProjectWithPhotos(doc, [])
  await db.backgrounds.put({ id: 'bg1', name: 'beach.jpg', blob: await png('#3366cc'), width: 8, height: 8, createdAt: 5 })
  await db.backgrounds.put({ id: 'bg2', name: 'other.jpg', blob: await png('#000000'), width: 8, height: 8, createdAt: 6 })
  return doc
}

test('a used user background travels with the backup and survives deletion', async () => {
  const src = await seedWithBackground()
  const backup = await exportBackup(src.id)
  await db.backgrounds.update('bg1', { deleted: true })
  const kept = await importBackup(backup)
  expect((await getProject(kept))!.background).toEqual(src.background)
  expect(await db.backgrounds.get('bg1')).toMatchObject({ id: 'bg1', deleted: true, width: 8 })
  await db.backgrounds.clear()
  const restored = await importBackup(backup)
  expect((await getProject(restored))!.background).toEqual(src.background)
  const rec = (await db.backgrounds.get('bg1'))!
  expect(rec).toMatchObject({ name: 'beach.jpg', width: 8, height: 8, createdAt: 5 })
  expect(rec.deleted).toBeUndefined()
  expect(await db.backgrounds.get('bg2')).toBeUndefined()
  const c = document.createElement('canvas')
  c.getContext('2d')!.drawImage(await createImageBitmap(rec.blob), 0, 0)
  expect([...c.getContext('2d')!.getImageData(1, 1, 1, 1).data].slice(0, 3)).toEqual([0x33, 0x66, 0xcc])
})

test('a backup of a deleted user background still carries it', async () => {
  const src = await seedWithBackground()
  await db.backgrounds.update('bg1', { deleted: true })
  const backup = await exportBackup(src.id)
  await db.backgrounds.clear()
  await importBackup(backup)
  expect(await db.backgrounds.get('bg1')).toMatchObject({ id: 'bg1', deleted: true, width: 8 })
})

test('a 50 MB backup exports and imports without a long task over 200 ms', async () => {
  const doc = createProject()
  const small = await png('#ffffff')
  const photos: PhotoRecord[] = Array.from({ length: 10 }, (_, i) => ({
    id: `big${i}`,
    projectId: doc.id,
    name: `big${i}.jpg`,
    blob: new Blob([new Uint8Array(5 * 1024 * 1024).fill(i)], { type: 'image/jpeg' }),
    preview: small,
    thumb: small,
    width: 8,
    height: 8,
    importedAt: i,
  }))
  await createProjectWithPhotos({ ...doc, items: photos.map((p) => item({ photoId: p.id })) }, photos)
  const long: number[] = []
  const observer = new PerformanceObserver((list) => long.push(...list.getEntries().map((e) => e.duration)))
  observer.observe({ type: 'longtask' })
  const backup = await exportBackup(doc.id)
  expect(backup.size).toBeGreaterThan(50 * 1024 * 1024)
  const id = await importBackup(backup)
  expect(await getPhotos(id)).toHaveLength(10)
  await new Promise((r) => setTimeout(r, 100))
  observer.disconnect()
  expect(long.filter((d) => d > 200).length).toBeLessThanOrEqual(1)
})

test('a damaged or foreign file is rejected and writes nothing', async () => {
  const src = await seed()
  const before = { projects: await db.projects.count(), photos: await db.photos.count() }
  const good = new Uint8Array(await (await exportBackup(src.id)).arrayBuffer())
  const bad = [
    new Blob(['not a zip']),
    new Blob([good.slice(0, good.length / 2)]),
    new Blob([zipSync({ 'hello.txt': new TextEncoder().encode('hi') }) as BlobPart]),
    new Blob([zipSync({ 'project.json': new TextEncoder().encode(JSON.stringify({ app: 'seamless', backupVersion: 1, project: { schemaVersion: 9 }, photos: [], stickers: [], fonts: [] })) }) as BlobPart]),
  ]
  for (const file of bad) await expect(importBackup(file)).rejects.toBeInstanceOf(InvalidBackupError)
  expect({ projects: await db.projects.count(), photos: await db.photos.count() }).toEqual(before)
})

test('a manifest pointing at object built-ins instead of files is rejected', async () => {
  const ref = { file: 'constructor', type: 'image/jpeg' }
  const manifest = { app: 'seamless', backupVersion: 1, project: createProject(), photos: [{ id: 'p', name: 'x.jpg', width: 10, height: 10, blob: ref, preview: ref, thumb: ref }], stickers: [], fonts: [], thumb: null }
  const before = await db.photos.count()
  await expect(importBackup(new Blob([zipSync({ 'project.json': new TextEncoder().encode(JSON.stringify(manifest)) }) as BlobPart]))).rejects.toBeInstanceOf(InvalidBackupError)
  expect(await db.photos.count()).toBe(before)
})

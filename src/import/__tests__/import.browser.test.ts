import { expect, test } from 'vitest'
import { importFiles } from '../importPhotos'

const MIME: Record<string, string> = { jpg: 'image/jpeg', png: 'image/png', heic: 'image/heic', pdf: 'application/pdf' }

async function fx(name: string, type?: string): Promise<File> {
  const res = await fetch(`/tests/fixtures/${name}`)
  const ext = name.split('.').pop()!
  return new File([await res.arrayBuffer()], name, { type: type ?? MIME[ext] })
}

async function pixelAt(blob: Blob, x: number, y: number) {
  const bmp = await createImageBitmap(blob)
  const c = new OffscreenCanvas(bmp.width, bmp.height)
  const ctx = c.getContext('2d')!
  ctx.drawImage(bmp, 0, 0)
  const [r, g, b] = ctx.getImageData(x, y, 1, 1).data
  return { r, g, b }
}

test('EXIF orientation 6 is applied', async () => {
  const { photos } = await importFiles([await fx('oriented-6.jpg')], 'p')
  expect([photos[0].width, photos[0].height]).toEqual([20, 40])
  const px = await pixelAt(photos[0].blob, 10, 2)
  expect(px.r).toBeGreaterThan(200)
  expect(px.b).toBeLessThan(60)
})

test('HEIC decodes', async () => {
  const { photos, failed } = await importFiles([await fx('sample.heic', 'image/heic')], 'p')
  expect(failed).toEqual([])
  expect([photos[0].width, photos[0].height]).toEqual([40, 20])
  expect(photos[0].blob.type).toBe('image/jpeg')
})

test('HEIC detected by extension when MIME is empty', async () => {
  const { photos, failed } = await importFiles([await fx('sample.heic', '')], 'p')
  expect(failed).toEqual([])
  expect(photos).toHaveLength(1)
})

test('big photo is capped at 8192 and preview at 2048', async () => {
  const { photos } = await importFiles([await fx('big.jpg')], 'p')
  expect(photos[0].width).toBe(8192)
  expect(photos[0].height).toBe(2731)
  const pv = await createImageBitmap(photos[0].preview)
  expect(Math.max(pv.width, pv.height)).toBe(2048)
  const th = await createImageBitmap(photos[0].thumb)
  expect(Math.max(th.width, th.height)).toBe(400)
})

test('small photo is not upscaled', async () => {
  const { photos } = await importFiles([await fx('red.jpg')], 'p')
  expect([photos[0].width, photos[0].height]).toEqual([100, 100])
})

test('png stays png', async () => {
  const { photos } = await importFiles([await fx('red.png')], 'p')
  expect(photos[0].blob.type).toBe('image/png')
})

test('records carry project id, name and increasing import order', async () => {
  const { photos } = await importFiles([await fx('red.jpg'), await fx('red.png')], 'proj')
  expect(photos.map((p) => [p.projectId, p.name])).toEqual([
    ['proj', 'red.jpg'],
    ['proj', 'red.png'],
  ])
  expect(photos[1].importedAt).toBeGreaterThan(photos[0].importedAt)
  expect(photos[0].id).not.toBe(photos[1].id)
})

test('bad files are reported, good ones still import', async () => {
  const r = await importFiles([await fx('notes.pdf', 'application/pdf'), await fx('corrupt.jpg'), await fx('red.jpg')], 'p')
  expect(r.photos).toHaveLength(1)
  expect(r.failed).toEqual([
    { name: 'notes.pdf', reason: 'Unsupported file type' },
    { name: 'corrupt.jpg', reason: 'Could not read image' },
  ])
})

test('HEIC rotation (irot) is applied', async () => {
  const { photos } = await importFiles([await fx('oriented.heic', 'image/heic')], 'p')
  expect([photos[0].width, photos[0].height]).toEqual([20, 40])
  const px = await pixelAt(photos[0].blob, 10, 2)
  expect(px.r).toBeGreaterThan(200)
  expect(px.b).toBeLessThan(60)
})

test('small JPEG keeps original bytes (no second lossy encode)', async () => {
  const file = await fx('red.jpg')
  const { photos } = await importFiles([file], 'p')
  expect(photos[0].blob.size).toBe(file.size)
})

test('transparent WebP keeps alpha', async () => {
  const c = new OffscreenCanvas(10, 10)
  const ctx = c.getContext('2d')!
  ctx.fillStyle = 'rgba(255,0,0,1)'
  ctx.fillRect(0, 0, 5, 10)
  const webp = await c.convertToBlob({ type: 'image/webp', quality: 1 })
  const file = new File([webp], 'a.webp', { type: 'image/webp' })
  const big = new OffscreenCanvas(9000, 10)
  big.getContext('2d')!.drawImage(await createImageBitmap(file), 0, 0, 9000, 10)
  const bigFile = new File([await big.convertToBlob({ type: 'image/webp' })], 'b.webp', { type: 'image/webp' })
  const { photos } = await importFiles([bigFile], 'p')
  const bmp = await createImageBitmap(photos[0].blob)
  const o = new OffscreenCanvas(bmp.width, bmp.height)
  const octx = o.getContext('2d')!
  octx.drawImage(bmp, 0, 0)
  expect(octx.getImageData(bmp.width - 2, 5, 1, 1).data[3]).toBe(0)
})

test('importFiles reports progress per file including failures', async () => {
  const seen: { done: number; total: number; name: string; ok: boolean }[] = []
  await importFiles([await fx('notes.pdf', 'application/pdf'), await fx('red.jpg'), await fx('corrupt.jpg')], 'p', (p) =>
    seen.push({ done: p.done, total: p.total, name: p.name, ok: !!p.photo }),
  )
  expect(seen).toEqual([
    { done: 1, total: 3, name: 'notes.pdf', ok: false },
    { done: 2, total: 3, name: 'red.jpg', ok: true },
    { done: 3, total: 3, name: 'corrupt.jpg', ok: false },
  ])
})

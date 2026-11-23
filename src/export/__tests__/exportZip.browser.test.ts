import { unzipSync } from 'fflate'
import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item } from '../../model/testHelpers'
import { exportZip } from '../exportZip'

async function redBitmap() {
  const c = new OffscreenCanvas(100, 100)
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#ff0000'
  ctx.fillRect(0, 0, 100, 100)
  return createImageBitmap(c)
}

test('exportZip: one file per slide in order, correct size', async () => {
  const d = createProject({ slides: 3 })
  const blob = await exportZip(d, redBitmap, { type: 'jpeg', quality: 0.92 })
  const zip = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  expect(Object.keys(zip)).toEqual(['01.jpg', '02.jpg', '03.jpg'])
  const b = await createImageBitmap(new Blob([zip['02.jpg'] as BlobPart], { type: 'image/jpeg' }))
  expect([b.width, b.height]).toEqual([1080, 1350])
})

test('exportZip png names', async () => {
  const blob = await exportZip(createProject({ slides: 2 }), redBitmap, { type: 'png', quality: 1 })
  expect(Object.keys(unzipSync(new Uint8Array(await blob.arrayBuffer())))).toEqual(['01.png', '02.png'])
})

test('exportZip loads only photos on each slide and closes them', async () => {
  const loaded: { id: string; bmp: ImageBitmap }[] = []
  const d = {
    ...createProject({ slides: 2 }),
    items: [item({ photoId: 'a', x: 0, width: 100 }), item({ photoId: 'b', x: 1200, width: 100 }), item({ photoId: 'p', x: 5000 })],
  }
  await exportZip(
    d,
    async (id) => {
      const bmp = await redBitmap()
      loaded.push({ id, bmp })
      return bmp
    },
    { type: 'png', quality: 1 },
  )
  expect(loaded.map((l) => l.id)).toEqual(['a', 'b'])
  expect(loaded.every((l) => l.bmp.width === 0)).toBe(true)
})

test('exportZip reports progress per slide', async () => {
  const seen: [number, number][] = []
  await exportZip(createProject({ slides: 3 }), redBitmap, { type: 'jpeg', quality: 0.9, onProgress: (k, n) => seen.push([k, n]) })
  expect(seen).toEqual([
    [1, 3],
    [2, 3],
    [3, 3],
  ])
})

async function colorBitmap(color: string) {
  const c = new OffscreenCanvas(100, 100)
  const ctx = c.getContext('2d')!
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 100, 100)
  return createImageBitmap(c)
}

async function centerPixel(bytes: Uint8Array, type: string) {
  const b = await createImageBitmap(new Blob([bytes as BlobPart], { type }))
  const c = new OffscreenCanvas(b.width, b.height)
  const ctx = c.getContext('2d')!
  ctx.drawImage(b, 0, 0)
  return [...ctx.getImageData(540, 675, 1, 1).data.slice(0, 3)]
}

test('exportZip slides are in left-to-right order with correct content', async () => {
  const colors: Record<string, string> = { r: '#ff0000', g: '#00ff00', b: '#0000ff' }
  const d = {
    ...createProject({ slides: 3 }),
    items: ['r', 'g', 'b'].map((id, i) => item({ photoId: id, x: i * 1080, y: 0, width: 1080, height: 1350 })),
  }
  const blob = await exportZip(d, (id) => colorBitmap(colors[id]), { type: 'png', quality: 1 })
  const zip = unzipSync(new Uint8Array(await blob.arrayBuffer()))
  expect(await centerPixel(zip['01.png'], 'image/png')).toEqual([255, 0, 0])
  expect(await centerPixel(zip['02.png'], 'image/png')).toEqual([0, 255, 0])
  expect(await centerPixel(zip['03.png'], 'image/png')).toEqual([0, 0, 255])
})

test('exportZip decodes a photo spanning slides once and closes it', async () => {
  const loaded: ImageBitmap[] = []
  const d = { ...createProject({ slides: 3 }), items: [item({ photoId: 'pano', x: 0, y: 0, width: 3240, height: 1350 })] }
  await exportZip(
    d,
    async () => {
      const b = await redBitmap()
      loaded.push(b)
      return b
    },
    { type: 'png', quality: 1 },
  )
  expect(loaded).toHaveLength(1)
  expect(loaded[0].width).toBe(0)
})

test('exportZip names the slide when a photo cannot be loaded', async () => {
  const d = { ...createProject({ slides: 2 }), items: [item({ photoId: 'x', x: 1200, width: 100 })] }
  await expect(
    exportZip(d, () => Promise.reject(new Error('gone')), { type: 'png', quality: 1 }),
  ).rejects.toThrow('Could not load a photo on slide 2')
})

async function noiseBitmap() {
  const c = new OffscreenCanvas(1080, 1350)
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(1080, 1350)
  for (let i = 0; i < img.data.length; i++) img.data[i] = (i * 2654435761) % 251
  ctx.putImageData(img, 0, 0)
  return createImageBitmap(c)
}

test('exportZip re-encodes a slide above maxBytes', async () => {
  const d = { ...createProject({ slides: 1 }), items: [item({ photoId: 'n', x: 0, y: 0, width: 1080, height: 1350 })] }
  const big = await exportZip(d, noiseBitmap, { type: 'jpeg', quality: 0.95 })
  const size = unzipSync(new Uint8Array(await big.arrayBuffer()))['01.jpg'].length
  const capped = await exportZip(d, noiseBitmap, { type: 'jpeg', quality: 0.95, maxBytes: Math.floor(size * 0.8) })
  const cappedSize = unzipSync(new Uint8Array(await capped.arrayBuffer()))['01.jpg'].length
  expect(cappedSize).toBeLessThanOrEqual(Math.floor(size * 0.8))
})

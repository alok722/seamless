import { beforeEach, expect, test } from 'vitest'
import { db } from '../../storage/db'
import { importStickerFile } from '../userStickers'

beforeEach(async () => {
  await db.delete()
  await db.open()
})

async function png(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  c.getContext('2d')!.fillRect(0, 0, w, h)
  return new File([await new Promise<Blob>((r) => c.toBlob((b) => r(b!), 'image/png'))], 'big.png', { type: 'image/png' })
}

test('large bitmap stickers are stored at most 2048 px on the long side', async () => {
  const rec = await importStickerFile(await png(3000, 600))
  expect([rec.width, rec.height]).toEqual([2048, 410])
  const bmp = await createImageBitmap(rec.blob)
  expect([bmp.width, bmp.height]).toEqual([2048, 410])
})

test('a PNG claiming a huge canvas is refused before decoding', async () => {
  const head = new Uint8Array(await (await png(4, 4)).arrayBuffer())
  const view = new DataView(head.buffer)
  view.setUint32(16, 20000)
  view.setUint32(20, 20000)
  await expect(importStickerFile(new File([head], 'huge.png', { type: 'image/png' }))).rejects.toThrow(/too large/)
})

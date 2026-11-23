import { expect, test } from 'vitest'
import type { StickerItem, StickerRef } from '../../model/types'
import { loadStickerImage } from '../../stickers/builtin'
import { assetsOf, stickerKey } from '../assets'
import { drawItem } from '../draw'

const sticker = (ref: StickerRef, tint?: string): StickerItem => ({
  id: 's',
  kind: 'sticker',
  x: 0,
  y: 0,
  width: 200,
  height: 200,
  rotation: 0,
  opacity: 1,
  origin: 'user',
  ref,
  flipX: false,
  tint,
})

async function pixels(item: StickerItem) {
  const img = await loadStickerImage(item.ref, 256)
  const c = document.createElement('canvas')
  c.width = 200
  c.height = 200
  drawItem(c.getContext('2d')!, item, assetsOf(new Map(), null, new Map([[stickerKey(item.ref), img]])))
  return c.getContext('2d')!.getImageData(0, 0, 200, 200).data
}

test('a tinted sticker takes the tint where opaque and keeps its alpha', async () => {
  const ref: StickerRef = { set: 'builtin', id: 'heart-outline' }
  const plain = await pixels(sticker(ref))
  const tinted = await pixels(sticker(ref, '#00ff00'))
  let opaque = 0
  for (let i = 0; i < tinted.length; i += 4) {
    expect(Math.abs(tinted[i + 3] - plain[i + 3])).toBeLessThanOrEqual(1)
    if (tinted[i + 3] > 250) {
      opaque++
      expect([tinted[i], tinted[i + 1], tinted[i + 2]]).toEqual([0, 255, 0])
    }
  }
  expect(opaque).toBeGreaterThan(500)
  const centre = (100 * 200 + 100) * 4
  expect(tinted[centre + 3]).toBe(0)
})

test('a sticker that does not allow recolour ignores the tint', async () => {
  const ref: StickerRef = { set: 'builtin', id: 'camera' }
  const plain = await pixels(sticker(ref))
  const tinted = await pixels(sticker(ref, '#00ff00'))
  expect([...tinted]).toEqual([...plain])
})

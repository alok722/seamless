import { expect, test } from 'vitest'
import { BUILTIN_STICKERS, canRecolor, findSticker, ILLUSTRATED_PACKS, ORIGINAL_STICKERS, STICKER_PACKS } from '../builtin'

test('every pack has at least five stickers', () => {
  expect(STICKER_PACKS).toEqual(['travel', 'party', 'doodles', 'arrows', 'hearts', 'sparkles', 'frames', 'paper', 'scribbles', 'bubbles', 'washi', 'labels', 'scraps', 'retro'])
  for (const pack of STICKER_PACKS) expect(BUILTIN_STICKERS.filter((s) => s.pack === pack).length, pack).toBeGreaterThanOrEqual(5)
})

test('every sticker belongs to a known pack', () => {
  expect(ORIGINAL_STICKERS.length).toBeGreaterThanOrEqual(60)
  expect(ORIGINAL_STICKERS.filter((s) => !STICKER_PACKS.includes(s.pack)).map((s) => s.id)).toEqual([])
  const known = [...STICKER_PACKS, ...ILLUSTRATED_PACKS, 'icons']
  expect(BUILTIN_STICKERS.filter((s) => !known.includes(s.pack)).map((s) => s.id)).toEqual([])
})

test('only recolourable builtin stickers accept a tint', () => {
  expect(canRecolor({ set: 'builtin', id: 'heart-outline' })).toBe(true)
  expect(canRecolor({ set: 'builtin', id: 'camera' })).toBe(false)
  expect(canRecolor({ set: 'emoji', code: '1f600' })).toBe(false)
})

test('original labels drop the pack prefix', () => {
  expect(findSticker('labels-price-tag')?.label).toBe('Price tag')
  expect(findSticker('heart')?.label).toBe('Heart')
  expect(findSticker('tape-pink')?.label).toBe('Tape pink')
  expect(findSticker('party-hat')?.label).toBe('Party hat')
})

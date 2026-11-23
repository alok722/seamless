import { expect, test } from 'vitest'
import { searchStickers } from '../search'

test('coffee finds both an illustrated and an icon sticker', () => {
  const ids = searchStickers('coffee').map((s) => s.id)
  expect(ids).toContain('fl-2615')
  expect(ids).toContain('ph-coffee')
})

test('originals rank ahead of open-pack results', () => {
  expect(searchStickers('heart')[0].id).toBe('heart')
})

test('every term must match a label or tag', () => {
  expect(searchStickers('hot beverage').map((s) => s.id)).toEqual(['fl-2615'])
  expect(searchStickers('   ')).toEqual([])
})

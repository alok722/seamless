import { afterEach, expect, test, vi } from 'vitest'
import { pushRecent, recentStickers } from '../recent'

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

test('newest first without duplicates', () => {
  pushRecent({ set: 'builtin', id: 'heart' })
  pushRecent({ set: 'emoji', code: '1f600' })
  pushRecent({ set: 'builtin', id: 'heart' })
  expect(recentStickers()).toEqual([{ set: 'builtin', id: 'heart' }, { set: 'emoji', code: '1f600' }])
})

test('keeps at most sixteen', () => {
  for (let i = 0; i < 20; i++) pushRecent({ set: 'emoji', code: `c${i}` })
  const list = recentStickers()
  expect(list).toHaveLength(16)
  expect(list[0]).toEqual({ set: 'emoji', code: 'c19' })
})

test('ignores user stickers and unknown builtin ids', () => {
  pushRecent({ set: 'user', id: 'u1' })
  localStorage.setItem('seamless.recentStickers', JSON.stringify([{ set: 'builtin', id: 'nope' }, { set: 'builtin', id: 'heart' }]))
  expect(recentStickers()).toEqual([{ set: 'builtin', id: 'heart' }])
})

test('survives storage that throws', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('blocked')
  })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked')
  })
  expect(() => pushRecent({ set: 'builtin', id: 'heart' })).not.toThrow()
  expect(recentStickers()).toEqual([])
})

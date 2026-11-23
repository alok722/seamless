import { expect, test } from 'vitest'
import { inOccasion, OCCASION_FILTERS } from '../occasions'

test('the Love collection groups romantic, valentines, anniversary and wedding', () => {
  expect(OCCASION_FILTERS.slice(0, 2).map((f) => f.name)).toEqual(['All', 'Love'])
  expect(['romantic', 'valentines', 'anniversary', 'wedding', 'party'].map((o) => inOccasion(o, 'love'))).toEqual([true, true, true, true, false])
})

test('a single occasion and All filter as expected', () => {
  expect(inOccasion('party', 'party')).toBe(true)
  expect(inOccasion('party', 'wedding')).toBe(false)
  expect(inOccasion('party', 'all')).toBe(true)
})

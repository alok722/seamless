import { expect, test } from 'vitest'
import { editedAgo } from '../time'

const now = Date.UTC(2026, 10, 23, 12, 0, 0)

test('editedAgo picks the largest sensible unit', () => {
  expect(editedAgo(now - 20_000, now)).toBe('Edited just now')
  expect(editedAgo(now - 5 * 60_000, now)).toBe('Edited 5 minutes ago')
  expect(editedAgo(now - 2 * 3_600_000, now)).toBe('Edited 2 hours ago')
  expect(editedAgo(now - 26 * 3_600_000, now)).toBe('Edited yesterday')
  expect(editedAgo(now - 9 * 86_400_000, now)).toBe('Edited last week')
})

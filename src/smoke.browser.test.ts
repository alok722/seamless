import { expect, test } from 'vitest'

test('browser runner has image APIs', () => {
  expect(typeof createImageBitmap).toBe('function')
})

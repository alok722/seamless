import { expect, test } from 'vitest'
import { slideFileName, zipFileName } from '../exportZip'

test('slideFileName', () => {
  expect([0, 9, 19].map((i) => slideFileName(i, 'jpg'))).toEqual(['01.jpg', '10.jpg', '20.jpg'])
  expect(slideFileName(0, 'png')).toBe('01.png')
})

test('zipFileName sanitizes', () => {
  expect(zipFileName('Goa / Trip: 26')).toBe('Goa - Trip- 26.zip')
  expect(zipFileName('  ')).toBe('seamless.zip')
})

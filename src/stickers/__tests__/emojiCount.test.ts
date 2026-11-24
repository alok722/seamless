/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'
import { EMOJI } from '../emoji'
import { EMOJI_COUNT } from '../emojiCount'

test('the generated emoji count matches the emoji data', () => {
  expect(EMOJI_COUNT).toBe(EMOJI.length)
})

test('the home page does not import the emoji data', () => {
  const source = readFileSync('src/ui/home/ProductSections.tsx', 'utf8')
  expect(source).not.toMatch(/stickers\/emoji'/)
})

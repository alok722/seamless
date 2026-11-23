import { expect, test } from 'vitest'
import { textItem } from '../model/testHelpers'
import { layoutText } from './layout'

const ctx = document.createElement('canvas').getContext('2d')!

test('layoutText wraps on width', () => {
  const out = layoutText(ctx, textItem({ text: 'one two three four five six seven', width: 200 }))
  expect(out.lines.length).toBeGreaterThan(1)
  for (const line of out.lines) expect(line.width).toBeLessThanOrEqual(200)
  expect(out.lines.map((l) => l.text).join(' ')).toBe('one two three four five six seven')
  expect(out.lineHeightPx).toBe(48)
  expect(out.height).toBe(out.lines.length * 48)
})

test('honours newlines', () => {
  const out = layoutText(ctx, textItem({ text: 'a\nb\n\nc', width: 800 }))
  expect(out.lines.map((l) => l.text)).toEqual(['a', 'b', '', 'c'])
})

test('breaks an overlong word', () => {
  const out = layoutText(ctx, textItem({ text: 'supercalifragilisticexpialidocious', width: 120 }))
  expect(out.lines.length).toBeGreaterThan(1)
  for (const line of out.lines) expect(line.width).toBeLessThanOrEqual(120)
  expect(out.lines.map((l) => l.text).join('')).toBe('supercalifragilisticexpialidocious')
})

test('uppercase changes measured width', () => {
  const lower = layoutText(ctx, textItem({ text: 'hello', width: 800 }))
  const upper = layoutText(ctx, textItem({ text: 'hello', width: 800, style: { uppercase: true } }))
  expect(upper.lines[0].text).toBe('HELLO')
  expect(upper.lines[0].width).toBeGreaterThan(lower.lines[0].width)
})

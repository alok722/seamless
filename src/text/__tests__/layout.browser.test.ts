import { expect, test } from 'vitest'
import { textItem } from '../../model/testHelpers'
import { drawText } from '../../render/draw'
import '../fonts'
import { fontOf, layoutText } from '../layout'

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

test('italic is part of the font string', () => {
  expect(fontOf(textItem({ style: { italic: true, fontWeight: 700, fontSize: 30 } }).style)).toBe('italic 700 30px "Inter"')
  expect(fontOf(textItem({ style: { fontSize: 30 } }).style)).toBe('400 30px "Inter"')
})

test('italic text draws slanted glyphs', async () => {
  await document.fonts.load('italic 400 64px "Anton"')
  const ink = (italic: boolean) => {
    const c = document.createElement('canvas')
    c.width = 300
    c.height = 200
    drawText(c.getContext('2d')!, textItem({ text: 'I', width: 300, height: 200, style: { fontFamily: 'Anton', fontSize: 160, italic, align: 'center' } }))
    const d = c.getContext('2d')!.getImageData(0, 0, 300, 200).data
    const cols = (y: number) => [...Array(300).keys()].filter((x) => d[(y * 300 + x) * 4 + 3] > 128)
    return [cols(40)[0], cols(150)[0]]
  }
  const [uTop, uBottom] = ink(false)
  const [iTop, iBottom] = ink(true)
  expect(Math.abs(uTop - uBottom)).toBeLessThanOrEqual(1)
  expect(iTop - iBottom).toBeGreaterThan(8)
})

test('uppercase changes measured width', () => {
  const lower = layoutText(ctx, textItem({ text: 'hello', width: 800 }))
  const upper = layoutText(ctx, textItem({ text: 'hello', width: 800, style: { uppercase: true } }))
  expect(upper.lines[0].text).toBe('HELLO')
  expect(upper.lines[0].width).toBeGreaterThan(lower.lines[0].width)
})

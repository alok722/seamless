import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'
import { BUILTIN_STICKERS, canRecolor } from '../builtin'
import packData from '../packData.json'

const ORIGINAL_IDS = ['heart', 'camera', 'tape-pink', 'film-frame', 'arrow-curve', 'sparkle', 'cake', 'crown']

test('open packs add hundreds of fluent and phosphor stickers', () => {
  expect(BUILTIN_STICKERS.filter((s) => s.id.startsWith('fl-')).length).toBeGreaterThan(500)
  expect(BUILTIN_STICKERS.filter((s) => s.id.startsWith('ph-')).length).toBeGreaterThan(500)
})

test('sticker ids are unique and the original ids are kept', () => {
  const ids = BUILTIN_STICKERS.map((s) => s.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ORIGINAL_IDS) expect(ids, id).toContain(id)
})

test('only phosphor icons are recolourable among open-pack stickers', () => {
  expect(canRecolor({ set: 'builtin', id: 'ph-coffee' })).toBe(true)
  expect(canRecolor({ set: 'builtin', id: packData.find((s) => s.id.startsWith('fl-'))!.id })).toBe(false)
})

test('every open-pack file exists and carries nothing active', () => {
  for (const s of packData) {
    const file = join(process.cwd(), 'public', s.url)
    expect(existsSync(file), s.url).toBe(true)
    const svg = readFileSync(file, 'utf8')
    expect(svg, s.url).not.toMatch(/<script|foreignObject|\son\w+=|href="(?!#)/i)
  }
})

test('icon pack skips UI-tool glyphs and opens on nature', () => {
  const icons = packData.filter((s) => s.pack === 'icons')
  expect(icons.filter((s) => /^ph-(arrow|align|text-|paragraph|list|selection|cursor|columns|rows|split|crop|caret)/.test(s.id)).map((s) => s.id)).toEqual([])
  expect(icons[0].tags).toContain('nature')
})

test('icon pack carries no brand logos', () => {
  expect(packData.filter((s) => s.tags.includes('brands')).map((s) => s.id)).toEqual([])
})

test('every sticker id ever shipped still resolves', () => {
  const shipped = readFileSync(join(process.cwd(), 'src/stickers/shippedIds.txt'), 'utf8').split('\n').filter(Boolean)
  expect(shipped.length).toBeGreaterThan(2000)
  const ids = new Set(BUILTIN_STICKERS.map((s) => s.id))
  expect(shipped.filter((id) => !ids.has(id))).toEqual([])
})

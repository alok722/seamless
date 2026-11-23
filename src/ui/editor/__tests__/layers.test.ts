import { expect, test } from 'vitest'
import { createProject } from '../../../model/project'
import { item, textItem } from '../../../model/testHelpers'
import type { ShapeItem, StickerItem } from '../../../model/types'
import { layerName, layerRows } from '../layers'

const base = { x: 0, y: 0, width: 10, height: 10, rotation: 0, opacity: 1, origin: 'user' as const }
const sticker = (id: string, ref: StickerItem['ref']): StickerItem => ({ ...base, id, kind: 'sticker', ref, flipX: false })
const shape = (id: string): ShapeItem => ({ ...base, id, kind: 'shape', shape: 'torn-strip', fill: '#fff', seed: 1 })

test('names come from photo order, text, sticker and shape, or the user name', () => {
  const doc = {
    ...createProject(),
    items: [
      item({ id: 'p2', x: 900 }),
      item({ id: 'p1', x: 0 }),
      textItem({ id: 't', text: '  Summer   in Goa with the whole crew  ' }),
      sticker('s', { set: 'builtin', id: 'party-hat' }),
      sticker('e', { set: 'emoji', code: '1f600' }),
      shape('sh'),
      item({ id: 'n', x: 400, name: 'Hero' }),
    ],
  }
  const names = Object.fromEntries(doc.items.map((i) => [i.id, layerName(i, doc)]))
  expect(names).toEqual({ p1: 'Photo 1', p2: 'Photo 3', t: 'Summer in Goa with t', s: 'Party hat', e: 'Grinning face', sh: 'Torn paper', n: 'Hero' })
})

test('rows list items top first with group members indented under one group row', () => {
  const doc = {
    ...createProject(),
    items: [item({ id: 'a' }), item({ id: 'b', groupId: 'g' }), item({ id: 'c' }), item({ id: 'd', groupId: 'g' }), item({ id: 'e' })],
  }
  expect(layerRows(doc).map((r) => (r.kind === 'group' ? `group:${r.ids.join('')}` : `${'  '.repeat(r.depth)}${r.id}`))).toEqual([
    'e',
    'group:db',
    '  d',
    '  b',
    'c',
    'a',
  ])
})

test('basic shapes and uploaded stickers have names', () => {
  const doc = { ...createProject(), items: [{ ...shape('a'), shape: 'arrow' as const }, sticker('u', { set: 'user', id: 'x' })] }
  expect(doc.items.map((i) => layerName(i, doc))).toEqual(['Arrow', 'My sticker'])
})

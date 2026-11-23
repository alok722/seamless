import { expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { item } from '../../model/testHelpers'
import type { Item, StickerItem } from '../../model/types'
import { createEditorStore } from '../editorStore'

function storeOf(items: Item[], slides = 1) {
  return createEditorStore({ ...createProject({ slides }), items })
}

const ids = (s: ReturnType<typeof storeOf>) => s.getState().doc.items.map((i) => i.id)
const byId = (s: ReturnType<typeof storeOf>, id: string) => s.getState().doc.items.find((i) => i.id === id)!

test('selectAdd adds and selectToggle toggles', () => {
  const s = storeOf([item({ id: 'a' }), item({ id: 'b' })])
  s.getState().select(['a'])
  s.getState().selectAdd('b')
  expect(s.getState().selectedIds).toEqual(['a', 'b'])
  s.getState().selectToggle('a')
  expect(s.getState().selectedIds).toEqual(['b'])
  s.getState().selectToggle('a')
  expect(s.getState().selectedIds).toEqual(['b', 'a'])
})

test('selecting one group member selects the whole group', () => {
  const s = storeOf([item({ id: 'a' }), item({ id: 'b', groupId: 'g' }), item({ id: 'c', groupId: 'g' })])
  s.getState().select(['b'])
  expect(s.getState().selectedIds.sort()).toEqual(['b', 'c'])
  s.getState().select(['a'])
  s.getState().selectToggle('c')
  expect(s.getState().selectedIds.sort()).toEqual(['a', 'b', 'c'])
  s.getState().selectToggle('b')
  expect(s.getState().selectedIds).toEqual(['a'])
})

test('selectInRect uses rotated bounds and skips locked and hidden items', () => {
  const s = storeOf([
    item({ id: 'rot', x: 0, y: 0, rotation: 45 }),
    item({ id: 'locked', x: -40, y: 40, width: 20, height: 20, locked: true }),
    item({ id: 'hidden', x: -40, y: 40, width: 20, height: 20, hidden: true }),
    item({ id: 'far', x: 500, y: 500 }),
  ])
  s.getState().selectInRect({ minX: -30, minY: 40, maxX: -10, maxY: 60 })
  expect(s.getState().selectedIds).toEqual(['rot'])
})

test('selectInRect can add to the selection', () => {
  const s = storeOf([item({ id: 'a', x: 0 }), item({ id: 'b', x: 500 })])
  s.getState().select(['b'])
  s.getState().selectInRect({ minX: 10, minY: 10, maxX: 20, maxY: 20 }, true)
  expect(s.getState().selectedIds.sort()).toEqual(['a', 'b'])
})

test('align left to selection moves unlocked items in one undo step', () => {
  const s = storeOf([item({ id: 'a', x: 50 }), item({ id: 'b', x: 200 }), item({ id: 'c', x: 300, locked: true })])
  s.getState().select(['a', 'b', 'c'])
  s.getState().align('left', 'selection')
  expect([byId(s, 'a').x, byId(s, 'b').x, byId(s, 'c').x]).toEqual([50, 50, 300])
  s.getState().undo()
  expect(byId(s, 'b').x).toBe(200)
})

test('align to slide uses the slide containing the selection centre and rotated bounds', () => {
  const s = storeOf([item({ id: 'a', x: 1100, y: 0, width: 100, height: 100, rotation: 90 })], 3)
  s.getState().select(['a'])
  s.getState().align('hcenter', 'slide')
  expect(byId(s, 'a').x + 50).toBeCloseTo(1620)
  s.getState().align('bottom', 'slide')
  expect(byId(s, 'a').y + 100).toBeCloseTo(1350)
  const rot = storeOf([item({ id: 'r', x: 0, y: 0, width: 200, height: 100, rotation: 90 })])
  rot.getState().select(['r'])
  rot.getState().align('left', 'slide')
  expect(byId(rot, 'r').x).toBeCloseTo(-50)
})

test('align moves a group as one unit', () => {
  const s = storeOf([item({ id: 'a', x: 0, groupId: 'g' }), item({ id: 'b', x: 100, groupId: 'g' }), item({ id: 'c', x: 500, y: 300 })])
  s.getState().select(['a', 'c'])
  s.getState().align('right', 'selection')
  expect([byId(s, 'a').x, byId(s, 'b').x, byId(s, 'c').x]).toEqual([400, 500, 500])
})

test('distribute spaces units evenly between the outer ones', () => {
  const s = storeOf([item({ id: 'a', x: 0 }), item({ id: 'c', x: 500 }), item({ id: 'b', x: 150 }), item({ id: 'l', x: 50, locked: true })])
  s.getState().select(['a', 'b', 'c', 'l'])
  s.getState().distribute('x')
  expect([byId(s, 'a').x, byId(s, 'b').x, byId(s, 'c').x, byId(s, 'l').x]).toEqual([0, 250, 500, 50])
  s.getState().undo()
  expect(byId(s, 'b').x).toBe(150)
})

test('distribute vertically', () => {
  const s = storeOf([item({ id: 'a', y: 0 }), item({ id: 'b', y: 120 }), item({ id: 'c', y: 600 })])
  s.getState().select(['a', 'b', 'c'])
  s.getState().distribute('y')
  expect(byId(s, 'b').y).toBe(300)
})

test('group links the selection contiguously and ungroup unlinks, each one undo step', () => {
  const s = storeOf([item({ id: 'a' }), item({ id: 'x' }), item({ id: 'b' }), item({ id: 'y' })])
  s.getState().select(['a', 'b'])
  s.getState().group()
  const g = byId(s, 'a').groupId
  expect(g).toBeTruthy()
  expect(byId(s, 'b').groupId).toBe(g)
  expect(ids(s)).toEqual(['x', 'a', 'b', 'y'])
  s.getState().ungroup()
  expect(byId(s, 'a').groupId).toBeUndefined()
  s.getState().undo()
  expect(byId(s, 'b').groupId).toBe(g)
  s.getState().undo()
  expect(byId(s, 'a').groupId).toBeUndefined()
  expect(ids(s)).toEqual(['a', 'x', 'b', 'y'])
})

test('group needs two items', () => {
  const s = storeOf([item({ id: 'a' })])
  s.getState().select(['a'])
  s.getState().group()
  expect(s.getState().canUndo).toBe(false)
})

test('setLocked and setHidden; hiding deselects', () => {
  const s = storeOf([item({ id: 'a' }), item({ id: 'b' })])
  s.getState().select(['a', 'b'])
  s.getState().setLocked(['a'], true)
  expect(byId(s, 'a').locked).toBe(true)
  s.getState().setHidden(['b'], true)
  expect(byId(s, 'b').hidden).toBe(true)
  expect(s.getState().selectedIds).toEqual(['a'])
  s.getState().undo()
  expect(byId(s, 'b').hidden).toBeFalsy()
})

test('nudge ignores locked items', () => {
  const s = storeOf([item({ id: 'a' }), item({ id: 'b', locked: true })])
  s.getState().select(['a', 'b'])
  s.getState().nudge(10, 0)
  expect([byId(s, 'a').x, byId(s, 'b').x]).toEqual([10, 0])
})

test('copy and paste offsets by 40 with fresh ids and relinked groups in one undo step', () => {
  const s = storeOf([item({ id: 'a', x: 10, groupId: 'g' }), item({ id: 'b', x: 200, groupId: 'g' }), item({ id: 'c' })])
  s.getState().select(['a'])
  const clip = s.getState().copySelection()
  s.getState().paste(clip)
  const items = s.getState().doc.items
  expect(items).toHaveLength(5)
  const pasted = items.slice(3)
  expect(pasted.map((i) => i.x)).toEqual([50, 240])
  expect(pasted.every((i) => !['a', 'b'].includes(i.id))).toBe(true)
  expect(pasted[0].groupId).toBe(pasted[1].groupId)
  expect(pasted[0].groupId).not.toBe('g')
  expect(s.getState().selectedIds).toEqual(pasted.map((i) => i.id))
  s.getState().undo()
  expect(s.getState().doc.items).toHaveLength(3)
})

test('paste at a point centres the copied bounds there', () => {
  const s = storeOf([item({ id: 'a', x: 0, y: 0 })])
  s.getState().select(['a'])
  s.getState().paste(s.getState().copySelection(), { x: 500, y: 600 })
  const p = s.getState().doc.items[1]
  expect([p.x, p.y]).toEqual([450, 550])
})

test('paste from another project drops photo references', () => {
  const a = storeOf([item({ id: 'a', photoId: 'p1' })])
  a.getState().select(['a'])
  const clip = a.getState().copySelection()
  const b = storeOf([])
  b.getState().paste(clip)
  const pasted = b.getState().doc.items[0]
  expect(pasted.kind === 'photo' && pasted.photoId).toBe(null)
  const same = storeOf([])
  same.getState().paste({ ...clip, projectId: same.getState().doc.id })
  const kept = same.getState().doc.items[0]
  expect(kept.kind === 'photo' && kept.photoId).toBe('p1')
})

test('empty copy pastes nothing', () => {
  const s = storeOf([item({ id: 'a' })])
  s.getState().paste(s.getState().copySelection())
  expect(s.getState().canUndo).toBe(false)
})

test('duplicate relinks copied groups', () => {
  const s = storeOf([item({ id: 'a', groupId: 'g' }), item({ id: 'b', groupId: 'g' })])
  s.getState().select(['a'])
  s.getState().duplicateSelected()
  const [, , c, d] = s.getState().doc.items
  expect(c.groupId).toBe(d.groupId)
  expect(c.groupId).not.toBe('g')
  expect([c.x, c.y]).toEqual([40, 40])
})

test('bringTo moves several items keeping their order', () => {
  const s = storeOf(['a', 'b', 'c', 'd'].map((id) => item({ id })))
  s.getState().bringTo(['a', 'b'], 'front')
  expect(ids(s)).toEqual(['c', 'd', 'a', 'b'])
  s.getState().bringTo(['a', 'b'], 'back')
  expect(ids(s)).toEqual(['a', 'b', 'c', 'd'])
  s.getState().bringTo(['a', 'c'], 'forward')
  expect(ids(s)).toEqual(['b', 'a', 'd', 'c'])
  s.getState().bringTo(['a', 'c'], 'backward')
  expect(ids(s)).toEqual(['a', 'b', 'c', 'd'])
  s.getState().bringTo(['d'], 'forward')
  s.getState().undo()
  expect(ids(s)).toEqual(['b', 'a', 'd', 'c'])
})

test('flipSelected toggles photos and stickers', () => {
  const sticker: StickerItem = { id: 's', kind: 'sticker', x: 0, y: 0, width: 50, height: 50, rotation: 0, opacity: 1, origin: 'user', ref: { set: 'builtin', id: 'star' }, flipX: false }
  const s = storeOf([item({ id: 'a' }), sticker])
  s.getState().select(['a', 's'])
  s.getState().flipSelected()
  expect(byId(s, 'a')).toMatchObject({ flipX: true })
  expect(byId(s, 's')).toMatchObject({ flipX: true })
  s.getState().undo()
  expect(byId(s, 's')).toMatchObject({ flipX: false })
})

test('fillEmpty skips hidden slots', () => {
  const s = storeOf([item({ id: 'h', hidden: true }), item({ id: 'v', x: 300 })])
  s.getState().fillEmpty(['p1'])
  expect(byId(s, 'v')).toMatchObject({ photoId: 'p1' })
  expect(byId(s, 'h')).toMatchObject({ photoId: null })
})

test('moveLayer places items above or below a target in one undo step', () => {
  const s = storeOf(['a', 'b', 'c', 'd'].map((id) => item({ id })))
  s.getState().moveLayer(['a'], 'c', 'above')
  expect(ids(s)).toEqual(['b', 'c', 'a', 'd'])
  s.getState().moveLayer(['d'], 'b', 'below')
  expect(ids(s)).toEqual(['d', 'b', 'c', 'a'])
  s.getState().moveLayer(['b', 'c'], 'a', 'above')
  expect(ids(s)).toEqual(['d', 'a', 'b', 'c'])
  s.getState().moveLayer(['b'], 'b', 'above')
  s.getState().undo()
  expect(ids(s)).toEqual(['d', 'b', 'c', 'a'])
})

test('renameItem trims and an empty name restores the default', () => {
  const s = storeOf([item({ id: 'a' })])
  s.getState().renameItem('a', '  Hero  ')
  expect(byId(s, 'a').name).toBe('Hero')
  s.getState().renameItem('a', ' ')
  expect(byId(s, 'a').name).toBeUndefined()
  s.getState().undo()
  expect(byId(s, 'a').name).toBe('Hero')
})

test('reordering never splits a group', () => {
  const s = storeOf([item({ id: 'a' }), item({ id: 'b', groupId: 'g' }), item({ id: 'c', groupId: 'g' }), item({ id: 'd' })])
  s.getState().moveLayer(['a'], 'c', 'below')
  expect(ids(s).join()).not.toMatch(/b,a,c/)
  s.getState().select(['d'])
  s.getState().bringTo(['d'], 'backward')
  const order = ids(s)
  expect(Math.abs(order.indexOf('b') - order.indexOf('c'))).toBe(1)
})

import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { storeWith1Item, storeWithItemAt, storeWithItems } from './testHelpers'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

test('gesture is one undo step', () => {
  const s = storeWith1Item()
  s.getState().beginGesture()
  for (let i = 0; i < 20; i++)
    s.getState().updateGesture((d) => {
      d.items[0].x += 1
    })
  s.getState().endGesture()
  expect(s.getState().doc.items[0].x).toBe(20)
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
})

test('gesture with no change adds no history', () => {
  const s = storeWith1Item()
  s.getState().beginGesture()
  s.getState().endGesture()
  expect(s.getState().canUndo).toBe(false)
})

test('setSlides(1) parks then undo restores slides', () => {
  const s = storeWithItemAt(2200, { slides: 3 })
  s.getState().setSlides(1)
  expect(s.getState().doc.items).toHaveLength(1)
  s.getState().undo()
  expect(s.getState().doc.slides).toBe(3)
})

test('reorder front moves item to end', () => {
  const s = storeWithItems(['a', 'b', 'c'])
  s.getState().reorder('a', 'front')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b', 'c', 'a'])
})

test('reorder forward and backward step by one', () => {
  const s = storeWithItems(['a', 'b', 'c'])
  s.getState().reorder('a', 'forward')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b', 'a', 'c'])
  s.getState().reorder('c', 'back')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['c', 'b', 'a'])
  s.getState().reorder('b', 'backward')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b', 'c', 'a'])
})

test('duplicateSelected offsets and selects copy', () => {
  const s = storeWithItems(['a'])
  s.getState().select(['a'])
  s.getState().duplicateSelected()
  const [a, b] = s.getState().doc.items
  expect([b.x - a.x, b.y - a.y]).toEqual([40, 40])
  expect(s.getState().selectedIds).toEqual([b.id])
})

test('removeSelected then undo', () => {
  const s = storeWithItems(['a', 'b'])
  s.getState().select(['a'])
  s.getState().removeSelected()
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b'])
  expect(s.getState().selectedIds).toEqual([])
  s.getState().undo()
  expect(s.getState().doc.items).toHaveLength(2)
})

test('rename ignores blank', () => {
  const s = storeWithItems([])
  s.getState().rename('   ')
  expect(s.getState().doc.name).toBe('Untitled')
  s.getState().rename('Goa')
  expect(s.getState().doc.name).toBe('Goa')
})

test('commit bumps modifiedAt', () => {
  const s = storeWithItems(['a'])
  s.getState().select(['a'])
  const t = s.getState().doc.modifiedAt
  vi.advanceTimersByTime(5)
  s.getState().nudge(1, 0)
  expect(s.getState().doc.modifiedAt).toBeGreaterThan(t)
})

test('nudge moves only selected items', () => {
  const s = storeWithItems(['a', 'b'])
  s.getState().select(['b'])
  s.getState().nudge(10, -5)
  expect(s.getState().doc.items.map((i) => [i.x, i.y])).toEqual([
    [0, 0],
    [10, -5],
  ])
})

test('updateItem patches one item and is undoable', () => {
  const s = storeWithItems(['a'])
  s.getState().updateItem('a', { rotation: 15 })
  expect(s.getState().doc.items[0].rotation).toBe(15)
  expect(s.getState().canUndo).toBe(true)
  s.getState().redo()
  s.getState().undo()
  expect(s.getState().doc.items[0].rotation).toBe(0)
  expect(s.getState().canRedo).toBe(true)
})

test('setFormat scales layout and is undoable', () => {
  const s = storeWithItems(['a'])
  s.getState().setFormat('square')
  expect(s.getState().doc.format).toBe('square')
  s.getState().undo()
  expect(s.getState().doc.format).toBe('portrait')
})

test('undo during an open gesture closes it first and undoes the gesture', () => {
  const s = storeWith1Item()
  s.getState().updateItem('a', { x: 10 })
  s.getState().beginGesture()
  s.getState().updateGesture((d) => {
    d.items[0].x = 50
  })
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(10)
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
  s.getState().redo()
  s.getState().redo()
  expect(s.getState().doc.items[0].x).toBe(50)
})

test('commit during an open gesture keeps one entry per change', () => {
  const s = storeWith1Item()
  s.getState().select(['a'])
  s.getState().beginGesture()
  s.getState().updateGesture((d) => {
    d.items[0].x = 30
  })
  s.getState().nudge(1, 0)
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(30)
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
})

test('updateGesture without beginGesture is still undoable', () => {
  const s = storeWith1Item()
  s.getState().updateGesture((d) => {
    d.items[0].x = 5
  })
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
})

test('undo bumps modifiedAt so autosave and home ordering see a change', () => {
  const s = storeWith1Item()
  s.getState().updateItem('a', { x: 10 })
  const t = s.getState().doc.modifiedAt
  vi.advanceTimersByTime(5)
  s.getState().undo()
  expect(s.getState().doc.modifiedAt).toBeGreaterThan(t)
})

test('setBackground is one undo step', () => {
  const s = storeWith1Item()
  s.getState().setBackground({ kind: 'linear', angle: 90, stops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#ffffff' }] })
  expect(s.getState().doc.background.kind).toBe('linear')
  s.getState().undo()
  expect(s.getState().doc.background).toEqual({ kind: 'solid', color: '#ffffff' })
})

test('updateItems patches several items in one commit', () => {
  const s = storeWithItems(['a', 'b', 'c'])
  s.getState().updateItems(['a', 'c'], { opacity: 0.5 })
  expect(s.getState().doc.items.map((i) => i.opacity)).toEqual([0.5, 1, 0.5])
  s.getState().undo()
  expect(s.getState().doc.items.map((i) => i.opacity)).toEqual([1, 1, 1])
})

test('slider gesture produces a single undo step', () => {
  const s = storeWith1Item()
  s.getState().beginGesture()
  for (const r of [10, 20, 30])
    s.getState().updateGesture((d) => {
      const it = d.items[0]
      if (it.kind === 'photo') it.cornerRadius = r
    })
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0]).toMatchObject({ cornerRadius: 0 })
})

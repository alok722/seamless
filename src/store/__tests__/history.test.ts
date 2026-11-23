import { expect, test } from 'vitest'
import { History } from '../history'

test('history undo/redo round trip', () => {
  const h = new History<number>()
  h.push(1)
  expect(h.undo(2)).toBe(1)
  expect(h.redo(1)).toBe(2)
})

test('history limit 100 drops oldest', () => {
  const h = new History<number>(100)
  for (let i = 0; i < 150; i++) h.push(i)
  let n = 0
  let c = 999
  while (h.canUndo) {
    c = h.undo(c)!
    n++
  }
  expect(n).toBe(100)
  expect(c).toBe(50)
})

test('push clears redo', () => {
  const h = new History<number>()
  h.push(1)
  h.undo(2)
  h.push(3)
  expect(h.canRedo).toBe(false)
})

test('undo on empty returns null', () => {
  expect(new History<number>().undo(1)).toBeNull()
})

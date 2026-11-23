import { expect, test } from 'vitest'
import { createProject } from '../../../model/project'
import { item } from '../../../model/testHelpers'
import { createEditorStore } from '../../../store/editorStore'
import { copy, paste, selectAll, toggleLock } from '../commands'

const storeOf = () =>
  createEditorStore({
    ...createProject({ slides: 2 }),
    items: [item({ id: 'a' }), item({ id: 'b', x: 300, locked: true }), item({ id: 'h', x: 500, hidden: true }), item({ id: 'p', x: 5000 })],
  })

test('repeated paste keeps stepping by 40', () => {
  const s = storeOf()
  s.getState().select(['a'])
  copy(s)
  paste(s)
  paste(s)
  expect(s.getState().doc.items.slice(-2).map((i) => i.x)).toEqual([40, 80])
})

test('select all skips locked, hidden and parked items', () => {
  const s = storeOf()
  selectAll(s)
  expect(s.getState().selectedIds).toEqual(['a'])
})

test('toggleLock locks when any is unlocked, otherwise unlocks', () => {
  const s = storeOf()
  s.getState().select(['a', 'b'])
  toggleLock(s)
  expect(s.getState().doc.items.slice(0, 2).every((i) => i.locked)).toBe(true)
  toggleLock(s)
  expect(s.getState().doc.items.slice(0, 2).some((i) => i.locked)).toBe(false)
})

import { beforeEach, expect, test } from 'vitest'
import { createProject } from '../../model/project'
import { clearJournal, newerOf, readJournal, writeJournal } from '../journal'

beforeEach(() => localStorage.clear())

test('write then read journal', () => {
  const d = createProject({ name: 'j' })
  writeJournal(d)
  expect(readJournal(d.id)).toEqual(d)
})

test('clearJournal removes entries saved at or after their time', () => {
  const d = { ...createProject(), modifiedAt: 10 }
  writeJournal(d)
  clearJournal(d.id, 9)
  expect(readJournal(d.id)).toBeDefined()
  clearJournal(d.id, 10)
  expect(readJournal(d.id)).toBeUndefined()
})

test('newerOf prefers the journal only when it is newer', () => {
  const stored = { ...createProject(), modifiedAt: 5 }
  expect(newerOf(stored, { ...stored, modifiedAt: 6, name: 'j' }).name).toBe('j')
  expect(newerOf(stored, { ...stored, modifiedAt: 4, name: 'j' })).toBe(stored)
  expect(newerOf(stored, undefined)).toBe(stored)
})

test('corrupt journal is ignored', () => {
  localStorage.setItem('seamless:journal:x', '{oops')
  expect(readJournal('x')).toBeUndefined()
})

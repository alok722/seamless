import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { storeWith1Item } from '../../store/testHelpers'
import { attachAutosave } from '../autosave'
import { requestPersistentStorage } from '../persist'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

function selected() {
  const s = storeWith1Item()
  s.getState().select(['a'])
  return s
}

test('autosave debounces to one save', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const s = selected()
  attachAutosave(s, { save })
  for (let i = 0; i < 5; i++) s.getState().nudge(1, 0)
  await vi.advanceTimersByTimeAsync(500)
  expect(save).toHaveBeenCalledTimes(1)
  expect(save.mock.calls[0][0].items[0].x).toBe(5)
  expect(s.getState().saveStatus).toBe('saved')
})

test('autosave ignores selection-only changes', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const s = selected()
  attachAutosave(s, { save })
  s.getState().select([])
  await vi.advanceTimersByTimeAsync(500)
  expect(save).not.toHaveBeenCalled()
})

test('autosave flushes on pagehide', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const s = selected()
  attachAutosave(s, { save })
  s.getState().nudge(1, 0)
  window.dispatchEvent(new Event('pagehide'))
  await vi.advanceTimersByTimeAsync(0)
  expect(save).toHaveBeenCalledTimes(1)
})

test('autosave flushes when document becomes hidden', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const s = selected()
  attachAutosave(s, { save })
  s.getState().nudge(1, 0)
  vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden')
  document.dispatchEvent(new Event('visibilitychange'))
  await vi.advanceTimersByTimeAsync(0)
  expect(save).toHaveBeenCalledTimes(1)
})

test('autosave failure sets error then retries on next change', async () => {
  const save = vi.fn().mockRejectedValueOnce(new Error('QuotaExceededError')).mockResolvedValue(undefined)
  const s = selected()
  attachAutosave(s, { save })
  s.getState().nudge(1, 0)
  await vi.advanceTimersByTimeAsync(500)
  expect(s.getState().saveStatus).toBe('error')
  s.getState().nudge(1, 0)
  await vi.advanceTimersByTimeAsync(500)
  expect(s.getState().saveStatus).toBe('saved')
  expect(save).toHaveBeenCalledTimes(2)
})

test('detach stops saving', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const s = selected()
  const a = attachAutosave(s, { save })
  a.detach()
  s.getState().nudge(1, 0)
  await vi.advanceTimersByTimeAsync(500)
  expect(save).not.toHaveBeenCalled()
})

test('requestPersistentStorage false when API missing', async () => {
  vi.stubGlobal('navigator', {})
  expect(await requestPersistentStorage()).toBe(false)
})

test('requestPersistentStorage uses navigator.storage.persist', async () => {
  vi.stubGlobal('navigator', { storage: { persisted: async () => false, persist: async () => true } })
  expect(await requestPersistentStorage()).toBe(true)
})

test('detach flushes pending edits', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const s = selected()
  const a = attachAutosave(s, { save })
  s.getState().nudge(1, 0)
  a.detach()
  await vi.advanceTimersByTimeAsync(0)
  expect(save).toHaveBeenCalledTimes(1)
})

test('unsaved changes are journaled synchronously on pagehide', () => {
  const save = vi.fn(() => new Promise<void>(() => {}))
  const journal = vi.fn()
  const s = selected()
  attachAutosave(s, { save, journal })
  s.getState().nudge(1, 0)
  window.dispatchEvent(new Event('pagehide'))
  expect(journal).toHaveBeenCalledTimes(1)
  expect(journal.mock.calls[0][0].items[0].x).toBe(1)
})

test('nothing is journaled when there are no unsaved changes', async () => {
  const save = vi.fn().mockResolvedValue(undefined)
  const journal = vi.fn()
  const s = selected()
  attachAutosave(s, { save, journal })
  s.getState().nudge(1, 0)
  await vi.advanceTimersByTimeAsync(500)
  window.dispatchEvent(new Event('pagehide'))
  expect(journal).not.toHaveBeenCalled()
})

test('detach journals edits that failed to save', async () => {
  const save = vi.fn().mockRejectedValue(new Error('QuotaExceededError'))
  const journal = vi.fn()
  const s = selected()
  const a = attachAutosave(s, { save, journal })
  s.getState().nudge(1, 0)
  await vi.advanceTimersByTimeAsync(500)
  expect(s.getState().saveStatus).toBe('error')
  a.detach()
  expect(journal).toHaveBeenCalledTimes(1)
  expect(journal.mock.calls[0][0].items[0].x).toBe(1)
})

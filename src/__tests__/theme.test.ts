import { afterEach, describe, expect, it, vi } from 'vitest'
import { applyTheme, readTheme } from '../theme'

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
  delete document.documentElement.dataset.theme
})

describe('theme', () => {
  it("readTheme returns 'system' when storage is empty or holds 'purple'", () => {
    expect(readTheme()).toBe('system')
    localStorage.setItem('seamless:theme', 'purple')
    expect(readTheme()).toBe('system')
  })

  it("applyTheme('dark') sets data-theme and readTheme then returns 'dark'", () => {
    applyTheme('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(readTheme()).toBe('dark')
  })

  it("readTheme returns 'system' when localStorage.getItem throws", () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(readTheme()).toBe('system')
  })

  it('applyTheme still sets the attribute when storage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    applyTheme('light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})

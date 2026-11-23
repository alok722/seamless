/// <reference types="node" />
import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import data from '../emojiData.json'
import { EMOJI_CATEGORIES, searchEmoji, twemojiFile } from '../emoji'

describe('twemojiFile', () => {
  it('strips fe0f without zwj', () => {
    expect(twemojiFile('2764-FE0F')).toBe('2764')
  })

  it('keeps fe0f in zwj sequences', () => {
    expect(twemojiFile('1F3F3-FE0F-200D-1F308')).toBe('1f3f3-fe0f-200d-1f308')
  })
})

describe('emoji data', () => {
  it('every emojiData entry has an svg', () => {
    const missing = (data as { u: string }[]).filter((e) => !existsSync(`public/emoji/${e.u}.svg`)).map((e) => e.u)
    expect(missing).toEqual([])
    expect(data.length).toBeGreaterThan(1500)
  })

  it('searchEmoji finds pizza', () => {
    expect(searchEmoji('pizza').map((e) => e.u)).toContain('1f355')
    expect(searchEmoji('PIZZA').length).toBeGreaterThan(0)
  })

  it('searchEmoji matches every word in any order', () => {
    expect(searchEmoji('popper party').map((e) => e.u)).toContain('1f389')
    expect(searchEmoji('heart').map((e) => e.u)).toContain('2764')
  })

  it('includes red heart, couple with heart and rainbow flag', () => {
    const codes = new Set((data as { u: string }[]).map((e) => e.u))
    expect(codes.has('2764')).toBe(true)
    expect(codes.has('1f469-200d-2764-fe0f-200d-1f468')).toBe(true)
    expect(codes.has('1f3f3-fe0f-200d-1f308')).toBe(true)
  })

  it('has no Component category and keeps datasource category order', () => {
    expect(EMOJI_CATEGORIES).not.toContain('Component')
    expect(EMOJI_CATEGORIES[0]).toBe('Smileys & Emotion')
  })
})

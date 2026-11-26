import { readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { stickerAssetUrls } from '../warmCache'

const files = (dir: string): string[] => readdirSync(`public/${dir}`, { recursive: true, withFileTypes: true }).filter((d) => d.isFile() && d.name.endsWith('.svg')).map((d) => `/${dir}/${(d.parentPath.slice(`public/${dir}`.length + 1) + '/' + d.name).replace(/^\//, '')}`)

describe('stickerAssetUrls', () => {
  it('lists every emoji and pack sticker served from public, once', () => {
    const urls = stickerAssetUrls()
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls).toContain('/emoji/2764.svg')
    expect(urls.some((u) => u.startsWith('/stickers/fluent/'))).toBe(true)
    expect(urls.some((u) => u.startsWith('/stickers/phosphor/'))).toBe(true)
    expect([...urls].sort()).toEqual([...files('emoji'), ...files('stickers')].sort())
  })
})

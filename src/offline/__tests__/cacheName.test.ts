import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { stickerCacheName } from '../../../vite.config'

describe('stickerCacheName', () => {
  it('names the cache by the content of the files that produce the stickers', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sticker-cache-'))
    const a = join(dir, 'a.json')
    const b = join(dir, 'b.mjs')
    writeFileSync(a, '{"version":"1.0.0"}')
    writeFileSync(b, 'export {}')
    const first = stickerCacheName([a, b])
    expect(first).toMatch(/^seamless-stickers-[0-9a-f]{8}$/)
    expect(stickerCacheName([a, b])).toBe(first)
    writeFileSync(a, '{"version":"1.0.1"}')
    expect(stickerCacheName([a, b])).not.toBe(first)
  })

  it('covers the default sources that exist', () => {
    expect(stickerCacheName()).toMatch(/^seamless-stickers-[0-9a-f]{8}$/)
  })
})

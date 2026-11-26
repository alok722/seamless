import { beforeEach, describe, expect, it } from 'vitest'
import { warmCache } from '../warmCache'

const NAME = 'warm-cache-test'

describe('warmCache', () => {
  beforeEach(async () => {
    await caches.delete(NAME)
  })

  it('caches every missing url, skips cached ones and survives failures', async () => {
    const urls = ['/emoji/2764.svg', '/emoji/1f600.svg', '/stickers/fluent/1f600.svg', 'http://127.0.0.1:9/unreachable.svg']
    expect(await warmCache(urls, NAME)).toBe(3)
    const cache = await caches.open(NAME)
    for (const u of urls.slice(0, 3)) expect(await cache.match(u)).toBeDefined()
    expect(await cache.match(urls[3])).toBeUndefined()
    expect(await warmCache(urls, NAME)).toBe(0)
  })
})

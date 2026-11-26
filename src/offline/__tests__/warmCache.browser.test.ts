import { afterEach, describe, expect, it } from 'vitest'
import { dropStaleCaches, servesCache, warmCache } from '../warmCache'

const NAME = 'warm-cache-test'
const NAMES = [NAME, 'seamless-stickers', 'seamless-stickers-aaaa1111', 'seamless-stickers-bbbb2222', 'seamless-stickers-user', 'unrelated-test']

afterEach(async () => {
  for (const n of NAMES) await caches.delete(n)
})

describe('warmCache', () => {
  it('caches every missing url, keeps cached ones and reports what is still missing', async () => {
    const cache = await caches.open(NAME)
    await cache.put('/emoji/1f600.svg', new Response('kept'))
    const urls = ['/emoji/2764.svg', '/emoji/1f600.svg', '/stickers/fluent/1f600.svg', 'http://127.0.0.1:9/unreachable.svg']
    expect(await warmCache(urls, NAME)).toBe(1)
    for (const u of urls.slice(0, 3)) expect(await cache.match(u)).toBeDefined()
    expect(await (await cache.match('/emoji/1f600.svg'))!.text()).toBe('kept')
    expect(await cache.match(urls[3])).toBeUndefined()
    expect(await warmCache(urls.slice(0, 3), NAME)).toBe(0)
  })
})

describe('dropStaleCaches', () => {
  it('deletes older sticker caches only and keeps the current one', async () => {
    for (const n of NAMES) await caches.open(n)
    await dropStaleCaches('seamless-stickers-bbbb2222')
    const keys = await caches.keys()
    expect(NAMES.filter((n) => keys.includes(n))).toEqual([NAME, 'seamless-stickers-bbbb2222', 'seamless-stickers-user', 'unrelated-test'])
  })
})

describe('servesCache', () => {
  const sw = (name: string) => `data:text/javascript,${encodeURIComponent(`e.registerRoute(r,new e.CacheFirst({cacheName:"${name}"}),"GET")`)}`

  it('is true only when the service worker script uses that cache', async () => {
    expect(await servesCache(sw('seamless-stickers-aaaa1111'), 'seamless-stickers-aaaa1111')).toBe(true)
    expect(await servesCache(sw('seamless-stickers-bbbb2222'), 'seamless-stickers-aaaa1111')).toBe(false)
    expect(await servesCache(sw('seamless-stickers-aaaa11112'), 'seamless-stickers-aaaa1111')).toBe(false)
  })

  it('is false when the script cannot be fetched', async () => {
    expect(await servesCache('http://127.0.0.1:9/sw.js', 'seamless-stickers-aaaa1111')).toBe(false)
  })
})

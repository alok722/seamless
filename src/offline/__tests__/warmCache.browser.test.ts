import { afterEach, describe, expect, it } from 'vitest'
import { dropStaleCaches, liveStickerCache, syncStickerCache, warmCache } from '../warmCache'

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

  it('marks its requests so the service worker route lets them through to the network', async () => {
    await warmCache(['/emoji/2764.svg'], NAME)
    const [req] = await (await caches.open(NAME)).keys()
    expect(req.headers.get('x-seamless-warm')).toBe('1')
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

const sw = (name: string) => `data:text/javascript,${encodeURIComponent(`e.registerRoute(r,new e.CacheFirst({cacheName:"${name}"}),"GET")`)}`

describe('liveStickerCache', () => {
  it('reads the sticker cache name the service worker script uses', async () => {
    expect(await liveStickerCache(sw('seamless-stickers-aaaa1111'))).toBe('seamless-stickers-aaaa1111')
    expect(await liveStickerCache(sw('seamless-stickers'))).toBeNull()
  })

  it('is null when the script cannot be fetched', async () => {
    expect(await liveStickerCache('http://127.0.0.1:9/sw.js')).toBeNull()
  })
})

describe('syncStickerCache', () => {
  const urls = ['/emoji/2764.svg', '/stickers/fluent/1f600.svg']

  it('fills its own cache and drops older ones when it is the latest build', async () => {
    await caches.open('seamless-stickers-aaaa1111')
    await syncStickerCache(sw('seamless-stickers-bbbb2222'), 'seamless-stickers-bbbb2222', urls)
    const keys = await caches.keys()
    expect(NAMES.filter((n) => keys.includes(n))).toEqual(['seamless-stickers-bbbb2222'])
    expect((await (await caches.open('seamless-stickers-bbbb2222')).keys()).length).toBe(2)
  })

  it('fills the live cache and deletes nothing when the page is outdated', async () => {
    await caches.open('seamless-stickers-aaaa1111')
    await syncStickerCache(sw('seamless-stickers-bbbb2222'), 'seamless-stickers-aaaa1111', urls)
    const keys = await caches.keys()
    expect(NAMES.filter((n) => keys.includes(n))).toEqual(['seamless-stickers-aaaa1111', 'seamless-stickers-bbbb2222'])
    expect((await (await caches.open('seamless-stickers-bbbb2222')).keys()).length).toBe(2)
  })

  it('keeps older caches while files are still missing', async () => {
    await caches.open('seamless-stickers')
    await syncStickerCache(sw('seamless-stickers-bbbb2222'), 'seamless-stickers-bbbb2222', [...urls, 'http://127.0.0.1:9/x.svg'])
    const keys = await caches.keys()
    expect(NAMES.filter((n) => keys.includes(n))).toEqual(['seamless-stickers', 'seamless-stickers-bbbb2222'])
  })

  it('does nothing when the service worker script cannot be read', async () => {
    await caches.open('seamless-stickers-aaaa1111')
    await syncStickerCache('http://127.0.0.1:9/sw.js', 'seamless-stickers-bbbb2222', urls)
    const keys = await caches.keys()
    expect(NAMES.filter((n) => keys.includes(n))).toEqual(['seamless-stickers-aaaa1111'])
  })
})

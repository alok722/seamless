import packData from '../stickers/packData.json'
import { EMOJI } from '../stickers/emoji'
import { STICKER_CACHE_PREFIX } from './cacheNames'

declare const __STICKER_CACHE__: string

const WARM_DELAY = 3000

export function stickerAssetUrls(): string[] {
  return [...new Set([...EMOJI.map((e) => `/emoji/${e.u}.svg`), ...packData.map((s) => s.url)])]
}

export async function warmCache(urls: string[], cacheName: string, concurrency = 6): Promise<number> {
  const cache = await caches.open(cacheName)
  const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname))
  const queue = urls.filter((u) => !have.has(u))
  let missing = 0
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      try {
        await cache.add(url)
      } catch {
        missing++
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))
  return missing
}

const STICKER_CACHE_NAME = new RegExp(`^${STICKER_CACHE_PREFIX}(-[0-9a-f]{8})?$`)

export async function dropStaleCaches(current: string): Promise<void> {
  await Promise.all((await caches.keys()).filter((k) => STICKER_CACHE_NAME.test(k) && k !== current).map((k) => caches.delete(k)))
}

export async function servesCache(swUrl: string, cacheName: string): Promise<boolean> {
  try {
    const res = await fetch(swUrl, { cache: 'no-store' })
    return res.ok && (await res.text()).includes(`"${cacheName}"`)
  } catch {
    return false
  }
}

export function warmStickerCache(): void {
  if (!('serviceWorker' in navigator) || typeof caches === 'undefined') return
  void navigator.serviceWorker.ready
    .then(async (registration) => {
      await new Promise((resolve) => setTimeout(resolve, WARM_DELAY))
      const current = async () => !!registration.active && (await servesCache(registration.active.scriptURL, __STICKER_CACHE__))
      if (!(await current())) return
      if (await warmCache(stickerAssetUrls(), __STICKER_CACHE__)) return
      if (await current()) await dropStaleCaches(__STICKER_CACHE__)
    })
    .catch(() => undefined)
}

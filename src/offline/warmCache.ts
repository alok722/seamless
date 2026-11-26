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
        await cache.add(new Request(url, { cache: 'no-cache', headers: { 'x-seamless-warm': '1' } }))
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

const LIVE_STICKER_CACHE = new RegExp(`"(${STICKER_CACHE_PREFIX}-[0-9a-f]{8})"`)

export async function liveStickerCache(swUrl: string): Promise<string | null> {
  try {
    const res = await fetch(swUrl, { cache: 'no-store' })
    return res.ok ? (LIVE_STICKER_CACHE.exec(await res.text())?.[1] ?? null) : null
  } catch {
    return null
  }
}

export async function syncStickerCache(swUrl: string, buildCache: string, urls: string[]): Promise<void> {
  const live = await liveStickerCache(swUrl)
  if (!live) return
  if (await warmCache(urls, live)) return
  if (live === buildCache && (await liveStickerCache(swUrl)) === live) await dropStaleCaches(live)
}

export function warmStickerCache(): void {
  if (!('serviceWorker' in navigator) || typeof caches === 'undefined') return
  let queue = Promise.resolve()
  const run = () => {
    queue = queue
      .then(() => new Promise((resolve) => setTimeout(resolve, WARM_DELAY)))
      .then(() => navigator.serviceWorker.ready)
      .then(async (registration) => {
        if (registration.active) await syncStickerCache(registration.active.scriptURL, __STICKER_CACHE__, stickerAssetUrls())
      })
      .catch(() => undefined)
  }
  run()
  navigator.serviceWorker.addEventListener('controllerchange', run)
}

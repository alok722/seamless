import packData from '../stickers/packData.json'
import { EMOJI } from '../stickers/emoji'
import { STICKER_CACHE } from './cacheNames'

const WARM_DELAY = 3000

export function stickerAssetUrls(): string[] {
  return [...new Set([...EMOJI.map((e) => `/emoji/${e.u}.svg`), ...packData.map((s) => s.url)])]
}

export async function warmCache(urls: string[], cacheName: string, concurrency = 6): Promise<number> {
  const cache = await caches.open(cacheName)
  const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname))
  const queue = urls.filter((u) => !have.has(u))
  let added = 0
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      try {
        await cache.add(url)
        added++
      } catch {
        continue
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker))
  return added
}

export function warmStickerCache(): void {
  if (!('serviceWorker' in navigator) || typeof caches === 'undefined') return
  void navigator.serviceWorker.ready
    .then(() => new Promise((resolve) => setTimeout(resolve, WARM_DELAY)))
    .then(() => warmCache(stickerAssetUrls(), STICKER_CACHE))
    .catch(() => undefined)
}

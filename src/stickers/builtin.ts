import type { StickerRef } from '../model/types'

const files = import.meta.glob('./builtin/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const label = (id: string) => id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())

export const BUILTIN_STICKERS: { id: string; label: string; url: string }[] = Object.entries(files)
  .map(([path, url]) => {
    const id = path.slice('./builtin/'.length, -'.svg'.length)
    return { id, label: label(id), url }
  })
  .sort((a, b) => a.id.localeCompare(b.id))

const ORDER = ['heart', 'heart-outline', 'sparkle', 'sparkles', 'star', 'sun', 'moon', 'cloud', 'plane', 'camera', 'palm', 'wave', 'mountain', 'cocktail', 'confetti', 'balloon', 'party-hat', 'music', 'arrow-right', 'arrow-curve', 'swipe-hint', 'tape-beige', 'tape-pink', 'scribble-circle']
BUILTIN_STICKERS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id))

export function stickerUrl(ref: StickerRef): string {
  if (ref.set === 'emoji') return `/emoji/${ref.code}.svg`
  const found = BUILTIN_STICKERS.find((s) => s.id === ref.id)
  if (!found) throw new Error(`Unknown sticker ${ref.id}`)
  return found.url
}

export async function loadStickerImage(ref: StickerRef, px: number): Promise<HTMLCanvasElement> {
  const res = await fetch(stickerUrl(ref))
  if (!res.ok) throw new Error(`Sticker ${res.status}`)
  const doc = new DOMParser().parseFromString(await res.text(), 'image/svg+xml')
  const svg = doc.documentElement
  svg.setAttribute('width', String(px))
  svg.setAttribute('height', String(px))
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const canvas = document.createElement('canvas')
    canvas.width = px
    canvas.height = px
    canvas.getContext('2d')!.drawImage(img, 0, 0, px, px)
    return canvas
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function stickerPx(width: number, height: number): number {
  return Math.min(2048, Math.ceil(Math.max(width, height) / 64) * 64)
}

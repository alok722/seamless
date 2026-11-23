import type { StickerRef } from '../model/types'
import { loadUserSticker } from './userStickers'

const files = import.meta.glob('./builtin/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const label = (id: string) => id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())

export const STICKER_PACKS = ['travel', 'party', 'doodles', 'arrows', 'hearts', 'sparkles', 'frames', 'paper']

const PACKS: Record<string, [id: string, recolor: boolean][]> = {
  hearts: [['heart', true], ['heart-outline', true], ['heart-double', true], ['heart-scribble', true], ['hearts-trio', true], ['heart-sparkle', true], ['heart-arrow', false]],
  sparkles: [['sparkle', true], ['sparkles', false], ['star', false], ['moon', false], ['twinkle', true], ['star-outline', true], ['shine', true], ['stars-trio', true]],
  travel: [['sun', true], ['cloud', false], ['plane', false], ['camera', false], ['palm', false], ['wave', false], ['mountain', false], ['suitcase', false], ['compass', false], ['map-pin', true], ['ticket', false]],
  party: [['cocktail', false], ['confetti', false], ['balloon', false], ['party-hat', false], ['music', true], ['cake', false], ['gift', false], ['champagne', false], ['streamer', true]],
  arrows: [['arrow-right', true], ['arrow-curve', true], ['swipe-hint', false], ['arrow-down', true], ['arrow-loop', true], ['arrow-zigzag', true], ['arrow-double', true]],
  paper: [['tape-beige', true], ['tape-pink', true], ['tape-white', true], ['tape-blue', true], ['sticky-note', false], ['paper-scrap', true], ['paper-label', true], ['lined-paper', false]],
  doodles: [['scribble-circle', true], ['squiggle', true], ['underline', true], ['smiley', true], ['flower', true], ['swirl', true], ['crown', true]],
  frames: [['film-frame', true], ['film-strip', true], ['polaroid-frame', false], ['slide-mount', false], ['frame-corners', true], ['viewfinder', true]],
}

const META = Object.entries(PACKS).flatMap(([pack, list]) => list.map(([id, recolor]) => ({ id, pack, recolor })))

export const BUILTIN_STICKERS: { id: string; label: string; url: string; pack: string; recolor: boolean }[] = Object.entries(files)
  .map(([path, url]) => {
    const id = path.slice('./builtin/'.length, -'.svg'.length)
    const meta = META.find((m) => m.id === id)
    return { id, label: label(id), url, pack: meta?.pack ?? '', recolor: meta?.recolor ?? false }
  })
  .sort((a, b) => META.findIndex((m) => m.id === a.id) - META.findIndex((m) => m.id === b.id))

export function canRecolor(ref: StickerRef): boolean {
  return ref.set === 'builtin' && !!BUILTIN_STICKERS.find((s) => s.id === ref.id)?.recolor
}

export function stickerUrl(ref: Exclude<StickerRef, { set: 'user' }>): string {
  if (ref.set === 'emoji') return `/emoji/${ref.code}.svg`
  const found = BUILTIN_STICKERS.find((s) => s.id === ref.id)
  if (!found) throw new Error(`Unknown sticker ${ref.id}`)
  return found.url
}

export async function loadStickerImage(ref: StickerRef, px: number): Promise<HTMLCanvasElement> {
  if (ref.set === 'user') return loadUserSticker(ref.id, px)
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

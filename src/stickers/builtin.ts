import type { StickerRef } from '../model/types'
import packData from './packData.json'
import { loadUserSticker } from './userStickers'

const files = import.meta.glob('./builtin/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const label = (id: string) => id.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())

export const STICKER_PACKS = ['travel', 'party', 'doodles', 'arrows', 'hearts', 'sparkles', 'frames', 'paper', 'scribbles', 'bubbles', 'washi', 'labels', 'scraps', 'retro']

const PACKS: Record<string, [id: string, recolor: boolean][]> = {
  hearts: [['heart', true], ['heart-outline', true], ['heart-double', true], ['heart-scribble', true], ['hearts-trio', true], ['heart-sparkle', true], ['heart-arrow', false]],
  sparkles: [['sparkle', true], ['sparkles', false], ['star', false], ['moon', false], ['twinkle', true], ['star-outline', true], ['shine', true], ['stars-trio', true]],
  travel: [['sun', true], ['cloud', false], ['plane', false], ['camera', false], ['palm', false], ['wave', false], ['mountain', false], ['suitcase', false], ['compass', false], ['map-pin', true], ['ticket', false]],
  party: [['cocktail', false], ['confetti', false], ['balloon', false], ['party-hat', false], ['music', true], ['cake', false], ['gift', false], ['champagne', false], ['streamer', true]],
  arrows: [['arrow-right', true], ['arrow-curve', true], ['swipe-hint', false], ['arrow-down', true], ['arrow-loop', true], ['arrow-zigzag', true], ['arrow-double', true]],
  paper: [['tape-beige', true], ['tape-pink', true], ['tape-white', true], ['tape-blue', true], ['sticky-note', false], ['paper-scrap', true], ['paper-label', true], ['lined-paper', false]],
  doodles: [['scribble-circle', true], ['squiggle', true], ['underline', true], ['smiley', true], ['flower', true], ['swirl', true], ['crown', true]],
  frames: [['film-frame', true], ['film-strip', true], ['polaroid-frame', false], ['slide-mount', false], ['frame-corners', true], ['viewfinder', true]],
  scribbles: [['scribbles-loop-arrow', true], ['scribbles-curved-arrow', true], ['scribbles-hook-arrow', true], ['scribbles-wobble-arrow', true], ['scribbles-spiral-arrow', true], ['scribbles-double-loop-arrow', true], ['scribbles-down-arrow', true], ['scribbles-dashed-arrow', true], ['scribbles-circle', true], ['scribbles-oval', true], ['scribbles-box', true], ['scribbles-underline', true], ['scribbles-double-underline', true], ['scribbles-wavy-underline', true], ['scribbles-swoosh-underline', true], ['scribbles-highlight', true], ['scribbles-brackets', true], ['scribbles-curly-brackets', true], ['scribbles-cross', true], ['scribbles-tick', true], ['scribbles-asterisk', true], ['scribbles-doodle-star', true], ['scribbles-twinkle', true], ['scribbles-heart', true], ['scribbles-swirl', true], ['scribbles-zigzag', true], ['scribbles-scratch', true], ['scribbles-sparkle-dashes', true], ['scribbles-emphasis-lines', true], ['scribbles-exclaim', true], ['scribbles-look-here', true]],
  bubbles: [['bubbles-round', true], ['bubbles-oval', true], ['bubbles-rect', true], ['bubbles-chat', true], ['bubbles-pill', true], ['bubbles-cloud', true], ['bubbles-shout', true], ['bubbles-whisper', true], ['bubbles-scribble', true], ['bubbles-double', true], ['bubbles-thought', true], ['bubbles-thought-oval', true], ['bubbles-solid-round', true], ['bubbles-solid-rect', true], ['bubbles-burst', true], ['bubbles-comic-burst', false], ['bubbles-tag', true], ['bubbles-tag-outline', true], ['bubbles-callout', true], ['bubbles-classic', false], ['bubbles-pastel-round', false], ['bubbles-pastel-rect', false], ['bubbles-pastel-cloud', false], ['bubbles-pastel-thought', false], ['bubbles-pastel-shout', false], ['bubbles-pastel-chat', false], ['bubbles-pastel-tag', false]],
  washi: [['washi-masking-cream', true], ['washi-kraft', false], ['washi-sheer-lilac', true], ['washi-sheer-mint', true], ['washi-sheer-peach', true], ['washi-sheer-stripe-sky', true], ['washi-gingham-red', false], ['washi-gingham-sage', false], ['washi-plaid-forest', false], ['washi-checks-ink', false], ['washi-grid-blue', false], ['washi-stripe-navy', false], ['washi-stripe-candy', false], ['washi-pinstripe-mint', false], ['washi-chevron-teal', false], ['washi-waves-ochre', false], ['washi-triangles-terracotta', false], ['washi-dots-mustard', false], ['washi-dots-blush', false], ['washi-confetti', false], ['washi-hearts-rose', false], ['washi-stars-midnight', false], ['washi-floral-ditsy', false], ['washi-leaves-olive', false], ['washi-gold-foil', false], ['washi-gold-dots', false], ['washi-gold-pinstripe', false], ['washi-lace-ivory', true], ['washi-stitch-rust', true], ['washi-crossed-pair', false], ['washi-trio-stack', false]],
  labels: [['labels-price-tag', false], ['labels-price-tag-lined', false], ['labels-tag-round', true], ['labels-tag-scalloped', true], ['labels-luggage-tag', false], ['labels-name-tag', false], ['labels-name-frame', true], ['labels-bookplate', false], ['labels-oval-label', false], ['labels-banner-classic', false], ['labels-banner-arched', false], ['labels-ribbon-wave', true], ['labels-ribbon-bookmarks', true], ['labels-arrow-flag', true], ['labels-rosette', false], ['labels-rosette-mono', true], ['labels-badge-scalloped', true], ['labels-seal-starburst', true], ['labels-seal-wax', true], ['labels-seal-foil', false], ['labels-shield-badge', true], ['labels-stamp-blank', false], ['labels-stamp-solid', true], ['labels-stamp-sunset', false], ['labels-stamp-pair', false], ['labels-airmail-label', false], ['labels-postmark', true], ['labels-cancel-bars', true], ['labels-pennant', false], ['labels-flag-swallowtail', false], ['labels-bunting', false]],
  scraps: [['scraps-notebook-lined', false], ['scraps-notebook-grid', false], ['scraps-spiral-page', false], ['scraps-kraft-torn', false], ['scraps-kraft-strip', true], ['scraps-receipt', false], ['scraps-envelope', false], ['scraps-envelope-open', false], ['scraps-airmail', false], ['scraps-stamp', false], ['scraps-ticket-stub', false], ['scraps-tag', false], ['scraps-film-leader', true], ['scraps-index-card', false], ['scraps-sticky-yellow', false], ['scraps-sticky-pink', false], ['scraps-sticky-mint', false], ['scraps-sticky-blue', false], ['scraps-sticky-lilac', false], ['scraps-folded-corner', false], ['scraps-photo-corner', true], ['scraps-paper-clip', true], ['scraps-binder-clip', false], ['scraps-pushpin', false], ['scraps-thumbtack', false], ['scraps-coffee-ring', true]],
  retro: [['retro-daisy', false], ['retro-flower-power', false], ['retro-flower-outline', true], ['retro-flower-stack', false], ['retro-bloom', false], ['retro-smiley-flower', false], ['retro-rainbow', false], ['retro-rainbow-wave', false], ['retro-sunburst', true], ['retro-sunset', false], ['retro-y2k-star', false], ['retro-star-outline', true], ['retro-chrome-sparkle', false], ['retro-sparkle-burst', true], ['retro-checker-tile', false], ['retro-checker-wavy', true], ['retro-smiley', false], ['retro-smiley-wink', false], ['retro-smiley-melt', false], ['retro-disco-ball', false], ['retro-lava-lamp', false], ['retro-blob', true], ['retro-cassette', false], ['retro-vinyl', false], ['retro-orb', false], ['retro-orb-ring', false], ['retro-cherry', false]],
}

const PREFIXED_PACKS = ['scribbles', 'bubbles', 'washi', 'labels', 'scraps', 'retro']

const META = Object.entries(PACKS).flatMap(([pack, list]) => list.map(([id, recolor]) => ({ id, pack, recolor })))

export interface BuiltinSticker {
  id: string
  label: string
  url: string
  pack: string
  recolor: boolean
  tags: string[]
}

export const ORIGINAL_STICKERS: BuiltinSticker[] = Object.entries(files)
  .map(([path, url]) => {
    const id = path.slice('./builtin/'.length, -'.svg'.length)
    const meta = META.find((m) => m.id === id)
    return { id, label: label(meta && PREFIXED_PACKS.includes(meta.pack) ? id.slice(meta.pack.length + 1) : id), url, pack: meta?.pack ?? '', recolor: meta?.recolor ?? false, tags: meta ? [meta.pack] : [] }
  })
  .sort((a, b) => META.findIndex((m) => m.id === a.id) - META.findIndex((m) => m.id === b.id))

export const BUILTIN_STICKERS: BuiltinSticker[] = [...ORIGINAL_STICKERS, ...packData]

export const ILLUSTRATED_PACKS = ['faces', 'animals', 'plants', 'food', 'places', 'activities', 'objects']

const BY_ID = new Map(BUILTIN_STICKERS.map((s) => [s.id, s]))

export function findSticker(id: string): BuiltinSticker | undefined {
  return BY_ID.get(id)
}

export function canRecolor(ref: StickerRef): boolean {
  return ref.set === 'builtin' && !!BY_ID.get(ref.id)?.recolor
}

export function stickerUrl(ref: Exclude<StickerRef, { set: 'user' }>): string {
  if (ref.set === 'emoji') return `/emoji/${ref.code}.svg`
  const found = BY_ID.get(ref.id)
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

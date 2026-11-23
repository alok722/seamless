import { SLIDE_WIDTH } from '../model/formats'
import type { Background, Item, PhotoItem, ShapeItem, StickerItem, TextItem } from '../model/types'
import { PATTERN_PALETTES } from '../render/patterns'
import { TEXT_PRESETS } from '../text/presets'
import { canvasOf, rng, seedOf } from './random'
import type { GenParams, SlotRect, TemplateLayout } from './types'

type ThemeSlot = Partial<Pick<PhotoItem, 'cornerRadius' | 'borderWidth' | 'borderColor' | 'mask' | 'frame' | 'shadow' | 'filter'>>

export interface Theme {
  id: string
  name: string
  background(p: GenParams): Background
  slot: ThemeSlot
  decorate?(layout: TemplateLayout, p: GenParams): Item[]
}

const SOFT_SHADOW = { color: 'rgba(0,0,0,0.22)', blur: 22, offsetY: 8 }
const DEEP_SHADOW = { color: 'rgba(0,0,0,0.45)', blur: 30, offsetY: 12 }
const PARTY_PALETTE = ['#fff4e6', '#ffb3c7', '#b8e1ff', '#ffe08a']

const pattern = (style: 'waves' | 'blobs' | 'radial' | 'grain', colors: string[]) => (p: GenParams): Background => ({
  kind: 'pattern',
  style,
  colors,
  seed: seedOf(p) % 100000,
})

const base = { id: '', kind: 'text' as const, x: 0, y: 0, rotation: 0, opacity: 1, origin: 'template' as const }

function label(presetId: string, text: string, x: number, y: number, width: number, overrides: Partial<TextItem['style']> = {}): TextItem {
  const preset = TEXT_PRESETS.find((t) => t.id === presetId)!
  const style = { ...preset.style, ...overrides }
  return { ...base, id: `${presetId}-${x}-${y}`, x, y, width, height: style.fontSize * style.lineHeight, text, style }
}

function tape(x: number, y: number, rotation: number, seed: number): ShapeItem {
  return { id: `tape-${x}-${y}`, kind: 'shape', shape: 'tape', fill: 'rgba(232,217,181,0.85)', seed, x, y, width: 170, height: 48, rotation, opacity: 1, origin: 'template' }
}

function sticker(id: string, x: number, y: number, size: number, rotation: number): StickerItem {
  return { id: `st-${id}-${x}`, kind: 'sticker', ref: { set: 'builtin', id }, flipX: false, x, y, width: size, height: size, rotation, opacity: 1, origin: 'template' }
}

function isBackdrop(s: SlotRect, W: number, H: number): boolean {
  return s.height >= H * 0.95 && s.width >= Math.min(W, SLIDE_WIDTH * 1.5) * 0.95
}

const topSlots = (layout: TemplateLayout, n: number) => [...layout.slots].filter((s) => s.rotation === 0 || Math.abs(s.rotation) < 15).sort((a, b) => a.y - b.y || a.x - b.x).slice(0, n)

export const THEMES: Theme[] = [
  { id: 'minimal', name: 'Minimal', background: () => ({ kind: 'solid', color: '#ffffff' }), slot: { cornerRadius: 0, frame: 'none', shadow: null, filter: 'none' } },
  { id: 'bw', name: 'Black & white', background: () => ({ kind: 'solid', color: '#0f0f10' }), slot: { frame: 'none', filter: 'bw', shadow: null } },
  { id: 'soft-waves', name: 'Soft waves', background: pattern('waves', PATTERN_PALETTES[0]), slot: { cornerRadius: 24, shadow: SOFT_SHADOW, frame: 'none' } },
  {
    id: 'scrapbook',
    name: 'Scrapbook',
    background: pattern('grain', PATTERN_PALETTES[5]),
    slot: { frame: 'print', borderColor: '#fbf8f1', shadow: SOFT_SHADOW },
    decorate: (layout, p) => {
      const r = rng(seedOf(p) + 17)
      return topSlots(layout, Math.min(4, layout.slots.length)).map((s, i) => tape(s.x + s.width / 2 - 85 + (r() - 0.5) * 40, s.y - 22, (r() - 0.5) * 16, i + 1))
    },
  },
  { id: 'polaroid', name: 'Polaroid', background: () => ({ kind: 'solid', color: '#efe9de' }), slot: { frame: 'polaroid', borderColor: '#ffffff', shadow: SOFT_SHADOW } },
  { id: 'film', name: 'Film', background: () => ({ kind: 'solid', color: '#0c0c0c' }), slot: { frame: 'film', shadow: null } },
  { id: 'torn', name: 'Torn paper', background: pattern('grain', PATTERN_PALETTES[1]), slot: { mask: { kind: 'torn', seed: 11, edges: ['top', 'right', 'bottom', 'left'] }, shadow: SOFT_SHADOW, frame: 'none' } },
  { id: 'pastel', name: 'Pastel', background: pattern('blobs', PATTERN_PALETTES[3]), slot: { cornerRadius: 32, frame: 'none', shadow: null } },
  {
    id: 'party',
    name: 'Party',
    background: pattern('blobs', PARTY_PALETTE),
    slot: { frame: 'print', borderColor: '#ffffff', shadow: SOFT_SHADOW },
    decorate: (_layout, p) => {
      const { W, H } = canvasOf(p)
      return [
        label('headline', "LET'S PARTY", SLIDE_WIDTH / 2 - 450, H * 0.06, 900, { fontSize: 120 }),
        sticker('confetti', W - 300, H - 300, 220, 12),
        sticker('party-hat', 60, H - 280, 200, -14),
      ]
    },
  },
  {
    id: 'editorial',
    name: 'Editorial',
    background: () => ({ kind: 'solid', color: '#f4f1ea' }),
    slot: { frame: 'keyline', borderColor: '#f4f1ea', shadow: null },
    decorate: (_layout, p) => {
      const { H } = canvasOf(p)
      return [label('caption', 'the weekend issue', 60, H - 96, 600, { fontFamily: 'Playfair Display', fontSize: 40, align: 'left', color: '#2a2622' })]
    },
  },
  { id: 'vintage', name: 'Vintage', background: pattern('grain', PATTERN_PALETTES[5]), slot: { frame: 'print', borderColor: '#f3ead7', shadow: SOFT_SHADOW } },
  { id: 'midnight', name: 'Midnight', background: pattern('waves', PATTERN_PALETTES[4]), slot: { cornerRadius: 18, shadow: DEEP_SHADOW, frame: 'none' } },
]

export function themeById(id: string): Theme | undefined {
  return THEMES.find((t) => t.id === id)
}

export function applyTheme(layout: TemplateLayout, theme: Theme, p: GenParams): TemplateLayout {
  const { W, H } = canvasOf(p)
  return {
    ...layout,
    background: theme.background(p),
    slots: layout.slots.map((s, i) => {
      if (isBackdrop(s, W, H)) return theme.slot.filter ? { ...s, style: { filter: theme.slot.filter, ...s.style } as SlotRect['style'] } : s
      const torn = theme.slot.mask?.kind === 'torn' ? { ...theme.slot, mask: { ...theme.slot.mask, seed: theme.slot.mask.seed + i * 7 } } : theme.slot
      const { frame: _frame, borderColor: _paper, ...unframed } = torn
      const slot = s.style?.mask?.kind === 'path' ? unframed : torn
      return { ...s, style: { ...slot, ...s.style } as SlotRect['style'] }
    }),
    decorations: [...layout.decorations.filter((d) => d.kind !== 'text'), ...(theme.decorate?.(layout, p) ?? [])],
  }
}

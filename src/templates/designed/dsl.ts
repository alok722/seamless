import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import type { Background, Format, Item, ShapeItem, StickerItem, TextItem, TextStyle, TextureStyle } from '../../model/types'
import { PATTERN_PALETTES } from '../../render/patterns'
import { TEXT_PRESETS } from '../../text/presets'
import { scaleTextStyle } from '../../text/style'
import type { SlotRect, SlotStyle, TemplateLayout } from '../types'

export interface DesignedTemplate {
  id: string
  name: string
  tags: string[]
  slots: number
  slides: number
  build(slides: number, format: Format): TemplateLayout
}

type Style = Partial<SlotStyle>

export interface Design {
  slots: SlotRect[]
  background: Background
  decorations?: Item[]
  underlay?: Item[]
}

const SLIVER = 40
const BASE_STYLE: SlotStyle = { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff' }

export const SOFT_SHADOW = { color: 'rgba(0,0,0,0.22)', blur: 22, offsetY: 8 }
export const DEEP_SHADOW = { color: 'rgba(0,0,0,0.45)', blur: 30, offsetY: 12 }

export const PRINT: Style = { frame: 'print', borderColor: '#ffffff', shadow: SOFT_SHADOW }
export const POLAROID: Style = { frame: 'polaroid', borderColor: '#ffffff', shadow: SOFT_SHADOW }
export const ARCH: Style = { mask: { kind: 'arch' } }
export const ELLIPSE: Style = { mask: { kind: 'ellipse' } }
export const HEART: Style = { mask: { kind: 'heart' } }
export const FILM: Style = { frame: 'film' }
export const FILMSTRIP: Style = { frame: 'filmstrip' }
export const blob = (seed: number): Style => ({ mask: { kind: 'blob', seed } })
export const torn = (seed: number, edges: ('top' | 'right' | 'bottom' | 'left')[] = ['top', 'right', 'bottom', 'left']): Style => ({ mask: { kind: 'torn', seed, edges }, shadow: SOFT_SHADOW })
export const round = (cornerRadius: number, extra: Style = {}): Style => ({ cornerRadius, ...extra })
export const keyline = (paper: string): Style => ({ frame: 'keyline', borderColor: paper })

export const solid = (color: string): Background => ({ kind: 'solid', color })
export const linear = (angle: number, ...colors: string[]): Background => ({
  kind: 'linear',
  angle,
  stops: colors.map((color, i) => ({ offset: i / (colors.length - 1), color })),
})
export const pattern = (style: 'waves' | 'blobs' | 'radial' | 'grain', palette: number, seed: number): Background => ({
  kind: 'pattern',
  style,
  colors: PATTERN_PALETTES[palette],
  seed,
})

export const gradient = (angle: number, ...stops: [number, string][]): Background => ({ kind: 'linear', angle, stops: stops.map(([offset, color]) => ({ offset, color })) })
export const texture = (style: TextureStyle, colors: string[], seed: number): Background => ({ kind: 'pattern', style, colors, seed })
export const sky = (id: string, dim = 0, blur = 0): Background => ({ kind: 'image', source: { set: 'library', id }, fit: 'cover', scale: 1, blur, dim })

function bounds(s: SlotRect) {
  const rad = (s.rotation * Math.PI) / 180
  const cos = Math.abs(Math.cos(rad))
  const sin = Math.abs(Math.sin(rad))
  const hw = (s.width * cos + s.height * sin) / 2
  const hh = (s.width * sin + s.height * cos) / 2
  const cx = s.x + s.width / 2
  const cy = s.y + s.height / 2
  return { minX: cx - hw, maxX: cx + hw, minY: cy - hh, maxY: cy + hh }
}

const fit = (lo: number, hi: number, max: number) => (lo < 0 ? -lo : hi > max ? max - hi : 0)

function settle(s: SlotRect, W: number, H: number, slides: number): SlotRect {
  const b = bounds(s)
  let out = { ...s, x: s.x + fit(b.minX, b.maxX, W), y: s.y + fit(b.minY, b.maxY, H) }
  for (let k = 1; k < slides; k++) {
    const { minX, maxX } = bounds(out)
    const cut = k * SLIDE_WIDTH
    const left = cut - minX
    const right = maxX - cut
    if (left <= 0 || right <= 0 || Math.min(left, right) >= SLIVER) continue
    const trim = Math.min(left, right) + 1
    out = left < right ? { ...out, x: out.x + trim, width: out.width - trim } : { ...out, width: out.width - trim }
  }
  return out
}

export function grid(declared: number, slides: number, format: Format) {
  const H = FORMATS[format].height
  const kx = slides / declared
  const X = (v: number) => v * SLIDE_WIDTH * kx
  const Y = (v: number) => v * H
  const k = Math.min(1, H / 1350, kx)
  const unit = Math.min(SLIDE_WIDTH * kx, H)
  let n = 0
  const base = { opacity: 1, origin: 'template' as const }
  return {
    slot: (x: number, y: number, w: number, h: number, style?: Style, rotation = 0): SlotRect => ({
      x: X(x),
      y: Y(y),
      width: X(w),
      height: Y(h),
      rotation,
      ...(style ? { style } : {}),
    }),
    square: (x: number, y: number, size: number, style?: Style, rotation = 0): SlotRect => {
      const side = Math.min(X(size), 0.88 * H)
      return { x: X(x), y: Y(y), width: side, height: side, rotation, ...(style ? { style } : {}) }
    },
    text: (preset: string, text: string, x: number, y: number, w: number, over: Partial<TextStyle> = {}): TextItem => {
      const style = scaleTextStyle({ ...TEXT_PRESETS.find((p) => p.id === preset)!.style, ...over }, k)
      return { ...base, id: `t${n++}`, kind: 'text', x: X(x), y: Y(y), width: X(w), height: style.fontSize * style.lineHeight * text.split('\n').length + 2 * (style.pill?.padding ?? 0), rotation: 0, text, style }
    },
    sticker: (id: string, x: number, y: number, size: number, rotation = 0, tint?: string): StickerItem => ({
      ...base,
      id: `k${n++}`,
      kind: 'sticker',
      ref: { set: 'builtin', id },
      flipX: false,
      x: X(x),
      y: Y(y),
      width: size * unit,
      height: size * unit,
      rotation,
      ...(tint ? { tint } : {}),
    }),
    shape: (shape: ShapeItem['shape'], x: number, y: number, w: number, h: number, fill: string, rotation = 0, extra: Partial<ShapeItem> = {}): ShapeItem => ({
      ...base,
      id: `s${n++}`,
      kind: 'shape',
      shape,
      x: X(x),
      y: Y(y),
      width: X(w),
      height: Y(h),
      rotation,
      fill,
      seed: 101 + n * 97,
      ...extra,
    }),
    tape: (cx: number, y: number, rotation: number): ShapeItem => ({
      ...base,
      id: `s${n++}`,
      kind: 'shape',
      shape: 'tape',
      x: X(cx) - 85 * k,
      y: Y(y) - 22 * k,
      width: 170 * k,
      height: 48 * k,
      rotation,
      fill: 'rgba(232,217,181,0.85)',
      seed: 7 + n,
    }),
  }
}

export type Grid = ReturnType<typeof grid>

export function designed(meta: Omit<DesignedTemplate, 'build'>, draw: (g: Grid) => Design): DesignedTemplate {
  return {
    ...meta,
    build(slides, format) {
      const H = FORMATS[format].height
      const W = slides * SLIDE_WIDTH
      const d = draw(grid(meta.slides, slides, format))
      return {
        slots: d.slots.map((s) => settle(s, W, H, slides)),
        slotStyle: BASE_STYLE,
        background: d.background,
        decorations: d.decorations ?? [],
        ...(d.underlay ? { underlay: d.underlay } : {}),
      }
    },
  }
}

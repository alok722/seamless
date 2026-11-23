import { PHOTO_STYLE } from '../../model/project'
import type { FrameStyle, Mask, PhotoItem, PhotoShadow } from '../../model/types'
import { drawPhoto } from '../../render/draw'

export interface FramePreset {
  id: string
  label: string
  frame: FrameStyle
  mask: Mask
  width: number
  height: number
  borderColor: string
  shadow: PhotoShadow | null
}

const SOFT: PhotoShadow = { color: 'rgba(0,0,0,0.22)', blur: 22, offsetY: 8 }
const PAPER = '#ffffff'
const INK = '#1c1c1c'
const RECT: Mask = { kind: 'rect' }
const OVAL: Mask = { kind: 'ellipse' }
const ALL_TORN: Mask = { kind: 'torn', seed: 5, edges: ['top', 'right', 'bottom', 'left'] }

const preset = (id: string, label: string, frame: FrameStyle, mask: Mask, width: number, height: number, extra: Partial<FramePreset> = {}): FramePreset => ({
  id,
  label,
  frame,
  mask,
  width,
  height,
  borderColor: PAPER,
  shadow: SOFT,
  ...extra,
})

export const FRAME_PRESETS: FramePreset[] = [
  preset('polaroid', 'Polaroid', 'polaroid', RECT, 640, 760),
  preset('instant', 'Instant', 'instant', RECT, 620, 740),
  preset('print', 'White print', 'print', RECT, 720, 900),
  preset('matte', 'Gallery mat', 'matte', RECT, 760, 940),
  preset('matte-oval', 'Oval mat', 'matte', OVAL, 720, 900),
  preset('card', 'Card', 'card', RECT, 720, 900, { shadow: null }),
  preset('stamp', 'Stamp', 'stamp', RECT, 620, 760),
  preset('stamp-heart', 'Love stamp', 'stamp', { kind: 'heart' }, 660, 660),
  preset('tape', 'Taped', 'tape', RECT, 760, 900, { shadow: { color: 'rgba(0,0,0,0.18)', blur: 14, offsetY: 5 } }),
  preset('tape-torn', 'Scrap', 'tape', { kind: 'torn', seed: 9, edges: ['bottom', 'right'] }, 760, 880, { shadow: null }),
  preset('corners', 'Corners', 'corners', RECT, 860, 660, { shadow: null }),
  preset('film', 'Film frame', 'film', RECT, 900, 660, { shadow: null }),
  preset('negative', 'Negative', 'negative', RECT, 940, 680, { shadow: null }),
  preset('filmstrip', 'Filmstrip', 'filmstrip', RECT, 420, 1180, { shadow: null }),
  preset('keyline', 'Keyline', 'keyline', RECT, 720, 900),
  preset('line', 'Outline', 'line', RECT, 720, 900, { borderColor: INK, shadow: null }),
  preset('arch', 'Arch', 'none', { kind: 'arch' }, 640, 860, { shadow: null }),
  preset('arch-print', 'Arch print', 'print', { kind: 'arch' }, 680, 900),
  preset('circle', 'Circle', 'none', OVAL, 680, 680, { shadow: null }),
  preset('heart', 'Heart', 'none', { kind: 'heart' }, 700, 660, { shadow: null }),
  preset('blob', 'Blob', 'none', { kind: 'blob', seed: 4 }, 740, 700, { shadow: null }),
  preset('torn', 'Torn paper', 'none', ALL_TORN, 760, 900, { shadow: SOFT }),
]

export const FRAME_STYLES: { id: FrameStyle; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'print', label: 'Print' },
  { id: 'polaroid', label: 'Polaroid' },
  { id: 'instant', label: 'Instant' },
  { id: 'keyline', label: 'Keyline' },
  { id: 'line', label: 'Line' },
  { id: 'matte', label: 'Mat' },
  { id: 'card', label: 'Card' },
  { id: 'stamp', label: 'Stamp' },
  { id: 'tape', label: 'Tape' },
  { id: 'corners', label: 'Corners' },
  { id: 'film', label: 'Film' },
  { id: 'filmstrip', label: 'Strip' },
  { id: 'negative', label: 'Negative' },
]

export function framePhoto(p: Pick<FramePreset, 'frame' | 'mask' | 'width' | 'height' | 'borderColor' | 'shadow'>, at: { x: number; y: number }, k = 1): PhotoItem {
  return {
    ...PHOTO_STYLE,
    id: crypto.randomUUID(),
    kind: 'photo',
    x: at.x,
    y: at.y,
    width: Math.round(p.width * k),
    height: Math.round(p.height * k),
    rotation: 0,
    origin: 'user',
    photoId: null,
    crop: { focusX: 0.5, focusY: 0.5, zoom: 1 },
    mask: p.mask,
    frame: p.frame,
    borderColor: p.borderColor,
    shadow: p.shadow,
  }
}

let sample: HTMLCanvasElement | null = null

function samplePhoto(): HTMLCanvasElement {
  if (sample) return sample
  const c = document.createElement('canvas')
  c.width = c.height = 240
  const ctx = c.getContext('2d')!
  const sky = ctx.createLinearGradient(0, 0, 0, 240)
  sky.addColorStop(0, '#f3c6a4')
  sky.addColorStop(0.55, '#e9a17f')
  sky.addColorStop(1, '#c9776a')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 240, 240)
  ctx.fillStyle = '#fbe3c4'
  ctx.beginPath()
  ctx.arc(150, 112, 30, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = '#5f7f78'
  ctx.beginPath()
  ctx.moveTo(0, 170)
  ctx.bezierCurveTo(60, 130, 120, 150, 170, 168)
  ctx.bezierCurveTo(200, 178, 225, 160, 240, 152)
  ctx.lineTo(240, 240)
  ctx.lineTo(0, 240)
  ctx.fill()
  ctx.fillStyle = '#3e5a55'
  ctx.beginPath()
  ctx.moveTo(0, 205)
  ctx.bezierCurveTo(70, 182, 150, 214, 240, 192)
  ctx.lineTo(240, 240)
  ctx.lineTo(0, 240)
  ctx.fill()
  return (sample = c)
}

export function framePreview(p: Pick<FramePreset, 'frame' | 'mask' | 'width' | 'height' | 'borderColor' | 'shadow'>, pad = 6) {
  return (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const k = Math.min((w - 2 * pad) / p.width, (h - 2 * pad) / p.height)
    ctx.translate((w - p.width * k) / 2, (h - p.height * k) / 2)
    ctx.scale(k, k)
    drawPhoto(ctx, { ...framePhoto(p, { x: 0, y: 0 }), id: `frame-preview-${p.frame}`, photoId: 'sample' }, samplePhoto())
  }
}

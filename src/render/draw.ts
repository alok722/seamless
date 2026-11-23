import { coverSourceRect } from '../model/geometry'
import type { FrameStyle, Item, PhotoItem, ProjectDoc, ShapeItem, StickerItem, TextItem } from '../model/types'
import { frameInsets, hashString, maskPath, roughEdge, type Insets } from './masks'
import { drawPattern } from './patterns'
import { layoutText, pillPadding } from '../text/layout'
import { sizeOf, stickerKey, type Assets, type ImageSource } from './assets'
import { adjustedPatch, adjustResolution } from './adjustCache'
import { effectiveAdjust } from './filters'
import { canRecolor } from '../stickers/builtin'

type Ctx = CanvasRenderingContext2D

export function roundedRectPath(ctx: Ctx, w: number, h: number, r: number, inset = 0): void {
  const x = inset
  const y = inset
  const rw = Math.max(0, w - 2 * inset)
  const rh = Math.max(0, h - 2 * inset)
  const radius = Math.max(0, Math.min(r, rw / 2, rh / 2))
  ctx.beginPath()
  if (radius > 0) ctx.roundRect(x, y, rw, rh, radius)
  else ctx.rect(x, y, rw, rh)
}

export function drawBackground(ctx: Ctx, doc: ProjectDoc, assets: Assets, w: number, h: number): void {
  const bg = doc.background
  if (bg.kind === 'solid') {
    ctx.fillStyle = bg.color
    ctx.fillRect(0, 0, w, h)
    return
  }
  if (bg.kind === 'linear') {
    const rad = (bg.angle * Math.PI) / 180
    const dx = Math.cos(rad)
    const dy = Math.sin(rad)
    const half = (Math.abs(w * dx) + Math.abs(h * dy)) / 2
    const g = ctx.createLinearGradient(w / 2 - dx * half, h / 2 - dy * half, w / 2 + dx * half, h / 2 + dy * half)
    for (const s of bg.stops) g.addColorStop(Math.min(1, Math.max(0, s.offset)), s.color)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    return
  }
  if (bg.kind === 'pattern') {
    drawPattern(ctx, bg, w, h)
    return
  }
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  if (assets.background) ctx.drawImage(assets.background, 0, 0, w, h)
  if (bg.dim > 0) {
    ctx.fillStyle = `rgba(0,0,0,${bg.dim})`
    ctx.fillRect(0, 0, w, h)
  }
}

const FILM = '#141210'
const FILM_MARK = '#d98a3a'
const KEYLINE = '#1c1c1c'
const HOLE = '#f2efe9'
const NEGATIVE = '#c8651f'
const NEGATIVE_HOLE = '#f7ead6'
const MOUNT = '#26221f'
const WASHI = ['rgba(229, 160, 132, 0.86)', 'rgba(132, 180, 164, 0.86)', 'rgba(224, 184, 98, 0.86)', 'rgba(160, 150, 210, 0.86)']
const PAPER_FRAMES: ReadonlySet<FrameStyle> = new Set(['print', 'polaroid', 'keyline', 'film', 'filmstrip', 'matte', 'stamp', 'negative', 'card', 'instant'])

export function isPaperFrame(frame: FrameStyle): boolean {
  return PAPER_FRAMES.has(frame)
}

function transformScale(ctx: Ctx): number {
  const m = ctx.getTransform()
  return Math.hypot(m.a, m.b)
}

function drawSprockets(ctx: Ctx, w: number, h: number, vertical: boolean, band: number, fill: string, size: number) {
  const hole = band * size
  const pitch = hole * 1.9
  const length = vertical ? h : w
  ctx.fillStyle = fill
  for (let t = pitch * 0.6; t < length - hole; t += pitch)
    for (const side of [band / 2, (vertical ? w : h) - band / 2]) {
      ctx.beginPath()
      if (vertical) ctx.roundRect(side - hole / 2, t, hole, hole * 0.72, hole * 0.15)
      else ctx.roundRect(t, side - hole / 2, hole * 0.72, hole, hole * 0.15)
      ctx.fill()
    }
}

function drawFilmDetails(ctx: Ctx, item: PhotoItem, ins: Insets) {
  const { width: w, height: h } = item
  const m = Math.min(w, h)
  if (item.frame === 'filmstrip' || item.frame === 'negative') {
    const negative = item.frame === 'negative'
    const vertical = negative ? h > w : h >= w
    drawSprockets(ctx, w, h, vertical, vertical ? ins.l : ins.t, negative ? NEGATIVE_HOLE : HOLE, negative ? 0.34 : 0.38)
    return
  }
  const n = (hashString(item.id) % 36) + 1
  ctx.fillStyle = FILM_MARK
  ctx.font = `bold ${Math.max(6, ins.b * 0.42)}px monospace`
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillText(`${n}  ▸ ${n}A`, ins.l + m * 0.04, h - ins.b / 2)
}

function stampPath(w: number, h: number, r: number): Path2D {
  const p = new Path2D()
  const pts: [number, number][] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ]
  p.moveTo(0, 0)
  pts.forEach(([x0, y0], i) => {
    const [x1, y1] = pts[(i + 1) % 4]
    const len = Math.hypot(x1 - x0, y1 - y0)
    const dx = (x1 - x0) / len
    const dy = (y1 - y0) / len
    const a = Math.atan2(dy, dx)
    const n = Math.max(2, Math.round(len / (3.2 * r)))
    for (let k = 0; k < n; k++) {
      const t = ((k + 0.5) * len) / n
      p.lineTo(x0 + dx * (t - r), y0 + dy * (t - r))
      p.arc(x0 + dx * t, y0 + dy * t, r, a + Math.PI, a, true)
    }
    p.lineTo(x1, y1)
  })
  p.closePath()
  return p
}

function outerPath(item: PhotoItem, w: number, h: number): Path2D {
  const m = Math.min(w, h)
  if (item.frame === 'stamp') return stampPath(w, h, Math.max(1.5, 0.022 * m))
  if (item.frame === 'card') return maskPath({ kind: 'rect' }, w, h, Math.max(0.06 * m, Math.min(item.cornerRadius, 0.12 * m)))
  return maskPath({ kind: 'rect' }, w, h, Math.min(item.cornerRadius, 0.04 * Math.min(w, h)))
}

function innerRadius(item: PhotoItem, m: number): number {
  if (item.frame === 'card') return Math.max(item.cornerRadius / 2, 0.03 * m)
  if (item.frame === 'negative') return Math.max(item.cornerRadius / 2, 0.012 * m)
  return item.cornerRadius / 2
}

function drawTape(ctx: Ctx, item: PhotoItem, ins: Insets) {
  const m = Math.min(item.width, item.height)
  const len = 0.26 * m
  const thick = 0.1 * m
  const d = 0.03 * m
  const zig = thick / 6
  const pick = hashString(item.id)
  const strip = new Path2D()
  strip.moveTo(-len / 2, -thick / 2)
  strip.lineTo(len / 2, -thick / 2)
  for (let i = 1; i <= 6; i++) strip.lineTo(len / 2 - (i % 2 ? zig : 0), -thick / 2 + (i * thick) / 6)
  strip.lineTo(-len / 2, thick / 2)
  for (let i = 5; i >= 0; i--) strip.lineTo(-len / 2 + (i % 2 ? zig : 0), -thick / 2 + (i * thick) / 6)
  strip.closePath()
  for (const [x, y, rot, k] of [
    [ins.l + d, ins.t + d, -45, 0],
    [item.width - ins.r - d, ins.t + d, 45, 1],
  ] as const) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate((rot * Math.PI) / 180)
    ctx.fillStyle = WASHI[(pick + k) % WASHI.length]
    ctx.fill(strip)
    ctx.clip(strip)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)'
    for (let sx = -len / 2; sx < len / 2; sx += thick * 0.42) ctx.fillRect(sx, -thick / 2, thick * 0.16, thick)
    ctx.restore()
  }
}

function drawCorners(ctx: Ctx, item: PhotoItem, ins: Insets) {
  const { width: w, height: h } = item
  const c = 0.14 * Math.min(w, h)
  ctx.fillStyle = MOUNT
  for (const [x, y, sx, sy] of [
    [0, 0, 1, 1],
    [w, 0, -1, 1],
    [0, h, 1, -1],
    [w, h, -1, -1],
  ] as const) {
    const e = sx > 0 ? ins.l : ins.r
    const f = sy > 0 ? ins.t : ins.b
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + sx * (e + c), y)
    ctx.lineTo(x, y + sy * (f + c))
    ctx.closePath()
    ctx.fill()
  }
}

export function drawPhoto(ctx: Ctx, item: PhotoItem, img: ImageSource | undefined): void {
  const { width: w, height: h } = item
  if (w <= 0 || h <= 0) return
  const m = Math.min(w, h)
  const framed = isPaperFrame(item.frame)
  const film = item.frame === 'film' || item.frame === 'filmstrip'
  const ins = frameInsets(item.frame, w, h)
  const iw = Math.max(1, w - ins.l - ins.r)
  const ih = Math.max(1, h - ins.t - ins.b)
  const inner = framed ? (item.frame === 'film' ? roughEdge(hashString(item.id), iw, ih) : maskPath(item.mask, iw, ih, innerRadius(item, m))) : maskPath(item.mask, iw, ih, item.cornerRadius)
  const outer = framed ? outerPath(item, w, h) : new Path2D()
  if (!framed) outer.addPath(inner, new DOMMatrix().translate(ins.l, ins.t))
  const paper = film ? FILM : item.frame === 'negative' ? NEGATIVE : item.borderColor
  const shadow = item.shadow ?? (item.frame === 'card' ? { color: 'rgba(24, 20, 16, 0.24)', blur: 0.06 * m, offsetY: 0.02 * m } : null)
  if (shadow && (img || framed)) {
    const k = transformScale(ctx)
    ctx.save()
    ctx.shadowColor = shadow.color
    ctx.shadowBlur = shadow.blur * k
    ctx.shadowOffsetY = shadow.offsetY * k
    const outside = new Path2D()
    outside.rect(-w * 4, -h * 4, w * 9, h * 9)
    outside.addPath(outer)
    ctx.clip(outside, 'evenodd')
    ctx.fillStyle = framed ? paper : '#000000'
    ctx.fill(outer)
    ctx.restore()
  }
  if (framed) {
    ctx.fillStyle = paper
    ctx.fill(outer)
    if (film || item.frame === 'negative') drawFilmDetails(ctx, item, ins)
  }
  ctx.save()
  ctx.translate(ins.l, ins.t)
  if (img) {
    const { sx, sy, sw, sh } = coverSourceRect(sizeOf(img), { width: iw, height: ih }, item.crop)
    if (sw > 0 && sh > 0) {
      ctx.save()
      ctx.clip(inner)
      if (item.flipX) {
        ctx.translate(iw, 0)
        ctx.scale(-1, 1)
      }
      const patch = adjustedPatch(img, item, { sx, sy, sw, sh }, iw, ih, adjustResolution(transformScale(ctx)))
      if (patch) ctx.drawImage(patch, 0, 0, iw, ih)
      else ctx.drawImage(img, sx, sy, sw, sh, 0, 0, iw, ih)
      const vignette = effectiveAdjust(item).adjust.vignette
      if (vignette > 0) {
        const r = Math.hypot(iw, ih) / 2
        const g = ctx.createRadialGradient(iw / 2, ih / 2, r * 0.45, iw / 2, ih / 2, r)
        g.addColorStop(0, 'rgba(0,0,0,0)')
        g.addColorStop(1, `rgba(0,0,0,${(vignette / 100) * 0.6})`)
        ctx.fillStyle = g
        ctx.fillRect(0, 0, iw, ih)
      }
      ctx.restore()
    }
  }
  if (item.borderWidth > 0 && !framed) {
    const bw = Math.min(item.borderWidth, iw / 2, ih / 2)
    ctx.save()
    ctx.clip(inner)
    ctx.lineWidth = bw * 2
    ctx.strokeStyle = item.borderColor
    ctx.stroke(inner)
    ctx.restore()
  }
  if (item.frame === 'keyline') {
    ctx.lineWidth = Math.max(1.5, 0.006 * Math.min(w, h))
    ctx.strokeStyle = KEYLINE
    ctx.stroke(inner)
  }
  if (item.frame === 'matte') {
    const gap = 0.025 * m
    ctx.lineWidth = Math.max(1, 0.004 * m)
    ctx.strokeStyle = 'rgba(40, 34, 28, 0.42)'
    ctx.translate(-gap, -gap)
    ctx.stroke(maskPath(item.mask, iw + 2 * gap, ih + 2 * gap, item.cornerRadius > 0 ? item.cornerRadius / 2 + gap : 0))
  }
  if (item.frame === 'instant') {
    ctx.lineWidth = Math.max(1, 0.004 * m)
    ctx.strokeStyle = 'rgba(30, 26, 22, 0.16)'
    ctx.stroke(inner)
  }
  ctx.restore()
  if (item.frame === 'tape') drawTape(ctx, item, ins)
  if (item.frame === 'corners') drawCorners(ctx, item, ins)
  if (item.frame === 'line') {
    const lw = Math.max(2, 0.008 * Math.min(w, h))
    ctx.save()
    ctx.clip(outer)
    ctx.lineWidth = lw * 2
    ctx.strokeStyle = item.borderColor
    ctx.stroke(outer)
    ctx.restore()
  }
}

export function drawText(ctx: Ctx, item: TextItem): void {
  const { style } = item
  const pad = pillPadding(style)
  if (style.pill) {
    roundedRectPath(ctx, item.width, item.height, style.fontSize * 0.35)
    ctx.fillStyle = style.pill.color
    ctx.fill()
  }
  const { lines, lineHeightPx } = layoutText(ctx, item)
  const m = ctx.getTransform()
  const k = Math.hypot(m.a, m.b)
  const x = style.align === 'left' ? pad : style.align === 'right' ? item.width - pad : item.width / 2
  ctx.textAlign = style.align
  ctx.textBaseline = 'alphabetic'
  const metrics = ctx.measureText('M')
  const ascent = metrics.fontBoundingBoxAscent
  const baseline = (lineHeightPx - (ascent + metrics.fontBoundingBoxDescent)) / 2 + ascent
  ctx.fillStyle = style.color
  ctx.lineJoin = 'round'
  const ys = lines.map((_, i) => pad + lineHeightPx * i + baseline)
  const stroke = style.stroke && style.stroke.width > 0 ? style.stroke : null
  if (stroke) {
    ctx.strokeStyle = stroke.color
    ctx.lineWidth = stroke.width
  }
  if (style.shadow) {
    ctx.save()
    ctx.shadowColor = style.shadow.color
    ctx.shadowBlur = style.shadow.blur * k
    ctx.shadowOffsetX = style.shadow.offsetX * k
    ctx.shadowOffsetY = style.shadow.offsetY * k
    lines.forEach((line, i) => {
      if (stroke) ctx.strokeText(line.text, x, ys[i])
      ctx.fillText(line.text, x, ys[i])
    })
    ctx.restore()
  }
  if (stroke) lines.forEach((line, i) => ctx.strokeText(line.text, x, ys[i]))
  lines.forEach((line, i) => ctx.fillText(line.text, x, ys[i]))
}

const tinted = new WeakMap<ImageSource, Map<string, HTMLCanvasElement>>()

function tintedImage(img: ImageSource, tint: string): HTMLCanvasElement {
  let byTint = tinted.get(img)
  if (!byTint) tinted.set(img, (byTint = new Map()))
  const hit = byTint.get(tint)
  if (hit) return hit
  const { width, height } = sizeOf(img)
  const c = document.createElement('canvas')
  c.width = width
  c.height = height
  const t = c.getContext('2d')!
  t.drawImage(img, 0, 0)
  t.globalCompositeOperation = 'source-in'
  t.fillStyle = tint
  t.fillRect(0, 0, width, height)
  if (byTint.size >= 8) byTint.delete(byTint.keys().next().value!)
  byTint.set(tint, c)
  return c
}

export function drawSticker(ctx: Ctx, item: StickerItem, source: ImageSource | undefined): void {
  if (!source) return
  const { width: iw, height: ih } = sizeOf(source)
  if (iw <= 0 || ih <= 0) return
  const img = item.tint && canRecolor(item.ref) ? tintedImage(source, item.tint) : source
  const k = Math.min(item.width / iw, item.height / ih)
  const w = iw * k
  const h = ih * k
  ctx.save()
  if (item.flipX) {
    ctx.translate(item.width, 0)
    ctx.scale(-1, 1)
  }
  ctx.drawImage(img, (item.width - w) / 2, (item.height - h) / 2, w, h)
  ctx.restore()
}

export function shapeHitPath(item: ShapeItem, band: number): Path2D {
  const { width: w, height: h } = item
  const sw = item.stroke?.width ?? 0
  const p = new Path2D()
  if (item.shape === 'line' || item.shape === 'arrow') {
    const t = Math.min(h, Math.max(band, sw, item.shape === 'arrow' ? 3 * sw : 0))
    p.rect(0, (h - t) / 2, w, t)
    return p
  }
  if ((item.shape !== 'rect' && item.shape !== 'ellipse') || item.fill !== 'none') {
    p.rect(0, 0, w, h)
    return p
  }
  const t = Math.min(Math.min(w, h) / 2, Math.max(band, sw))
  if (item.shape === 'ellipse') {
    p.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2)
    p.moveTo(w / 2 + Math.max(0, w / 2 - t), h / 2)
    p.ellipse(w / 2, h / 2, Math.max(0, w / 2 - t), Math.max(0, h / 2 - t), 0, 0, Math.PI * 2, true)
    return p
  }
  p.rect(0, 0, w, h)
  p.moveTo(t, t)
  p.lineTo(t, h - t)
  p.lineTo(w - t, h - t)
  p.lineTo(w - t, t)
  p.closePath()
  return p
}

function drawBasicShape(ctx: Ctx, item: ShapeItem): void {
  const { width: w, height: h } = item
  const sw = item.stroke && item.stroke.width > 0 ? item.stroke.width : 0
  if (item.shape === 'line' || item.shape === 'arrow') {
    if (!item.stroke || !sw) return
    const lw = Math.min(sw, h)
    const head = item.shape === 'arrow' ? Math.min(3 * lw, w, h) : 0
    ctx.strokeStyle = ctx.fillStyle = item.stroke.color
    ctx.lineWidth = lw
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(lw / 2, h / 2)
    ctx.lineTo(head ? Math.max(lw / 2, w - head + 1) : w - lw / 2, h / 2)
    ctx.stroke()
    if (head) {
      ctx.beginPath()
      ctx.moveTo(w, h / 2)
      ctx.lineTo(w - head, h / 2 - head / 2)
      ctx.lineTo(w - head, h / 2 + head / 2)
      ctx.closePath()
      ctx.fill()
    }
    return
  }
  const path = (inset: number) => {
    if (item.shape === 'rect') roundedRectPath(ctx, w, h, Math.max(0, (item.cornerRadius ?? 0) - inset), inset)
    else {
      ctx.beginPath()
      ctx.ellipse(w / 2, h / 2, Math.max(0, w / 2 - inset), Math.max(0, h / 2 - inset), 0, 0, Math.PI * 2)
    }
  }
  if (item.fill !== 'none') {
    path(0)
    ctx.fillStyle = item.fill
    ctx.fill()
  }
  if (item.stroke && sw) {
    path(sw / 2)
    ctx.strokeStyle = item.stroke.color
    ctx.lineWidth = sw
    ctx.stroke()
  }
}

export function drawShape(ctx: Ctx, item: ShapeItem): void {
  const { width: w, height: h } = item
  if (w <= 0 || h <= 0) return
  if (item.shape === 'rect' || item.shape === 'ellipse' || item.shape === 'line' || item.shape === 'arrow') {
    drawBasicShape(ctx, item)
    return
  }
  const k = transformScale(ctx)
  let path: Path2D
  if (item.shape === 'tape') {
    const z = Math.min(h / 4, 10)
    const pts: [number, number][] = [[0, 0], [w, 0]]
    for (let y = z; y < h; y += z * 2) pts.push([w - z, y], [w, Math.min(h, y + z)])
    pts.push([0, h])
    for (let y = h - z; y > 0; y -= z * 2) pts.push([z, y], [0, Math.max(0, y - z)])
    path = new Path2D()
    pts.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)))
    path.closePath()
  } else {
    path = maskPath({ kind: 'torn', seed: item.seed, edges: item.shape === 'paper' ? ['top', 'right', 'bottom', 'left'] : ['top', 'bottom'] }, w, h)
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.22)'
    ctx.shadowBlur = 8 * k
    ctx.shadowOffsetY = 2 * k
    ctx.fillStyle = item.fill
    ctx.fill(path)
    ctx.restore()
  }
  ctx.fillStyle = item.fill
  ctx.fill(path)
}

export function drawItem(ctx: Ctx, item: Item, assets: Assets): void {
  ctx.save()
  ctx.translate(item.x + item.width / 2, item.y + item.height / 2)
  ctx.rotate((item.rotation * Math.PI) / 180)
  ctx.translate(-item.width / 2, -item.height / 2)
  ctx.globalAlpha *= item.opacity
  if (item.kind === 'photo') drawPhoto(ctx, item, item.photoId ? assets.photos.get(item.photoId) : undefined)
  else if (item.kind === 'text') drawText(ctx, item)
  else if (item.kind === 'sticker') drawSticker(ctx, item, assets.stickers.get(stickerKey(item.ref)))
  else drawShape(ctx, item)
  ctx.restore()
}

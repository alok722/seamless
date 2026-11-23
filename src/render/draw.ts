import { coverSourceRect } from '../model/geometry'
import type { Item, PhotoItem, ProjectDoc, StickerItem, TextItem } from '../model/types'
import { layoutText, pillPadding } from '../text/layout'
import { sizeOf, stickerKey, type Assets, type ImageSource } from './assets'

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
  if (bg.kind === 'pattern') return
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, w, h)
  if (assets.background) ctx.drawImage(assets.background, 0, 0, w, h)
  if (bg.dim > 0) {
    ctx.fillStyle = `rgba(0,0,0,${bg.dim})`
    ctx.fillRect(0, 0, w, h)
  }
}

export function drawPhoto(ctx: Ctx, item: PhotoItem, img: ImageSource | undefined): void {
  const { width: w, height: h } = item
  if (w <= 0 || h <= 0) return
  if (img) {
    const { sx, sy, sw, sh } = coverSourceRect(sizeOf(img), item, item.crop)
    if (sw > 0 && sh > 0) {
      ctx.save()
      roundedRectPath(ctx, w, h, item.cornerRadius)
      ctx.clip()
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)
      ctx.restore()
    }
  }
  if (item.borderWidth > 0) {
    const bw = Math.min(item.borderWidth, w / 2, h / 2)
    roundedRectPath(ctx, w, h, Math.max(0, item.cornerRadius - bw / 2), bw / 2)
    ctx.lineWidth = bw
    ctx.strokeStyle = item.borderColor
    ctx.stroke()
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

export function drawSticker(ctx: Ctx, item: StickerItem, img: ImageSource | undefined): void {
  if (!img) return
  const { width: iw, height: ih } = sizeOf(img)
  if (iw <= 0 || ih <= 0) return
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

export function drawItem(ctx: Ctx, item: Item, assets: Assets): void {
  ctx.save()
  ctx.translate(item.x + item.width / 2, item.y + item.height / 2)
  ctx.rotate((item.rotation * Math.PI) / 180)
  ctx.translate(-item.width / 2, -item.height / 2)
  ctx.globalAlpha *= item.opacity
  if (item.kind === 'photo') drawPhoto(ctx, item, item.photoId ? assets.photos.get(item.photoId) : undefined)
  else if (item.kind === 'text') drawText(ctx, item)
  else if (item.kind === 'sticker') drawSticker(ctx, item, assets.stickers.get(stickerKey(item.ref)))
  ctx.restore()
}

import type Konva from 'konva'
import { memo } from 'react'
import { Shape } from 'react-konva'
import type { PhotoItem } from '../../../model/types'
import { drawPhoto, isPaperFrame } from '../../../render/draw'
import { maskPath, photoBox } from '../../../render/masks'

export interface PhotoNodeHandlers {
  onSelect(id: string, additive: boolean): void
  onDoubleClick(id: string): void
  onDragStart(id: string): void
  onDragEnd(id: string, alt: boolean): void
  dragBound(id: string, pos: Konva.Vector2d): Konva.Vector2d
}

const PLACEHOLDER_FILL = 'rgba(120, 120, 132, 0.2)'
const PLACEHOLDER_MARK = 'rgba(70, 70, 80, 0.6)'

function drawPlaceholder(ctx: CanvasRenderingContext2D, item: PhotoItem) {
  const { x, y, width: w, height: h } = photoBox(item)
  ctx.save()
  ctx.translate(x, y)
  ctx.fillStyle = PLACEHOLDER_FILL
  ctx.fill(maskPath(item.mask, w, h, isPaperFrame(item.frame) ? item.cornerRadius / 2 : item.cornerRadius))
  if (!item.photoId) {
    const s = Math.min(w, h, 240) * 0.18
    ctx.beginPath()
    ctx.moveTo(w / 2 - s, h / 2)
    ctx.lineTo(w / 2 + s, h / 2)
    ctx.moveTo(w / 2, h / 2 - s)
    ctx.lineTo(w / 2, h / 2 + s)
    ctx.lineWidth = Math.max(2, s / 6)
    ctx.lineCap = 'round'
    ctx.strokeStyle = PLACEHOLDER_MARK
    ctx.stroke()
  }
  ctx.restore()
}

export const PhotoNode = memo(function PhotoNode({
  item,
  image,
  parked,
  draggable,
  handlers,
}: {
  item: PhotoItem
  image: ImageBitmap | undefined
  parked: boolean
  draggable: boolean
  handlers: PhotoNodeHandlers
}) {
  return (
    <Shape
      id={item.id}
      name="item"
      x={item.x + item.width / 2}
      y={item.y + item.height / 2}
      width={item.width}
      height={item.height}
      offsetX={item.width / 2}
      offsetY={item.height / 2}
      rotation={item.rotation}
      opacity={item.opacity * (parked ? 0.35 : 1)}
      draggable={draggable && !item.locked}
      listening={!item.locked}
      dragBoundFunc={(pos) => handlers.dragBound(item.id, pos)}
      sceneFunc={(context, shape) => {
        const ctx = context._context
        const live = { ...item, width: shape.width(), height: shape.height() }
        drawPhoto(ctx, live, image)
        if (!image) drawPlaceholder(ctx, live)
      }}
      hitFunc={(context, shape) => {
        context.beginPath()
        context.rect(0, 0, shape.width(), shape.height())
        context.closePath()
        context.fillStrokeShape(shape)
      }}
      onMouseDown={(e) => handlers.onSelect(item.id, e.evt.shiftKey)}
      onDblClick={() => handlers.onDoubleClick(item.id)}
      onDragStart={() => handlers.onDragStart(item.id)}
      onDragEnd={(e) => handlers.onDragEnd(item.id, e.evt.altKey)}
      onTransform={(e) => {
        const n = e.target
        const w = Math.max(5, Math.abs(n.width() * n.scaleX()))
        const h = Math.max(5, Math.abs(n.height() * n.scaleY()))
        n.setAttrs({ scaleX: 1, scaleY: 1, width: w, height: h, offsetX: w / 2, offsetY: h / 2 })
      }}
    />
  )
})

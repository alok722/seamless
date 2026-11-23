import { memo } from 'react'
import { Shape } from 'react-konva'
import type { StickerItem } from '../../../model/types'
import { drawSticker } from '../../../render/draw'
import type { PhotoNodeHandlers } from './PhotoNode'

export const StickerNode = memo(function StickerNode({
  item,
  image,
  parked,
  draggable,
  handlers,
}: {
  item: StickerItem
  image: HTMLCanvasElement | undefined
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
      draggable={draggable}
      sceneFunc={(context, shape) => drawSticker(context._context, { ...item, width: shape.width(), height: shape.height() }, image)}
      hitFunc={(context, shape) => {
        context.beginPath()
        context.rect(0, 0, shape.width(), shape.height())
        context.closePath()
        context.fillStrokeShape(shape)
      }}
      onMouseDown={() => handlers.onSelect(item.id)}
      onDragStart={() => handlers.onGestureStart(item.id)}
      onDragEnd={(e) => handlers.onGestureEnd(item.id, e.target, e.evt.altKey)}
      onTransformStart={() => handlers.onGestureStart(item.id)}
      onTransform={(e) => {
        const n = e.target
        const w = Math.max(10, Math.abs(n.width() * n.scaleX()))
        const h = Math.max(10, Math.abs(n.height() * n.scaleY()))
        n.setAttrs({ scaleX: 1, scaleY: 1, width: w, height: h, offsetX: w / 2, offsetY: h / 2 })
      }}
      onTransformEnd={(e) => handlers.onGestureEnd(item.id, e.target, false)}
    />
  )
})

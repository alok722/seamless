import { memo } from 'react'
import { Shape } from 'react-konva'
import type { ShapeItem } from '../../../model/types'
import { drawShape, shapeHitPath } from '../../../render/draw'
import type { PhotoNodeHandlers } from './PhotoNode'

const HIT_BAND = 24

export const ShapeNode = memo(function ShapeNode({ item, parked, draggable, handlers }: { item: ShapeItem; parked: boolean; draggable: boolean; handlers: PhotoNodeHandlers }) {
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
      sceneFunc={(context, shape) => drawShape(context._context, { ...item, width: shape.width(), height: shape.height() })}
      hitFunc={(context, shape) => {
        const ctx = context._context
        ctx.fillStyle = shape.colorKey
        ctx.fill(shapeHitPath({ ...item, width: shape.width(), height: shape.height() }, HIT_BAND))
      }}
      onMouseDown={(e) => handlers.onSelect(item.id, e.evt.shiftKey)}
      onDragStart={() => handlers.onDragStart(item.id)}
      onDragEnd={(e) => handlers.onDragEnd(item.id, e.evt.altKey)}
      onTransform={(e) => {
        const n = e.target
        const w = Math.max(10, Math.abs(n.width() * n.scaleX()))
        const h = Math.max(10, Math.abs(n.height() * n.scaleY()))
        n.setAttrs({ scaleX: 1, scaleY: 1, width: w, height: h, offsetX: w / 2, offsetY: h / 2 })
      }}
    />
  )
})

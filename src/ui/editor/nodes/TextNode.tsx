import type Konva from 'konva'
import { memo } from 'react'
import { Shape } from 'react-konva'
import type { TextItem } from '../../../model/types'
import { drawText } from '../../../render/draw'
import { measureTextHeight } from '../../../text/layout'
import type { PhotoNodeHandlers } from './PhotoNode'

export interface TextNodeHandlers extends PhotoNodeHandlers {
  onTextScaleEnd(id: string, node: Konva.Node, k: number): void
}

export const TextNode = memo(function TextNode({
  item,
  parked,
  editing,
  draggable,
  handlers,
}: {
  item: TextItem
  parked: boolean
  editing: boolean
  draggable: boolean
  handlers: TextNodeHandlers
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
      sceneFunc={(context, shape) => {
        if (editing) return
        drawText(context._context, { ...item, width: shape.width(), height: shape.height() })
      }}
      hitFunc={(context, shape) => {
        context.beginPath()
        context.rect(0, 0, shape.width(), shape.height())
        context.closePath()
        context.fillStrokeShape(shape)
      }}
      onMouseDown={() => handlers.onSelect(item.id)}
      onDblClick={() => handlers.onDoubleClick(item.id)}
      onDragStart={() => handlers.onGestureStart(item.id)}
      onDragEnd={(e) => handlers.onGestureEnd(item.id, e.target, e.evt.altKey)}
      onTransformStart={() => handlers.onGestureStart(item.id)}
      onTransform={(e) => {
        const n = e.target
        if (Math.abs(n.scaleX() - n.scaleY()) < 1e-6 && Math.abs(n.scaleX() - 1) > 1e-6) return
        const w = Math.max(20, Math.abs(n.width() * n.scaleX()))
        const h = measureTextHeight({ ...item, width: w })
        const dh = (h - n.height()) / 2
        const rad = (n.rotation() * Math.PI) / 180
        n.setAttrs({ scaleX: 1, scaleY: 1, width: w, height: h, offsetX: w / 2, offsetY: h / 2, x: n.x() - Math.sin(rad) * dh, y: n.y() + Math.cos(rad) * dh })
      }}
      onTransformEnd={(e) => {
        const n = e.target
        const k = n.scaleX()
        if (Math.abs(k - 1) > 1e-6) handlers.onTextScaleEnd(item.id, n, k)
        else handlers.onGestureEnd(item.id, n, false)
      }}
    />
  )
})

import type Konva from 'konva'
import { memo } from 'react'
import { Image as KImage, Rect } from 'react-konva'
import { coverSourceRect } from '../../model/geometry'
import type { PhotoItem } from '../../model/types'

export interface PhotoNodeHandlers {
  onSelect(id: string): void
  onGestureStart(id: string): void
  onGestureEnd(id: string, node: Konva.Node): void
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
  const common = {
    id: item.id,
    name: 'item',
    x: item.x + item.width / 2,
    y: item.y + item.height / 2,
    width: item.width,
    height: item.height,
    offsetX: item.width / 2,
    offsetY: item.height / 2,
    rotation: item.rotation,
    opacity: parked ? 0.35 : 1,
    draggable,
    onMouseDown: () => handlers.onSelect(item.id),
    onDragStart: () => handlers.onGestureStart(item.id),
    onDragEnd: (e: Konva.KonvaEventObject<DragEvent>) => handlers.onGestureEnd(item.id, e.target),
    onTransformStart: () => handlers.onGestureStart(item.id),
    onTransform: (e: Konva.KonvaEventObject<Event>) => {
      const n = e.target
      const w = Math.max(5, Math.abs(n.width() * n.scaleX()))
      const h = Math.max(5, Math.abs(n.height() * n.scaleY()))
      n.setAttrs({ scaleX: 1, scaleY: 1, width: w, height: h, offsetX: w / 2, offsetY: h / 2 })
      if (image && n.getClassName() === 'Image') {
        const r = coverSourceRect(image, { width: w, height: h }, item.crop)
        ;(n as Konva.Image).crop({ x: r.sx, y: r.sy, width: r.sw, height: r.sh })
      }
    },
    onTransformEnd: (e: Konva.KonvaEventObject<Event>) => handlers.onGestureEnd(item.id, e.target),
  }

  if (!image) return <Rect {...common} fill={item.photoId ? '#dcdce3' : '#ececf1'} />
  const r = coverSourceRect(image, item, item.crop)
  return <KImage {...common} image={image} crop={{ x: r.sx, y: r.sy, width: r.sw, height: r.sh }} />
})

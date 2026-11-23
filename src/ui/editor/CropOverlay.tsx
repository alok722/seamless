import type Konva from 'konva'
import { useRef } from 'react'
import { Group, Rect, Shape } from 'react-konva'
import { coverSourceRect } from '../../model/geometry'
import type { PhotoItem } from '../../model/types'
import { photoBox } from '../../render/masks'
import type { EditorStore } from '../../store/editorStore'

export const CROP_OVERLAY = 'crop-overlay'

export function CropOverlay({
  item,
  image,
  scale,
  accent,
  store,
}: {
  item: PhotoItem
  image: ImageBitmap
  scale: number
  accent: string
  store: EditorStore
}) {
  const last = useRef<{ x: number; y: number } | null>(null)
  const { width: w, height: h } = item
  const box = photoBox(item)
  const r = coverSourceRect(image, box, item.crop)
  const k = box.width / r.sw
  const rad = (-item.rotation * Math.PI) / 180
  const fx = item.flipX ? -1 : 1

  const onDown = (e: Konva.KonvaEventObject<MouseEvent>) => {
    e.cancelBubble = true
    last.current = { x: e.evt.clientX, y: e.evt.clientY }
    const move = (ev: MouseEvent) => {
      if (!last.current) return
      const dx = (ev.clientX - last.current.x) / scale
      const dy = (ev.clientY - last.current.y) / scale
      last.current = { x: ev.clientX, y: ev.clientY }
      store.getState().cropBy(image, fx * (dx * Math.cos(rad) - dy * Math.sin(rad)), dx * Math.sin(rad) + dy * Math.cos(rad))
    }
    const up = () => {
      last.current = null
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
  }

  return (
    <Group x={item.x + w / 2} y={item.y + h / 2} offsetX={w / 2} offsetY={h / 2} rotation={item.rotation} scaleX={fx}>
      <Shape
        listening={false}
        sceneFunc={(context) => {
          const ctx = context._context
          const ix = box.x - r.sx * k
          const iy = box.y - r.sy * k
          const iw = image.width * k
          const ih = image.height * k
          ctx.save()
          ctx.beginPath()
          ctx.rect(ix, iy, iw, ih)
          ctx.rect(box.x, box.y, box.width, box.height)
          ctx.clip('evenodd')
          ctx.globalAlpha = 0.35
          ctx.drawImage(image, ix, iy, iw, ih)
          ctx.restore()
        }}
      />
      <Rect
        name={CROP_OVERLAY}
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        fill="transparent"
        stroke={accent}
        strokeWidth={2 / scale}
        onMouseDown={onDown}
        onDblClick={() => store.getState().setCropId(null)}
      />
    </Group>
  )
}

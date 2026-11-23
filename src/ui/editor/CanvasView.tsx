import type Konva from 'konva'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { Layer, Rect, Stage, Transformer } from 'react-konva'
import { canvasSize, FORMATS } from '../../model/formats'
import { isParked } from '../../model/geometry'
import { newPhotoItem } from '../../model/project'
import { blurredCover } from '../../render/assets'
import type { PhotoRecord } from '../../model/types'
import { contentBounds, PHOTO_DRAG_TYPE, useEditor, useEditorContext, useViewport } from './editorContext'
import { BackgroundNode } from './nodes/BackgroundNode'
import { PhotoNode, type PhotoNodeHandlers } from './nodes/PhotoNode'
import { SlideGuides } from './SlideGuides'
import { useThemeColors } from '../useThemeColors'

function useSpaceHeld() {
  const [held, setHeld] = useState(false)
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.code === 'Space' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) {
        e.preventDefault()
        setHeld(true)
      }
    }
    const up = (e: KeyboardEvent) => {
      if (e.code === 'Space') setHeld(false)
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])
  return held
}

export function CanvasView() {
  const { store, viewport, photos, images, addFiles } = useEditorContext()
  const colors = useThemeColors()
  const doc = useEditor((s) => s.doc)
  const selectedIds = useEditor((s) => s.selectedIds)
  const vp = useViewport(useShallow((s) => ({ x: s.x, y: s.y, scale: s.scale, width: s.width, height: s.height })))
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<Konva.Stage>(null)
  const trRef = useRef<Konva.Transformer>(null)
  const spaceHeld = useSpaceHeld()
  const { width, height } = canvasSize(doc)
  const bg = doc.background
  const bgImage = bg.kind === 'photo' ? images.get(bg.photoId) : undefined
  const bgBlur = bg.kind === 'photo' ? bg.blur : 0
  const bgCanvas = useMemo(() => (bgImage ? blurredCover(bgImage, width, height, bgBlur) : null), [bgImage, bgBlur, width, height])

  useEffect(() => {
    const el = wrapRef.current!
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === 0 || el.clientHeight === 0) return
      viewport.getState().setContainer(el.clientWidth, el.clientHeight)
      viewport.getState().refitIfAuto(contentBounds(store.getState().doc))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [store, viewport])

  useEffect(() => {
    viewport.getState().refitIfAuto(contentBounds(store.getState().doc))
  }, [width, height, viewport, store])

  useEffect(() => {
    const tr = trRef.current
    const stage = stageRef.current
    if (!tr || !stage) return
    const wanted = new Set(selectedIds)
    const nodes = stage.find((n: Konva.Node) => n.name() === 'item' && wanted.has(n.id()))
    tr.nodes(nodes)
    tr.getLayer()?.batchDraw()
  }, [selectedIds, doc.items, images])

  const handlers: PhotoNodeHandlers = useMemo(
    () => ({
      onSelect: (id) => {
        if (!store.getState().selectedIds.includes(id)) store.getState().select([id])
      },
      onGestureStart: () => store.getState().beginGesture(),
      onGestureEnd: (id, node) => {
        const w = node.width()
        const h = node.height()
        store.getState().updateGesture((d) => {
          const it = d.items.find((i) => i.id === id)
          if (!it) return
          it.x = node.x() - w / 2
          it.y = node.y() - h / 2
          it.width = w
          it.height = h
          it.rotation = node.rotation()
        })
        store.getState().endGesture()
      },
    }),
    [store],
  )

  const pointerToCanvas = (e: React.DragEvent) => {
    const stage = stageRef.current!
    stage.setPointersPositions(e.nativeEvent)
    return stage.getRelativePointerPosition() ?? { x: width / 2, y: height / 2 }
  }

  const placePhotos = (list: PhotoRecord[], at: { x: number; y: number }) => {
    const slideH = FORMATS[doc.format].height
    const items = list.map((p, i) => newPhotoItem(p, { x: at.x + i * 40, y: at.y + i * 40 }, slideH))
    if (items.length) {
      store.getState().addItems(items)
      store.getState().select([items[items.length - 1].id])
    }
  }

  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    const at = pointerToCanvas(e)
    const photoId = e.dataTransfer.getData(PHOTO_DRAG_TYPE)
    if (photoId) {
      const p = photos.find((x) => x.id === photoId)
      if (p) placePhotos([p], at)
      return
    }
    const files = [...e.dataTransfer.files]
    if (files.length) placePhotos(await addFiles(files), at)
  }

  const onWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault()
    const stage = stageRef.current!
    const p = stage.getPointerPosition() ?? { x: vp.width / 2, y: vp.height / 2 }
    if (e.evt.ctrlKey || e.evt.metaKey) viewport.getState().zoomAt(Math.exp(-e.evt.deltaY * 0.01), p.x, p.y)
    else viewport.getState().panBy(-e.evt.deltaX, -e.evt.deltaY)
  }

  return (
    <div
      ref={wrapRef}
      className={`canvas-wrap ${spaceHeld ? 'canvas-wrap--pan' : ''}`}
      data-testid="stage"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => void onDrop(e)}
    >
      <Stage
        ref={stageRef}
        width={vp.width}
        height={vp.height}
        scaleX={vp.scale}
        scaleY={vp.scale}
        x={vp.x}
        y={vp.y}
        draggable={spaceHeld}
        onDragMove={(e) => {
          if (e.target === stageRef.current) viewport.getState().setPosition(e.target.x(), e.target.y())
        }}
        onWheel={onWheel}
        onMouseDown={(e) => {
          if (e.target === e.target.getStage() || e.target.name() === 'canvas-bg') store.getState().select([])
        }}
      >
        <Layer>
          <BackgroundNode doc={doc} width={width} height={height} background={bgCanvas} />
          <Rect name="canvas-bg" x={0} y={0} width={width} height={height} fill="transparent" />
          {doc.items.map((it) =>
            it.kind !== 'photo' ? null : (
            <PhotoNode
              key={it.id}
              item={it}
              image={it.photoId ? images.get(it.photoId) : undefined}
              parked={isParked(it, width)}
              draggable={!spaceHeld}
              handlers={handlers}
            />
            ),
          )}
        </Layer>
        <Layer listening={false}>
          <SlideGuides width={width} height={height} slides={doc.slides} scale={vp.scale} />
        </Layer>
        <Layer>
          <Transformer
            ref={trRef}
            flipEnabled={false}
            rotationSnaps={[0, 90, 180, 270]}
            rotationSnapTolerance={4}
            anchorSize={9}
            borderStroke={colors.accent}
            anchorStroke={colors.accent}
            boundBoxFunc={(oldBox, box) => (Math.abs(box.width) < 10 || Math.abs(box.height) < 10 ? oldBox : box)}
          />
        </Layer>
      </Stage>
    </div>
  )
}

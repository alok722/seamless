import type Konva from 'konva'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { Layer, Rect, Stage, Transformer } from 'react-konva'
import { canvasSize, FORMATS } from '../../model/formats'
import { hitPhotoSlot, isParked } from '../../model/geometry'
import { newPhotoItem } from '../../model/project'
import { blurredCover, stickerKey } from '../../render/assets'
import type { PhotoRecord } from '../../model/types'
import { contentBounds, PHOTO_DRAG_TYPE, useEditor, useEditorContext, useViewport } from './editorContext'
import { BackgroundNode } from './nodes/BackgroundNode'
import { PhotoNode } from './nodes/PhotoNode'
import { ShapeNode } from './nodes/ShapeNode'
import { StickerNode } from './nodes/StickerNode'
import { TextNode, type TextNodeHandlers } from './nodes/TextNode'
import { TextEditOverlay } from './TextEditOverlay'
import { scaleTextStyle } from '../../text/style'
import { measureTextHeight } from '../../text/layout'
import { CROP_OVERLAY, CropOverlay } from './CropOverlay'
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

const ALL_ANCHORS = ['top-left', 'top-center', 'top-right', 'middle-right', 'middle-left', 'bottom-left', 'bottom-center', 'bottom-right']
const TEXT_ANCHORS = ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'middle-left', 'middle-right']
const CORNER_ANCHORS = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

export function CanvasView() {
  const { store, viewport, photos, images, stickers, addFiles, pickPhotoFor } = useEditorContext()
  const colors = useThemeColors()
  const doc = useEditor((s) => s.doc)
  const selectedIds = useEditor((s) => s.selectedIds)
  const cropId = useEditor((s) => s.cropId)
  const vp = useViewport(useShallow((s) => ({ x: s.x, y: s.y, scale: s.scale, width: s.width, height: s.height })))
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<Konva.Stage>(null)
  const trRef = useRef<Konva.Transformer>(null)
  const spaceHeld = useSpaceHeld()
  const [editingId, setEditingId] = useState<string | null>(null)
  const editingItem = editingId ? doc.items.find((i) => i.id === editingId && i.kind === 'text') : undefined
  const editing = editingItem ? editingId : null
  const selectedKinds = new Set(selectedIds.map((id) => doc.items.find((i) => i.id === id)?.kind))
  const anchors = selectedKinds.size !== 1 ? ALL_ANCHORS : selectedKinds.has('text') ? TEXT_ANCHORS : selectedKinds.has('sticker') ? CORNER_ANCHORS : ALL_ANCHORS
  const { width, height } = canvasSize(doc)
  const cropItem = cropId ? doc.items.find((i) => i.id === cropId) : undefined
  const cropImageNode = cropItem?.kind === 'photo' && cropItem.photoId ? images.get(cropItem.photoId) : undefined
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
    const wanted = new Set(cropId ? [] : selectedIds.filter((id) => id !== editing))
    const nodes = stage.find((n: Konva.Node) => n.name() === 'item' && wanted.has(n.id()))
    tr.nodes(nodes)
    tr.getLayer()?.batchDraw()
  }, [selectedIds, doc.items, images, stickers, cropId, editing])

  useEffect(
    () =>
      store.subscribe((st) => {
        setEditingId((id) => (id && !st.doc.items.some((i) => i.id === id) ? null : id))
      }),
    [store],
  )

  useEffect(() => {
    const redraw = () => stageRef.current?.batchDraw()
    document.fonts.addEventListener('loadingdone', redraw)
    return () => document.fonts.removeEventListener('loadingdone', redraw)
  }, [])

  const handlers: TextNodeHandlers = useMemo(
    () => ({
      onSelect: (id) => {
        if (!store.getState().selectedIds.includes(id)) store.getState().select([id])
      },
      onDoubleClick: (id) => {
        const it = store.getState().doc.items.find((i) => i.id === id)
        if (it?.kind === 'text') {
          store.getState().select([id])
          setEditingId(id)
          return
        }
        if (it?.kind !== 'photo') return
        if (it.photoId) store.getState().setCropId(id)
        else pickPhotoFor(id)
      },
      onGestureStart: () => store.getState().beginGesture(),
      onGestureEnd: (id, node, alt) => {
        const w = node.width()
        const h = node.height()
        const st = store.getState()
        const pointer = stageRef.current?.getRelativePointerPosition()
        if (alt && pointer && st.doc.items.find((i) => i.id === id)?.kind === 'photo') {
          const others = st.doc.items.filter((i) => i.id !== id)
          const target = hitPhotoSlot(others, canvasSize(st.doc).width, pointer)
          const self = st.doc.items.find((i) => i.id === id)
          if (target && self) {
            node.position({ x: self.x + self.width / 2, y: self.y + self.height / 2 })
            st.endGesture()
            st.swapPhotos(id, target.id)
            return
          }
        }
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
      onTextScaleEnd: (id, node, k) => {
        const cx = node.x()
        const cy = node.y()
        node.scale({ x: 1, y: 1 })
        const st = store.getState()
        st.updateGesture((d) => {
          const it = d.items.find((i) => i.id === id)
          if (it?.kind !== 'text') return
          const kEff = scaleTextStyle(it.style, k).fontSize / it.style.fontSize
          it.style = scaleTextStyle(it.style, kEff)
          it.width *= kEff
          it.height = measureTextHeight(it)
          it.x = cx - it.width / 2
          it.y = cy - it.height / 2
          it.rotation = node.rotation()
        })
        st.endGesture()
      },
    }),
    [store, pickPhotoFor],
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
    const slot = hitPhotoSlot(doc.items, width, at)
    const photoId = e.dataTransfer.getData(PHOTO_DRAG_TYPE)
    if (photoId) {
      const p = photos.find((x) => x.id === photoId)
      if (p && slot) store.getState().setPhoto(slot.id, p.id)
      else if (p) placePhotos([p], at)
      return
    }
    const files = [...e.dataTransfer.files]
    if (!files.length) return
    const added = await addFiles(files)
    if (slot && added.length && store.getState().doc.items.some((i) => i.id === slot.id)) {
      store.getState().setPhoto(slot.id, added[0].id)
      placePhotos(added.slice(1), at)
    } else placePhotos(added, at)
  }

  const onWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault()
    const crop = store.getState().cropId
    const cropItem = crop ? store.getState().doc.items.find((i) => i.id === crop) : undefined
    const cropImage = cropItem?.kind === 'photo' && cropItem.photoId ? images.get(cropItem.photoId) : undefined
    if (cropImage) {
      store.getState().cropZoom(cropImage, Math.exp(-e.evt.deltaY * 0.0015))
      return
    }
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
          if (store.getState().cropId && e.target.name() !== CROP_OVERLAY) store.getState().setCropId(null)
          if (e.target === e.target.getStage() || e.target.name() === 'canvas-bg') store.getState().select([])
        }}
      >
        <Layer>
          <BackgroundNode doc={doc} width={width} height={height} background={bgCanvas} />
          <Rect name="canvas-bg" x={0} y={0} width={width} height={height} fill="transparent" />
          {doc.items.map((it) =>
            it.hidden ? null : it.kind === 'photo' ? (
              <PhotoNode
                key={it.id}
                item={it}
                image={it.photoId ? images.get(it.photoId) : undefined}
                parked={isParked(it, width)}
                draggable={!spaceHeld && cropId !== it.id}
                handlers={handlers}
              />
            ) : it.kind === 'text' ? (
              <TextNode
                key={it.id}
                item={it}
                parked={isParked(it, width)}
                editing={editing === it.id}
                draggable={!spaceHeld && editing !== it.id}
                handlers={handlers}
              />
            ) : it.kind === 'sticker' ? (
              <StickerNode
                key={it.id}
                item={it}
                image={stickers.get(stickerKey(it.ref))}
                parked={isParked(it, width)}
                draggable={!spaceHeld}
                handlers={handlers}
              />
            ) : (
              <ShapeNode key={it.id} item={it} parked={isParked(it, width)} draggable={!spaceHeld} handlers={handlers} />
            ),
          )}
        </Layer>
        <Layer listening={false}>
          <SlideGuides width={width} height={height} slides={doc.slides} scale={vp.scale} />
        </Layer>
        <Layer>
          {cropItem?.kind === 'photo' && cropImageNode && (
            <CropOverlay item={cropItem} image={cropImageNode} scale={vp.scale} accent={colors.accent} store={store} />
          )}
          <Transformer
            ref={trRef}
            flipEnabled={false}
            rotationSnaps={[0, 90, 180, 270]}
            rotationSnapTolerance={4}
            anchorSize={9}
            borderStroke={colors.accent}
            anchorStroke={colors.accent}
            enabledAnchors={anchors}
            boundBoxFunc={(oldBox, box) => (Math.abs(box.width) < 10 || Math.abs(box.height) < 10 ? oldBox : box)}
          />
        </Layer>
      </Stage>
      {editingItem?.kind === 'text' && (
        <TextEditOverlay key={editingItem.id} item={editingItem} view={vp} onDone={() => setEditingId(null)} />
      )}
    </div>
  )
}

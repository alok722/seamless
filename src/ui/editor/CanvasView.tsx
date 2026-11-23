import type Konva from 'konva'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useShallow } from 'zustand/react/shallow'
import { Layer, Rect, Stage, Transformer } from 'react-konva'
import { canvasSize, FORMATS, SLIDE_WIDTH } from '../../model/formats'
import { unionBounds } from '../../model/arrange'
import { hitPhotoSlot, isParked, rotatedBounds, type Bounds } from '../../model/geometry'
import { snapBoxes, snapTargets, snapWithSpacing, type Guide, type SnapTarget, type Spacing } from '../../model/snap'
import { newPhotoItem } from '../../model/project'
import { backgroundLayer, stickerKey } from '../../render/assets'
import type { PhotoRecord } from '../../model/types'
import { contentBounds, PHOTO_DRAG_TYPE, useEditor, useEditorContext, useViewport } from './editorContext'
import { BackgroundNode } from './nodes/BackgroundNode'
import { PhotoNode } from './nodes/PhotoNode'
import { ShapeNode } from './nodes/ShapeNode'
import { StickerNode } from './nodes/StickerNode'
import type { PhotoNodeHandlers } from './nodes/PhotoNode'
import { TextNode } from './nodes/TextNode'
import { TextEditOverlay } from './TextEditOverlay'
import { scaleTextStyle } from '../../text/style'
import { measureTextHeight } from '../../text/layout'
import { transformAnchors } from './anchors'
import { CROP_OVERLAY, CropOverlay } from './CropOverlay'
import { ParkedStrip, SlideGuides } from './SlideGuides'
import { SnapGuides } from './SnapGuides'
import { ContextMenu } from './ContextMenu'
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

function useModifiers() {
  const held = useRef({ snapOff: false, alt: false })
  useEffect(() => {
    const track = (e: KeyboardEvent | MouseEvent) => {
      held.current = { snapOff: e.metaKey || e.ctrlKey, alt: e.altKey }
    }
    window.addEventListener('keydown', track)
    window.addEventListener('keyup', track)
    window.addEventListener('mousemove', track)
    return () => {
      window.removeEventListener('keydown', track)
      window.removeEventListener('keyup', track)
      window.removeEventListener('mousemove', track)
    }
  }, [])
  return held
}

interface DragState {
  primary: string
  ids: string[]
  start: Map<string, Konva.Vector2d>
  bounds: Bounds
  targets: SnapTarget[]
  boxes: Bounds[]
  delta: Konva.Vector2d
  swap: boolean
}

interface SnapView {
  guides: Guide[]
  spacings: Spacing[]
}

const SNAP_PX = 6
const NO_SNAP: SnapView = { guides: [], spacings: [] }


export function CanvasView() {
  const { store, viewport, photos, images, stickers, backgroundImage, addFiles, pickPhotoFor } = useEditorContext()
  const colors = useThemeColors()
  const doc = useEditor((s) => s.doc)
  const selectedIds = useEditor((s) => s.selectedIds)
  const cropId = useEditor((s) => s.cropId)
  const vp = useViewport(useShallow((s) => ({ x: s.x, y: s.y, scale: s.scale, width: s.width, height: s.height })))
  const wrapRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<Konva.Stage>(null)
  const trRef = useRef<Konva.Transformer>(null)
  const spaceHeld = useSpaceHeld()
  const mods = useModifiers()
  const drag = useRef<DragState | null>(null)
  const [guides, setGuides] = useState<SnapView>(NO_SNAP)
  const [swapId, setSwapId] = useState<string | null>(null)
  const swapItem = swapId ? doc.items.find((i) => i.id === swapId) : undefined
  const [marquee, setMarquee] = useState<Bounds | null>(null)
  const [menu, setMenu] = useState<{ x: number; y: number; at: { x: number; y: number } } | null>(null)
  const closeMenu = useCallback(() => setMenu(null), [])
  const [editingId, setEditingId] = useState<string | null>(null)
  const editingItem = editingId ? doc.items.find((i) => i.id === editingId && i.kind === 'text') : undefined
  const editing = editingItem ? editingId : null
  const { width, height } = canvasSize(doc)
  const parkedEdge = doc.items.reduce((m, it) => (!it.hidden && isParked(it, width) ? Math.max(m, rotatedBounds(it).maxX) : m), 0)
  const strip = parkedEdge > 0 ? Math.max(SLIDE_WIDTH, parkedEdge - width) : 0
  const selectedItems = doc.items.filter((i) => selectedIds.includes(i.id))
  const anchors = transformAnchors(selectedItems)
  const lockedOnly = selectedItems.length > 0 && selectedItems.every((i) => i.locked)
  const cropItem = cropId ? doc.items.find((i) => i.id === cropId) : undefined
  const cropImageNode = cropItem?.kind === 'photo' && cropItem.photoId ? images.get(cropItem.photoId) : undefined
  const bg = doc.background
  const bgImage = bg.kind === 'photo' ? images.get(bg.photoId) : bg.kind === 'image' ? backgroundImage : null
  const bgLook = bg.kind === 'photo' || bg.kind === 'image' ? JSON.stringify({ ...bg, dim: 0 }) : ''
  const bgCanvas = useMemo(() => (bgImage ? backgroundLayer(JSON.parse(bgLook), bgImage, width, height) : null), [bgImage, bgLook, width, height])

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
    const sel = cropId ? [] : doc.items.filter((i) => selectedIds.includes(i.id) && i.id !== editing && !i.hidden)
    const free = sel.filter((i) => !i.locked)
    const wanted = new Set((free.length ? free : sel).map((i) => i.id))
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

  const handlers: PhotoNodeHandlers = useMemo(() => {
    const itemNodes = (ids: string[]) => {
      const want = new Set(ids)
      return stageRef.current?.find((n: Konva.Node) => n.name() === 'item' && want.has(n.id())) ?? []
    }
    const showGuides = (next: SnapView) => setGuides((cur) => (JSON.stringify(cur) === JSON.stringify(next) ? cur : next))
    const swapTarget = (id: string) => {
      const pointer = stageRef.current?.getRelativePointerPosition()
      const d = store.getState().doc
      const self = d.items.find((i) => i.id === id)
      const w = canvasSize(d).width
      if (!pointer || !self || hitPhotoSlot([self], w, pointer)) return null
      return hitPhotoSlot(d.items.filter((i) => i.id !== id), w, pointer)
    }
    return {
      onSelect: (id, additive) => {
        const st = store.getState()
        if (additive) st.selectToggle(id)
        else if (!st.selectedIds.includes(id)) st.select([id])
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
      onDragStart: (id) => {
        if (drag.current) return
        const st = store.getState()
        const picked = st.selectedIds.includes(id) ? st.selectedIds : [id]
        const items = st.doc.items.filter((i) => picked.includes(i.id) && !i.locked && !i.hidden)
        if (!items.length) return
        const ids = items.map((i) => i.id)
        const self = items[0]
        st.beginGesture()
        drag.current = {
          primary: id,
          ids,
          start: new Map(itemNodes(ids).map((n) => [n.id(), n.getAbsolutePosition()])),
          bounds: unionBounds(items),
          targets: snapTargets(st.doc, new Set(ids)),
          boxes: snapBoxes(st.doc, new Set(ids)),
          delta: { x: 0, y: 0 },
          swap: picked.length === 1 && self.kind === 'photo' && !!self.photoId,
        }
      },
      dragBound: (id, pos) => {
        const g = drag.current
        const start = g?.start.get(id)
        if (!g || !start) return pos
        const k = stageRef.current?.scaleX() ?? 1
        if (id === g.primary) {
          let dx = (pos.x - start.x) / k
          let dy = (pos.y - start.y) / k
          if (mods.current.snapOff) showGuides(NO_SNAP)
          else {
            const b = g.bounds
            const r = snapWithSpacing({ minX: b.minX + dx, maxX: b.maxX + dx, minY: b.minY + dy, maxY: b.maxY + dy }, g.targets, g.boxes, SNAP_PX / k)
            dx += r.dx
            dy += r.dy
            showGuides({ guides: r.guides, spacings: r.spacings })
          }
          g.delta = { x: dx, y: dy }
          setSwapId(g.swap && !mods.current.alt ? (swapTarget(id)?.id ?? null) : null)
          const proxied = trRef.current?.nodes() ?? []
          for (const n of itemNodes(g.ids)) {
            const s0 = g.start.get(n.id())
            if (n.id() !== id && s0 && !n.isDragging() && !proxied.includes(n)) n.setAbsolutePosition({ x: s0.x + dx * k, y: s0.y + dy * k })
          }
        }
        return { x: start.x + g.delta.x * k, y: start.y + g.delta.y * k }
      },
      onDragEnd: (id, alt) => {
        const g = drag.current
        if (!g) return
        drag.current = null
        setGuides(NO_SNAP)
        setSwapId(null)
        const st = store.getState()
        const self = st.doc.items.find((i) => i.id === id)
        const target = g.swap && !alt ? swapTarget(id) : null
        if (target && self) {
          itemNodes([id])[0]?.position({ x: self.x + self.width / 2, y: self.y + self.height / 2 })
          st.endGesture()
          st.swapPhotos(id, target.id)
          return
        }
        const moved = new Set(g.ids)
        st.updateGesture((d) => {
          for (const it of d.items)
            if (moved.has(it.id)) {
              it.x += g.delta.x
              it.y += g.delta.y
            }
        })
        st.endGesture()
      },
    }
  }, [store, pickPhotoFor, mods])

  const startMarquee = (additive: boolean) => {
    const stage = stageRef.current
    const from = stage?.getRelativePointerPosition()
    if (!stage || !from) return
    let moved = false
    const pointer = (e: MouseEvent) => {
      stage.setPointersPositions(e)
      return stage.getRelativePointerPosition()
    }
    const rect = (p: { x: number; y: number }): Bounds => ({
      minX: Math.min(from.x, p.x),
      minY: Math.min(from.y, p.y),
      maxX: Math.max(from.x, p.x),
      maxY: Math.max(from.y, p.y),
    })
    const move = (e: MouseEvent) => {
      const p = pointer(e)
      if (!p || (!moved && Math.hypot(p.x - from.x, p.y - from.y) * stage.scaleX() < 3)) return
      moved = true
      setMarquee(rect(p))
    }
    const up = (e: MouseEvent) => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseup', up)
      setMarquee(null)
      const p = pointer(e)
      if (moved && p) store.getState().selectInRect(rect(p), additive)
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseup', up)
  }

  const onTransformEnd = () => {
    const st = store.getState()
    const nodes = trRef.current?.nodes() ?? []
    st.updateGesture((d) => {
      for (const n of nodes) {
        const it = d.items.find((i) => i.id === n.id())
        if (!it) continue
        const k = n.scaleX()
        if (it.kind === 'text' && Math.abs(k - 1) > 1e-6) {
          n.scale({ x: 1, y: 1 })
          const kEff = scaleTextStyle(it.style, k).fontSize / it.style.fontSize
          it.style = scaleTextStyle(it.style, kEff)
          it.width *= kEff
          it.height = measureTextHeight(it)
        } else {
          it.width = n.width()
          it.height = n.height()
        }
        it.x = n.x() - it.width / 2
        it.y = n.y() - it.height / 2
        it.rotation = n.rotation()
      }
    })
    st.endGesture()
  }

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
          const st = store.getState()
          if (st.cropId && e.target.name() !== CROP_OVERLAY && e.target.id() !== st.cropId) st.setCropId(null)
          if (e.target !== e.target.getStage() && e.target.name() !== 'canvas-bg') return
          if (!e.evt.shiftKey) st.select([])
          if (e.evt.button === 0 && !spaceHeld) startMarquee(e.evt.shiftKey)
        }}
        onContextMenu={(e) => {
          e.evt.preventDefault()
          const st = store.getState()
          if (e.target.name() === 'item' && !st.selectedIds.includes(e.target.id())) st.select([e.target.id()])
          const at = stageRef.current?.getRelativePointerPosition() ?? { x: width / 2, y: height / 2 }
          setMenu({ x: e.evt.clientX, y: e.evt.clientY, at })
        }}
      >
        <Layer>
          <BackgroundNode doc={doc} width={width} height={height} background={bgCanvas} />
          <Rect name="canvas-bg" x={0} y={0} width={width} height={height} fill="transparent" />
          {strip > 0 && <ParkedStrip x={width} width={strip} height={height} scale={vp.scale} />}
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
          <SlideGuides width={width} height={height} slides={doc.slides} scale={vp.scale} strip={strip} />
          <SnapGuides guides={guides.guides} spacings={guides.spacings} width={width} height={height} scale={vp.scale} />
          {swapItem && (
            <Rect
              name="swap-target"
              x={swapItem.x + swapItem.width / 2}
              y={swapItem.y + swapItem.height / 2}
              offsetX={swapItem.width / 2}
              offsetY={swapItem.height / 2}
              width={swapItem.width}
              height={swapItem.height}
              rotation={swapItem.rotation}
              stroke={colors.accent}
              strokeWidth={3 / vp.scale}
            />
          )}
          {marquee && (
            <>
              <Rect x={marquee.minX} y={marquee.minY} width={marquee.maxX - marquee.minX} height={marquee.maxY - marquee.minY} fill={colors.accent} opacity={0.08} />
              <Rect
                name="marquee"
                x={marquee.minX}
                y={marquee.minY}
                width={marquee.maxX - marquee.minX}
                height={marquee.maxY - marquee.minY}
                stroke={colors.accent}
                strokeWidth={1 / vp.scale}
              />
            </>
          )}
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
            resizeEnabled={!lockedOnly}
            rotateEnabled={!lockedOnly}
            onTransformStart={() => store.getState().beginGesture()}
            onTransformEnd={onTransformEnd}
            boundBoxFunc={(oldBox, box) => (Math.abs(box.width) < 10 || Math.abs(box.height) < 10 ? oldBox : box)}
          />
        </Layer>
      </Stage>
      {menu && createPortal(<ContextMenu x={menu.x} y={menu.y} at={menu.at} onClose={closeMenu} />, document.body)}
      {editingItem?.kind === 'text' && (
        <TextEditOverlay key={editingItem.id} item={editingItem} view={vp} onDone={() => setEditingId(null)} />
      )}
    </div>
  )
}

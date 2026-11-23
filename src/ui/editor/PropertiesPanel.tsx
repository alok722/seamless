import { useEffect, useRef, useState } from 'react'
import { FlipHorizontal2, Group, Lock, LockOpen, Move, Replace, Shuffle, Ungroup } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { canvasSize, FORMATS } from '../../model/formats'
import type { Mask, PhotoItem, ProjectDoc, ShapeItem, StickerItem } from '../../model/types'
import { maskPath } from '../../render/masks'
import { canRecolor } from '../../stickers/builtin'
import { MiniCanvas } from '../MiniCanvas'
import { AlignBar } from './AlignBar'
import { toggleLock } from './commands'
import { AdjustPanel } from './AdjustPanel'
import { useEditor, useEditorContext } from './editorContext'
import { ColorField } from './fields/ColorField'
import { FillEmptyButton } from './FillEmptyButton'
import { FRAME_STYLES, framePreview } from './frames'
import { SliderField } from './fields/SliderField'
import { TextProps } from './TextProps'

function NumField({
  label,
  testId,
  value,
  onCommit,
}: {
  label: string
  testId: string
  value: number
  onCommit(v: number): void
}) {
  const shown = String(Math.round(value * 10) / 10)
  const [draft, setDraftState] = useState<string | null>(null)
  const pending = useRef<{ draft: string | null; value: number; onCommit(v: number): void }>({ draft: null, value, onCommit })
  useEffect(() => {
    pending.current.value = value
    pending.current.onCommit = onCommit
  })
  const setDraft = (d: string | null) => {
    pending.current.draft = d
    setDraftState(d)
  }
  const commit = () => {
    const p = pending.current
    if (p.draft === null) return
    const v = parseFloat(p.draft)
    setDraft(null)
    if (Number.isFinite(v) && v !== p.value) p.onCommit(v)
  }
  useEffect(
    () => () => {
      const p = pending.current
      if (p.draft === null) return
      const v = parseFloat(p.draft)
      p.draft = null
      if (Number.isFinite(v) && v !== p.value) p.onCommit(v)
    },
    [],
  )
  return (
    <label className="field">
      <span>{label}</span>
      <input
        data-testid={testId}
        inputMode="decimal"
        value={draft ?? shown}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit()
          if (e.key === 'Escape') setDraft(null)
        }}
      />
    </label>
  )
}

const MASKS: { id: Mask['kind']; label: string; mask: Mask }[] = [
  { id: 'rect', label: 'Rectangle', mask: { kind: 'rect' } },
  { id: 'ellipse', label: 'Oval', mask: { kind: 'ellipse' } },
  { id: 'arch', label: 'Arch', mask: { kind: 'arch' } },
  { id: 'heart', label: 'Heart', mask: { kind: 'heart' } },
  { id: 'blob', label: 'Blob', mask: { kind: 'blob', seed: 4 } },
  { id: 'torn', label: 'Torn edges', mask: { kind: 'torn', seed: 2, edges: ['top', 'right', 'bottom', 'left'] } },
]

const MASK_PREVIEWS = MASKS.map(({ mask }) => (ctx: CanvasRenderingContext2D, w: number, h: number) => {
  ctx.translate(4, 4)
  ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--muted').trim() || '#55555f'
  ctx.fill(maskPath(mask, w - 8, h - 8, mask.kind === 'rect' ? 4 : 0))
})

const FRAME_PREVIEWS = FRAME_STYLES.map((f) =>
  framePreview({ frame: f.id, mask: { kind: 'rect' }, width: 400, height: f.id === 'negative' || f.id === 'film' ? 320 : 480, borderColor: f.id === 'line' ? '#1c1c1c' : '#ffffff', shadow: null }, 4),
)

const PHOTO_SHADOW = { color: 'rgba(0,0,0,0.28)', blur: 24, offsetY: 10 }

function withPhoto(d: ProjectDoc, id: string, f: (it: PhotoItem) => void) {
  const it = d.items.find((i) => i.id === id)
  if (it?.kind === 'photo') f(it)
}

function Arrange() {
  const { store } = useEditorContext()
  const s = store.getState()
  return (
    <>
      <AlignBar />
      <h3>Arrange</h3>
      <div className="btn-row">
        <button className="btn" data-testid="layer-front" onClick={() => s.bringTo(s.selectedIds, 'front')}>
          To front
        </button>
        <button className="btn" data-testid="layer-forward" onClick={() => s.bringTo(s.selectedIds, 'forward')}>
          Forward
        </button>
        <button className="btn" data-testid="layer-backward" onClick={() => s.bringTo(s.selectedIds, 'backward')}>
          Backward
        </button>
        <button className="btn" data-testid="layer-back" onClick={() => s.bringTo(s.selectedIds, 'back')}>
          To back
        </button>
      </div>
      <button className="btn btn--danger btn--block" data-testid="delete-item" onClick={() => s.removeSelected()}>
        Delete
      </button>
    </>
  )
}

function ItemProps({ item }: { item: PhotoItem }) {
  const { store, pickPhotoFor } = useEditorContext()
  const s = store.getState()
  const patch = (p: Partial<PhotoItem>) => s.updateItem(item.id, p)
  return (
    <>
      <h2>Photo</h2>
      <div className="btn-row btn-row--tight">
        <button
          className="btn"
          data-testid="prop-reposition"
          disabled={!item.photoId}
          onClick={() => s.setCropId(item.id)}
          title="Pan and zoom the photo inside its frame (or double-click the photo, or press Enter)"
        >
          <Move size={15} strokeWidth={1.75} /> Reposition
        </button>
        <button className="btn" data-testid="prop-replace" onClick={() => pickPhotoFor(item.id)}>
          <Replace size={15} strokeWidth={1.75} /> {item.photoId ? 'Replace' : 'Add photo'}
        </button>
      </div>
      <p className="panel__hint" data-testid="swap-hint">
        Drag a photo onto another to swap them. Hold Alt to move it freely.
      </p>
      <FillEmptyButton />
      <div className="field-grid">
        <NumField label="X" testId="prop-x" value={item.x} onCommit={(x) => patch({ x })} />
        <NumField label="Y" testId="prop-y" value={item.y} onCommit={(y) => patch({ y })} />
        <NumField label="W" testId="prop-w" value={item.width} onCommit={(width) => patch({ width: Math.max(1, width) })} />
        <NumField label="H" testId="prop-h" value={item.height} onCommit={(height) => patch({ height: Math.max(1, height) })} />
        <NumField label="Rotate" testId="prop-rotation" value={item.rotation} onCommit={(rotation) => patch({ rotation })} />
      </div>
      <h3>Shape</h3>
      <div className="choice-grid">
        {MASKS.map((m, i) => (
          <button
            key={m.id}
            className="choice"
            data-testid={`prop-mask-${m.id}`}
            aria-label={m.label}
            title={m.label}
            aria-pressed={item.mask.kind === m.id}
            onClick={() => s.updateItems([item.id], { mask: m.mask })}
          >
            <MiniCanvas width={30} height={30} draw={MASK_PREVIEWS[i]} />
          </button>
        ))}
      </div>
      <h3>Frame</h3>
      <div className="frame-grid" role="group" aria-label="Frame style">
        {FRAME_STYLES.map((f, i) => (
          <button key={f.id} className="frame-choice" data-testid={`prop-frame-${f.id}`} title={f.label} aria-pressed={item.frame === f.id} onClick={() => s.updateItems([item.id], { frame: f.id })}>
            <MiniCanvas width={40} height={44} draw={FRAME_PREVIEWS[i]} />
            <span>{f.label}</span>
          </button>
        ))}
      </div>
      <div className="toggle-stack">
        <label className="toggle">
          <input type="checkbox" data-testid="prop-shadow-photo" checked={!!item.shadow} onChange={(e) => s.updateItems([item.id], { shadow: e.target.checked ? PHOTO_SHADOW : null })} />
          Shadow
        </label>
        <label className="toggle">
          <input type="checkbox" data-testid="prop-flip-photo" checked={!!item.flipX} onChange={(e) => s.updateItems([item.id], { flipX: e.target.checked })} />
          Flip horizontally
        </label>
      </div>
      <SliderField
        label="Corner radius"
        testId="prop-radius"
        min={0}
        max={300}
        value={item.cornerRadius}
        mutate={(d, v) => withPhoto(d, item.id, (it) => (it.cornerRadius = v))}
      />
      <SliderField
        label="Border"
        testId="prop-border"
        min={0}
        max={80}
        value={item.borderWidth}
        mutate={(d, v) => withPhoto(d, item.id, (it) => (it.borderWidth = v))}
      />
      {item.borderWidth > 0 && (
        <ColorField label="Border colour" testId="prop-border-color" value={item.borderColor} mutate={(d, c) => withPhoto(d, item.id, (it) => (it.borderColor = c))} />
      )}
      <SliderField
        label="Opacity"
        testId="prop-opacity"
        min={0}
        max={100}
        scale={100}
        unit="%"
        value={item.opacity}
        mutate={(d, v) => withPhoto(d, item.id, (it) => (it.opacity = v))}
      />
      <AdjustPanel items={[item]} />
      <Arrange />
    </>
  )
}

function StickerProps({ item }: { item: StickerItem }) {
  const { store } = useEditorContext()
  const s = store.getState()
  const patch = (p: Partial<StickerItem>) => s.updateItems([item.id], p)
  const resize = (size: number) => {
    const v = Math.max(10, size)
    const k = v / Math.max(item.width, item.height)
    const w = item.width * k
    const h = item.height * k
    patch({ width: w, height: h, x: item.x + (item.width - w) / 2, y: item.y + (item.height - h) / 2 })
  }
  return (
    <>
      <h2>Sticker</h2>
      <div className="field-grid">
        <NumField label="X" testId="prop-x" value={item.x} onCommit={(x) => patch({ x })} />
        <NumField label="Y" testId="prop-y" value={item.y} onCommit={(y) => patch({ y })} />
        <NumField label="Size" testId="prop-size" value={Math.max(item.width, item.height)} onCommit={resize} />
        <NumField label="Rotate" testId="prop-rotation" value={item.rotation} onCommit={(rotation) => patch({ rotation })} />
      </div>
      <button className="btn btn--block" data-testid="prop-flip" aria-pressed={item.flipX} onClick={() => patch({ flipX: !item.flipX })}>
        <FlipHorizontal2 size={15} strokeWidth={1.75} /> Flip
      </button>
      {canRecolor(item.ref) && (
        <>
          <ColorField
            label="Colour"
            testId="prop-sticker-tint"
            value={item.tint ?? '#111114'}
            mutate={(d, c) => {
              const it = d.items.find((i) => i.id === item.id)
              if (it?.kind === 'sticker') it.tint = c
            }}
          />
          {item.tint && (
            <button className="btn btn--block" data-testid="prop-sticker-tint-reset" onClick={() => patch({ tint: undefined })}>
              Original colours
            </button>
          )}
        </>
      )}
      <SliderField
        label="Opacity"
        testId="prop-opacity"
        min={0}
        max={100}
        scale={100}
        unit="%"
        value={item.opacity}
        mutate={(d, v) => {
          const it = d.items.find((i) => i.id === item.id)
          if (it) it.opacity = v
        }}
      />
      <Arrange />
    </>
  )
}

const SHAPE_LABELS: Record<ShapeItem['shape'], string> = {
  'torn-strip': 'Torn paper',
  paper: 'Paper card',
  tape: 'Tape',
  rect: 'Rectangle',
  ellipse: 'Circle',
  line: 'Line',
  arrow: 'Arrow',
}

const SHAPE_FILL = '#e4ddd0'
const SHAPE_STROKE = { color: '#1c1c1c', width: 8 }

function withShape(d: ProjectDoc, id: string, f: (it: ShapeItem) => void) {
  const it = d.items.find((i) => i.id === id)
  if (it?.kind === 'shape') f(it)
}

function ShapeProps({ item }: { item: ShapeItem }) {
  const { store } = useEditorContext()
  const s = store.getState()
  const patch = (p: Partial<ShapeItem>) => s.updateItems([item.id], p)
  const label = SHAPE_LABELS[item.shape]
  const linear = item.shape === 'line' || item.shape === 'arrow'
  const outlined = linear || item.shape === 'rect' || item.shape === 'ellipse'
  return (
    <>
      <h2>{label}</h2>
      <div className="field-grid">
        <NumField label="X" testId="prop-x" value={item.x} onCommit={(x) => patch({ x })} />
        <NumField label="Y" testId="prop-y" value={item.y} onCommit={(y) => patch({ y })} />
        <NumField label="W" testId="prop-w" value={item.width} onCommit={(width) => patch({ width: Math.max(10, width) })} />
        <NumField label="H" testId="prop-h" value={item.height} onCommit={(height) => patch({ height: Math.max(10, height) })} />
        <NumField label="Rotate" testId="prop-rotation" value={item.rotation} onCommit={(rotation) => patch({ rotation })} />
      </div>
      {outlined && !linear && (
        <label className="toggle">
          <input type="checkbox" data-testid="prop-shape-has-fill" checked={item.fill !== 'none'} onChange={(e) => patch({ fill: e.target.checked ? SHAPE_FILL : 'none' })} />
          Fill
        </label>
      )}
      {!linear && item.fill !== 'none' && (
        <ColorField label={outlined ? 'Fill colour' : 'Colour'} testId="prop-shape-fill" value={item.fill} mutate={(d, c) => withShape(d, item.id, (it) => (it.fill = c))} />
      )}
      {outlined && !linear && (
        <label className="toggle">
          <input type="checkbox" data-testid="prop-shape-has-stroke" checked={!!item.stroke} onChange={(e) => patch({ stroke: e.target.checked ? SHAPE_STROKE : undefined })} />
          Stroke
        </label>
      )}
      {outlined && item.stroke && (
        <>
          <ColorField
            label={linear ? 'Colour' : 'Stroke colour'}
            testId="prop-shape-stroke-color"
            value={item.stroke.color}
            mutate={(d, c) => withShape(d, item.id, (it) => it.stroke && (it.stroke.color = c))}
          />
          <SliderField
            label={linear ? 'Thickness' : 'Stroke width'}
            testId="prop-shape-stroke-width"
            min={1}
            max={60}
            value={item.stroke.width}
            mutate={(d, v) => withShape(d, item.id, (it) => it.stroke && (it.stroke.width = v))}
          />
        </>
      )}
      {item.shape === 'rect' && (
        <SliderField
          label="Corner radius"
          testId="prop-shape-radius"
          min={0}
          max={300}
          value={item.cornerRadius ?? 0}
          mutate={(d, v) => withShape(d, item.id, (it) => (it.cornerRadius = v))}
        />
      )}
      {(item.shape === 'torn-strip' || item.shape === 'paper') && (
        <button className="btn btn--block" data-testid="prop-shape-shuffle" onClick={() => patch({ seed: (item.seed * 7919 + 104729) % 1000003 })}>
          <Shuffle size={15} strokeWidth={1.75} /> New edge
        </button>
      )}
      <SliderField
        label="Opacity"
        testId="prop-opacity"
        min={0}
        max={100}
        scale={100}
        unit="%"
        value={item.opacity}
        mutate={(d, v) => {
          const it = d.items.find((i) => i.id === item.id)
          if (it) it.opacity = v
        }}
      />
      <Arrange />
    </>
  )
}

function MultiProps() {
  const { store } = useEditorContext()
  const selected = useEditor(useShallow((s) => s.doc.items.filter((i) => s.selectedIds.includes(i.id))))
  const s = store.getState()
  const groups = new Set(selected.map((i) => i.groupId))
  const oneGroup = groups.size === 1 && !groups.has(undefined)
  const locked = selected.every((i) => i.locked)
  return (
    <>
      <h2>{oneGroup ? `Group of ${selected.length}` : `${selected.length} items`}</h2>
      <div className="btn-row btn-row--tight">
        {oneGroup ? (
          <button className="btn" data-testid="prop-ungroup" onClick={() => s.ungroup()}>
            <Ungroup size={15} strokeWidth={1.75} /> Ungroup
          </button>
        ) : (
          <button className="btn" data-testid="prop-group" onClick={() => s.group()}>
            <Group size={15} strokeWidth={1.75} /> Group
          </button>
        )}
        <button className="btn" data-testid="prop-lock" aria-pressed={locked} onClick={() => toggleLock(store)}>
          {locked ? <Lock size={15} strokeWidth={1.75} /> : <LockOpen size={15} strokeWidth={1.75} />} {locked ? 'Unlock' : 'Lock'}
        </button>
      </div>
      <Arrange />
    </>
  )
}

function ProjectProps() {
  const doc = useEditor((s) => s.doc)
  const { width, height } = canvasSize(doc)
  return (
    <>
      <h2>Project</h2>
      <dl className="facts">
        <dt>Format</dt>
        <dd>{FORMATS[doc.format].label}</dd>
        <dt>Slides</dt>
        <dd>{doc.slides}</dd>
        <dt>Canvas</dt>
        <dd>
          {width} × {height}px
        </dd>
        <dt>Items</dt>
        <dd>{doc.items.length}</dd>
      </dl>
      <p className="panel__hint">Select a photo, text or sticker to edit it. Hold Space and drag to pan, ⌘+scroll to zoom.</p>
    </>
  )
}

export function PropertiesPanel() {
  const selected = useEditor((s) => (s.selectedIds.length === 1 ? s.doc.items.find((i) => i.id === s.selectedIds[0]) : undefined))
  const many = useEditor((s) => s.selectedIds.length > 1)
  const photos = useEditor(
    useShallow((s) => {
      const sel = s.doc.items.filter((i) => s.selectedIds.includes(i.id))
      return sel.length > 1 && sel.every((i) => i.kind === 'photo') ? (sel as PhotoItem[]) : []
    }),
  )
  return (
    <aside className="panel panel--right">
      {many ? (
        <>
          <MultiProps />
          {photos.length > 0 && <AdjustPanel items={photos} />}
        </>
      ) : selected?.kind === 'photo' ? (
        <ItemProps key={selected.id} item={selected} />
      ) : selected?.kind === 'shape' ? (
        <ShapeProps key={selected.id} item={selected} />
      ) : selected?.kind === 'sticker' ? (
        <StickerProps key={selected.id} item={selected} />
      ) : selected?.kind === 'text' ? (
        <>
          <TextProps key={selected.id} item={selected} />
          <Arrange />
        </>
      ) : (
        <ProjectProps />
      )}
    </aside>
  )
}

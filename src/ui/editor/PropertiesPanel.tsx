import { useEffect, useRef, useState } from 'react'
import { Crop, FlipHorizontal2, Replace } from 'lucide-react'
import { canvasSize, FORMATS } from '../../model/formats'
import type { PhotoItem, ProjectDoc, StickerItem } from '../../model/types'
import { useEditor, useEditorContext } from './editorContext'
import { ColorField } from './fields/ColorField'
import { FillEmptyButton } from './FillEmptyButton'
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

function withPhoto(d: ProjectDoc, id: string, f: (it: PhotoItem) => void) {
  const it = d.items.find((i) => i.id === id)
  if (it?.kind === 'photo') f(it)
}

function Arrange({ id }: { id: string }) {
  const { store } = useEditorContext()
  const s = store.getState()
  return (
    <>
      <h3>Arrange</h3>
      <div className="btn-row">
        <button className="btn" data-testid="layer-front" onClick={() => s.reorder(id, 'front')}>
          To front
        </button>
        <button className="btn" data-testid="layer-forward" onClick={() => s.reorder(id, 'forward')}>
          Forward
        </button>
        <button className="btn" data-testid="layer-backward" onClick={() => s.reorder(id, 'backward')}>
          Backward
        </button>
        <button className="btn" data-testid="layer-back" onClick={() => s.reorder(id, 'back')}>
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
        <button className="btn" data-testid="prop-crop" disabled={!item.photoId} onClick={() => s.setCropId(item.id)} title="Crop (double-click the photo)">
          <Crop size={15} strokeWidth={1.75} /> Crop
        </button>
        <button className="btn" data-testid="prop-replace" onClick={() => pickPhotoFor(item.id)}>
          <Replace size={15} strokeWidth={1.75} /> {item.photoId ? 'Replace' : 'Add photo'}
        </button>
      </div>
      <FillEmptyButton />
      <div className="field-grid">
        <NumField label="X" testId="prop-x" value={item.x} onCommit={(x) => patch({ x })} />
        <NumField label="Y" testId="prop-y" value={item.y} onCommit={(y) => patch({ y })} />
        <NumField label="W" testId="prop-w" value={item.width} onCommit={(width) => patch({ width: Math.max(1, width) })} />
        <NumField label="H" testId="prop-h" value={item.height} onCommit={(height) => patch({ height: Math.max(1, height) })} />
        <NumField label="Rotate" testId="prop-rotation" value={item.rotation} onCommit={(rotation) => patch({ rotation })} />
      </div>
      <h3>Frame</h3>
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
      <Arrange id={item.id} />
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
      <Arrange id={item.id} />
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
  return (
    <aside className="panel panel--right">
      {selected?.kind === 'photo' ? (
        <ItemProps key={selected.id} item={selected} />
      ) : selected?.kind === 'sticker' ? (
        <StickerProps key={selected.id} item={selected} />
      ) : selected?.kind === 'text' ? (
        <>
          <TextProps key={selected.id} item={selected} />
          <Arrange id={selected.id} />
        </>
      ) : (
        <ProjectProps />
      )}
    </aside>
  )
}

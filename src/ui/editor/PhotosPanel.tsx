import { useRef, useState } from 'react'
import { FORMATS } from '../../model/formats'
import { newPhotoItem } from '../../model/project'
import { BlobImage } from '../BlobImage'
import { PHOTO_ACCEPT } from '../../import/importPhotos'
import { EmptyState } from './EmptyState'
import { FillEmptyButton } from './FillEmptyButton'
import { PHOTO_DRAG_TYPE, useEditor, useEditorContext } from './editorContext'

export function PhotosPanel() {
  const { store, viewport, photos, addFiles, removePhoto, hiddenPhotoIds } = useEditorContext()
  const items = useEditor((s) => s.doc.items)
  const nothingSelected = useEditor((s) => s.selectedIds.length === 0)
  const input = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)

  const used = new Map<string, number>()
  for (const it of items) if (it.kind === 'photo' && it.photoId) used.set(it.photoId, (used.get(it.photoId) ?? 0) + 1)

  const addToView = (id: string) => {
    const p = photos.find((x) => x.id === id)
    if (!p) return
    const v = viewport.getState()
    const center = { x: (v.width / 2 - v.x) / v.scale, y: (v.height / 2 - v.y) / v.scale }
    const it = newPhotoItem(p, center, FORMATS[store.getState().doc.format].height)
    store.getState().addItems([it])
    store.getState().select([it.id])
  }

  return (
    <aside className="panel">
      <div className="panel__head">
        <h2>Photos</h2>
        <button className="btn" data-testid="add-photos" disabled={busy} onClick={() => input.current?.click()}>
          {busy ? 'Importing…' : 'Add photos'}
        </button>
        <input
          ref={input}
          type="file"
          accept={PHOTO_ACCEPT}
          multiple
          hidden
          onChange={async (e) => {
            const files = [...(e.target.files ?? [])]
            e.target.value = ''
            if (!files.length) return
            setBusy(true)
            try {
              await addFiles(files)
            } finally {
              setBusy(false)
            }
          }}
        />
      </div>
      {photos.some((p) => used.has(p.id) || !hiddenPhotoIds.has(p.id)) ? (
        <p className="panel__hint">Drag onto a frame to replace its photo, or onto empty canvas to add one. Double-click to add.</p>
      ) : (
        <EmptyState art="photos" title="Your photos live here">
          Add a handful, then drag them onto the frames. They never leave this device.
        </EmptyState>
      )}
      {nothingSelected && <FillEmptyButton />}
      <div className="photo-grid">
        {photos.map((p) => {
          const n = used.get(p.id) ?? 0
          if (n === 0 && hiddenPhotoIds.has(p.id)) return null
          return (
            <div
              key={p.id}
              className="photo-thumb"
              data-testid="photo-thumb"
              draggable
              role="button"
              tabIndex={0}
              aria-label={`Add ${p.name} to canvas`}
              title={p.name}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addToView(p.id)
              }}
              onDragStart={(e) => {
                e.dataTransfer.setData(PHOTO_DRAG_TYPE, p.id)
                e.dataTransfer.effectAllowed = 'copy'
              }}
              onDoubleClick={() => addToView(p.id)}
            >
              <BlobImage blob={p.thumb} draggable={false} />
              {n > 0 ? (
                <span className="photo-thumb__badge">used ×{n}</span>
              ) : (
                <button className="photo-thumb__del" aria-label={`Remove ${p.name}`} onClick={() => void removePhoto(p.id)}>
                  ×
                </button>
              )}
            </div>
          )
        })}
      </div>
    </aside>
  )
}

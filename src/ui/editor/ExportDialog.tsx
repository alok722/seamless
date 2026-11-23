import { useEffect, useState } from 'react'
import { downloadBlob } from '../../export/download'
import { exportZip, zipFileName } from '../../export/exportZip'
import { canvasSize } from '../../model/formats'
import { isParked } from '../../model/geometry'
import { getPhoto } from '../../storage/photosRepo'
import { useEditor } from './editorContext'

async function loadFull(id: string): Promise<ImageBitmap> {
  const rec = await getPhoto(id)
  if (!rec) throw new Error(`Photo ${id} is missing`)
  return createImageBitmap(rec.blob, { imageOrientation: 'from-image' })
}

export function ExportDialog({ onClose, onExported }: { onClose(): void; onExported?(): void }) {
  const doc = useEditor((s) => s.doc)
  const [type, setType] = useState<'jpeg' | 'png'>('jpeg')
  const [quality, setQuality] = useState(0.95)
  const [progress, setProgress] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const busy = progress !== null
  const parked = doc.items.filter((it) => isParked(it, canvasSize(doc).width)).length
  const empty = doc.items.filter((it) => it.kind === 'photo' && !it.photoId && !isParked(it, canvasSize(doc).width)).length

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [busy, onClose])

  const run = async () => {
    setError(null)
    setProgress(`Rendering slide 1 of ${doc.slides}`)
    try {
      const blob = await exportZip(doc, loadFull, {
        type,
        quality,
        onProgress: (k, n) => setProgress(k < n ? `Rendering slide ${k + 1} of ${n}` : 'Packing ZIP…'),
      })
      downloadBlob(blob, zipFileName(doc.name))
      onExported?.()
      onClose()
    } catch (err) {
      const cause = err instanceof Error && err.cause instanceof Error ? ` (${err.cause.message})` : ''
      setError(`${err instanceof Error ? err.message : String(err)}${cause}`)
    } finally {
      setProgress(null)
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="export-title">
        <h2 id="export-title">Export ZIP</h2>
        <p className="panel__hint">
          {doc.slides} slide{doc.slides === 1 ? '' : 's'}, named 01–{String(doc.slides).padStart(2, '0')} in posting order.
        </p>
        <p className="export-note" data-testid="export-ig-note">
          {type === 'jpeg'
            ? "Instagram-ready: 1080 px wide (Instagram's maximum), sRGB, quality lowered only if a slide would exceed 8 MB."
            : 'PNG is lossless and larger; Instagram converts it to JPEG on upload. JPEG is recommended.'}
        </p>
        <label className="field">
          <span>Format</span>
          <select className="select select--full" data-testid="export-format" value={type} onChange={(e) => setType(e.target.value as 'jpeg' | 'png')} disabled={busy}>
            <option value="jpeg">JPEG</option>
            <option value="png">PNG (lossless, larger)</option>
          </select>
        </label>
        {type === 'jpeg' && (
          <label className="field">
            <span>Quality {Math.round(quality * 100)}</span>
            <input
              data-testid="export-quality"
              type="range"
              min={0.5}
              max={1}
              step={0.01}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              disabled={busy}
            />
          </label>
        )}
        {parked > 0 && <p className="modal__warn">{parked} item(s) outside the canvas won't be exported</p>}
        {empty > 0 && (
          <p className="modal__warn" data-testid="export-empty-warning">
            {empty} empty photo frame{empty === 1 ? '' : 's'} will export as background
          </p>
        )}
        {error && <p className="modal__error" role="alert">Export failed: {error}</p>}
        {progress && (
          <p className="panel__hint" data-testid="export-progress" aria-live="polite">
            {progress}
          </p>
        )}
        <div className="modal__actions">
          <button className="btn" onClick={onClose} disabled={busy}>
            Cancel
          </button>
          <button className="btn btn--primary" data-testid="export-go" onClick={() => void run()} disabled={busy} autoFocus>
            {busy ? 'Exporting…' : 'Export'}
          </button>
        </div>
      </div>
    </div>
  )
}

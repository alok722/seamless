import { useMemo, useState } from 'react'
import { FORMATS, MAX_SLIDES } from '../../model/formats'
import type { Format, ProjectDoc } from '../../model/types'
import { templatePhotos } from '../../templates/apply'
import { templateById } from '../../templates/catalog'
import { useEditor, useEditorContext } from './editorContext'
import { RelayoutPrompt } from './RelayoutPrompt'

export function SlideControls() {
  const { store, photos, hiddenPhotoIds } = useEditorContext()
  const slides = useEditor((s) => s.doc.slides)
  const format = useEditor((s) => s.doc.format)
  const current = useEditor((s) => s.doc)
  const [offer, setOffer] = useState<ProjectDoc | null>(null)
  const photoIds = useMemo(() => photos.filter((p) => !hiddenPhotoIds.has(p.id)).map((p) => p.id), [photos, hiddenPhotoIds])

  const change = (apply: () => void) => {
    const before = store.getState().doc
    apply()
    const doc = store.getState().doc
    if (doc === before) return
    const ref = doc.templateRef
    setOffer(ref && templateById(ref.templateId, templatePhotos(doc, photoIds).count, doc.slides, doc.format) ? doc : null)
  }

  return (
    <div className="slide-controls">
      <span className="slide-controls__label">Slides</span>
      <button
        className="btn btn--icon"
        data-testid="slide-remove"
        aria-label="Remove slide"
        disabled={slides <= 1}
        onClick={() => change(() => store.getState().setSlides(slides - 1))}
      >
        −
      </button>
      <span className="slide-controls__count" data-testid="slide-count">
        {slides}
      </span>
      <button
        className="btn btn--icon"
        data-testid="slide-add"
        aria-label="Add slide"
        disabled={slides >= MAX_SLIDES}
        onClick={() => change(() => store.getState().setSlides(slides + 1))}
      >
        +
      </button>
      <select
        className="select"
        data-testid="format-select"
        value={format}
        onChange={(e) => change(() => store.getState().setFormat(e.target.value as Format))}
        aria-label="Format"
      >
        {(Object.keys(FORMATS) as Format[]).map((f) => (
          <option key={f} value={f}>
            {FORMATS[f].label} · 1080×{FORMATS[f].height}
          </option>
        ))}
      </select>
      {offer === current && <RelayoutPrompt photoIds={photoIds} onClose={() => setOffer(null)} />}
    </div>
  )
}

import { FORMATS, MAX_SLIDES } from '../../model/formats'
import type { Format } from '../../model/types'
import { useEditor, useEditorContext } from './editorContext'

export function SlideControls() {
  const { store } = useEditorContext()
  const slides = useEditor((s) => s.doc.slides)
  const format = useEditor((s) => s.doc.format)
  return (
    <div className="slide-controls">
      <span className="slide-controls__label">Slides</span>
      <button className="btn btn--icon" data-testid="slide-remove" aria-label="Remove slide" disabled={slides <= 1} onClick={() => store.getState().setSlides(slides - 1)}>
        −
      </button>
      <span className="slide-controls__count" data-testid="slide-count">
        {slides}
      </span>
      <button className="btn btn--icon" data-testid="slide-add" aria-label="Add slide" disabled={slides >= MAX_SLIDES} onClick={() => store.getState().setSlides(slides + 1)}>
        +
      </button>
      <select
        className="select"
        data-testid="format-select"
        value={format}
        onChange={(e) => store.getState().setFormat(e.target.value as Format)}
        aria-label="Format"
      >
        {(Object.keys(FORMATS) as Format[]).map((f) => (
          <option key={f} value={f}>
            {FORMATS[f].label} · 1080×{FORMATS[f].height}
          </option>
        ))}
      </select>
    </div>
  )
}

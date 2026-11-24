import { ArrowRight, Upload } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'wouter'
import { PHOTO_ACCEPT } from '../../import/importPhotos'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import type { Format } from '../../model/types'
import { BlobImage } from '../BlobImage'
import { useImportProgress } from '../importProgress'
import { StartHere } from './HeroArt'

const FORMAT_ORDER: { key: Format; ratio: string }[] = [
  { key: 'portrait', ratio: '4:5' },
  { key: 'square', ratio: '1:1' },
  { key: 'story', ratio: '9:16' },
  { key: 'landscape', ratio: '1.91:1' },
]

const PREVIEW_SLIDES = 4
const MAX_STRIP_HEIGHT = 240
const MAX_STRIP_WIDTH = 820

function FormatPicker({ value, onChange, disabled }: { value: Format; onChange(f: Format): void; disabled: boolean }) {
  const group = useRef<HTMLDivElement>(null)
  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const i = FORMAT_ORDER.findIndex((f) => f.key === value)
    const next = FORMAT_ORDER[(i + step + FORMAT_ORDER.length) % FORMAT_ORDER.length].key
    onChange(next)
    group.current?.querySelector<HTMLElement>(`[data-testid="format-${next}"]`)?.focus()
  }
  return (
    <div className="segmented" role="radiogroup" aria-label="Slide format" ref={group} onKeyDown={onKeyDown}>
      {FORMAT_ORDER.map(({ key, ratio }) => (
        <button
          key={key}
          role="radio"
          aria-checked={value === key}
          tabIndex={value === key ? 0 : -1}
          className="segmented__item"
          data-testid={`format-${key}`}
          disabled={disabled}
          onClick={() => onChange(key)}
        >
          {FORMATS[key].label}
          <span className="segmented__hint">{ratio}</span>
        </button>
      ))}
    </div>
  )
}

function Strip({ format, thumbs }: { format: Format; thumbs: Blob[] }) {
  const h = FORMATS[format].height
  const width = Math.min(MAX_STRIP_WIDTH, (MAX_STRIP_HEIGHT * PREVIEW_SLIDES * SLIDE_WIDTH) / h)
  return (
    <div className="strip-wrap">
      <div className="strip" style={{ width: `min(100%, ${width}px)`, aspectRatio: `${PREVIEW_SLIDES * SLIDE_WIDTH} / ${h}` }}>
        {thumbs.length === 0 && (
          <>
            <span className="strip__sun" aria-hidden="true" />
            <svg className="strip__art" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 74 C40 56 70 50 104 62 S170 82 214 60 S292 30 336 52 S384 70 400 64 V100 H0Z" className="strip__far" />
              <path d="M0 86 C52 72 92 78 140 84 S228 70 270 80 S350 92 400 82 V100 H0Z" className="strip__near" />
            </svg>
          </>
        )}
        {thumbs.length > 0 && (
          <div className="strip__photos">
            {thumbs.map((t, i) => (
              <BlobImage key={i} blob={t} />
            ))}
          </div>
        )}
        {Array.from({ length: PREVIEW_SLIDES - 1 }, (_, i) => (
          <span key={i} className="strip__cut" style={{ left: `${((i + 1) / PREVIEW_SLIDES) * 100}%` }} />
        ))}
      </div>
      <div className="strip__numbers" style={{ width: `min(100%, ${width}px)` }}>
        {Array.from({ length: PREVIEW_SLIDES }, (_, i) => (
          <span key={i}>{String(i + 1).padStart(2, '0')}</span>
        ))}
      </div>
    </div>
  )
}

export function NewCarousel({
  format,
  onFormat,
  dragging,
  dragCount,
  onFiles,
  onBlank,
}: {
  format: Format
  onFormat(f: Format): void
  dragging: boolean
  dragCount: number
  onFiles(files: File[]): void
  onBlank(): void
}) {
  const input = useRef<HTMLInputElement>(null)
  const progress = useImportProgress()
  const busy = progress.active
  const pct = progress.total ? Math.round((progress.done / progress.total) * 100) : 0

  return (
    <section className="compose" aria-labelledby="compose-title">
      <div className="compose__head">
        <div>
          <h2 className="compose__title" id="compose-title">
            New carousel
          </h2>
          <p className="compose__sub">Drop a set of photos and they are laid out across slides, so the post swipes as one panorama.</p>
        </div>
        <FormatPicker value={format} onChange={onFormat} disabled={busy} />
      </div>

      <div className={`dropzone ${dragging ? 'dropzone--over' : ''} ${busy ? 'dropzone--busy' : ''}`} data-testid="dropzone">
        <Strip format={format} thumbs={busy ? progress.thumbs : []} />
        {busy ? (
          <div className="dropzone__status" data-testid="import-progress" aria-live="polite" tabIndex={-1}>
            <div className="dropzone__row">
              <span className="dropzone__label">
                Importing {progress.done} of {progress.total}
              </span>
              <span className="dropzone__file">{progress.name}</span>
            </div>
            <div className="progress" role="progressbar" aria-label="Import progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
              <span className="progress__bar" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ) : dragging ? (
          <div className="dropzone__status">
            <span className="dropzone__label">{dragCount > 0 ? `Release to import ${dragCount} photo${dragCount === 1 ? '' : 's'}` : 'Release to import'}</span>
          </div>
        ) : (
          <div className="dropzone__idle">
            <span className="compose__cta">
              <StartHere />
              <button className="btn btn--primary btn--lg" data-testid="new-with-photos" onClick={() => input.current?.click()}>
                <Upload size={18} strokeWidth={2.4} /> Choose photos
              </button>
            </span>
            <span className="dropzone__hint">or drop them anywhere on this page · JPG, PNG, WebP, HEIC</span>
          </div>
        )}
      </div>

      <div className="compose__alt">
        <Link href="/templates" className="textlink" data-testid="new-from-template" aria-disabled={busy} tabIndex={busy ? -1 : undefined}>
          Start from a template <ArrowRight size={14} strokeWidth={2} />
        </Link>
        <button className="textlink" data-testid="new-blank" disabled={busy} onClick={onBlank}>
          Blank canvas
        </button>
      </div>

      <input
        ref={input}
        type="file"
        accept={PHOTO_ACCEPT}
        multiple
        hidden
        onChange={(e) => {
          const files = [...(e.target.files ?? [])]
          e.target.value = ''
          if (files.length) onFiles(files)
        }}
      />
    </section>
  )
}

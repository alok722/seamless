import { ImagePlus } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'wouter'
import { PHOTO_ACCEPT } from '../../import/importPhotos'

export function HeroDrop({ busy, dragging, onFiles, onBlank }: { busy: boolean; dragging: boolean; onFiles(files: File[]): void; onBlank(): void }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className={`hero ${dragging ? 'hero--drop' : ''}`}>
      <div className="hero__stack" aria-hidden="true">
        <span className="hero__card hero__card--back" />
        <span className="hero__card hero__card--mid" />
        <span className="hero__card hero__card--front">
          <ImagePlus size={22} strokeWidth={1.5} />
        </span>
      </div>
      <h1 className="hero__title">Create your carousel</h1>
      <p className="hero__sub">Drag &amp; drop photos here</p>
      <button className="btn btn--pill" data-testid="new-with-photos" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? 'Importing…' : 'Browse photos'}
      </button>
      <p className="hero__formats">JPG, PNG, WebP, HEIC</p>
      <div className="hero__links">
        <Link href="/templates" className="hero__link" data-testid="new-from-template" aria-disabled={busy} tabIndex={busy ? -1 : undefined}>
          Start from a template
        </Link>
        <span className="hero__dot">·</span>
        <button className="hero__link" data-testid="new-blank" disabled={busy} onClick={onBlank}>
          Blank project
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
    </div>
  )
}

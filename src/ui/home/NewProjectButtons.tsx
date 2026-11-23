import { useRef } from 'react'
import { PHOTO_ACCEPT } from '../../import/importPhotos'

export function NewProjectButtons({ busy, onFiles, onBlank }: { busy: boolean; onFiles(files: File[]): void; onBlank(): void }) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className="new-buttons">
      <button className="btn btn--primary" data-testid="new-with-photos" disabled={busy} onClick={() => input.current?.click()}>
        {busy ? 'Importing…' : 'Start with photos'}
      </button>
      <button className="btn" data-testid="new-blank" disabled={busy} onClick={onBlank}>
        Blank project
      </button>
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

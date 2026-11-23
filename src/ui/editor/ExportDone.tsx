import { useEffect, type CSSProperties } from 'react'
import { useEditor } from './editorContext'
import './brand.css'

const HUES = ['pink', 'yellow', 'teal', 'violet', 'orange', 'sky']
const BITS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + 0.3
  const reach = 46 + (i % 3) * 10
  return {
    hue: HUES[i % HUES.length],
    shape: i % 3 === 0 ? 'dot' : 'strip',
    style: {
      '--x': `${Math.round(Math.cos(angle) * reach)}px`,
      '--y': `${Math.round(Math.sin(angle) * reach * 0.7)}px`,
      '--r': `${(i * 67) % 360}deg`,
    } as CSSProperties,
  }
})

export function ExportDone({ onDone }: { onDone(): void }) {
  const slides = useEditor((s) => s.doc.slides)
  useEffect(() => {
    const t = setTimeout(onDone, 3600)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="export-done" data-testid="export-done">
      <span className="export-done__badge" aria-hidden="true">
        <span className="export-done__burst">
          {BITS.map((b, i) => (
            <span key={i} className={`export-done__bit export-done__bit--${b.shape} pop-bg--${b.hue}`} style={b.style} />
          ))}
        </span>
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path className="export-done__check" d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <span className="export-done__text">
        <strong>ZIP ready.</strong> {slides} slide{slides === 1 ? '' : 's'} ready to post
      </span>
    </div>
  )
}

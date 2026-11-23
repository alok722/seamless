import { useEffect } from 'react'
import { CREDITS } from '../../credits'

export function CreditsDialog({ onClose }: { onClose(): void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal modal--wide" role="dialog" aria-modal="true" aria-labelledby="credits-title">
        <h2 id="credits-title">Credits</h2>
        <p className="panel__hint">Seamless bundles these free-licensed assets. Everything else is original to this app.</p>
        <ul className="credits-list">
          {CREDITS.map((c) => (
            <li key={c.name}>
              <a href={c.url} target="_blank" rel="noreferrer">
                {c.name}
              </a>
              <span>{c.licence}</span>
            </li>
          ))}
        </ul>
        <button className="btn" data-testid="credits-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

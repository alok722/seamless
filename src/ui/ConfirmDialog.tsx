import { useEffect, useId } from 'react'
import './editor/brand.css'

export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  testId,
  onConfirm,
  onCancel,
}: {
  title: string
  message: string
  confirmLabel: string
  testId: string
  onConfirm(): void
  onCancel(): void
}) {
  const id = useId()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" role="alertdialog" aria-modal="true" aria-labelledby={`${id}-title`} aria-describedby={`${id}-msg`}>
        <h2 id={`${id}-title`}>{title}</h2>
        <p id={`${id}-msg`} className="panel__hint">
          {message}
        </p>
        <div className="modal__actions">
          <button className="btn" onClick={onCancel} autoFocus>
            Cancel
          </button>
          <button className="btn btn--destructive" data-testid={testId} onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

import { useEditor } from './editorContext'

const TEXT = { saved: 'Saved', saving: 'Saving…', error: 'Not saved — retrying on next change' } as const

export function SaveIndicator() {
  const status = useEditor((s) => s.saveStatus)
  return (
    <span className={`save save--${status}`} data-testid="save-status" role="status">
      {TEXT[status]}
    </span>
  )
}

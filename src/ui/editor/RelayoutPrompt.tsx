import { LayoutTemplate } from 'lucide-react'
import { useEditor, useEditorContext } from './editorContext'

export function RelayoutPrompt({ photoIds, onClose }: { photoIds: string[]; onClose(): void }) {
  const { store } = useEditorContext()
  const slides = useEditor((s) => s.doc.slides)
  return (
    <div className="relayout" role="status" data-testid="relayout-prompt">
      <LayoutTemplate size={15} strokeWidth={1.75} aria-hidden />
      <button
        className="btn btn--primary"
        data-testid="relayout-go"
        onClick={() => {
          store.getState().relayout(photoIds)
          onClose()
        }}
      >
        Re-layout for {slides} slide{slides === 1 ? '' : 's'}
      </button>
      <button className="btn" data-testid="relayout-keep" onClick={onClose}>
        Keep my layout
      </button>
    </div>
  )
}

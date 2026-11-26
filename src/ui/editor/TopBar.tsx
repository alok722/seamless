import { ChevronLeft, Download, Redo2, Smartphone, Undo2, ZoomIn, ZoomOut } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'wouter'
import { contentBounds, useEditor, useEditorContext, useViewport } from './editorContext'
import { BrandMark } from '../BrandMark'
import { ThemeToggle } from '../ThemeToggle'
import { useTitle } from '../useTitle'
import { SaveIndicator } from './SaveIndicator'
import './brand.css'

function NameField() {
  const { store } = useEditorContext()
  const name = useEditor((s) => s.doc.name)
  useTitle(name, { robots: 'noindex, nofollow' })
  const [draft, setDraft] = useState<string | null>(null)
  return (
    <input
      className="topbar__name"
      data-testid="topbar-name"
      value={draft ?? name}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => {
        if (draft !== null) store.getState().rename(draft)
        setDraft(null)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur()
        if (e.key === 'Escape') {
          setDraft(null)
          requestAnimationFrame(() => (e.target as HTMLInputElement).blur())
        }
      }}
      aria-label="Project name"
    />
  )
}

export function TopBar({ onExport, onPreview, inert }: { onExport(): void; onPreview(): void; inert?: boolean }) {
  const { store, viewport } = useEditorContext()
  const canUndo = useEditor((s) => s.canUndo)
  const canRedo = useEditor((s) => s.canRedo)
  const scale = useViewport((s) => s.scale)
  return (
    <header className="topbar" inert={inert}>
      <Link href="/" className="btn btn--ghost topbar__home" aria-label="Back to projects" title="All projects">
        <ChevronLeft size={16} strokeWidth={1.75} />
        <BrandMark size={22} />
        <span className="topbar__brand">Seamless</span>
      </Link>
      <NameField />
      <div className="topbar__group">
        <button className="btn btn--icon" data-testid="undo" aria-label="Undo" disabled={!canUndo} onClick={() => store.getState().undo()} title="Undo (⌘Z)">
          <Undo2 size={16} strokeWidth={1.75} />
        </button>
        <button className="btn btn--icon" data-testid="redo" aria-label="Redo" disabled={!canRedo} onClick={() => store.getState().redo()} title="Redo (⇧⌘Z)">
          <Redo2 size={16} strokeWidth={1.75} />
        </button>
      </div>
      <div className="topbar__group">
        <button className="btn btn--icon" data-testid="zoom-out" aria-label="Zoom out" onClick={() => viewport.getState().zoomCenter(0.8)} title="Zoom out (⌘−)">
          <ZoomOut size={16} strokeWidth={1.75} />
        </button>
        <button
          className="btn topbar__zoom"
          data-testid="zoom-fit" aria-label="Zoom to fit"
          onClick={() => viewport.getState().fit(contentBounds(store.getState().doc))}
          title="Fit (⌘0)"
        >
          {Math.round(scale * 100)}%
        </button>
        <button className="btn btn--icon" data-testid="zoom-in" aria-label="Zoom in" onClick={() => viewport.getState().zoomCenter(1.25)} title="Zoom in (⌘=)">
          <ZoomIn size={16} strokeWidth={1.75} />
        </button>
      </div>
      <div className="topbar__spacer" />
      <SaveIndicator />
      <ThemeToggle />
      <button className="btn pop-btn pop-btn--yellow" data-testid="preview-open" onClick={onPreview} title="Preview on a phone">
        <Smartphone size={16} strokeWidth={1.75} /> Preview
      </button>
      <button className="btn btn--primary pop-btn" data-testid="export-open" onClick={onExport}>
        <Download size={16} strokeWidth={1.75} /> Export ZIP
      </button>
    </header>
  )
}

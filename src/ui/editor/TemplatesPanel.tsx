import { Shuffle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { FORMATS } from '../../model/formats'
import { createProject } from '../../model/project'
import type { PhotoItem, ProjectDoc } from '../../model/types'
import { assetsOf, backgroundCanvas, sizeOf, type ImageSource } from '../../render/assets'
import { templatePhotos } from '../../templates/apply'
import { FAMILIES, listTemplates, templateById } from '../../templates/catalog'
import type { SlotRect, Style } from '../../templates/types'
import { TemplateThumb } from '../templates/TemplateThumb'
import { ThemeChips } from '../templates/ThemeChips'
import { matchesLook, type Look } from '../templates/themeFilter'
import { useEditor, useEditorContext } from './editorContext'

const THUMB_WIDTH = 260
const THUMB_SOURCE = 400
const SETTLE_MS = 250

function shuffled<T>(list: T[]): T[] {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function reshuffled(list: string[]): string[] {
  for (let tries = 0; tries < 10; tries++) {
    const next = shuffled(list)
    if (next.some((id, i) => id !== list[i])) return next
  }
  return [...list.slice(1), list[0]]
}

const shrunk = new WeakMap<ImageBitmap, HTMLCanvasElement>()

function shrink(images: Map<string, ImageBitmap>): Map<string, ImageSource> {
  const out = new Map<string, ImageSource>()
  for (const [id, img] of images) {
    let c = shrunk.get(img)
    if (!c) {
      const { width, height } = sizeOf(img)
      const k = Math.min(1, THUMB_SOURCE / Math.max(width, height))
      c = document.createElement('canvas')
      c.width = Math.max(1, Math.round(width * k))
      c.height = Math.max(1, Math.round(height * k))
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      shrunk.set(img, c)
    }
    out.set(id, c)
  }
  return out
}

function useSettled<T>(value: T, ms: number): T {
  const [settled, setSettled] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setSettled(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return settled
}

const rectKey = (rects: Pick<SlotRect, 'x' | 'y' | 'width' | 'height'>[]) =>
  rects
    .map((r) => [r.x, r.y, r.width, r.height].map(Math.round).join(','))
    .sort()
    .join(';')

const framesKey = (doc: ProjectDoc) => rectKey(doc.items.filter((i): i is PhotoItem => i.kind === 'photo' && i.origin === 'template'))

export function TemplatesPanel() {
  const { store, photos, images, hiddenPhotoIds } = useEditorContext()
  const visibleIds = useMemo(() => photos.filter((p) => !hiddenPhotoIds.has(p.id)).map((p) => p.id), [photos, hiddenPhotoIds])
  const { slides, format, templateId } = useEditor(
    useShallow((s) => ({ slides: s.doc.slides, format: s.doc.format, templateId: s.doc.templateRef?.templateId ?? null })),
  )
  const backgroundKey = useEditor((s) => JSON.stringify([s.doc.background, s.doc.templateRef?.background ?? null]))
  const liveIds = useEditor(useShallow((s) => templatePhotos(s.doc, visibleIds).ids))
  const count = useEditor((s) => templatePhotos(s.doc, visibleIds).count)
  const current = useEditor((s) => framesKey(s.doc))
  const ids = useSettled(liveIds, SETTLE_MS)
  const [filter, setFilter] = useState<Style | 'all'>('all')
  const [look, setLook] = useState<Look>('all')

  const preview = useMemo(() => {
    const [background, templateBackground] = JSON.parse(backgroundKey)
    const base = createProject({ format, slides })
    return { ...base, background, templateRef: { templateId: '', background: templateBackground } }
  }, [format, slides, backgroundKey])
  const small = useMemo(() => shrink(images), [images])
  const assets = useMemo(() => assetsOf(small, backgroundCanvas(preview, small)), [small, preview])
  const options = useMemo(() => listTemplates(count, slides, format), [count, slides, format])
  const shown = options.filter((o) => (filter === 'all' || o.family === filter) && matchesLook(o, look))
  const currentOption = templateId ? templateById(templateId, count, slides, format) : null

  const shuffle = () => {
    if (currentOption) store.getState().applyTemplate(currentOption, reshuffled(liveIds))
  }

  return (
    <aside className="panel panel--wide" data-testid="templates-panel">
      <div className="panel__head">
        <h2>Templates</h2>
        <button className="btn" data-testid="tpl-shuffle" disabled={!currentOption || liveIds.length < 2} onClick={shuffle} title="Reshuffle photos">
          <Shuffle size={15} strokeWidth={1.75} /> Shuffle
        </button>
      </div>
      <p className="panel__hint">
        {liveIds.length} photo{liveIds.length === 1 ? '' : 's'} · {slides} slide{slides === 1 ? '' : 's'} · {FORMATS[format].label}
      </p>
      <div className="chips" role="group" aria-label="Filter templates">
        {(['all', ...FAMILIES.map((f) => f.id)] as const).map((key) => (
          <button key={key} className="chip" data-testid={`tpl-filter-${key}`} aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {key === 'all' ? 'All' : FAMILIES.find((f) => f.id === key)!.name}
          </button>
        ))}
      </div>
      <ThemeChips value={look} onChange={setLook} testPrefix="tpl-theme" />
      <div className="tpl-list">
        {shown.map((o) => (
          <button
            key={o.id}
            className="tpl"
            data-testid={`tpl-${o.id}`}
            aria-pressed={rectKey(o.layout.slots) === current}
            aria-label={o.name}
            title={o.name}
            onClick={() => store.getState().applyTemplate(o, liveIds)}
          >
            <TemplateThumb option={o} doc={preview} photoIds={ids} assets={assets} width={THUMB_WIDTH} />
          </button>
        ))}
      </div>
    </aside>
  )
}

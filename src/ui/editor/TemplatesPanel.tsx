import { useLiveQuery } from 'dexie-react-hooks'
import { BookmarkPlus, Shuffle, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { FORMATS } from '../../model/formats'
import { createProject } from '../../model/project'
import type { PhotoItem, ProjectDoc } from '../../model/types'
import { assetsOf, backgroundCanvas, sizeOf, type ImageSource } from '../../render/assets'
import { templatePhotos } from '../../templates/apply'
import { familyName, listDesigned, listTemplates, templateById, userTemplateOptions } from '../../templates/catalog'
import type { SlotRect, TemplateOption } from '../../templates/types'
import { deleteUserTemplate, listUserTemplates, saveUserTemplate } from '../../templates/user'
import { IdeaGallery } from '../templates/IdeaGallery'
import { TagChips } from '../templates/TagChips'
import { TEMPLATE_KINDS } from '../templates/templateKind'
import { TemplateTabs } from '../templates/TemplateTabs'
import { TemplateThumb } from '../templates/TemplateThumb'
import { ThemeChips } from '../templates/ThemeChips'
import { activeFamily, familyChips, isShown, type Look } from '../templates/themeFilter'
import { useStoredChoice } from '../templates/useStoredChoice'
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
  const { store, photos, images, hiddenPhotoIds, backgroundImage } = useEditorContext()
  const visibleIds = useMemo(() => photos.filter((p) => !hiddenPhotoIds.has(p.id)).map((p) => p.id), [photos, hiddenPhotoIds])
  const { slides, format, templateId } = useEditor(
    useShallow((s) => ({ slides: s.doc.slides, format: s.doc.format, templateId: s.doc.templateRef?.templateId ?? null })),
  )
  const backgroundKey = useEditor((s) => JSON.stringify([s.doc.background, s.doc.templateRef?.background ?? null]))
  const liveIds = useEditor(useShallow((s) => templatePhotos(s.doc, visibleIds).ids))
  const count = useEditor((s) => templatePhotos(s.doc, visibleIds).count)
  const current = useEditor((s) => framesKey(s.doc))
  const ids = useSettled(liveIds, SETTLE_MS)
  const [filter, setFilter] = useState<TemplateOption['family'] | 'all'>('all')
  const [look, setLook] = useState<Look>('all')
  const [tag, setTag] = useState<string | null>(null)
  const [naming, setNaming] = useState<string | null>(null)
  const [kind, setKind] = useStoredChoice('seamless.templateKind', TEMPLATE_KINDS, 'design')
  const saved = useLiveQuery(listUserTemplates)
  const mine = useMemo(() => userTemplateOptions(saved ?? [], slides, format), [saved, slides, format])

  const preview = useMemo(() => {
    const [background, templateBackground] = JSON.parse(backgroundKey)
    const base = createProject({ format, slides })
    return { ...base, background, templateRef: { templateId: '', background: templateBackground } }
  }, [format, slides, backgroundKey])
  const small = useMemo(() => shrink(images), [images])
  const assets = useMemo(() => assetsOf(small, backgroundCanvas(preview, small, Infinity, backgroundImage)), [small, preview, backgroundImage])
  const options = useMemo(() => listTemplates(count, slides, format), [count, slides, format])
  const designed = useMemo(() => listDesigned(count, slides, format), [count, slides, format])
  const families = familyChips(options)
  const active = activeFamily(filter, families)
  const shown = [...mine, ...designed, ...options].filter((o) => isShown(o, { family: active, look, tag, count }))
  const currentOption = templateId ? (templateById(templateId, count, slides, format) ?? mine.find((o) => o.id === templateId) ?? null) : null

  const shuffle = () => {
    if (currentOption) store.getState().applyTemplate(currentOption, reshuffled(liveIds))
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (naming === null) return
    await saveUserTemplate(store.getState().doc, naming)
    setNaming(null)
    setKind('classic')
    setFilter('mine')
  }

  const thumb = (o: TemplateOption) => (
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
  )

  return (
    <aside className="panel panel--wide" data-testid="templates-panel">
      <div className="panel__head">
        <h2>Templates</h2>
        <div className="panel__actions">
          <button className="btn btn--icon" data-testid="tpl-save-open" aria-label="Save as template…" title="Save as template…" onClick={() => setNaming(store.getState().doc.name)}>
            <BookmarkPlus size={15} strokeWidth={1.75} />
          </button>
          <button className="btn" data-testid="tpl-shuffle" disabled={!currentOption || liveIds.length < 2} onClick={shuffle} title="Reshuffle photos">
            <Shuffle size={15} strokeWidth={1.75} /> Shuffle
          </button>
        </div>
      </div>
      {naming !== null && (
        <form className="tpl-save" onSubmit={(e) => void save(e)}>
          <input
            data-testid="tpl-save-name"
            aria-label="Template name"
            value={naming}
            autoFocus
            onChange={(e) => setNaming(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && setNaming(null)}
          />
          <button className="btn btn--primary" data-testid="tpl-save-go" type="submit">
            Save
          </button>
          <button className="btn" type="button" onClick={() => setNaming(null)}>
            Cancel
          </button>
        </form>
      )}
      <TemplateTabs value={kind} onChange={setKind} testPrefix="tpl" />
      {kind === 'design' ? (
        <>
          <p className="panel__hint">
            Each design sets its own slides and text. Your {liveIds.length} photo{liveIds.length === 1 ? '' : 's'} fill its frames in order.
          </p>
          <IdeaGallery format={format} activeId={templateId} onPick={(o) => store.getState().applyTemplate(o, liveIds)} testPrefix="idea" />
        </>
      ) : (
        <>
          <p className="panel__hint">
            {liveIds.length} photo{liveIds.length === 1 ? '' : 's'} · {slides} slide{slides === 1 ? '' : 's'} · {FORMATS[format].label}
          </p>
          <div className="chips" role="group" aria-label="Filter templates">
            {(['all', 'mine', 'designed', ...families] as const).map((key) => (
              <button key={key} className="chip" data-testid={`tpl-filter-${key}`} aria-pressed={active === key} onClick={() => setFilter(key)}>
                {familyName(key)}
              </button>
            ))}
          </div>
          {active === 'designed' ? (
            <TagChips value={tag} onChange={setTag} testPrefix="tpl-tag" />
          ) : (
            active !== 'mine' && <ThemeChips value={look} onChange={setLook} testPrefix="tpl-theme" />
          )}
          {active === 'mine' && shown.length === 0 && (
            <p className="panel__hint">
              No saved templates for {slides} slide{slides === 1 ? '' : 's'} in {FORMATS[format].label}. Use Save as template to keep this layout.
            </p>
          )}
          <div className="tpl-list">
            {shown.map((o) =>
              o.family === 'mine' ? (
                <div key={o.id} className="tpl-mine">
                  {thumb(o)}
                  <button className="my-sticker__delete" data-testid={`tpl-delete-${o.id}`} aria-label={`Delete ${o.name}`} title="Delete template" onClick={() => void deleteUserTemplate(o.id)}>
                    <X size={12} strokeWidth={2} />
                  </button>
                </div>
              ) : (
                thumb(o)
              ),
            )}
          </div>
        </>
      )}
    </aside>
  )
}

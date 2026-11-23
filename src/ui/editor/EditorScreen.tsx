import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useSearch } from 'wouter'
import { importFiles, PHOTO_ACCEPT } from '../../import/importPhotos'
import type { PhotoRecord, ProjectDoc } from '../../model/types'
import { usedPhotoIds } from '../../model/project'
import { canvasSize } from '../../model/formats'
import { assetsOf, backgroundCanvas, stickerKey } from '../../render/assets'
import { renderStrip } from '../../render/renderSlide'
import { attachAutosave } from '../../storage/autosave'
import { addPhotos, deletePhoto, getPhotos, setPhotoHidden } from '../../storage/photosRepo'
import { clearJournal, newerOf, readJournal, writeJournal } from '../../storage/journal'
import { getProject, saveExistingProject, saveThumb } from '../../storage/projectsRepo'
import { createEditorStore } from '../../store/editorStore'
import { withImportProgress } from '../importProgress'
import { notifyFailures, useNotices } from '../notices'
import { ImportPill } from './ImportPill'
import { BackgroundPanel } from './BackgroundPanel'
import { CanvasView } from './CanvasView'
import { EditorContext, type EditorContextValue } from './editorContext'
import { ExportDialog } from './ExportDialog'
import { ExportDone } from './ExportDone'
import { LeftRail, type PanelKey } from './LeftRail'
import { PhotosPanel } from './PhotosPanel'
import { PreviewDialog } from './PreviewDialog'
import { PropertiesPanel } from './PropertiesPanel'
import { TemplatesPanel } from './TemplatesPanel'
import { TextPanel } from './TextPanel'
import { ElementsPanel } from './ElementsPanel'
import { LayersPanel } from './LayersPanel'
import { ensureFonts } from '../../text/fonts'
import { registerUserFonts } from '../../text/userFonts'
import { measureTextHeight } from '../../text/layout'
import { SlideControls } from './SlideControls'
import { TopBar } from './TopBar'
import { usePhotoImages } from './usePhotoImages'
import { useStickerImages } from './useStickerImages'
import { useBackgroundImage } from './useBackgroundImage'
import { useShortcuts } from './useShortcuts'
import { createViewportStore } from './viewportStore'

const PANELS: PanelKey[] = ['templates', 'photos', 'text', 'elements', 'background', 'layers']
const THUMB_HEIGHT = 160

async function thumbnail(doc: ProjectDoc, images: Map<string, ImageBitmap>, stickers: Map<string, HTMLCanvasElement>, background: ImageBitmap | null): Promise<Blob | null> {
  try {
    await ensureFonts(doc)
    const { width, height } = canvasSize(doc)
    const edge = Math.ceil((THUMB_HEIGHT * Math.max(width, height)) / height)
    const canvas = renderStrip(doc, assetsOf(images, backgroundCanvas(doc, images, edge, background), stickers), THUMB_HEIGHT)
    return await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8))
  } catch {
    return null
  }
}

function EditorLoaded({ initialDoc, initialPhotos }: { initialDoc: ProjectDoc; initialPhotos: PhotoRecord[] }) {
  const [store] = useState(() => createEditorStore(initialDoc, { measureText: measureTextHeight }))
  const [viewport] = useState(createViewportStore)
  const [photos, setPhotos] = useState(initialPhotos)
  const search = useSearch()
  const [location, navigate] = useLocation()
  const [panel, setPanel] = useState<PanelKey | null>(() => {
    const asked = new URLSearchParams(search).get('panel') as PanelKey | null
    return asked && PANELS.includes(asked) ? asked : 'photos'
  })

  useEffect(() => {
    if (search) navigate(location, { replace: true })
  }, [search, location, navigate])
  const [hidden, setHidden] = useState<Set<string>>(() => new Set(initialPhotos.filter((p) => p.hidden).map((p) => p.id)))
  const hiddenRef = useRef(new Set(hidden))
  const [exporting, setExporting] = useState(false)
  const [previewing, setPreviewing] = useState(false)
  const [exported, setExported] = useState(0)
  const hideExported = useCallback(() => setExported(0), [])
  const modal = exporting || previewing
  const images = usePhotoImages(photos)
  const stickers = useStickerImages(store)
  const stickersRef = useRef(stickers)
  const backgroundImage = useBackgroundImage(store)
  const backgroundRef = useRef(backgroundImage)
  const imagesRef = useRef(images)
  const thumbDone = useRef(false)

  useEffect(() => {
    imagesRef.current = images
    stickersRef.current = stickers
    backgroundRef.current = backgroundImage
  }, [images, stickers, backgroundImage])

  useEffect(() => {
    const autosave = attachAutosave(store, {
      save: async (doc) => {
        if (!(await saveExistingProject(doc))) throw new Error('Project no longer exists')
        clearJournal(doc.id, doc.modifiedAt)
        const blob = await thumbnail(doc, imagesRef.current, stickersRef.current, backgroundRef.current)
        if (blob) await saveThumb(doc.id, blob)
      },
      journal: writeJournal,
    })
    const hiddenIds = hiddenRef.current
    const unhide = store.subscribe((s, prev) => {
      if (s.doc === prev.doc || hiddenIds.size === 0) return
      const used = usedPhotoIds(s.doc)
      const back = [...hiddenIds].filter((id) => used.has(id))
      if (!back.length) return
      for (const id of back) {
        hiddenIds.delete(id)
        void setPhotoHidden(id, false)
      }
      setHidden(new Set(hiddenIds))
    })
    return () => {
      unhide()
      store.getState().endGesture()
      autosave.detach()
      const used = usedPhotoIds(store.getState().doc)
      for (const id of hiddenIds) if (!used.has(id)) void deletePhoto(id)
    }
  }, [store])

  useEffect(() => {
    if (thumbDone.current) return
    const needed = usedPhotoIds(store.getState().doc)
    if ([...needed].some((id) => !images.has(id))) return
    const doc = store.getState().doc
    if (doc.items.some((i) => i.kind === 'sticker' && !stickers.has(stickerKey(i.ref)))) return
    if (doc.background.kind === 'image' && !backgroundImage) return
    thumbDone.current = true
    void thumbnail(doc, images, stickers, backgroundImage).then((blob) => blob && saveThumb(doc.id, blob))
  }, [images, stickers, backgroundImage, store])

  useEffect(() => {
    if (!import.meta.env.DEV) return
    const w = window as unknown as Record<string, unknown>
    w.__editor = store
    const publish = () => {
      const { x, y, scale } = viewport.getState()
      w.__editorViewport = { x, y, scale }
    }
    publish()
    const unsub = viewport.subscribe(publish)
    return () => {
      unsub()
      delete w.__editor
      delete w.__editorViewport
    }
  }, [store, viewport])

  useShortcuts(store, viewport, !modal)

  const pickInput = useRef<HTMLInputElement>(null)
  const pickTarget = useRef<string | null>(null)

  const ctx: EditorContextValue = useMemo(
    () => ({
      store,
      viewport,
      photos,
      images,
      stickers,
      backgroundImage,
      addFiles: async (files) => {
        const { photos: added, failed } = await withImportProgress(files.length, (onProgress) =>
          importFiles(files, store.getState().doc.id, onProgress),
        )
        notifyFailures(failed)
        if (!added.length) return added
        try {
          await addPhotos(added)
        } catch (err) {
          useNotices.getState().push(`Could not save photos: ${err instanceof Error ? err.message : String(err)}`)
          return []
        }
        setPhotos((prev) => [...prev, ...added])
        return added
      },
      hiddenPhotoIds: hidden,
      removePhoto: async (id) => {
        if (usedPhotoIds(store.getState().doc).has(id)) return
        hiddenRef.current.add(id)
        setHidden(new Set(hiddenRef.current))
        try {
          await setPhotoHidden(id, true)
        } catch (err) {
          useNotices.getState().push(`Could not remove photo: ${err instanceof Error ? err.message : String(err)}`)
        }
      },
      pickPhotoFor: (itemId) => {
        pickTarget.current = itemId
        pickInput.current?.click()
      },
    }),
    [store, viewport, photos, images, stickers, backgroundImage, hidden],
  )

  return (
    <EditorContext.Provider value={ctx}>
      <div className="editor">
        <TopBar onExport={() => setExporting(true)} onPreview={() => void ensureFonts(store.getState().doc).then(() => setPreviewing(true))} inert={modal} />
        <div className="editor__body" inert={modal}>
          <LeftRail open={panel} onToggle={(k) => setPanel((p) => (p === k ? null : k))} />
          {panel === 'templates' && <TemplatesPanel />}
          {panel === 'photos' && <PhotosPanel />}
          {panel === 'text' && <TextPanel />}
          {panel === 'elements' && <ElementsPanel />}
          {panel === 'background' && <BackgroundPanel />}
          {panel === 'layers' && <LayersPanel />}
          <main className="editor__center">
            <CanvasView />
            <SlideControls />
          </main>
          <PropertiesPanel />
        </div>
        <ImportPill />
        <input
          ref={pickInput}
          type="file"
          accept={PHOTO_ACCEPT}
          hidden
          data-testid="pick-photo-input"
          onChange={async (e) => {
            const files = [...(e.target.files ?? [])].slice(0, 1)
            e.target.value = ''
            const target = pickTarget.current
            pickTarget.current = null
            if (!files.length || !target) return
            const [added] = await ctx.addFiles(files)
            if (added) store.getState().setPhoto(target, added.id)
          }}
        />
        {exporting && <ExportDialog onClose={() => setExporting(false)} onExported={() => setExported((n) => n + 1)} />}
        <div role="status">{exported > 0 && <ExportDone key={exported} onDone={hideExported} />}</div>
        {previewing && <PreviewDialog onClose={() => setPreviewing(false)} />}
      </div>
    </EditorContext.Provider>
  )
}

type LoadState = { doc: ProjectDoc; photos: PhotoRecord[] } | null | undefined | Error | 'locked'

async function loadProject(id: string) {
  const [stored, photos] = await Promise.all([getProject(id), getPhotos(id), registerUserFonts().catch(() => undefined)])
  const doc = stored && newerOf(stored, readJournal(id))
  if (doc && doc !== stored && (await saveExistingProject(doc))) clearJournal(id, doc.modifiedAt)
  return doc ? { doc, photos } : null
}

export function EditorScreen({ id }: { id: string }) {
  const [loaded, setLoaded] = useState<LoadState>(undefined)

  useEffect(() => {
    let alive = true
    let release = () => {}
    const held = new Promise<void>((resolve) => (release = resolve))
    const fail = (err: unknown) => {
      if (!alive) return
      const name = err instanceof DOMException ? err.name : ''
      setLoaded(name === 'TimeoutError' || name === 'AbortError' ? 'locked' : err instanceof Error ? err : new Error(String(err)))
    }
    const open = async () => {
      const result = await loadProject(id)
      if (alive) setLoaded(result)
    }
    if (navigator.locks)
      navigator.locks
        .request(`seamless:project:${id}`, { signal: AbortSignal.timeout(1500) }, async () => {
          if (!alive) return
          await open()
          await held
        })
        .catch(fail)
    else open().catch(fail)
    return () => {
      alive = false
      release()
    }
  }, [id])

  if (loaded === undefined) return null
  if (loaded === 'locked')
    return (
      <p className="home__empty">
        This project is open in another window. Close it there, then reload. <Link href="/">Back to projects</Link>
      </p>
    )
  if (loaded instanceof Error)
    return (
      <p className="home__empty">
        Could not open this project: {loaded.message}. <Link href="/">Back to projects</Link>
      </p>
    )
  if (loaded === null)
    return (
      <p className="home__empty">
        Project not found. <Link href="/">Back to projects</Link>
      </p>
    )
  return <EditorLoaded initialDoc={loaded.doc} initialPhotos={loaded.photos} />
}

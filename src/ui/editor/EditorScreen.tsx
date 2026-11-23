import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'wouter'
import { importFiles } from '../../import/importPhotos'
import type { PhotoRecord, ProjectDoc } from '../../model/types'
import { renderStrip } from '../../render/renderSlide'
import { attachAutosave } from '../../storage/autosave'
import { addPhotos, deletePhoto, getPhotos } from '../../storage/photosRepo'
import { clearJournal, newerOf, readJournal, writeJournal } from '../../storage/journal'
import { getProject, saveExistingProject, saveThumb } from '../../storage/projectsRepo'
import { createEditorStore } from '../../store/editorStore'
import { notifyFailures } from '../notices'
import { CanvasView } from './CanvasView'
import { EditorContext, type EditorContextValue } from './editorContext'
import { ExportDialog } from './ExportDialog'
import { LeftRail, type PanelKey } from './LeftRail'
import { PhotosPanel } from './PhotosPanel'
import { PropertiesPanel } from './PropertiesPanel'
import { SlideControls } from './SlideControls'
import { TopBar } from './TopBar'
import { usePhotoImages } from './usePhotoImages'
import { useShortcuts } from './useShortcuts'
import { createViewportStore } from './viewportStore'

function thumbnail(doc: ProjectDoc, images: Map<string, ImageBitmap>): Promise<Blob | null> {
  try {
    const canvas = renderStrip(doc, images, 160)
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8))
  } catch {
    return Promise.resolve(null)
  }
}

function EditorLoaded({ initialDoc, initialPhotos }: { initialDoc: ProjectDoc; initialPhotos: PhotoRecord[] }) {
  const [store] = useState(() => createEditorStore(initialDoc))
  const [viewport] = useState(createViewportStore)
  const [photos, setPhotos] = useState(initialPhotos)
  const [panel, setPanel] = useState<PanelKey | null>('photos')
  const [exporting, setExporting] = useState(false)
  const images = usePhotoImages(photos)
  const imagesRef = useRef(images)
  const thumbDone = useRef(false)

  useEffect(() => {
    imagesRef.current = images
  }, [images])

  useEffect(() => {
    const autosave = attachAutosave(store, {
      save: async (doc) => {
        if (!(await saveExistingProject(doc))) throw new Error('Project no longer exists')
        clearJournal(doc.id, doc.modifiedAt)
        const blob = await thumbnail(doc, imagesRef.current)
        if (blob) await saveThumb(doc.id, blob)
      },
      journal: writeJournal,
    })
    return () => {
      store.getState().endGesture()
      autosave.detach()
    }
  }, [store])

  useEffect(() => {
    if (thumbDone.current) return
    const needed = new Set(store.getState().doc.items.flatMap((i) => (i.photoId ? [i.photoId] : [])))
    if ([...needed].some((id) => !images.has(id))) return
    thumbDone.current = true
    const doc = store.getState().doc
    void thumbnail(doc, images).then((blob) => blob && saveThumb(doc.id, blob))
  }, [images, store])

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

  useShortcuts(store, viewport, !exporting)

  const ctx: EditorContextValue = useMemo(
    () => ({
      store,
      viewport,
      photos,
      images,
      addFiles: async (files) => {
        const { photos: added, failed } = await importFiles(files, store.getState().doc.id)
        notifyFailures(failed)
        if (added.length) {
          await addPhotos(added)
          setPhotos((prev) => [...prev, ...added])
        }
        return added
      },
      removePhoto: async (id) => {
        if (store.getState().doc.items.some((i) => i.photoId === id)) return
        await deletePhoto(id)
        setPhotos((prev) => prev.filter((p) => p.id !== id))
      },
    }),
    [store, viewport, photos, images],
  )

  return (
    <EditorContext.Provider value={ctx}>
      <div className="editor">
        <TopBar onExport={() => setExporting(true)} inert={exporting} />
        <div className="editor__body" inert={exporting}>
          <LeftRail open={panel} onToggle={(k) => setPanel((p) => (p === k ? null : k))} />
          {panel === 'photos' && <PhotosPanel />}
          <main className="editor__center">
            <CanvasView />
            <SlideControls />
          </main>
          <PropertiesPanel />
        </div>
        {exporting && <ExportDialog onClose={() => setExporting(false)} />}
      </div>
    </EditorContext.Provider>
  )
}

export function EditorScreen({ id }: { id: string }) {
  const [loaded, setLoaded] = useState<{ doc: ProjectDoc; photos: PhotoRecord[] } | null | undefined | Error>(undefined)

  useEffect(() => {
    let alive = true
    void Promise.all([getProject(id), getPhotos(id)]).then(async ([stored, photos]) => {
      const doc = stored && newerOf(stored, readJournal(id))
      if (doc && doc !== stored && (await saveExistingProject(doc))) clearJournal(id, doc.modifiedAt)
      if (alive) setLoaded(doc ? { doc, photos } : null)
    }).catch((err: unknown) => {
      if (alive) setLoaded(err instanceof Error ? err : new Error(String(err)))
    })
    return () => {
      alive = false
    }
  }, [id])

  if (loaded === undefined) return null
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

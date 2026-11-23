import { useLiveQuery } from 'dexie-react-hooks'
import { GalleryHorizontal } from 'lucide-react'
import { useRef, useState } from 'react'
import { useLocation } from 'wouter'
import { createProject } from '../../model/project'
import { useNotices } from '../notices'
import { usePersistence } from '../persistence'
import { listProjects, saveProject } from '../../storage/projectsRepo'
import { ThemeToggle } from '../ThemeToggle'
import { EmptyTiles } from './EmptyTiles'
import { HeroDrop } from './HeroDrop'
import { ProjectCard } from './ProjectCard'
import { createProjectFromFiles } from './createFromPhotos'

export function HomeScreen() {
  const projects = useLiveQuery(listProjects)
  const [, navigate] = useLocation()
  const [busy, setBusy] = useState(false)
  const [dragging, setDragging] = useState(false)
  const depth = useRef(0)
  const persisted = usePersistence((s) => s.persisted)

  const startWithFiles = async (files: File[]) => {
    setBusy(true)
    try {
      const id = await createProjectFromFiles(files)
      if (id) navigate(`/p/${id}`)
    } catch (err) {
      useNotices.getState().push(`Could not create project: ${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setBusy(false)
    }
  }

  const startBlank = async () => {
    const doc = createProject()
    try {
      await saveProject(doc)
      navigate(`/p/${doc.id}`)
    } catch (err) {
      useNotices.getState().push(`Could not create project: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  return (
    <div
      className="home"
      data-testid="home"
      onDragEnter={() => {
        depth.current++
        if (!busy) setDragging(true)
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={() => {
        depth.current = Math.max(0, depth.current - 1)
        if (depth.current === 0) setDragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        depth.current = 0
        setDragging(false)
        const files = [...e.dataTransfer.files]
        if (files.length && !busy) void startWithFiles(files)
      }}
    >
      <header className="home__bar">
        <div className="home__brand">
          <span className="home__mark">
            <GalleryHorizontal size={18} strokeWidth={1.75} />
          </span>
          Seamless
        </div>
        <ThemeToggle />
      </header>
      <section className="home__hero">
        <HeroDrop busy={busy} dragging={dragging} onFiles={(f) => void startWithFiles(f)} onBlank={() => void startBlank()} />
        {persisted === false && (
          <p className="home__hint" data-testid="install-hint">
            Install the app (⊕ in Chrome's address bar) so your projects are protected from browser cleanup.
          </p>
        )}
      </section>
      {projects && (
        <section className="home__section">
          {projects.length === 0 ? (
            <>
              <h2 className="home__title">Seamless carousels in three steps</h2>
              <p className="home__lead">Photo dumps that swipe like one continuous panorama. Everything stays on this Mac.</p>
              <EmptyTiles />
            </>
          ) : (
            <>
              <h2 className="home__title">Your projects</h2>
              <div className="home__grid">
                {projects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            </>
          )}
        </section>
      )}
    </div>
  )
}

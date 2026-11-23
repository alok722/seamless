import { useLiveQuery } from 'dexie-react-hooks'
import { useRef, useState } from 'react'
import { useLocation } from 'wouter'
import { createProject } from '../../model/project'
import { useNotices } from '../notices'
import { usePersistence } from '../persistence'
import { listProjects, saveProject } from '../../storage/projectsRepo'
import { NewProjectButtons } from './NewProjectButtons'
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
      className={`home ${dragging ? 'home--drop' : ''}`}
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
      <header className="home__header">
        <h1>Seamless</h1>
        <NewProjectButtons busy={busy} onFiles={(f) => void startWithFiles(f)} onBlank={() => void startBlank()} />
      </header>
      {persisted === false && (
        <p className="home__hint" data-testid="install-hint">
          Install the app (⊕ in Chrome's address bar) so your projects are protected from browser cleanup.
        </p>
      )}
      {projects && projects.length === 0 && <p className="home__empty">No projects yet. Drop photos here to start.</p>}
      <div className="home__grid">
        {projects?.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  )
}

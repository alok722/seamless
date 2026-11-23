import { useLiveQuery } from 'dexie-react-hooks'
import { ArchiveRestore, Search, ShieldCheck, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link, useLocation } from 'wouter'
import { FORMATS } from '../../model/formats'
import { createProject } from '../../model/project'
import type { Format } from '../../model/types'
import { BrandMark } from '../BrandMark'
import { CreditsDialog } from './CreditsDialog'
import { useTitle } from '../useTitle'
import { useImportProgress, withImportProgress } from '../importProgress'
import { useNotices } from '../notices'
import { usePersistence } from '../persistence'
import { BACKUP_ACCEPT, importBackup, InvalidBackupError } from '../../storage/backup'
import { listProjects, saveProject } from '../../storage/projectsRepo'
import { ThemeToggle } from '../ThemeToggle'
import { NewCarousel } from './NewCarousel'
import { ProductSections } from './ProductSections'
import { ProjectCard } from './ProjectCard'
import { createProjectFromFiles } from './createFromPhotos'

const FORMAT_KEY = 'seamless:new-format'

function readFormat(): Format {
  try {
    const v = localStorage.getItem(FORMAT_KEY)
    return v && v in FORMATS ? (v as Format) : 'portrait'
  } catch {
    return 'portrait'
  }
}

function fileCount(e: React.DragEvent) {
  return [...e.dataTransfer.items].filter((i) => i.kind === 'file').length
}

export function HomeScreen() {
  const projects = useLiveQuery(listProjects)
  const [, navigate] = useLocation()
  const busy = useImportProgress((s) => s.active)
  const [dragging, setDragging] = useState(false)
  const [creditsOpen, setCreditsOpen] = useState(false)
  const [dragCount, setDragCount] = useState(0)
  const [format, setFormatState] = useState<Format>(readFormat)
  const [filter, setFilter] = useState('')
  const depth = useRef(0)
  const persisted = usePersistence((s) => s.persisted)
  const backupInput = useRef<HTMLInputElement>(null)
  const [restoring, setRestoring] = useState(false)
  const [backupError, setBackupError] = useState<string | null>(null)
  useTitle(null)

  const setFormat = (f: Format) => {
    setFormatState(f)
    try {
      localStorage.setItem(FORMAT_KEY, f)
    } catch {
      return
    }
  }

  const startWithFiles = async (files: File[]) => {
    try {
      const id = await withImportProgress(files.length, (onProgress) => createProjectFromFiles(files, format, onProgress))
      if (id) navigate(`/p/${id}?panel=templates`)
    } catch (err) {
      useNotices.getState().push(`Could not create project: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  const restore = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBackupError(null)
    setRestoring(true)
    try {
      await importBackup(file)
    } catch (err) {
      setBackupError(err instanceof InvalidBackupError ? err.message : `Could not import backup: ${err instanceof Error ? err.message : String(err)}`)
    } finally {
      setRestoring(false)
    }
  }

  const startBlank = async () => {
    const doc = createProject({ format })
    try {
      await saveProject(doc)
      navigate(`/p/${doc.id}`)
    } catch (err) {
      useNotices.getState().push(`Could not create project: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  const q = filter.trim().toLowerCase()
  const shown = projects?.filter((p) => !q || p.name.toLowerCase().includes(q)) ?? []

  return (
    <div
      className="home"
      data-testid="home"
      onDragEnter={(e) => {
        if (!e.dataTransfer.types.includes('Files')) return
        depth.current++
        if (!busy) {
          setDragging(true)
          setDragCount(fileCount(e))
        }
      }}
      onDragOver={(e) => e.preventDefault()}
      onDragLeave={(e) => {
        if (!e.dataTransfer.types.includes('Files')) return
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
      <header className="topnav">
        <div className="topnav__inner">
          <Link href="/" className="brand" aria-label="Seamless home">
            <BrandMark />
            <span className="brand__name">Seamless</span>
          </Link>
          <nav className="topnav__nav">
            <Link href="/templates" className="topnav__link">
              Templates
            </Link>
            <button className="topnav__link" data-testid="import-backup" data-tip="Open a .seamless backup file as a new project, from this or another device." data-tip-align="end" aria-description="Open a .seamless backup file as a new project, from this or another device." disabled={restoring} onClick={() => backupInput.current?.click()}>
              <ArchiveRestore size={15} strokeWidth={2} aria-hidden="true" /> {restoring ? 'Importing…' : 'Import backup'}
            </button>
            <input ref={backupInput} type="file" accept={BACKUP_ACCEPT} hidden data-testid="import-backup-input" onChange={(e) => void restore(e)} />
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="home__main">
        {backupError && (
          <p className="home__error" role="alert" data-testid="backup-error">
            {backupError}
            <button className="btn btn--ghost btn--icon" aria-label="Dismiss" onClick={() => setBackupError(null)}>
              <X size={14} strokeWidth={2} />
            </button>
          </p>
        )}
        <section className="hero" aria-labelledby="hero-title">
          <h1 className="hero__title" id="hero-title">
            Carousels that swipe like one photo.
          </h1>
          <p className="hero__sub">
            Seamless lays your photo dump across Instagram slides so every swipe continues the picture. Free, private, and it runs right in your browser.
          </p>
        </section>
        <NewCarousel
          format={format}
          onFormat={setFormat}
          dragging={dragging}
          dragCount={dragCount}
          onFiles={(f) => void startWithFiles(f)}
          onBlank={() => void startBlank()}
        />

        {projects && projects.length > 0 && (
          <section className="recent" aria-labelledby="recent-title">
            <div className="recent__head">
              <h2 className="recent__title" id="recent-title">
                Recent <span className="recent__count">{projects.length}</span>
              </h2>
              <label className="search">
                <Search size={15} strokeWidth={2} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Filter projects"
                  aria-label="Filter projects"
                  data-testid="project-filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                />
              </label>
            </div>
            {shown.length ? (
              <div className="recent__grid">
                {shown.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            ) : (
              <p className="recent__empty">No projects match “{filter.trim()}”.</p>
            )}
          </section>
        )}

        <ProductSections />
      </main>

      <footer className="home__foot">
        <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
        {persisted === false ? (
          <span data-testid="install-hint">Install Seamless from Chrome's address bar (⊕) so the browser never clears your projects.</span>
        ) : (
          <span>Projects are stored on this Mac and work offline.</span>
        )}
        <button className="home__foot-link" data-testid="home-credits" onClick={() => setCreditsOpen(true)}>
          Credits
        </button>
      </footer>
      {creditsOpen && <CreditsDialog onClose={() => setCreditsOpen(false)} />}
    </div>
  )
}

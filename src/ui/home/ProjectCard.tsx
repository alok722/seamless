import { useLiveQuery } from 'dexie-react-hooks'
import { Copy, Pencil, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'wouter'
import { FORMATS } from '../../model/formats'
import type { ProjectDoc } from '../../model/types'
import { BlobImage } from '../BlobImage'
import { useNotices } from '../notices'
import { deleteProject, duplicateProject, getThumb, renameProject } from '../../storage/projectsRepo'

function edited(ts: number) {
  return new Date(ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

export function ProjectCard({ project }: { project: ProjectDoc }) {
  const thumb = useLiveQuery(() => getThumb(project.id), [project.id, project.modifiedAt])
  const [renaming, setRenaming] = useState(false)
  const cancelled = useRef(false)

  const rename = async (name: string) => {
    setRenaming(false)
    if (cancelled.current) return
    const trimmed = name.trim()
    if (trimmed && trimmed !== project.name) await renameProject(project.id, trimmed)
  }

  return (
    <div className="card" data-testid="project-card">
      <Link href={`/p/${project.id}`} className="card__thumb">
        {thumb ? <BlobImage blob={thumb} /> : <span className="card__placeholder">{project.slides} slides</span>}
      </Link>
      <div className="card__body">
        {renaming ? (
          <input
            className="card__rename"
            defaultValue={project.name}
            autoFocus
            onFocus={(e) => {
              cancelled.current = false
              e.currentTarget.select()
            }}
            onBlur={(e) => void rename(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
              if (e.key === 'Escape') {
                cancelled.current = true
                setRenaming(false)
              }
            }}
          />
        ) : (
          <Link href={`/p/${project.id}`} className="card__name">
            {project.name}
          </Link>
        )}
        <div className="card__meta">
          {project.slides} × {FORMATS[project.format].label} · {edited(project.modifiedAt)}
        </div>
        <div className="card__actions">
          <button className="btn btn--ghost btn--icon" data-testid="card-rename" aria-label="Rename" title="Rename" onClick={() => setRenaming(true)}>
            <Pencil size={15} strokeWidth={1.75} />
          </button>
          <button
            className="btn btn--ghost btn--icon"
            data-testid="card-duplicate"
            aria-label="Duplicate"
            title="Duplicate"
            onClick={() =>
              duplicateProject(project.id).catch((err: unknown) =>
                useNotices.getState().push(`Could not duplicate project: ${err instanceof Error ? err.message : String(err)}`),
              )
            }
          >
            <Copy size={15} strokeWidth={1.75} />
          </button>
          <button
            className="btn btn--ghost btn--icon btn--danger"
            data-testid="card-delete"
            aria-label="Delete"
            title="Delete"
            onClick={() => {
              if (window.confirm(`Delete "${project.name}"? This cannot be undone.`)) void deleteProject(project.id)
            }}
          >
            <Trash2 size={15} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  )
}

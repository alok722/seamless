import { useLiveQuery } from 'dexie-react-hooks'
import { Archive, Copy, Pencil, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'wouter'
import { downloadBlob } from '../../export/download'
import { FORMATS, SLIDE_WIDTH } from '../../model/formats'
import type { ProjectDoc } from '../../model/types'
import { backupFileName, exportBackup } from '../../storage/backup'
import { BlobImage } from '../BlobImage'
import { useNotices } from '../notices'
import { deleteProject, duplicateProject, getThumb, renameProject } from '../../storage/projectsRepo'
import { editedAgo } from './time'
import { ConfirmDialog } from '../ConfirmDialog'

function StripPreview({ project, thumb }: { project: ProjectDoc; thumb: Blob | undefined }) {
  const ratio = `${project.slides * SLIDE_WIDTH} / ${FORMATS[project.format].height}`
  return (
    <span className="pcard__strip" style={{ aspectRatio: ratio }}>
      {thumb ? <BlobImage blob={thumb} /> : <span className="pcard__blank" />}
      {Array.from({ length: project.slides - 1 }, (_, i) => (
        <span key={i} className="pcard__cut" style={{ left: `${((i + 1) / project.slides) * 100}%` }} />
      ))}
    </span>
  )
}

export function ProjectCard({ project }: { project: ProjectDoc }) {
  const thumb = useLiveQuery(() => getThumb(project.id), [project.id, project.modifiedAt])
  const [renaming, setRenaming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const cancelled = useRef(false)

  const rename = async (name: string) => {
    setRenaming(false)
    if (cancelled.current) return
    const trimmed = name.trim()
    if (trimmed && trimmed !== project.name) await renameProject(project.id, trimmed)
  }

  return (
    <article className="pcard" data-testid="project-card">
      <Link href={`/p/${project.id}`} className="pcard__media" aria-label={`Open ${project.name}`}>
        <StripPreview project={project} thumb={thumb} />
      </Link>
      <div className="pcard__body">
        <div className="pcard__text">
        {renaming ? (
          <input
            className="pcard__rename"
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
          <Link href={`/p/${project.id}`} className="pcard__name">
            {project.name}
          </Link>
        )}
        <div className="pcard__meta">
          {project.slides} slide{project.slides === 1 ? '' : 's'} · {FORMATS[project.format].label} · {editedAgo(project.modifiedAt)}
        </div>
        </div>
        <div className="pcard__actions">
          <button className="btn btn--ghost btn--icon" data-testid="card-rename" aria-label="Rename" title="Rename" onClick={() => setRenaming(true)}>
            <Pencil size={16} strokeWidth={1.75} />
          </button>
          <button
            className="btn btn--ghost btn--icon"
            data-testid="card-backup"
            aria-label="Back up"
            data-tip-align="end-above"
            data-tip="Download this project, photos included, as one .seamless file. Keep it safe or move it to another device."
            aria-description="Download this project, photos included, as one .seamless file. Keep it safe or move it to another device."
            onClick={() =>
              exportBackup(project.id)
                .then((blob) => downloadBlob(blob, backupFileName(project.name)))
                .catch((err: unknown) => useNotices.getState().push(`Could not back up project: ${err instanceof Error ? err.message : String(err)}`))
            }
          >
            <Archive size={16} strokeWidth={1.75} />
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
            <Copy size={16} strokeWidth={1.75} />
          </button>
          <button
            className="btn btn--ghost btn--icon btn--danger"
            data-testid="card-delete"
            aria-label="Delete"
            title="Delete"
            onClick={() => setDeleting(true)}
          >
            <Trash2 size={16} strokeWidth={1.75} />
          </button>
        </div>
      </div>
      {deleting && (
        <ConfirmDialog
          title="Delete project?"
          message={`"${project.name}" and its photos will be removed from this browser. This cannot be undone.`}
          confirmLabel="Delete"
          testId="confirm-delete"
          onCancel={() => setDeleting(false)}
          onConfirm={() => {
            setDeleting(false)
            deleteProject(project.id).catch((err: unknown) => useNotices.getState().push(`Could not delete project: ${err instanceof Error ? err.message : String(err)}`))
          }}
        />
      )}
    </article>
  )
}

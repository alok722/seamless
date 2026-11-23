import { useImportProgress } from '../importProgress'

export function ImportPill() {
  const { active, done, total, name } = useImportProgress()
  if (!active) return null
  const pct = total ? Math.round((done / total) * 100) : 0
  return (
    <div className="import-pill" data-testid="import-progress" role="status" aria-live="polite">
      <span className="import-pill__label">
        Importing {done} of {total}
      </span>
      <span className="import-pill__file">{name}</span>
      <span className="progress progress--inline" role="progressbar" aria-label="Import progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
        <span className="progress__bar" style={{ width: `${pct}%` }} />
      </span>
    </div>
  )
}

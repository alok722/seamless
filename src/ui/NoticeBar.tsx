import { useNotices } from './notices'

export function NoticeBar() {
  const { notices, dismiss } = useNotices()
  if (notices.length === 0) return null
  return (
    <div className="notices">
      {notices.map((n) => (
        <div key={n.id} className="notice" role="status">
          <span>{n.text}</span>
          <button className="btn btn--ghost" onClick={() => dismiss(n.id)} aria-label="Dismiss">
            ×
          </button>
        </div>
      ))}
    </div>
  )
}

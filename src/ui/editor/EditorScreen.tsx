import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'wouter'
import { getProject } from '../../storage/projectsRepo'

export function EditorScreen({ id }: { id: string }) {
  const doc = useLiveQuery(() => getProject(id), [id], null)
  if (doc === null) return null
  if (!doc)
    return (
      <p className="home__empty">
        Project not found. <Link href="/">Back to projects</Link>
      </p>
    )
  return <h1>{doc.name}</h1>
}

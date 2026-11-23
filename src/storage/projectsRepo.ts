import { migrateDoc } from '../model/migrate'
import type { PhotoRecord, ProjectDoc } from '../model/types'
import { db } from './db'

export async function listProjects(): Promise<ProjectDoc[]> {
  return (await db.projects.orderBy('modifiedAt').reverse().toArray()).flatMap((raw) => {
    try {
      return [migrateDoc(raw)]
    } catch {
      return []
    }
  })
}

export async function getProject(id: string): Promise<ProjectDoc | undefined> {
  const raw = await db.projects.get(id)
  return raw && migrateDoc(raw)
}

export async function saveProject(doc: ProjectDoc): Promise<void> {
  await db.projects.put(doc)
}

export async function renameProject(id: string, name: string): Promise<void> {
  await db.projects.update(id, { name, modifiedAt: Date.now() })
}

export async function createProjectWithPhotos(doc: ProjectDoc, photos: PhotoRecord[]): Promise<void> {
  await db.transaction('rw', db.projects, db.photos, async () => {
    await db.photos.bulkPut(photos)
    await db.projects.put(doc)
  })
}

export function saveExistingProject(doc: ProjectDoc): Promise<boolean> {
  return db.transaction('rw', db.projects, async () => {
    if (!(await db.projects.get(doc.id))) return false
    await db.projects.put(doc)
    return true
  })
}

export async function saveThumb(projectId: string, blob: Blob): Promise<void> {
  await db.thumbs.put({ projectId, blob })
}

export async function getThumb(projectId: string): Promise<Blob | undefined> {
  return (await db.thumbs.get(projectId))?.blob
}

export async function deleteProject(id: string): Promise<void> {
  await db.transaction('rw', db.projects, db.photos, db.thumbs, async () => {
    await db.photos.where('projectId').equals(id).delete()
    await db.thumbs.delete(id)
    await db.projects.delete(id)
  })
  localStorage.removeItem(`seamless:journal:${id}`)
}

export async function duplicateProject(id: string): Promise<ProjectDoc> {
  return db.transaction('rw', db.projects, db.photos, db.thumbs, async () => {
    const raw = await db.projects.get(id)
    if (!raw) throw new Error(`Project ${id} not found`)
    const src = migrateDoc(raw)
    const now = Date.now()
    const copyId = crypto.randomUUID()
    const photos = await db.photos.where('projectId').equals(id).toArray()
    const idMap = new Map(photos.map((p) => [p.id, crypto.randomUUID()]))
    await db.photos.bulkPut(photos.map((p) => ({ ...p, id: idMap.get(p.id)!, projectId: copyId })))
    const copy: ProjectDoc = {
      ...src,
      id: copyId,
      name: `${src.name} copy`,
      createdAt: now,
      modifiedAt: now,
      items: src.items.map((it) =>
        it.kind === 'photo'
          ? { ...it, id: crypto.randomUUID(), photoId: it.photoId ? (idMap.get(it.photoId) ?? null) : null }
          : { ...it, id: crypto.randomUUID() },
      ),
      background:
        src.background.kind === 'photo' && idMap.has(src.background.photoId)
          ? { ...src.background, photoId: idMap.get(src.background.photoId)! }
          : src.background.kind === 'photo'
            ? { kind: 'solid', color: '#ffffff' }
            : src.background,
    }
    await db.projects.put(copy)
    const thumb = await db.thumbs.get(id)
    if (thumb) await db.thumbs.put({ projectId: copyId, blob: thumb.blob })
    return copy
  })
}

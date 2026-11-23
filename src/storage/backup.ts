import { unzip, Zip, ZipPassThrough, type Unzipped } from 'fflate'
import { migrateDoc } from '../model/migrate'
import { usedPhotoIds } from '../model/project'
import type { Item, PhotoRecord, ProjectDoc } from '../model/types'
import { listFonts } from './assetsRepo'
import { db, type UserBackgroundRecord, type UserFontRecord, type UserStickerRecord } from './db'
import { getPhotos } from './photosRepo'
import { getProject, getThumb } from './projectsRepo'

export const BACKUP_ACCEPT = '.seamless,.zip,application/zip'

interface BlobRef {
  file: string
  type: string
}

interface PhotoEntry {
  id: string
  name: string
  width: number
  height: number
  importedAt: number
  blob: BlobRef
  preview: BlobRef
  thumb: BlobRef
}

interface StickerEntry {
  id: string
  name: string
  width: number
  height: number
  createdAt: number
  deleted?: boolean
  blob: BlobRef
}

interface BackgroundEntry {
  id: string
  name: string
  width: number
  height: number
  createdAt: number
  deleted?: boolean
  blob: BlobRef
}

interface FontEntry {
  family: string
  fileName: string
  createdAt: number
  blob: BlobRef
}

interface Manifest {
  app: 'seamless'
  backupVersion: 1
  project: ProjectDoc
  photos: PhotoEntry[]
  stickers: StickerEntry[]
  fonts: FontEntry[]
  backgrounds?: BackgroundEntry[]
  thumb: BlobRef | null
}

export class InvalidBackupError extends Error {}

const INVALID = 'This file is not a Seamless backup or it is damaged.'

export function backupFileName(projectName: string): string {
  const base = projectName.replace(/[^A-Za-z0-9 _-]/g, '-').trim()
  return `${base || 'seamless'}.seamless`
}

const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/svg+xml': 'svg' }

function ref(files: [string, Blob][], path: string, blob: Blob): BlobRef {
  const ext = EXT[blob.type] ?? 'bin'
  const file = `${path}.${ext}`
  files.push([file, blob])
  return { file, type: blob.type }
}

export function reidentify(src: ProjectDoc, photoIds: string[]): { doc: ProjectDoc; photoIds: Map<string, string> } {
  const ids = new Map(photoIds.map((id) => [id, crypto.randomUUID()]))
  const groups = new Map<string, string>()
  const group = (id: string) => {
    if (!groups.has(id)) groups.set(id, crypto.randomUUID())
    return groups.get(id)!
  }
  const now = Date.now()
  const items = src.items.map((it): Item => {
    const next: Item = { ...it, id: crypto.randomUUID() }
    if (it.groupId) next.groupId = group(it.groupId)
    if (next.kind === 'photo' && next.photoId) next.photoId = ids.get(next.photoId) ?? null
    return next
  })
  const bg = src.background
  const background = bg.kind !== 'photo' ? bg : ids.has(bg.photoId) ? { ...bg, photoId: ids.get(bg.photoId)! } : { kind: 'solid' as const, color: '#ffffff' }
  return { doc: { ...src, id: crypto.randomUUID(), items, background, createdAt: now, modifiedAt: now }, photoIds: ids }
}

async function zipFiles(files: [string, Blob][]): Promise<Blob> {
  const out: Uint8Array[] = []
  let failure: Error | null = null
  const zip = new Zip((err, chunk) => {
    if (err) failure = err
    else out.push(chunk)
  })
  for (const [name, blob] of files) {
    const entry = new ZipPassThrough(name)
    zip.add(entry)
    const reader = blob.stream().getReader()
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      entry.push(value)
    }
    entry.push(new Uint8Array(0), true)
  }
  zip.end()
  if (failure) throw failure
  return new Blob(out as BlobPart[], { type: 'application/zip' })
}

export async function exportBackup(projectId: string): Promise<Blob> {
  const doc = await getProject(projectId)
  if (!doc) throw new Error('Project not found')
  const used = usedPhotoIds(doc)
  const photos = (await getPhotos(projectId)).filter((p) => !p.hidden || used.has(p.id))
  const stickerIds = [...new Set(doc.items.flatMap((i) => (i.kind === 'sticker' && i.ref.set === 'user' ? [i.ref.id] : [])))]
  const stickers = (await db.stickers.bulkGet(stickerIds)).filter((s): s is UserStickerRecord => !!s)
  const bg = doc.background
  const backgrounds = bg.kind === 'image' && bg.source.set === 'user' ? (await db.backgrounds.bulkGet([bg.source.id])).filter((b): b is UserBackgroundRecord => !!b) : []
  const families = new Set(doc.items.flatMap((i) => (i.kind === 'text' ? [i.style.fontFamily] : [])))
  const fonts = (await listFonts()).filter((f) => families.has(f.family))
  const thumb = await getThumb(projectId)
  const files: [string, Blob][] = []
  const manifest: Manifest = {
    app: 'seamless',
    backupVersion: 1,
    project: doc,
    photos: photos.map((p) => ({
      id: p.id,
      name: p.name,
      width: p.width,
      height: p.height,
      importedAt: p.importedAt,
      blob: ref(files, `photos/${p.id}`, p.blob),
      preview: ref(files, `previews/${p.id}`, p.preview),
      thumb: ref(files, `thumbs/${p.id}`, p.thumb),
    })),
    stickers: stickers.map((s) => ({ id: s.id, name: s.name, width: s.width, height: s.height, createdAt: s.createdAt, deleted: s.deleted, blob: ref(files, `stickers/${s.id}`, s.blob) })),
    backgrounds: backgrounds.map((b) => ({ id: b.id, name: b.name, width: b.width, height: b.height, createdAt: b.createdAt, deleted: b.deleted, blob: ref(files, `backgrounds/${b.id}`, b.blob) })),
    fonts: fonts.map((f) => {
      const file = `fonts/${f.id}-${f.fileName}`
      files.push([file, f.blob])
      return { family: f.family, fileName: f.fileName, createdAt: f.createdAt, blob: { file, type: f.blob.type } }
    }),
    thumb: thumb ? ref(files, 'thumb', thumb) : null,
  }
  return zipFiles([['project.json', new Blob([JSON.stringify(manifest)], { type: 'application/json' })], ...files])
}

const MAX_ENTRY = 256 * 1024 * 1024
const MAX_TOTAL = 1024 * 1024 * 1024

function unzipFile(bytes: Uint8Array): Promise<Unzipped> {
  let total = 0
  const filter = (f: { originalSize: number }) => f.originalSize <= MAX_ENTRY && (total += f.originalSize) <= MAX_TOTAL
  return new Promise((resolve, reject) => unzip(bytes, { filter }, (err, data) => (err ? reject(new InvalidBackupError(INVALID)) : resolve(data))))
}

const isRef = (r: unknown): r is BlobRef => !!r && typeof (r as BlobRef).file === 'string' && typeof (r as BlobRef).type === 'string'

function readManifest(files: Unzipped): Manifest {
  const raw = files['project.json']
  let m: Manifest
  try {
    m = JSON.parse(new TextDecoder().decode(raw)) as Manifest
  } catch {
    throw new InvalidBackupError(INVALID)
  }
  if (!m || m.app !== 'seamless' || m.backupVersion !== 1 || !Array.isArray(m.photos) || !Array.isArray(m.stickers) || !Array.isArray(m.fonts) || !Array.isArray(m.backgrounds ?? []))
    throw new InvalidBackupError(INVALID)
  const version = (m.project as { schemaVersion?: unknown } | undefined)?.schemaVersion
  if (typeof version !== 'number' || version < 1) throw new InvalidBackupError(INVALID)
  if (version > 3) throw new InvalidBackupError('This backup was made by a newer version of Seamless.')
  try {
    m.project = migrateDoc(m.project)
  } catch {
    throw new InvalidBackupError(INVALID)
  }
  if (!Array.isArray(m.project.items) || !m.project.background || typeof m.project.slides !== 'number') throw new InvalidBackupError(INVALID)
  m.backgrounds ??= []
  const refs = [...m.photos.flatMap((p) => [p.blob, p.preview, p.thumb]), ...m.stickers.map((s) => s.blob), ...m.backgrounds.map((b) => b.blob), ...m.fonts.map((f) => f.blob), ...(m.thumb ? [m.thumb] : [])]
  if (!refs.every((r) => isRef(r) && Object.hasOwn(files, r.file) && files[r.file] instanceof Uint8Array)) throw new InvalidBackupError(INVALID)
  if (!m.photos.every((p) => typeof p.id === 'string') || !m.stickers.every((s) => typeof s.id === 'string') || !m.backgrounds.every((b) => typeof b.id === 'string')) throw new InvalidBackupError(INVALID)
  return m
}

export async function importBackup(file: Blob): Promise<string> {
  const files = await unzipFile(new Uint8Array(await file.arrayBuffer()))
  const m = readManifest(files)
  const blob = (r: BlobRef) => new Blob([files[r.file] as BlobPart], { type: r.type })
  const { doc, photoIds } = reidentify(m.project, m.photos.map((p) => p.id))
  const photos: PhotoRecord[] = m.photos.map((p) => ({
    id: photoIds.get(p.id)!,
    projectId: doc.id,
    name: p.name,
    blob: blob(p.blob),
    preview: blob(p.preview),
    thumb: blob(p.thumb),
    width: p.width,
    height: p.height,
    importedAt: p.importedAt,
  }))
  const stickers: UserStickerRecord[] = m.stickers.map((s) => ({ id: s.id, name: s.name, width: s.width, height: s.height, createdAt: s.createdAt, ...(s.deleted ? { deleted: true } : {}), blob: blob(s.blob) }))
  const backgrounds: UserBackgroundRecord[] = (m.backgrounds ?? []).map((b) => ({ id: b.id, name: b.name, width: b.width, height: b.height, createdAt: b.createdAt, ...(b.deleted ? { deleted: true } : {}), blob: blob(b.blob) }))
  const fonts: UserFontRecord[] = m.fonts.map((f) => ({ id: crypto.randomUUID(), family: f.family, fileName: f.fileName, createdAt: f.createdAt, blob: blob(f.blob) }))
  await db.transaction('rw', [db.projects, db.photos, db.thumbs, db.stickers, db.backgrounds, db.fonts], async () => {
    await db.photos.bulkPut(photos)
    for (const s of stickers) if (!(await db.stickers.get(s.id))) await db.stickers.put(s)
    for (const b of backgrounds) if (!(await db.backgrounds.get(b.id))) await db.backgrounds.put(b)
    for (const f of fonts) if (!(await db.fonts.where('family').equals(f.family).count())) await db.fonts.put(f)
    if (m.thumb) await db.thumbs.put({ projectId: doc.id, blob: blob(m.thumb) })
    await db.projects.put(doc)
  })
  return doc.id
}

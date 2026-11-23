import type { BackgroundSource } from '../model/types'
import { addBackground, getBackground } from '../storage/assetsRepo'
import type { UserBackgroundRecord } from '../storage/db'
import { libraryUrl } from './catalog'

export const BACKGROUND_ACCEPT = '.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp'
const MAX_BYTES = 25 * 1024 * 1024
const MAX_EDGE = 6000
const THUMB_EDGE = 320
const TYPES = ['image/jpeg', 'image/png', 'image/webp']
const EXTS = ['jpg', 'jpeg', 'png', 'webp']

export function backgroundKey(source: BackgroundSource): string {
  return `${source.set}:${source.id}`
}

async function sourceBlob(source: BackgroundSource): Promise<Blob> {
  if (source.set === 'user') {
    const rec = await getBackground(source.id)
    if (!rec) throw new Error(`Unknown background ${source.id}`)
    return rec.blob
  }
  const res = await fetch(libraryUrl(source.id))
  if (!res.ok) throw new Error(`Could not load background ${source.id}`)
  return res.blob()
}

export async function loadBackgroundImage(source: BackgroundSource): Promise<ImageBitmap> {
  return createImageBitmap(await sourceBlob(source), { imageOrientation: 'from-image' })
}

function encode(bmp: ImageBitmap, edge: number, type: string, quality: number): Promise<{ blob: Blob; width: number; height: number }> {
  const k = Math.min(1, edge / Math.max(bmp.width, bmp.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(bmp.width * k))
  canvas.height = Math.max(1, Math.round(bmp.height * k))
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve({ blob: b, width: canvas.width, height: canvas.height }) : reject(new Error('encode'))), type, quality),
  )
}

export async function importBackgroundFile(file: File): Promise<UserBackgroundRecord> {
  const ext = file.name.toLowerCase().split('.').pop() ?? ''
  if (!TYPES.includes(file.type) && !EXTS.includes(ext)) throw new Error('not a JPG, PNG or WebP file')
  if (file.size > MAX_BYTES) throw new Error('larger than 25 MB')
  let bmp: ImageBitmap
  try {
    bmp = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    throw new Error('could not be read')
  }
  try {
    const fits = Math.max(bmp.width, bmp.height) <= MAX_EDGE
    const full = fits ? { blob: file as Blob, width: bmp.width, height: bmp.height } : await encode(bmp, MAX_EDGE, 'image/jpeg', 0.9)
    const thumb = await encode(bmp, THUMB_EDGE, 'image/jpeg', 0.8)
    const rec: UserBackgroundRecord = { id: crypto.randomUUID(), name: file.name, ...full, thumb: thumb.blob, createdAt: Date.now() }
    await addBackground(rec)
    return rec
  } finally {
    bmp.close()
  }
}

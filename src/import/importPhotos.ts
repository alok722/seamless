import type { PhotoRecord } from '../model/types'
import { decodeToBitmap, encodeScaled, isHeic, isSupportedImage } from './decode'

export const FULL_EDGE = 8192
export const PREVIEW_EDGE = 2048
export const THUMB_EDGE = 400
export const PHOTO_ACCEPT = 'image/*,.heic,.heif'

const MAY_HAVE_ALPHA = /^image\/(png|webp|gif)$/i
const KEEP_AS_IS = /^image\/(jpeg|png|webp)$/i

export interface ImportResult {
  photos: PhotoRecord[]
  failed: { name: string; reason: string }[]
}

async function importOne(file: File, projectId: string, importedAt: number): Promise<PhotoRecord> {
  const heic = isHeic(file)
  const bmp = await decodeToBitmap(file, heic)
  try {
    const type = MAY_HAVE_ALPHA.test(file.type) || /\.(png|webp)$/i.test(file.name) ? 'image/png' : 'image/jpeg'
    const keepOriginal = !heic && KEEP_AS_IS.test(file.type) && Math.max(bmp.width, bmp.height) <= FULL_EDGE
    const full = keepOriginal
      ? { blob: file.slice(0, file.size, file.type), width: bmp.width, height: bmp.height }
      : await encodeScaled(bmp, FULL_EDGE, type)
    const preview = await encodeScaled(bmp, PREVIEW_EDGE, type)
    const thumb = await encodeScaled(bmp, THUMB_EDGE, 'image/jpeg')
    return {
      id: crypto.randomUUID(),
      projectId,
      name: file.name,
      blob: full.blob,
      preview: preview.blob,
      thumb: thumb.blob,
      width: full.width,
      height: full.height,
      importedAt,
    }
  } finally {
    bmp.close()
  }
}

export interface ImportProgress {
  done: number
  total: number
  name: string
  photo?: PhotoRecord
}

export async function importFiles(files: File[], projectId: string, onProgress?: (p: ImportProgress) => void): Promise<ImportResult> {
  const result: ImportResult = { photos: [], failed: [] }
  const base = Date.now()
  for (const [i, file] of files.entries()) {
    let photo: PhotoRecord | undefined
    if (!isSupportedImage(file)) result.failed.push({ name: file.name, reason: 'Unsupported file type' })
    else
      try {
        photo = await importOne(file, projectId, base + i)
        result.photos.push(photo)
      } catch {
        result.failed.push({ name: file.name, reason: 'Could not read image' })
      }
    onProgress?.({ done: i + 1, total: files.length, name: file.name, photo })
  }
  return result
}

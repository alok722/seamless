import { addSticker, getSticker } from '../storage/assetsRepo'
import type { UserStickerRecord } from '../storage/db'

export const STICKER_ACCEPT = '.png,.svg,.webp,image/png,image/svg+xml,image/webp'
const MAX_STICKER_BYTES = 5 * 1024 * 1024
const SVG_PX = 1024

function kindOf(file: File): 'svg' | 'bitmap' | null {
  const ext = file.name.toLowerCase().split('.').pop()
  if (file.type === 'image/svg+xml' || ext === 'svg') return 'svg'
  if (['image/png', 'image/webp'].includes(file.type) || ext === 'png' || ext === 'webp') return 'bitmap'
  return null
}

async function measure(blob: Blob) {
  const bmp = await createImageBitmap(blob)
  const size = { width: bmp.width, height: bmp.height }
  bmp.close()
  return { blob, ...size }
}

async function rasteriseSvg(file: Blob) {
  const url = URL.createObjectURL(new Blob([file], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const w0 = img.naturalWidth || SVG_PX
    const h0 = img.naturalHeight || SVG_PX
    const k = SVG_PX / Math.max(w0, h0)
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(w0 * k))
    canvas.height = Math.max(1, Math.round(h0 * k))
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/png'))
    return { blob, width: canvas.width, height: canvas.height }
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function importStickerFile(file: File): Promise<UserStickerRecord> {
  const kind = kindOf(file)
  if (!kind) throw new Error('not a PNG, SVG or WebP file')
  if (file.size > MAX_STICKER_BYTES) throw new Error('larger than 5 MB')
  let image: { blob: Blob; width: number; height: number }
  try {
    image = kind === 'svg' ? await rasteriseSvg(file) : await measure(file)
  } catch {
    throw new Error('could not be read')
  }
  const rec: UserStickerRecord = { id: crypto.randomUUID(), name: file.name, ...image, createdAt: Date.now() }
  await addSticker(rec)
  return rec
}

export async function loadUserSticker(id: string, px: number): Promise<HTMLCanvasElement> {
  const rec = await getSticker(id)
  if (!rec) throw new Error(`Unknown sticker ${id}`)
  const bmp = await createImageBitmap(rec.blob)
  try {
    const k = Math.min(1, px / Math.max(bmp.width, bmp.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bmp.width * k))
    canvas.height = Math.max(1, Math.round(bmp.height * k))
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    bmp.close()
  }
}

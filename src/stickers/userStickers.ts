import { addSticker, getSticker } from '../storage/assetsRepo'
import type { UserStickerRecord } from '../storage/db'

export const STICKER_ACCEPT = '.png,.svg,.webp,image/png,image/svg+xml,image/webp'
const MAX_STICKER_BYTES = 5 * 1024 * 1024
const SVG_PX = 1024
const MAX_EDGE = 2048
const MAX_PIXELS = 40_000_000

function headerSize(b: Uint8Array): { width: number; height: number } | null {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength)
  const tag = (at: number) => String.fromCharCode(...b.subarray(at, at + 4))
  if (b.length >= 24 && b[0] === 0x89 && tag(12) === 'IHDR') return { width: v.getUint32(16), height: v.getUint32(20) }
  if (b.length < 30 || tag(0) !== 'RIFF' || tag(8) !== 'WEBP') return null
  const chunk = tag(12)
  if (chunk === 'VP8X') return { width: 1 + (v.getUint32(24, true) & 0xffffff), height: 1 + (v.getUint32(27, true) & 0xffffff) }
  if (chunk === 'VP8 ') return { width: v.getUint16(26, true) & 0x3fff, height: v.getUint16(28, true) & 0x3fff }
  if (chunk === 'VP8L') {
    const bits = v.getUint32(21, true)
    return { width: 1 + (bits & 0x3fff), height: 1 + ((bits >> 14) & 0x3fff) }
  }
  return null
}

function kindOf(file: File): 'svg' | 'bitmap' | null {
  const ext = file.name.toLowerCase().split('.').pop()
  if (file.type === 'image/svg+xml' || ext === 'svg') return 'svg'
  if (['image/png', 'image/webp'].includes(file.type) || ext === 'png' || ext === 'webp') return 'bitmap'
  return null
}

async function measure(blob: Blob) {
  const bmp = await createImageBitmap(blob)
  try {
    const k = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height))
    if (k === 1) return { blob, width: bmp.width, height: bmp.height }
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bmp.width * k))
    canvas.height = Math.max(1, Math.round(bmp.height * k))
    canvas.getContext('2d')!.drawImage(bmp, 0, 0, canvas.width, canvas.height)
    const out = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/png'))
    return { blob: out, width: canvas.width, height: canvas.height }
  } finally {
    bmp.close()
  }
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
  if (kind === 'bitmap') {
    const size = headerSize(new Uint8Array(await file.slice(0, 32).arrayBuffer()))
    if (size && size.width * size.height > MAX_PIXELS) throw new Error('too large in pixels')
  }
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

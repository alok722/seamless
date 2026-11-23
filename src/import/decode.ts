const HEIC_TYPES = new Set(['image/heic', 'image/heif'])
const IMAGE_EXT = /\.(jpe?g|png|webp|heic|heif)$/i

export function isHeic(file: File): boolean {
  return HEIC_TYPES.has(file.type.toLowerCase()) || /\.(heic|heif)$/i.test(file.name)
}

export function isSupportedImage(file: File): boolean {
  return file.type.toLowerCase().startsWith('image/') || (file.type === '' && IMAGE_EXT.test(file.name))
}

export async function decodeToBitmap(blob: Blob, heic: boolean): Promise<ImageBitmap> {
  if (heic) {
    const { heicTo } = await import('heic-to')
    return heicTo({ blob, type: 'bitmap', options: { imageOrientation: 'from-image' } })
  }
  return createImageBitmap(blob, { imageOrientation: 'from-image' })
}

export async function encodeScaled(
  bmp: ImageBitmap,
  maxEdge: number,
  type: 'image/jpeg' | 'image/png',
): Promise<{ blob: Blob; width: number; height: number }> {
  const scale = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height))
  const width = Math.max(1, Math.round(bmp.width * scale))
  const height = Math.max(1, Math.round(bmp.height * scale))
  const canvas = new OffscreenCanvas(width, height)
  const ctx = canvas.getContext('2d')!
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(bmp, 0, 0, width, height)
  const blob = await canvas.convertToBlob(type === 'image/jpeg' ? { type, quality: 0.92 } : { type })
  return { blob, width, height }
}

import type { ImageSource } from '../render/assets'

export const SAMPLE_COUNT = 12

let cache: Promise<ImageSource[]> | null = null

export function loadSamples(): Promise<ImageSource[]> {
  cache ??= Promise.all(
    Array.from({ length: SAMPLE_COUNT }, async (_, i) => {
      const res = await fetch(`/samples/${String(i + 1).padStart(2, '0')}.jpg`)
      if (!res.ok) throw new Error(`Sample ${i + 1}: ${res.status}`)
      return createImageBitmap(await res.blob())
    }),
  ).catch((err) => {
    cache = null
    throw err
  })
  return cache
}

import { useEffect, useRef, useState } from 'react'
import type { PhotoRecord } from '../../model/types'

export function usePhotoImages(photos: PhotoRecord[]): Map<string, ImageBitmap> {
  const [images, setImages] = useState(() => new Map<string, ImageBitmap>())
  const loaded = useRef(new Map<string, ImageBitmap>())
  const pending = useRef(new Set<string>())
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    const cache = loaded.current
    const inFlight = pending.current
    return () => {
      alive.current = false
      for (const b of cache.values()) b.close()
      cache.clear()
      inFlight.clear()
    }
  }, [])

  useEffect(() => {
    const ids = new Set(photos.map((p) => p.id))
    for (const [id, b] of loaded.current)
      if (!ids.has(id)) {
        b.close()
        loaded.current.delete(id)
      }
    for (const p of photos) {
      if (loaded.current.has(p.id) || pending.current.has(p.id)) continue
      pending.current.add(p.id)
      createImageBitmap(p.preview, { imageOrientation: 'from-image' })
        .then((bmp) => {
          pending.current.delete(p.id)
          if (!alive.current) return bmp.close()
          loaded.current.set(p.id, bmp)
          setImages(new Map(loaded.current))
        })
        .catch(() => pending.current.delete(p.id))
    }
  }, [photos])

  return images
}

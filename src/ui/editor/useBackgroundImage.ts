import { useEffect, useState } from 'react'
import { useStore } from 'zustand'
import { backgroundKey, loadBackgroundImage } from '../../backgrounds/load'
import type { EditorStore } from '../../store/editorStore'
import { useNotices } from '../notices'

export function useBackgroundImage(store: EditorStore): ImageBitmap | null {
  const key = useStore(store, (s) => (s.doc.background.kind === 'image' ? backgroundKey(s.doc.background.source) : null))
  const [loaded, setLoaded] = useState<{ key: string; image: ImageBitmap } | null>(null)

  useEffect(() => {
    const bg = store.getState().doc.background
    if (!key || bg.kind !== 'image') return
    let alive = true
    loadBackgroundImage(bg.source).then(
      (image) => {
        if (alive) setLoaded({ key, image })
        else image.close()
      },
      () => {
        if (alive) useNotices.getState().push('Could not load the background image')
      },
    )
    return () => {
      alive = false
    }
  }, [key, store])

  return loaded && loaded.key === key ? loaded.image : null
}

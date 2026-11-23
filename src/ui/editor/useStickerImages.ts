import { useEffect, useRef, useState } from 'react'
import { useStore } from 'zustand'
import { useShallow } from 'zustand/react/shallow'
import type { StickerRef } from '../../model/types'
import { stickerKey } from '../../render/assets'
import { loadStickerImage } from '../../stickers/builtin'
import type { EditorStore } from '../../store/editorStore'
import { useNotices } from '../notices'

const EDITOR_STICKER_PX = 512

export function useStickerImages(store: EditorStore): Map<string, HTMLCanvasElement> {
  const refs = useStore(
    store,
    useShallow((s) => [...new Set(s.doc.items.flatMap((i) => (i.kind === 'sticker' ? [JSON.stringify(i.ref)] : [])))]),
  )
  const [images, setImages] = useState(() => new Map<string, HTMLCanvasElement>())
  const started = useRef(new Set<string>())

  useEffect(() => {
    let live = true
    for (const raw of refs) {
      const ref = JSON.parse(raw) as StickerRef
      const key = stickerKey(ref)
      if (started.current.has(key)) continue
      started.current.add(key)
      loadStickerImage(ref, EDITOR_STICKER_PX).then(
        (img) => live && setImages((m) => new Map(m).set(key, img)),
        () => {
          started.current.delete(key)
          useNotices.getState().push('Could not load a sticker')
        },
      )
    }
    return () => {
      live = false
    }
  }, [refs])

  return images
}

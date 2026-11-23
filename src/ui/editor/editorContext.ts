import { createContext, useContext } from 'react'
import { useStore } from 'zustand'
import { canvasSize } from '../../model/formats'
import { rotatedBounds, type Bounds } from '../../model/geometry'
import type { PhotoRecord, ProjectDoc } from '../../model/types'
import type { EditorState, EditorStore } from '../../store/editorStore'
import type { ViewportState, ViewportStore } from './viewportStore'

export interface EditorContextValue {
  store: EditorStore
  viewport: ViewportStore
  photos: PhotoRecord[]
  images: Map<string, ImageBitmap>
  stickers: Map<string, HTMLCanvasElement>
  backgroundImage: ImageBitmap | null
  addFiles(files: File[]): Promise<PhotoRecord[]>
  removePhoto(id: string): Promise<void>
  hiddenPhotoIds: Set<string>
  pickPhotoFor(itemId: string): void
}

export const PHOTO_DRAG_TYPE = 'application/x-seamless-photo'

export const EditorContext = createContext<EditorContextValue | null>(null)

export function useEditorContext(): EditorContextValue {
  const ctx = useContext(EditorContext)
  if (!ctx) throw new Error('EditorContext missing')
  return ctx
}

export function useEditor<T>(selector: (s: EditorState) => T): T {
  return useStore(useEditorContext().store, selector)
}

export function useViewport<T>(selector: (s: ViewportState) => T): T {
  return useStore(useEditorContext().viewport, selector)
}

export function contentBounds(doc: ProjectDoc): Bounds {
  const { width, height } = canvasSize(doc)
  const b = { minX: 0, minY: 0, maxX: width, maxY: height }
  for (const it of doc.items) {
    const r = rotatedBounds(it)
    b.minX = Math.min(b.minX, r.minX)
    b.minY = Math.min(b.minY, r.minY)
    b.maxX = Math.max(b.maxX, r.maxX)
    b.maxY = Math.max(b.maxY, r.maxY)
  }
  return b
}

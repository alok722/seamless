import { act, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'
import { createProject } from '../../../model/project'
import type { StickerItem } from '../../../model/types'
import { createEditorStore, type EditorStore } from '../../../store/editorStore'
import { useStickerImages } from '../useStickerImages'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

const sticker: StickerItem = {
  id: 's',
  kind: 'sticker',
  x: 0,
  y: 0,
  width: 200,
  height: 200,
  rotation: 0,
  opacity: 1,
  origin: 'user',
  ref: { set: 'builtin', id: 'heart' },
  flipX: false,
}

test('stickers load under StrictMode double effects', async () => {
  const store = createEditorStore({ ...createProject(), items: [sticker] })
  let images = new Map<string, HTMLCanvasElement>()
  function Probe({ store }: { store: EditorStore }) {
    images = useStickerImages(store)
    return null
  }
  const host = document.createElement('div')
  const root = createRoot(host)
  act(() =>
    root.render(
      <StrictMode>
        <Probe store={store} />
      </StrictMode>,
    ),
  )
  await expect.poll(() => images.has('builtin:heart'), { timeout: 3000 }).toBe(true)
  act(() => root.unmount())
})

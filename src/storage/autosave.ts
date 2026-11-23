import type { ProjectDoc } from '../model/types'
import type { EditorStore } from '../store/editorStore'

export function attachAutosave(
  store: EditorStore,
  opts: { save: (doc: ProjectDoc) => Promise<void>; delayMs?: number },
): { flush(): Promise<void>; detach(): void } {
  const delay = opts.delayMs ?? 500
  let timer: ReturnType<typeof setTimeout> | undefined
  let dirty = false
  let chain: Promise<void> = Promise.resolve()

  const run = async () => {
    if (!dirty) return
    dirty = false
    const { doc, setSaveStatus } = store.getState()
    setSaveStatus('saving')
    try {
      await opts.save(doc)
      if (!dirty) setSaveStatus('saved')
    } catch {
      dirty = true
      setSaveStatus('error')
    }
  }

  const flush = () => {
    if (timer !== undefined) clearTimeout(timer)
    timer = undefined
    chain = chain.then(run)
    return chain
  }

  const unsubscribe = store.subscribe((state, prev) => {
    if (state.doc === prev.doc) return
    dirty = true
    if (timer !== undefined) clearTimeout(timer)
    timer = setTimeout(() => void flush(), delay)
  })

  const onPageHide = () => void flush()
  const onVisibility = () => {
    if (document.visibilityState === 'hidden') void flush()
  }
  window.addEventListener('pagehide', onPageHide)
  document.addEventListener('visibilitychange', onVisibility)

  return {
    flush,
    detach() {
      void flush()
      unsubscribe()
      if (timer !== undefined) clearTimeout(timer)
      window.removeEventListener('pagehide', onPageHide)
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}

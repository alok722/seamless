import type { ProjectDoc } from '../model/types'
import type { EditorStore } from '../store/editorStore'

export function attachAutosave(
  store: EditorStore,
  opts: { save: (doc: ProjectDoc) => Promise<void>; journal?: (doc: ProjectDoc) => void; delayMs?: number },
): { flush(): Promise<void>; detach(): void } {
  const delay = opts.delayMs ?? 500
  let timer: ReturnType<typeof setTimeout> | undefined
  let dirty = false
  let inFlight = false
  let chain: Promise<void> = Promise.resolve()

  const run = async () => {
    if (!dirty) return
    dirty = false
    inFlight = true
    const { doc, setSaveStatus } = store.getState()
    setSaveStatus('saving')
    try {
      await opts.save(doc)
      if (!dirty) setSaveStatus('saved')
    } catch {
      dirty = true
      setSaveStatus('error')
    } finally {
      inFlight = false
    }
  }

  const flush = () => {
    if (timer !== undefined) clearTimeout(timer)
    timer = undefined
    chain = chain.then(run)
    return chain
  }

  const leaving = () => {
    if (dirty || inFlight) opts.journal?.(store.getState().doc)
    void flush()
  }

  const unsubscribe = store.subscribe((state, prev) => {
    if (state.doc === prev.doc) return
    dirty = true
    if (timer !== undefined) clearTimeout(timer)
    timer = setTimeout(() => void flush(), delay)
  })

  const onVisibility = () => {
    if (document.visibilityState === 'hidden') leaving()
  }
  window.addEventListener('pagehide', leaving)
  document.addEventListener('visibilitychange', onVisibility)

  return {
    flush,
    detach() {
      if (dirty || inFlight) opts.journal?.(store.getState().doc)
      void flush()
      unsubscribe()
      if (timer !== undefined) clearTimeout(timer)
      window.removeEventListener('pagehide', leaving)
      document.removeEventListener('visibilitychange', onVisibility)
    },
  }
}

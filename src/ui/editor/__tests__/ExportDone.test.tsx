import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, test, vi } from 'vitest'
import { createProject } from '../../../model/project'
import { createEditorStore } from '../../../store/editorStore'
import { EditorContext, type EditorContextValue } from '../editorContext'
import { ExportDone } from '../ExportDone'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

let cleanup = () => {}
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

function mount(slides: number, onDone: () => void) {
  const store = createEditorStore({ ...createProject(), slides }, { measureText: () => 0 })
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  act(() =>
    root.render(
      <EditorContext.Provider value={{ store } as EditorContextValue}>
        <ExportDone onDone={onDone} />
      </EditorContext.Provider>,
    ),
  )
  cleanup = () => {
    act(() => root.unmount())
    host.remove()
  }
  return host
}

test('announces the finished zip with the slide count', () => {
  const host = mount(3, () => {})
  const status = host.querySelector('[data-testid="export-done"]')
  expect(status?.textContent).toContain('ZIP ready')
  expect(status?.textContent).toContain('3 slides ready to post')
})

test('uses the singular for one slide', () => {
  const host = mount(1, () => {})
  expect(host.textContent).toContain('1 slide ready to post')
})

test('dismisses itself after a few seconds', () => {
  vi.useFakeTimers()
  const onDone = vi.fn()
  mount(2, onDone)
  act(() => vi.advanceTimersByTime(3000))
  expect(onDone).not.toHaveBeenCalled()
  act(() => vi.advanceTimersByTime(1000))
  expect(onDone).toHaveBeenCalledTimes(1)
})

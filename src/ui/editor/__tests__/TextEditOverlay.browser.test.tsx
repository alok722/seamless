import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, test } from 'vitest'
import { createProject } from '../../../model/project'
import { textItem } from '../../../model/testHelpers'
import type { TextItem } from '../../../model/types'
import { createEditorStore } from '../../../store/editorStore'
import { EditorContext, type EditorContextValue } from '../editorContext'
import { TextEditOverlay } from '../TextEditOverlay'

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

let cleanup = () => {}
afterEach(() => cleanup())

function mount(text: string, style: Partial<TextItem['style']> = {}) {
  const store = createEditorStore(createProject(), { measureText: (it) => it.text.length })
  store.getState().addText(textItem({ id: 't', text, style }))
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  const render = () =>
    root.render(
      <EditorContext.Provider value={{ store } as EditorContextValue}>
        <TextEditOverlay item={store.getState().doc.items[0] as TextItem} view={{ x: 0, y: 0, scale: 1 }} onDone={() => {}} />
      </EditorContext.Provider>,
    )
  act(render)
  cleanup = () => {
    act(() => root.unmount())
    host.remove()
  }
  const el = host.querySelector('textarea')!
  const type = (value: string) =>
    act(() => {
      el.value = value
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
  return { store, el, type }
}

const textOf = (store: ReturnType<typeof mount>['store']) => (store.getState().doc.items[0] as TextItem | undefined)?.text

test('typing applies the draft to the doc before commit and re-measures', () => {
  const { store, type } = mount('ab')
  type('abc')
  type('abcdef')
  expect(textOf(store)).toBe('abcdef')
  expect(store.getState().doc.items[0].height).toBe(6)
})

test('the overlay uses the italic face of italic text', () => {
  expect(getComputedStyle(mount('ab').el).fontStyle).toBe('normal')
  cleanup()
  expect(getComputedStyle(mount('ab', { italic: true }).el).fontStyle).toBe('italic')
})

test('the whole edit is one undo step', () => {
  const { store, el, type } = mount('ab')
  type('abc')
  type('abcdef')
  act(() => el.blur())
  expect(textOf(store)).toBe('abcdef')
  act(() => store.getState().undo())
  expect(textOf(store)).toBe('ab')
})

test('emptied text is deleted on commit in the same undo step', () => {
  const { store, el, type } = mount('ab')
  type('a')
  type('')
  act(() => el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })))
  expect(store.getState().doc.items).toEqual([])
  act(() => store.getState().undo())
  expect(textOf(store)).toBe('ab')
})

import { createProject } from '../model/project'
import { item } from '../model/testHelpers'
import { createEditorStore } from './editorStore'

export function storeWithItems(ids: string[], init: Parameters<typeof createProject>[0] = {}) {
  return createEditorStore({ ...createProject(init), items: ids.map((id) => item({ id })) })
}

export function storeWith1Item() {
  return storeWithItems(['a'])
}

export function storeWithItemAt(x: number, init: Parameters<typeof createProject>[0] = {}) {
  return createEditorStore({ ...createProject(init), items: [item({ id: 'a', x })] })
}

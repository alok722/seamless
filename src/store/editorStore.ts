import { produce } from 'immer'
import { createStore, type StoreApi } from 'zustand/vanilla'
import { canvasSize } from '../model/formats'
import { isParked, panCrop, readingOrder, zoomCrop } from '../model/geometry'
import { resizeProject } from '../model/project'
import type { Background, Format, Item, PhotoItem, ProjectDoc, ShapeItem, StickerItem, TextItem, TextStyle } from '../model/types'
import { applyTemplate } from '../templates/apply'
import type { TemplateOption } from '../templates/types'
import { History } from './history'

export interface EditorState {
  doc: ProjectDoc
  selectedIds: string[]
  canUndo: boolean
  canRedo: boolean
  saveStatus: 'saved' | 'saving' | 'error'
  cropId: string | null
  setCropId(id: string | null): void
  cropBy(img: { width: number; height: number }, dx: number, dy: number): void
  cropZoom(img: { width: number; height: number }, factor: number): void
  setPhoto(itemId: string, photoId: string): void
  swapPhotos(aId: string, bId: string): void
  fillEmpty(photoIds: string[]): void
  applyTemplate(option: TemplateOption, photoIds: (string | null)[]): void
  addText(item: TextItem): void
  updateText(id: string, patch: { text?: string; style?: Partial<TextStyle>; width?: number }): void
  commit(mutate: (d: ProjectDoc) => void): void
  beginGesture(): void
  updateGesture(mutate: (d: ProjectDoc) => void): void
  endGesture(): void
  undo(): void
  redo(): void
  select(ids: string[]): void
  addItems(items: Item[]): void
  updateItem(id: string, patch: Partial<PhotoItem>): void
  updateItems(ids: string[], patch: Partial<PhotoItem> | Partial<TextItem> | Partial<StickerItem> | Partial<ShapeItem>): void
  setBackground(bg: Background): void
  removeSelected(): void
  duplicateSelected(): void
  reorder(id: string, to: 'forward' | 'backward' | 'front' | 'back'): void
  nudge(dx: number, dy: number): void
  setSlides(n: number): void
  setFormat(f: Format): void
  rename(name: string): void
  setSaveStatus(s: EditorState['saveStatus']): void
}

export type EditorStore = StoreApi<EditorState>

export interface EditorOptions {
  measureText?: (item: TextItem) => number
}

function remeasure(prev: ProjectDoc, next: ProjectDoc, measure: EditorOptions['measureText']): ProjectDoc {
  if (!measure) return next
  const before = new Map(prev.items.map((i) => [i.id, i]))
  let changed = false
  const items = next.items.map((it) => {
    if (it.kind !== 'text') return it
    const old = before.get(it.id)
    if (old?.kind === 'text' && old.text === it.text && old.style === it.style && old.width === it.width) return it
    const height = measure(it)
    if (height === it.height) return it
    changed = true
    return { ...it, height }
  })
  return changed ? { ...next, items } : next
}

function touch(doc: ProjectDoc, mutate: (d: ProjectDoc) => void, measure?: EditorOptions['measureText']): ProjectDoc {
  const next = remeasure(doc, produce(doc, mutate), measure)
  if (next === doc) return doc
  return { ...next, modifiedAt: Math.max(Date.now(), doc.modifiedAt + 1) }
}

export function createEditorStore(initial: ProjectDoc, options: EditorOptions = {}): EditorStore {
  const history = new History<ProjectDoc>(100)
  let gestureStart: ProjectDoc | null = null

  return createStore<EditorState>()((set, get) => {
    const flags = () => ({ canUndo: history.canUndo, canRedo: history.canRedo })

    const closeGesture = () => {
      const start = gestureStart
      gestureStart = null
      if (start && start !== get().doc) {
        history.push(start)
        set(flags())
      }
    }

    const replaceDoc = (next: ProjectDoc) => {
      closeGesture()
      const prev = get().doc
      if (next === prev) return
      history.push(prev)
      set({ doc: next, ...flags() })
    }

    const restore = (step: (current: ProjectDoc) => ProjectDoc | null) => {
      closeGesture()
      const current = get().doc
      const doc = step(current)
      if (!doc) return
      const ids = new Set(doc.items.map((i) => i.id))
      set({
        doc: { ...doc, modifiedAt: Math.max(Date.now(), current.modifiedAt + 1) },
        selectedIds: get().selectedIds.filter((id) => ids.has(id)),
        cropId: null,
        ...flags(),
      })
    }

    return {
      doc: initial,
      selectedIds: [],
      canUndo: false,
      canRedo: false,
      saveStatus: 'saved',
      cropId: null,

      setCropId: (id) => {
        if (id === get().cropId) return
        closeGesture()
        if (id) {
          gestureStart = get().doc
          set({ cropId: id, selectedIds: [id] })
        } else set({ cropId: null, ...flags() })
      },

      cropBy: (img, dx, dy) => {
        const id = get().cropId
        if (!id) return
        get().updateGesture((d) => {
          const it = d.items.find((i) => i.id === id)
          if (it?.kind === 'photo') it.crop = panCrop(img, it, it.crop, dx, dy)
        })
      },

      cropZoom: (img, factor) => {
        const id = get().cropId
        if (!id) return
        get().updateGesture((d) => {
          const it = d.items.find((i) => i.id === id)
          if (it?.kind === 'photo') it.crop = zoomCrop(img, it, it.crop, factor)
        })
      },

      setPhoto: (itemId, photoId) =>
        get().commit((d) => {
          const it = d.items.find((i) => i.id === itemId)
          if (it?.kind !== 'photo') return
          it.photoId = photoId
          it.crop = { focusX: 0.5, focusY: 0.5, zoom: 1 }
        }),

      swapPhotos: (aId, bId) =>
        get().commit((d) => {
          const a = d.items.find((i) => i.id === aId)
          const b = d.items.find((i) => i.id === bId)
          if (a?.kind !== 'photo' || b?.kind !== 'photo' || a === b) return
          ;[a.photoId, b.photoId] = [b.photoId, a.photoId]
          ;[a.crop, b.crop] = [b.crop, a.crop]
          ;[a.filter, b.filter] = [b.filter, a.filter]
          ;[a.filterAmount, b.filterAmount] = [b.filterAmount, a.filterAmount]
          ;[a.adjust, b.adjust] = [b.adjust, a.adjust]
        }),

      applyTemplate: (option, photoIds) => {
        const doc = get().doc
        replaceDoc({ ...applyTemplate(doc, option, photoIds), modifiedAt: Math.max(Date.now(), doc.modifiedAt + 1) })
        set({ selectedIds: [], cropId: null })
      },

      addText: (item) => {
        get().commit((d) => {
          d.items.push(item)
        })
        set({ selectedIds: [item.id], cropId: null })
      },

      updateText: (id, patch) =>
        get().commit((d) => {
          const t = d.items.find((i) => i.id === id)
          if (t?.kind !== 'text') return
          if (patch.text !== undefined) t.text = patch.text
          if (patch.width !== undefined) t.width = patch.width
          if (patch.style) Object.assign(t.style, patch.style)
        }),

      fillEmpty: (photoIds) =>
        get().commit((d) => {
          const w = canvasSize(d).width
          const empty = readingOrder(d.items.filter((i): i is PhotoItem => i.kind === 'photo' && !i.photoId && !isParked(i, w)))
          empty.forEach((it, i) => {
            if (i < photoIds.length) {
              it.photoId = photoIds[i]
              it.crop = { focusX: 0.5, focusY: 0.5, zoom: 1 }
            }
          })
        }),

      commit: (mutate) => {
        closeGesture()
        replaceDoc(touch(get().doc, mutate, options.measureText))
      },

      beginGesture: () => {
        closeGesture()
        gestureStart = get().doc
      },

      updateGesture: (mutate) => {
        if (!gestureStart) gestureStart = get().doc
        set({ doc: touch(get().doc, mutate, options.measureText) })
      },

      endGesture: closeGesture,

      undo: () => restore((current) => history.undo(current)),
      redo: () => restore((current) => history.redo(current)),

      select: (ids) => set({ selectedIds: ids }),

      addItems: (items) =>
        get().commit((d) => {
          d.items.push(...items)
        }),

      updateItem: (id, patch) =>
        get().commit((d) => {
          const it = d.items.find((i) => i.id === id)
          if (it) Object.assign(it, patch)
        }),

      updateItems: (ids, patch) => {
        const set = new Set(ids)
        get().commit((d) => {
          for (const it of d.items) if (set.has(it.id)) Object.assign(it, patch)
        })
      },

      setBackground: (bg) =>
        get().commit((d) => {
          d.background = bg
        }),

      removeSelected: () => {
        const sel = new Set(get().selectedIds)
        if (sel.size === 0) return
        get().commit((d) => {
          d.items = d.items.filter((i) => !sel.has(i.id))
        })
        set({ selectedIds: [], cropId: null })
      },

      duplicateSelected: () => {
        const sel = new Set(get().selectedIds)
        const copies = get()
          .doc.items.filter((i) => sel.has(i.id))
          .map((i) => ({ ...i, id: crypto.randomUUID(), x: i.x + 40, y: i.y + 40, origin: 'user' as const }))
        if (copies.length === 0) return
        get().addItems(copies)
        set({ selectedIds: copies.map((c) => c.id) })
      },

      reorder: (id, to) =>
        get().commit((d) => {
          const from = d.items.findIndex((i) => i.id === id)
          if (from < 0) return
          const last = d.items.length - 1
          const target = { front: last, back: 0, forward: Math.min(last, from + 1), backward: Math.max(0, from - 1) }[to]
          if (target === from) return
          const [it] = d.items.splice(from, 1)
          d.items.splice(target, 0, it)
        }),

      nudge: (dx, dy) => {
        const sel = new Set(get().selectedIds)
        if (sel.size === 0) return
        get().commit((d) => {
          for (const it of d.items)
            if (sel.has(it.id)) {
              it.x += dx
              it.y += dy
            }
        })
      },

      setSlides: (n) => {
        const doc = get().doc
        const next = resizeProject(doc, { slides: n })
        if (next.slides !== doc.slides) replaceDoc({ ...next, modifiedAt: Math.max(Date.now(), doc.modifiedAt + 1) })
      },

      setFormat: (f) => {
        const doc = get().doc
        if (f === doc.format) return
        replaceDoc({ ...resizeProject(doc, { format: f }), modifiedAt: Math.max(Date.now(), doc.modifiedAt + 1) })
      },

      rename: (name) => {
        const trimmed = name.trim()
        if (!trimmed || trimmed === get().doc.name) return
        get().commit((d) => {
          d.name = trimmed
        })
      },

      setSaveStatus: (s) => set({ saveStatus: s }),
    }
  })
}

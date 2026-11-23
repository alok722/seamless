import { produce } from 'immer'
import { createStore, type StoreApi } from 'zustand/vanilla'
import { alignItems, compactGroups, distributeItems, intersects, orderItems, unionBounds, withGroups, type AlignEdge, type ZOrder } from '../model/arrange'
import { canvasSize } from '../model/formats'
import { isParked, panCrop, readingOrder, rotatedBounds, zoomCrop, type Bounds } from '../model/geometry'
import { resizeProject } from '../model/project'
import type { Background, Format, Item, PhotoItem, ProjectDoc, ShapeItem, StickerItem, TextItem, TextStyle } from '../model/types'
import { photoBox } from '../render/masks'
import { applyTemplate, templatePhotos } from '../templates/apply'
import { templateById } from '../templates/catalog'
import type { TemplateOption } from '../templates/types'
import { History } from './history'

export interface ClipboardData {
  projectId: string
  items: Item[]
}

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
  relayout(photoIds: string[]): boolean
  addText(item: TextItem): void
  updateText(id: string, patch: { text?: string; style?: Partial<TextStyle>; width?: number }): void
  commit(mutate: (d: ProjectDoc) => void): void
  beginGesture(): void
  updateGesture(mutate: (d: ProjectDoc) => void): void
  endGesture(): void
  undo(): void
  redo(): void
  select(ids: string[]): void
  selectAdd(id: string): void
  selectToggle(id: string): void
  selectInRect(rect: Bounds, add?: boolean): void
  align(edge: AlignEdge, to: 'selection' | 'slide'): void
  distribute(axis: 'x' | 'y'): void
  group(): void
  ungroup(): void
  setLocked(ids: string[], v: boolean): void
  setHidden(ids: string[], v: boolean): void
  copySelection(): ClipboardData
  paste(data: ClipboardData, at?: { x: number; y: number }): void
  bringTo(ids: string[], to: ZOrder): void
  moveLayer(ids: string[], targetId: string, place: 'above' | 'below'): void
  renameItem(id: string, name: string): void
  flipSelected(): void
  addItems(items: Item[]): void
  updateItem(id: string, patch: Partial<PhotoItem>): void
  updateItems(ids: string[], patch: Partial<PhotoItem> | Partial<TextItem> | Partial<StickerItem> | Partial<ShapeItem>): void
  setBackground(bg: Background): void
  removeSelected(): void
  duplicateSelected(): void
  reorder(id: string, to: ZOrder): void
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

function claimEdited(prev: ProjectDoc, next: ProjectDoc): ProjectDoc {
  if (next === prev) return next
  const before = new Map(prev.items.map((i) => [i.id, i]))
  let changed = false
  const items = next.items.map((it) => {
    const old = before.get(it.id)
    if (it.origin !== 'template' || it.kind === 'photo' || !old || old === it) return it
    changed = true
    return { ...it, origin: 'user' as const }
  })
  return changed ? { ...next, items } : next
}

function touch(doc: ProjectDoc, mutate: (d: ProjectDoc) => void, measure?: EditorOptions['measureText']): ProjectDoc {
  const next = remeasure(doc, claimEdited(doc, produce(doc, mutate)), measure)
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

    const reorderTo = (order: Item[]) => {
      const items = get().doc.items
      const next = compactGroups(order)
      if (next.every((it, i) => it === items[i])) return
      get().commit((d) => {
        const byId = new Map(d.items.map((i) => [i.id, i]))
        d.items = next.map((i) => byId.get(i.id)!)
      })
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
          if (it?.kind === 'photo') it.crop = panCrop(img, photoBox(it), it.crop, dx, dy)
        })
      },

      cropZoom: (img, factor) => {
        const id = get().cropId
        if (!id) return
        get().updateGesture((d) => {
          const it = d.items.find((i) => i.id === id)
          if (it?.kind === 'photo') it.crop = zoomCrop(img, photoBox(it), it.crop, factor)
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
          ;[a.filterSource, b.filterSource] = [b.filterSource, a.filterSource]
          ;[a.flipX, b.flipX] = [b.flipX, a.flipX]
        }),

      applyTemplate: (option, photoIds) => {
        const doc = get().doc
        const base = option.slides && option.slides !== doc.slides ? resizeProject(doc, { slides: option.slides }) : doc
        replaceDoc({ ...applyTemplate(base, option, photoIds), modifiedAt: Math.max(Date.now(), doc.modifiedAt + 1) })
        set({ selectedIds: [], cropId: null })
      },

      relayout: (photoIds) => {
        const doc = get().doc
        if (!doc.templateRef) return false
        const { ids, count } = templatePhotos(doc, photoIds)
        const option = templateById(doc.templateRef.templateId, count, doc.slides, doc.format)
        if (!option) return false
        get().applyTemplate(option, ids)
        return true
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
          const empty = readingOrder(d.items.filter((i): i is PhotoItem => i.kind === 'photo' && !i.photoId && !i.hidden && !isParked(i, w)))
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

      select: (ids) => set({ selectedIds: withGroups(get().doc.items, ids) }),

      selectAdd: (id) => {
        const cur = get().selectedIds
        set({ selectedIds: [...cur, ...withGroups(get().doc.items, [id]).filter((x) => !cur.includes(x))] })
      },

      selectToggle: (id) => {
        const cur = get().selectedIds
        const members = withGroups(get().doc.items, [id])
        if (cur.includes(id)) set({ selectedIds: cur.filter((x) => !members.includes(x)) })
        else get().selectAdd(id)
      },

      selectInRect: (rect, add = false) => {
        const items = get().doc.items
        const free = new Set(items.filter((i) => !i.locked && !i.hidden).map((i) => i.id))
        const hits = items.filter((i) => free.has(i.id) && intersects(rotatedBounds(i), rect)).map((i) => i.id)
        const ids = withGroups(items, hits).filter((id) => free.has(id))
        const cur = add ? get().selectedIds : []
        set({ selectedIds: [...cur, ...ids.filter((id) => !cur.includes(id))] })
      },

      align: (edge, to) => get().commit((d) => alignItems(d, get().selectedIds, edge, to)),

      distribute: (axis) => get().commit((d) => distributeItems(d, get().selectedIds, axis)),

      group: () => {
        const sel = new Set(get().selectedIds)
        const items = get().doc.items
        if (items.filter((i) => sel.has(i.id)).length < 2) return
        const groupId = crypto.randomUUID()
        const top = items.findLastIndex((i) => sel.has(i.id))
        get().commit((d) => {
          const members = d.items.filter((i) => sel.has(i.id))
          const others = d.items.filter((i) => !sel.has(i.id))
          const at = d.items.slice(0, top).filter((i) => !sel.has(i.id)).length
          for (const m of members) m.groupId = groupId
          d.items = [...others.slice(0, at), ...members, ...others.slice(at)]
        })
      },

      ungroup: () => {
        const sel = new Set(get().selectedIds)
        get().commit((d) => {
          for (const it of d.items) if (sel.has(it.id)) delete it.groupId
        })
      },

      setLocked: (ids, v) => {
        const sel = new Set(ids)
        get().commit((d) => {
          for (const it of d.items)
            if (sel.has(it.id)) {
              if (v) it.locked = true
              else delete it.locked
            }
        })
      },

      setHidden: (ids, v) => {
        const sel = new Set(ids)
        get().commit((d) => {
          for (const it of d.items)
            if (sel.has(it.id)) {
              if (v) it.hidden = true
              else delete it.hidden
            }
        })
        if (v) set({ selectedIds: get().selectedIds.filter((id) => !sel.has(id)) })
      },

      copySelection: () => {
        const sel = new Set(get().selectedIds)
        const doc = get().doc
        return { projectId: doc.id, items: doc.items.filter((i) => sel.has(i.id)) }
      },

      paste: (data, at) => {
        if (!data.items.length) return
        const foreign = data.projectId !== get().doc.id
        const b = unionBounds(data.items)
        const dx = at ? at.x - (b.minX + b.maxX) / 2 : 40
        const dy = at ? at.y - (b.minY + b.maxY) / 2 : 40
        const groups = new Map<string, string>()
        const copies = data.items.map((i): Item => {
          const copy: Item = { ...i, id: crypto.randomUUID(), x: i.x + dx, y: i.y + dy, origin: 'user' }
          if (i.groupId) {
            if (!groups.has(i.groupId)) groups.set(i.groupId, crypto.randomUUID())
            copy.groupId = groups.get(i.groupId)
          }
          if (foreign && copy.kind === 'photo') copy.photoId = null
          return copy
        })
        get().addItems(copies)
        set({ selectedIds: copies.map((c) => c.id), cropId: null })
      },

      bringTo: (ids, to) => reorderTo(orderItems(get().doc.items, new Set(ids), to)),

      moveLayer: (ids, targetId, place) => {
        const sel = new Set(ids)
        const items = get().doc.items
        const rest = items.filter((i) => !sel.has(i.id))
        const t = rest.findIndex((i) => i.id === targetId)
        if (t < 0) return
        const at = place === 'above' ? t + 1 : t
        reorderTo([...rest.slice(0, at), ...items.filter((i) => sel.has(i.id)), ...rest.slice(at)])
      },

      renameItem: (id, name) => {
        const trimmed = name.trim()
        get().commit((d) => {
          const it = d.items.find((i) => i.id === id)
          if (!it) return
          if (trimmed) it.name = trimmed
          else delete it.name
        })
      },

      flipSelected: () => {
        const sel = new Set(get().selectedIds)
        get().commit((d) => {
          for (const it of d.items) if (sel.has(it.id) && (it.kind === 'photo' || it.kind === 'sticker')) it.flipX = !it.flipX
        })
      },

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

      duplicateSelected: () => get().paste(get().copySelection()),

      reorder: (id, to) => get().bringTo([id], to),

      nudge: (dx, dy) => {
        const sel = new Set(get().selectedIds)
        if (sel.size === 0) return
        get().commit((d) => {
          for (const it of d.items)
            if (sel.has(it.id) && !it.locked) {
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

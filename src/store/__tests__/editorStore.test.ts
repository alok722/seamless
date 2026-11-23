import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { createProject } from '../../model/project'
import { item, textItem } from '../../model/testHelpers'
import { applyTemplate } from '../../templates/apply'
import { templateById } from '../../templates/catalog'
import { createEditorStore } from '../editorStore'
import { storeWith1Item, storeWithItemAt, storeWithItems } from '../testHelpers'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

test('gesture is one undo step', () => {
  const s = storeWith1Item()
  s.getState().beginGesture()
  for (let i = 0; i < 20; i++)
    s.getState().updateGesture((d) => {
      d.items[0].x += 1
    })
  s.getState().endGesture()
  expect(s.getState().doc.items[0].x).toBe(20)
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
})

test('gesture with no change adds no history', () => {
  const s = storeWith1Item()
  s.getState().beginGesture()
  s.getState().endGesture()
  expect(s.getState().canUndo).toBe(false)
})

test('setSlides(1) parks then undo restores slides', () => {
  const s = storeWithItemAt(2200, { slides: 3 })
  s.getState().setSlides(1)
  expect(s.getState().doc.items).toHaveLength(1)
  s.getState().undo()
  expect(s.getState().doc.slides).toBe(3)
})

test('reorder front moves item to end', () => {
  const s = storeWithItems(['a', 'b', 'c'])
  s.getState().reorder('a', 'front')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b', 'c', 'a'])
})

test('reorder forward and backward step by one', () => {
  const s = storeWithItems(['a', 'b', 'c'])
  s.getState().reorder('a', 'forward')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b', 'a', 'c'])
  s.getState().reorder('c', 'back')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['c', 'b', 'a'])
  s.getState().reorder('b', 'backward')
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b', 'c', 'a'])
})

test('duplicateSelected offsets and selects copy', () => {
  const s = storeWithItems(['a'])
  s.getState().select(['a'])
  s.getState().duplicateSelected()
  const [a, b] = s.getState().doc.items
  expect([b.x - a.x, b.y - a.y]).toEqual([40, 40])
  expect(s.getState().selectedIds).toEqual([b.id])
})

test('removeSelected then undo', () => {
  const s = storeWithItems(['a', 'b'])
  s.getState().select(['a'])
  s.getState().removeSelected()
  expect(s.getState().doc.items.map((i) => i.id)).toEqual(['b'])
  expect(s.getState().selectedIds).toEqual([])
  s.getState().undo()
  expect(s.getState().doc.items).toHaveLength(2)
})

test('rename ignores blank', () => {
  const s = storeWithItems([])
  s.getState().rename('   ')
  expect(s.getState().doc.name).toBe('Untitled')
  s.getState().rename('Goa')
  expect(s.getState().doc.name).toBe('Goa')
})

test('commit bumps modifiedAt', () => {
  const s = storeWithItems(['a'])
  s.getState().select(['a'])
  const t = s.getState().doc.modifiedAt
  vi.advanceTimersByTime(5)
  s.getState().nudge(1, 0)
  expect(s.getState().doc.modifiedAt).toBeGreaterThan(t)
})

test('nudge moves only selected items', () => {
  const s = storeWithItems(['a', 'b'])
  s.getState().select(['b'])
  s.getState().nudge(10, -5)
  expect(s.getState().doc.items.map((i) => [i.x, i.y])).toEqual([
    [0, 0],
    [10, -5],
  ])
})

test('updateItem patches one item and is undoable', () => {
  const s = storeWithItems(['a'])
  s.getState().updateItem('a', { rotation: 15 })
  expect(s.getState().doc.items[0].rotation).toBe(15)
  expect(s.getState().canUndo).toBe(true)
  s.getState().redo()
  s.getState().undo()
  expect(s.getState().doc.items[0].rotation).toBe(0)
  expect(s.getState().canRedo).toBe(true)
})

test('setFormat scales layout and is undoable', () => {
  const s = storeWithItems(['a'])
  s.getState().setFormat('square')
  expect(s.getState().doc.format).toBe('square')
  s.getState().undo()
  expect(s.getState().doc.format).toBe('portrait')
})

test('undo during an open gesture closes it first and undoes the gesture', () => {
  const s = storeWith1Item()
  s.getState().updateItem('a', { x: 10 })
  s.getState().beginGesture()
  s.getState().updateGesture((d) => {
    d.items[0].x = 50
  })
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(10)
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
  s.getState().redo()
  s.getState().redo()
  expect(s.getState().doc.items[0].x).toBe(50)
})

test('commit during an open gesture keeps one entry per change', () => {
  const s = storeWith1Item()
  s.getState().select(['a'])
  s.getState().beginGesture()
  s.getState().updateGesture((d) => {
    d.items[0].x = 30
  })
  s.getState().nudge(1, 0)
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(30)
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
})

test('updateGesture without beginGesture is still undoable', () => {
  const s = storeWith1Item()
  s.getState().updateGesture((d) => {
    d.items[0].x = 5
  })
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0].x).toBe(0)
})

test('undo bumps modifiedAt so autosave and home ordering see a change', () => {
  const s = storeWith1Item()
  s.getState().updateItem('a', { x: 10 })
  const t = s.getState().doc.modifiedAt
  vi.advanceTimersByTime(5)
  s.getState().undo()
  expect(s.getState().doc.modifiedAt).toBeGreaterThan(t)
})

test('setBackground is one undo step', () => {
  const s = storeWith1Item()
  s.getState().setBackground({ kind: 'linear', angle: 90, stops: [{ offset: 0, color: '#000000' }, { offset: 1, color: '#ffffff' }] })
  expect(s.getState().doc.background.kind).toBe('linear')
  s.getState().undo()
  expect(s.getState().doc.background).toEqual({ kind: 'solid', color: '#ffffff' })
})

test('updateItems patches several items in one commit', () => {
  const s = storeWithItems(['a', 'b', 'c'])
  s.getState().updateItems(['a', 'c'], { opacity: 0.5 })
  expect(s.getState().doc.items.map((i) => i.opacity)).toEqual([0.5, 1, 0.5])
  s.getState().undo()
  expect(s.getState().doc.items.map((i) => i.opacity)).toEqual([1, 1, 1])
})

test('slider gesture produces a single undo step', () => {
  const s = storeWith1Item()
  s.getState().beginGesture()
  for (const r of [10, 20, 30])
    s.getState().updateGesture((d) => {
      const it = d.items[0]
      if (it.kind === 'photo') it.cornerRadius = r
    })
  s.getState().endGesture()
  s.getState().undo()
  expect(s.getState().doc.items[0]).toMatchObject({ cornerRadius: 0 })
})

const IMG = { width: 2000, height: 1000 }

test('crop session is one undo step', () => {
  const s = storeWith1Item()
  s.getState().setCropId('a')
  s.getState().cropBy(IMG, 10, 0)
  s.getState().cropBy(IMG, 10, 0)
  s.getState().cropZoom(IMG, 2)
  s.getState().setCropId(null)
  expect(s.getState().cropId).toBeNull()
  expect(s.getState().doc.items[0]).toMatchObject({ crop: { zoom: 2 } })
  s.getState().undo()
  expect(s.getState().doc.items[0]).toMatchObject({ crop: { focusX: 0.5, focusY: 0.5, zoom: 1 } })
})

test('swapPhotos swaps photo and crop', () => {
  const s = storeWithItems(['a', 'b'])
  s.getState().commit((d) => {
    const [a, b] = d.items
    if (a.kind === 'photo' && b.kind === 'photo') {
      a.photoId = 'pa'
      a.crop = { focusX: 0.2, focusY: 0.5, zoom: 2 }
      b.photoId = 'pb'
    }
  })
  s.getState().swapPhotos('a', 'b')
  expect(s.getState().doc.items[0]).toMatchObject({ photoId: 'pb', crop: { focusX: 0.5, zoom: 1 } })
  expect(s.getState().doc.items[1]).toMatchObject({ photoId: 'pa', crop: { focusX: 0.2, zoom: 2 } })
})

test('swapPhotos carries filter, amount and adjustments with each photo', () => {
  const s = storeWithItems(['a', 'b'])
  s.getState().commit((d) => {
    const [a, b] = d.items
    if (a.kind === 'photo' && b.kind === 'photo') {
      a.photoId = 'pa'
      a.filter = 'film'
      a.filterAmount = 50
      a.adjust = { exposure: 30 }
      b.photoId = 'pb'
      b.cornerRadius = 40
    }
  })
  s.getState().swapPhotos('a', 'b')
  const [a, b] = s.getState().doc.items
  expect(b).toMatchObject({ photoId: 'pa', filter: 'film', filterAmount: 50, adjust: { exposure: 30 }, cornerRadius: 40 })
  expect(a).toMatchObject({ photoId: 'pb', filter: 'none' })
  expect(a.kind === 'photo' && (a.adjust ?? a.filterAmount)).toBeFalsy()
  s.getState().undo()
  expect(s.getState().doc.items[0]).toMatchObject({ photoId: 'pa', filter: 'film' })
})

test('setPhoto resets crop', () => {
  const s = storeWith1Item()
  s.getState().commit((d) => {
    const a = d.items[0]
    if (a.kind === 'photo') a.crop = { focusX: 0.1, focusY: 0.1, zoom: 3 }
  })
  s.getState().setPhoto('a', 'new')
  expect(s.getState().doc.items[0]).toMatchObject({ photoId: 'new', crop: { focusX: 0.5, focusY: 0.5, zoom: 1 } })
})

test('fillEmpty fills in reading order and skips filled frames', () => {
  const s = createEditorStore({
    ...createProject({ slides: 2 }),
    items: [item({ id: 'late', x: 900, y: 0 }), item({ id: 'full', x: 0, y: 0, photoId: 'x' }), item({ id: 'early', x: 300, y: 10 })],
  })
  s.getState().fillEmpty(['p1', 'p2', 'p3'])
  const byId = Object.fromEntries(s.getState().doc.items.map((i) => [i.id, i.kind === 'photo' ? i.photoId : null]))
  expect(byId).toEqual({ late: 'p2', full: 'x', early: 'p1' })
})

test('undo during a crop session ends crop mode', () => {
  const s = storeWith1Item()
  s.getState().commit((d) => {
    const a = d.items[0]
    if (a.kind === 'photo') a.photoId = 'p'
  })
  s.getState().setCropId('a')
  s.getState().undo()
  expect(s.getState().cropId).toBeNull()
})

test('deleting the cropped item ends crop mode', () => {
  const s = storeWith1Item()
  s.getState().setCropId('a')
  s.getState().removeSelected()
  expect(s.getState().cropId).toBeNull()
})

test('applyTemplate is one undo step', async () => {
  const { listTemplates } = await import('../../templates/catalog')
  const s = storeWithItems(['a', 'b'])
  const before = s.getState().doc
  const option = listTemplates(2, 1, 'portrait')[0]
  s.getState().applyTemplate(option, ['p1', 'p2'])
  expect(s.getState().doc.templateRef?.templateId).toBe(option.id)
  expect(s.getState().doc.items.filter((i) => i.kind === 'photo').map((i) => (i.kind === 'photo' ? i.photoId : null))).toEqual(['p1', 'p2', null, null])
  s.getState().undo()
  expect(s.getState().doc.items).toEqual(before.items)
})

const measureText = (it: { text: string; width: number; style: { fontSize: number } }) => Math.ceil((it.text.length * it.style.fontSize) / it.width) * it.style.fontSize

test('addText selects the new text and measures its height', () => {
  const s = createEditorStore(createProject(), { measureText })
  s.getState().addText(textItem({ id: 't', text: 'abcdefghij', width: 200, height: 1, style: { fontSize: 40 } }))
  expect(s.getState().selectedIds).toEqual(['t'])
  expect(s.getState().doc.items[0].height).toBe(80)
})

test('updateText re-measures and is one undo step', () => {
  const s = createEditorStore(createProject(), { measureText })
  s.getState().addText(textItem({ id: 't', text: 'ab', width: 200, style: { fontSize: 40 } }))
  s.getState().updateText('t', { text: 'abcdefghijkl', style: { fontSize: 50 } })
  const t = s.getState().doc.items[0]
  expect(t.kind === 'text' && t.text).toBe('abcdefghijkl')
  expect(t.height).toBe(150)
  s.getState().undo()
  expect(s.getState().doc.items[0].height).toBe(40)
})

test('any style edit re-measures text height', () => {
  const s = createEditorStore(createProject(), { measureText })
  s.getState().addText(textItem({ id: 't', text: 'abcd', width: 200, style: { fontSize: 40 } }))
  s.getState().beginGesture()
  s.getState().updateGesture((d) => {
    const t = d.items[0]
    if (t.kind === 'text') t.style.fontSize = 100
  })
  s.getState().endGesture()
  expect(s.getState().doc.items[0].height).toBe(200)
})

test('a gesture of several text updates is one undo step', () => {
  const s = createEditorStore(createProject(), { measureText })
  s.getState().addText(textItem({ id: 't', text: 'ab', width: 200, style: { fontSize: 40 } }))
  s.getState().beginGesture()
  for (const text of ['abc', 'abcdef', 'abcdefghijkl'])
    s.getState().updateGesture((d) => {
      const t = d.items[0]
      if (t.kind === 'text') t.text = text
    })
  expect(s.getState().doc.items[0].height).toBe(120)
  s.getState().endGesture()
  s.getState().undo()
  const t = s.getState().doc.items[0]
  expect(t.kind === 'text' && t.text).toBe('ab')
  expect(t.height).toBe(40)
  s.getState().undo()
  expect(s.getState().doc.items).toEqual([])
})

test('without a measure function the stored height is kept', () => {
  const s = createEditorStore(createProject())
  s.getState().addText(textItem({ id: 't', height: 77 }))
  expect(s.getState().doc.items[0].height).toBe(77)
})

test('crop on a framed photo pans the visible photo at cursor speed', () => {
  const s = createEditorStore({ ...createProject(), items: [item({ id: 'f', photoId: 'p', width: 300, height: 400, frame: 'polaroid' })] })
  s.getState().setCropId('f')
  s.getState().cropBy({ width: 400, height: 300 }, 30, 0)
  const ins = { l: 0.055 * 300, r: 0.055 * 300, t: 0.055 * 300, b: Math.min(0.2 * 300, 0.3 * 400) }
  const ih = 400 - ins.t - ins.b
  const sh = 300
  const k = sh / ih
  expect((s.getState().doc.items[0] as { crop: { focusX: number } }).crop.focusX).toBeCloseTo(0.5 - (30 * k) / 400, 5)
})

test('swapPhotos swaps flip and filter source with the photo', () => {
  const s = createEditorStore({ ...createProject(), items: [item({ id: 'a', photoId: 'p', flipX: true, filter: 'none', filterSource: 'user' }), item({ id: 'b', photoId: 'q' })] })
  s.getState().swapPhotos('a', 'b')
  expect(s.getState().doc.items[1]).toMatchObject({ photoId: 'p', flipX: true, filterSource: 'user' })
  expect(s.getState().doc.items[0]).toMatchObject({ photoId: 'q' })
  expect((s.getState().doc.items[0] as { flipX?: boolean }).flipX).toBeFalsy()
})

describe('relayout', () => {
  const photoIds = ['p1', 'p2', 'p3', 'p4']
  const setup = () => {
    const base = createProject({ slides: 4 })
    const option = templateById('grid:0@minimal', 4, 4, 'portrait')!
    const doc = applyTemplate({ ...base, items: [textItem({ id: 'mine', x: 50, y: 60 })] }, option, photoIds)
    const s = createEditorStore(doc)
    const p2 = s.getState().doc.items.find((i) => i.kind === 'photo' && i.photoId === 'p2')!
    s.getState().updateItem(p2.id, { adjust: { exposure: 0.4 }, flipX: true })
    return s
  }

  test('regenerates the same template for the new slide count', () => {
    const s = setup()
    s.getState().setSlides(6)
    expect(s.getState().relayout(photoIds)).toBe(true)
    const d = s.getState().doc
    const expected = templateById('grid:0@minimal', 4, 6, 'portrait')!
    expect(d.templateRef?.templateId).toBe('grid:0@minimal')
    const slots = d.items.filter((i) => i.kind === 'photo')
    expect(slots.map((i) => [i.x, i.y, i.width, i.height])).toEqual(expected.layout.slots.map((r) => [r.x, r.y, r.width, r.height]))
    expect(slots.map((i) => i.kind === 'photo' && i.photoId).sort()).toEqual(photoIds)
  })

  test('keeps the project id, user items and photo looks', () => {
    const s = setup()
    const id = s.getState().doc.id
    s.getState().setSlides(6)
    s.getState().relayout(photoIds)
    const d = s.getState().doc
    expect(d.id).toBe(id)
    expect(d.items.find((i) => i.id === 'mine')).toMatchObject({ x: 50, y: 60, text: 'Hello' })
    expect(d.items.find((i) => i.kind === 'photo' && i.photoId === 'p2')).toMatchObject({ adjust: { exposure: 0.4 }, flipX: true })
  })

  test('is one undo step', () => {
    const s = setup()
    s.getState().setSlides(6)
    const kept = s.getState().doc
    s.getState().relayout(photoIds)
    s.getState().undo()
    expect(s.getState().doc.items).toEqual(kept.items)
    expect(s.getState().doc.slides).toBe(6)
  })

  test('brings parked template photos back after removing slides', () => {
    const s = setup()
    s.getState().setSlides(2)
    s.getState().relayout(photoIds)
    const d = s.getState().doc
    const placed = d.items.filter((i) => i.kind === 'photo' && i.photoId && i.x + i.width <= d.slides * 1080 + 1)
    expect(placed).toHaveLength(4)
  })

  test('does nothing without a template link', () => {
    const s = storeWith1Item()
    expect(s.getState().relayout(['p'])).toBe(false)
    expect(s.getState().canUndo).toBe(false)
  })
})

test('an edited template decoration becomes the user’s and survives a re-apply', () => {
  const deco = { ...textItem({ id: 'cap', text: 'LISBON' }), origin: 'template' as const }
  const option = { id: 'grid:0', family: 'grid', name: 'Grid', layout: { slots: [], slotStyle: {}, background: null, decorations: [deco] } } as never
  const s = createEditorStore(createProject())
  s.getState().applyTemplate(option, [])
  const cap = s.getState().doc.items.find((i) => i.kind === 'text')!
  s.getState().commit((d) => {
    const it = d.items.find((i) => i.id === cap.id)
    if (it?.kind === 'text') it.text = 'PORTO'
  })
  s.getState().applyTemplate(option, [])
  const texts = s.getState().doc.items.filter((i) => i.kind === 'text').map((i) => (i.kind === 'text' ? i.text : ''))
  expect(texts.sort()).toEqual(['LISBON', 'PORTO'])
})

test('moving items and reordering leave template decorations as template', () => {
  const deco = { ...textItem({ id: 'cap', text: 'LISBON' }), origin: 'template' as const }
  const s = createEditorStore({ ...createProject(), items: [deco, item({ id: 'p' })] })
  s.getState().bringTo(['p'], 'back')
  expect(s.getState().doc.items.find((i) => i.id === 'cap')!.origin).toBe('template')
})

test('a template with its own slide count resizes the project in the same undo step', async () => {
  const { listTemplates } = await import('../../templates/catalog')
  const s = storeWithItems(['a'])
  const before = s.getState().doc
  const option = { ...listTemplates(2, 3, 'portrait')[0], slides: 3 }
  s.getState().applyTemplate(option, ['p1', 'p2'])
  expect(s.getState().doc.slides).toBe(3)
  s.getState().undo()
  expect(s.getState().doc.slides).toBe(before.slides)
  expect(s.getState().doc.items).toEqual(before.items)
})

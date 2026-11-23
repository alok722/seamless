import { expect, test } from 'vitest'
import { canvasSize } from '../formats'
import { isParked } from '../geometry'
import { createProject, newPhotoItem, resizeProject, stripLayout, suggestSlides } from '../project'
import { item, p, textItem } from '../testHelpers'

test('createProject defaults', () => {
  const d = createProject()
  expect([d.name, d.format, d.slides, d.background, d.items, d.schemaVersion]).toEqual([
    'Untitled',
    'portrait',
    1,
    { kind: 'solid', color: '#ffffff' },
    [],
    3,
  ])
})

test('suggestSlides', () => {
  expect([1, 10, 15, 60].map(suggestSlides)).toEqual([1, 4, 6, 20])
})

test('resizeProject clamps slides', () => {
  const d = createProject()
  expect(resizeProject(d, { slides: 25 }).slides).toBe(20)
  expect(resizeProject(d, { slides: 0 }).slides).toBe(1)
})

test('resizeProject removing slides keeps items (parked)', () => {
  const d = { ...createProject({ slides: 3 }), items: [item({ x: 2200, y: 0, width: 100, height: 100 })] }
  const r = resizeProject(d, { slides: 2 })
  expect(r.items).toHaveLength(1)
  expect(isParked(r.items[0], canvasSize(r).width)).toBe(true)
})

test('resizeProject portrait→square scales and centers', () => {
  const d = { ...createProject({ slides: 1 }), items: [item({ x: 0, y: 0, width: 1080, height: 1350 })] }
  const r = resizeProject(d, { format: 'square' })
  expect(r.items[0].height).toBeCloseTo(1080)
  expect(r.items[0].width).toBeCloseTo(864)
  expect(r.items[0].x).toBeCloseTo(108)
})

test('resizeProject portrait→story does not upscale', () => {
  const d = { ...createProject(), items: [item({ x: 0, y: 0, width: 1080, height: 1350 })] }
  const r = resizeProject(d, { format: 'story' })
  expect(r.items[0].height).toBe(1350)
  expect(r.items[0].y).toBeCloseTo(285)
})

test('newPhotoItem: 0.6 slide height, keeps aspect, centered', () => {
  const it = newPhotoItem({ id: 'a', width: 2000, height: 1000 }, { x: 540, y: 675 }, 1350)
  expect([it.width, it.height, it.x, it.y]).toEqual([1620, 810, 540 - 810, 675 - 405])
  expect([it.photoId, it.origin, it.rotation, it.crop]).toEqual(['a', 'user', 0, { focusX: 0.5, focusY: 0.5, zoom: 1 }])
})

test('stripLayout fills canvas in order', () => {
  const d = createProject({ slides: 2 })
  const r = stripLayout([p('a'), p('b'), p('c'), p('d')], d)
  expect(r.map((i) => [i.photoId, i.x, i.width, i.height])).toEqual([
    ['a', 0, 540, 1350],
    ['b', 540, 540, 1350],
    ['c', 1080, 540, 1350],
    ['d', 1620, 540, 1350],
  ])
})

test('format change keeps parked items parked', () => {
  const d = { ...createProject({ slides: 2 }), items: [item({ x: 2200, y: 0, width: 100, height: 100 })] }
  const r = resizeProject(d, { format: 'square' })
  expect(isParked(r.items[0], canvasSize(r).width)).toBe(true)
})

test('non-finite slide count falls back to 1', () => {
  expect(resizeProject(createProject({ slides: 3 }), { slides: NaN }).slides).toBe(1)
})

test('newPhotoItem with zero-height photo stays finite', () => {
  const it = newPhotoItem({ id: 'a', width: 100, height: 0 }, { x: 0, y: 0 }, 1350)
  expect([it.width, it.height].every(Number.isFinite)).toBe(true)
})

test('format change scales text size with the layout', () => {
  const doc = { ...createProject({ format: 'portrait', slides: 2 }), items: [textItem({ width: 800, style: { fontSize: 100, letterSpacing: 10 } })] }
  const next = resizeProject(doc, { format: 'square' })
  const t = next.items[0]
  expect(t.kind === 'text' && t.style.fontSize).toBeCloseTo(80, 5)
  expect(t.kind === 'text' && t.style.letterSpacing).toBeCloseTo(8, 5)
  expect(t.width).toBeCloseTo(640, 5)
})

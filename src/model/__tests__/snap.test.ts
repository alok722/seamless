import { describe, expect, test } from 'vitest'
import { createProject } from '../project'
import { snap, snapBoxes, snapTargets, snapWithSpacing } from '../snap'
import { item } from '../testHelpers'

const box = (minX: number, minY: number, w = 100, h = 100) => ({ minX, minY, maxX: minX + w, maxY: minY + h })

test('edge snaps to a slide cut', () => {
  const r = snap(box(977, 500), [{ axis: 'x', value: 1080 }], 6)
  expect(r).toEqual({ dx: 3, dy: 0, guides: [{ axis: 'x', value: 1080 }] })
})

test('centre snaps to centre', () => {
  const r = snap(box(495, 620), [{ axis: 'x', value: 540 }, { axis: 'y', value: 675 }], 6)
  expect(r.dx).toBe(-5)
  expect(r.dy).toBe(5)
  expect(r.guides).toHaveLength(2)
})

test('no snap beyond the threshold', () => {
  expect(snap(box(970, 0), [{ axis: 'x', value: 1080 }], 6)).toEqual({ dx: 0, dy: 0, guides: [] })
})

test('the nearest target wins', () => {
  const r = snap(box(983, 300), [{ axis: 'x', value: 1080 }, { axis: 'x', value: 1082 }, { axis: 'x', value: 1088 }], 6)
  expect(r.dx).toBe(-1)
  expect(r.guides).toEqual([{ axis: 'x', value: 1082 }])
})

test('targets are cuts, slide centres, canvas lines and other visible unlocked items', () => {
  const doc = {
    ...createProject({ slides: 2 }),
    items: [
      item({ id: 'self', x: 0, y: 0 }),
      item({ id: 'other', x: 300, y: 400, width: 200, height: 100 }),
      item({ id: 'locked', x: 700, y: 700, locked: true }),
      item({ id: 'hidden', x: 800, y: 800, hidden: true }),
    ],
  }
  const t = snapTargets(doc, new Set(['self']))
  const xs = t.filter((g) => g.axis === 'x').map((g) => g.value).sort((a, b) => a - b)
  const ys = t.filter((g) => g.axis === 'y').map((g) => g.value).sort((a, b) => a - b)
  expect(xs).toEqual([0, 300, 400, 500, 540, 1080, 1620, 2160])
  expect(ys).toEqual([0, 400, 450, 500, 675, 1350])
})

describe('equal spacing', () => {
  const row = [box(0, 200), box(150, 200)]

  test('snaps to the gap on its left', () => {
    const r = snapWithSpacing(box(303, 210), [], row, 6)
    expect(r.dx).toBe(-3)
    expect(r.spacings).toEqual([
      { axis: 'x', from: 100, to: 150, at: 250 },
      { axis: 'x', from: 250, to: 300, at: 255 },
    ])
  })

  test('snaps to the gap on its right', () => {
    const r = snapWithSpacing(box(-152, 200), [], row, 6)
    expect(r.dx).toBe(2)
    expect(r.spacings).toContainEqual({ axis: 'x', from: -50, to: 0, at: 250 })
    expect(r.spacings).toContainEqual({ axis: 'x', from: 100, to: 150, at: 250 })
  })

  test('centres an item between its two neighbours', () => {
    const r = snapWithSpacing(box(146, 0), [], [box(0, 0), box(300, 0)], 6)
    expect(r.dx).toBe(4)
    expect(r.spacings).toContainEqual({ axis: 'x', from: 100, to: 150, at: 50 })
    expect(r.spacings).toContainEqual({ axis: 'x', from: 250, to: 300, at: 50 })
  })

  test('snaps rows in a column too', () => {
    const r = snapWithSpacing(box(500, 364), [], [box(500, 0), box(500, 180)], 6)
    expect(r.dy).toBe(-4)
    expect(r.spacings.map((s) => s.axis)).toEqual(['y', 'y'])
  })

  test('no snap beyond the threshold', () => {
    const r = snapWithSpacing(box(310, 200), [], row, 6)
    expect(r).toMatchObject({ dx: 0, dy: 0, spacings: [] })
  })

  test('items in another row do not count', () => {
    const r = snapWithSpacing(box(303, 200), [], [box(0, 200), box(150, 600)], 6)
    expect(r.spacings).toEqual([])
    expect(r.dx).toBe(0)
  })

  test('a nearer edge snap wins over spacing', () => {
    const r = snapWithSpacing(box(303, 200), [{ axis: 'x', value: 302 }], row, 6)
    expect(r.dx).toBe(-1)
    expect(r.spacings).toEqual([])
    expect(r.guides).toEqual([{ axis: 'x', value: 302 }])
  })

  test('boxes skip the moving, locked, hidden and parked items', () => {
    const doc = {
      ...createProject({ slides: 1 }),
      items: [
        item({ id: 'self', x: 0, y: 0 }),
        item({ id: 'other', x: 300, y: 400, width: 200, height: 100 }),
        item({ id: 'locked', x: 700, y: 700, locked: true }),
        item({ id: 'hidden', x: 800, y: 800, hidden: true }),
        item({ id: 'parked', x: 1200, y: 0 }),
      ],
    }
    expect(snapBoxes(doc, new Set(['self']))).toEqual([{ minX: 300, minY: 400, maxX: 500, maxY: 500 }])
  })
})

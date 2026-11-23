import { expect, test } from 'vitest'
import { createViewportStore } from '../viewportStore'

const bounds = { minX: 0, minY: 0, maxX: 2160, maxY: 1350 }

test('starts in auto-fit mode and refits on container resize', () => {
  const v = createViewportStore()
  v.getState().setContainer(1000, 800)
  v.getState().fit(bounds)
  const first = v.getState().scale
  v.getState().setContainer(500, 800)
  v.getState().refitIfAuto(bounds)
  expect(v.getState().auto).toBe(true)
  expect(v.getState().scale).toBeLessThan(first)
})

test('manual zoom or pan leaves auto-fit mode until fit is pressed again', () => {
  const v = createViewportStore()
  v.getState().setContainer(1000, 800)
  v.getState().fit(bounds)
  v.getState().zoomCenter(1.25)
  expect(v.getState().auto).toBe(false)
  const s = v.getState().scale
  v.getState().setContainer(500, 800)
  v.getState().refitIfAuto(bounds)
  expect(v.getState().scale).toBe(s)
  v.getState().panBy(10, 0)
  expect(v.getState().auto).toBe(false)
  v.getState().fit(bounds)
  expect(v.getState().auto).toBe(true)
})

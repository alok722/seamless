import { expect, test } from 'vitest'
import { ideaOptions, templateById } from './catalog'
import { designed, solid } from './designed/dsl'
import type { Idea } from './ideas'

const IDEA: Idea = {
  occasion: 'party',
  samples: ['party/01.jpg'],
  ...designed({ id: 'test-night', name: 'Test night', tags: ['party'], slots: 2, slides: 3 }, (g) => ({
    background: solid('#ff3366'),
    slots: [g.slot(0.1, 0.1, 0.8, 0.8), g.slot(1.1, 0.1, 0.8, 0.8)],
    decorations: [g.text('headline', 'Party mode on', 2.1, 0.4, 0.8)],
  })),
}

test('ideas are listed whatever the photo count, with their own slide count', () => {
  const [o] = ideaOptions([IDEA], 'portrait')
  expect(o.id).toBe('idea:test-night')
  expect(o.family).toBe('idea')
  expect(o.slides).toBe(3)
  expect(o.occasion).toBe('party')
  expect(o.layout.slots).toHaveLength(2)
  expect(o.layout.decorations.some((d) => d.kind === 'text' && d.text === 'Party mode on')).toBe(true)
})

test('an idea id resolves at the project slide count for re-layout', () => {
  const o = templateById('idea:test-night', 2, 4, 'portrait', [IDEA])
  expect(o?.layout.slots).toHaveLength(2)
  expect(o?.slides).toBeUndefined()
})

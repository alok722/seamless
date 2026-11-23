import { expect, test } from 'vitest'
import { createProject } from '../../../model/project'
import { applyTemplate } from '../../apply'
import { ideaOptions } from '../../catalog'
import { designed, solid } from '../../designed/dsl'
import { idea } from '../idea'

test('samples land in the slots in the order the slots are declared', () => {
  const d = idea(
    'party',
    ['party/first.jpg', 'party/second.jpg'],
    designed({ id: 'order', name: 'Order', tags: ['party'], slots: 2, slides: 2 }, (g) => ({
      background: solid('#000000'),
      slots: [g.slot(1.1, 0.5, 0.8, 0.3), g.slot(0.1, 0.1, 0.8, 0.3)],
      decorations: [g.text('headline', 'Hi', 0.1, 0.8, 0.8)],
    })),
  )
  expect(d.occasion).toBe('party')
  const [o] = ideaOptions([d], 'portrait')
  const photos = applyTemplate(createProject({ slides: 2 }), o, d.samples).items.filter((i) => i.kind === 'photo')
  const byX = photos.map((p) => (p.kind === 'photo' ? [Math.round(p.x), p.photoId] : [])).sort((a, b) => Number(b[0]) - Number(a[0]))
  expect(byX[0][1]).toBe('party/first.jpg')
})

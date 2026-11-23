import { expect, test } from 'vitest'
import { item, textItem } from '../../../model/testHelpers'
import { transformAnchors } from '../anchors'

test('mixed rotations resize only from corners so nothing skews', () => {
  expect(transformAnchors([item({ id: 'a', rotation: 0 }), item({ id: 'b', rotation: 30 })])).toEqual(['top-left', 'top-right', 'bottom-left', 'bottom-right'])
})

test('one rotation keeps the per kind anchors', () => {
  expect(transformAnchors([item({ id: 'a', rotation: 10 }), item({ id: 'b', rotation: 10 })])).toContain('top-center')
  expect(transformAnchors([textItem({ id: 't' })])).not.toContain('top-center')
})

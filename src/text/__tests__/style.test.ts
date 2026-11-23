import { expect, test } from 'vitest'
import { TEXT_STYLE } from '../../model/testHelpers'
import { scaleTextStyle } from '../style'

test('scaleTextStyle scales every size-like value', () => {
  const style = {
    ...TEXT_STYLE,
    fontSize: 40,
    letterSpacing: 4,
    stroke: { color: '#000000', width: 2 },
    shadow: { color: '#000000', blur: 10, offsetX: 2, offsetY: 4 },
    pill: { color: '#ffffff', padding: 20 },
  }
  expect(scaleTextStyle(style, 2)).toEqual({
    ...style,
    fontSize: 80,
    letterSpacing: 8,
    stroke: { color: '#000000', width: 4 },
    shadow: { color: '#000000', blur: 20, offsetX: 4, offsetY: 8 },
    pill: { color: '#ffffff', padding: 40 },
  })
  expect(scaleTextStyle({ ...TEXT_STYLE, fontSize: 40 }, 0.01).fontSize).toBe(8)
})

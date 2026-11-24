import { describe, expect, it } from 'vitest'
import { listTemplates } from '../../../templates/catalog'
import { activeFamily, familyChips } from '../themeFilter'

describe('familyChips', () => {
  it('hides a layout family that has no layouts for the current photo and slide count', () => {
    expect(familyChips(listTemplates(10, 4, 'portrait'))).not.toContain('fullbleed')
  })

  it('shows a layout family once it has layouts', () => {
    expect(familyChips(listTemplates(5, 4, 'portrait'))).toContain('fullbleed')
  })

  it('falls back to all when the chosen family has no layouts', () => {
    expect(activeFamily('fullbleed', ['panorama'])).toBe('all')
    expect(activeFamily('designed', ['panorama'])).toBe('designed')
    expect(activeFamily('panorama', ['panorama'])).toBe('panorama')
  })
})

import { describe, expect, it } from 'vitest'
import { listTemplates } from '../catalog'
import { applyTheme, THEMES, themeById } from '../themes'

const p = { photoCount: 10, slides: 4, format: 'portrait' as const, variant: 0 }
const rects = (slots: { x: number; y: number; width: number; height: number; rotation: number }[]) => slots.map((s) => [s.x, s.y, s.width, s.height, s.rotation].join(','))

describe('themes', () => {
  it('has unique ids and at least twelve themes', () => {
    expect(new Set(THEMES.map((t) => t.id)).size).toBe(THEMES.length)
    expect(THEMES.length).toBeGreaterThanOrEqual(12)
  })

  it('never moves or resizes slots', () => {
    for (const t of listTemplates(10, 4, 'portrait'))
      for (const theme of THEMES) expect(rects(applyTheme(t.layout, theme, p).slots), `${t.id}@${theme.id}`).toEqual(rects(t.layout.slots))
  })

  it('sets its own background and slot look', () => {
    const t = listTemplates(10, 4, 'portrait')[0]
    const film = applyTheme(t.layout, themeById('film')!, p)
    expect(film.background).toEqual({ kind: 'solid', color: '#0c0c0c' })
    expect(film.slots.every((s) => s.style && (s.style as { frame?: string }).frame === 'film')).toBe(true)
  })

  it('leaves a full-bleed backdrop slot unframed', () => {
    const full = listTemplates(5, 2, 'portrait').find((t) => t.family === 'fullbleed')!
    const out = applyTheme(full.layout, themeById('polaroid')!, { ...p, photoCount: 5, slides: 2 })
    expect((out.slots[0].style as { frame?: string } | undefined)?.frame).toBeUndefined()
    expect((out.slots[1].style as { frame?: string }).frame).toBe('polaroid')
  })

  it('adds decorations as template items and replaces template text', () => {
    const t = listTemplates(10, 4, 'portrait')[0]
    const party = applyTheme(t.layout, themeById('party')!, p)
    expect(party.decorations.length).toBeGreaterThan(0)
    expect(party.decorations.every((d) => d.origin === 'template')).toBe(true)
    const twice = applyTheme(party, themeById('editorial')!, p)
    expect(twice.decorations.filter((d) => d.kind === 'text')).toHaveLength(1)
  })

  it('is deterministic', () => {
    const t = listTemplates(10, 4, 'portrait')[0]
    for (const theme of THEMES) expect(applyTheme(t.layout, theme, p)).toEqual(applyTheme(t.layout, theme, p))
  })
})

describe('frame themes on overlapping curves', () => {
  it('leave path masked slots unframed', () => {
    const plain = listTemplates(10, 4, 'portrait').find((t) => t.family === 'curves' && !t.theme)!
    for (const id of ['polaroid', 'film', 'scrapbook', 'editorial']) {
      const themed = applyTheme(plain.layout, themeById(id)!, p)
      const curved = themed.slots.filter((s) => s.style?.mask?.kind === 'path')
      expect(curved.length, id).toBeGreaterThan(0)
      expect(curved.every((s) => (s.style?.frame ?? 'none') === 'none'), id).toBe(true)
    }
  })
})

describe('black and white theme', () => {
  it('greys full bleed backdrops too', () => {
    const plain = listTemplates(10, 4, 'portrait').find((t) => t.family === 'insetPrints' && !t.theme)!
    const themed = applyTheme(plain.layout, themeById('bw')!, p)
    expect(themed.slots.every((s) => s.style?.filter === 'bw')).toBe(true)
  })
})

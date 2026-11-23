import { describe, expect, it } from 'vitest'
import { createProject } from '../../model/project'
import { item } from '../../model/testHelpers'
import type { Item, ProjectDoc, TextItem } from '../../model/types'
import { listTemplates } from '../catalog'
import { applyTemplate, photoOrder, templatePhotos } from '../apply'
import type { TemplateOption } from '../types'

function option(n: number, extra: Partial<TemplateOption['layout']> = {}, id = 'grid:0'): TemplateOption {
  return {
    id,
    family: 'grid',
    name: 'Grid 1',
    layout: {
      slots: Array.from({ length: n }, (_, i) => ({ x: i * 300, y: 0, width: 280, height: 400, rotation: 0 })),
      slotStyle: { cornerRadius: 12, borderWidth: 0, borderColor: '#ffffff' },
      background: null,
      decorations: [],
      ...extra,
    },
  }
}

const text = (origin: 'user' | 'template'): TextItem => ({
  id: `t-${origin}`,
  kind: 'text',
  x: 0,
  y: 0,
  width: 100,
  height: 40,
  rotation: 0,
  opacity: 1,
  origin,
  text: 'Hi',
  style: {
    fontFamily: 'Inter',
    fontSize: 40,
    fontWeight: 400,
    color: '#000000',
    align: 'left',
    letterSpacing: 0,
    lineHeight: 1.2,
    uppercase: false,
    stroke: null,
    shadow: null,
    pill: null,
  },
})

const doc = (items: Item[], extra: Partial<ProjectDoc> = {}): ProjectDoc => ({ ...createProject({ slides: 2 }), items, ...extra })
const photos = (d: ProjectDoc) => d.items.filter((i) => i.kind === 'photo')

describe('applyTemplate', () => {
  it('fills slots in order and leaves extra slots empty', () => {
    const next = applyTemplate(doc([]), option(3), ['a', 'b'])
    expect(photos(next).map((i) => (i.kind === 'photo' ? i.photoId : 'x'))).toEqual(['a', 'b', null])
    expect(photos(next)[0]).toMatchObject({ origin: 'template', cornerRadius: 12, opacity: 1 })
  })

  it('passes mask, frame, shadow and filter from the layout and the slot', () => {
    const shadow = { color: 'rgba(0,0,0,0.25)', blur: 24, offsetY: 10 }
    const base = option(2, { slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff', frame: 'print', shadow, filter: 'bw' } })
    base.layout.slots[1].style = { mask: { kind: 'path', d: 'M0 0 L1 0 L1 1 Z' }, frame: 'none', shadow: null }
    const [a, b] = photos(applyTemplate(doc([]), base, ['a', 'b']))
    expect(a).toMatchObject({ mask: { kind: 'rect' }, frame: 'print', shadow, filter: 'bw' })
    expect(b).toMatchObject({ mask: { kind: 'path', d: 'M0 0 L1 0 L1 1 Z' }, frame: 'none', shadow: null, filter: 'bw' })
  })

  it('carries a photo filter, amount and adjustments to its new slot', () => {
    const adjust = { exposure: 20, vignette: 30 }
    const old = item({ id: 'old', photoId: 'a', filter: 'film', filterAmount: 40, adjust, cornerRadius: 99 })
    const [a, b] = photos(applyTemplate(doc([old]), option(2), ['b', 'a']))
    expect(b).toMatchObject({ photoId: 'a', filter: 'film', filterAmount: 40, adjust, cornerRadius: 12 })
    expect(a).toMatchObject({ photoId: 'b', filter: 'none' })
    expect(a.kind === 'photo' && a.adjust).toBeFalsy()
  })

  it('lets a photo filter win over a theme filter, and a theme filter fill in for none', () => {
    const bwTheme = option(2, { slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff', filter: 'bw' } })
    const own = item({ photoId: 'a', filter: 'warm', filterAmount: 70 })
    const plain = item({ photoId: 'b', adjust: { contrast: 10 } })
    const [a, b] = photos(applyTemplate(doc([own, plain]), bwTheme, ['a', 'b']))
    expect(a).toMatchObject({ photoId: 'a', filter: 'warm', filterAmount: 70 })
    expect(b).toMatchObject({ photoId: 'b', filter: 'bw', adjust: { contrast: 10 } })
  })

  it('drops a filter that only came from the previous theme', () => {
    const fromTheme = item({ photoId: 'a', filter: 'bw' })
    const next = applyTemplate(doc([fromTheme], { templateRef: { templateId: 'grid:0@bw', background: null } }), option(1), ['a'])
    expect(photos(next)[0]).toMatchObject({ photoId: 'a', filter: 'none' })
    const own = applyTemplate(doc([fromTheme], { templateRef: { templateId: 'grid:0', background: null } }), option(1), ['a'])
    expect(photos(own)[0]).toMatchObject({ photoId: 'a', filter: 'bw' })
  })

  it('keeps a look the user picked inside a theme across a theme reapply', () => {
    const bwTheme = option(2, { slotStyle: { cornerRadius: 0, borderWidth: 0, borderColor: '#ffffff', filter: 'bw' } }, 'grid:0@bw')
    const ref = { templateRef: { templateId: 'grid:0@bw', background: null } }
    const softer = item({ id: 's', photoId: 'a', filter: 'bw', filterAmount: 40, filterSource: 'user' })
    const original = item({ id: 'o', photoId: 'b', filter: 'none', filterSource: 'user' })
    const [a, b] = photos(applyTemplate(doc([softer, original], ref), bwTheme, ['a', 'b']))
    expect(a).toMatchObject({ photoId: 'a', filter: 'bw', filterAmount: 40 })
    expect(b).toMatchObject({ photoId: 'b', filter: 'none' })
  })

  it('flip travels with the photo', () => {
    const next = applyTemplate(doc([item({ photoId: 'a', flipX: true })]), option(2), ['b', 'a'])
    expect(photos(next)[1]).toMatchObject({ photoId: 'a', flipX: true })
  })

  it('keeps user text and stickers above slots', () => {
    const next = applyTemplate(doc([text('user'), item({ id: 'old', photoId: 'a' })]), option(2), ['a', 'b'])
    expect(next.items.map((i) => i.kind)).toEqual(['photo', 'photo', 'text'])
    expect(next.items.find((i) => i.id === 'old')).toBeUndefined()
  })

  it('replaces template decorations', () => {
    const next = applyTemplate(doc([text('template')]), option(1, { decorations: [text('template')] }), ['a'])
    expect(next.items.filter((i) => i.kind === 'text')).toHaveLength(1)
    expect(next.items[1].id).not.toBe('t-template')
  })

  it('crop travels with the photo', () => {
    const crop = { focusX: 0.2, focusY: 0.7, zoom: 2 }
    const next = applyTemplate(doc([item({ photoId: 'b', crop })]), option(2), ['b', 'a'])
    expect(photos(next)[0]).toMatchObject({ photoId: 'b', crop })
    expect(photos(next)[1]).toMatchObject({ photoId: 'a', crop: { focusX: 0.5, focusY: 0.5, zoom: 1 } })
  })

  it('keeps free photos whose ids do not get a slot', () => {
    const next = applyTemplate(doc([item({ id: 'free', photoId: 'c', origin: 'user' })]), option(2), ['a', 'b', 'c'])
    expect(next.items.map((i) => (i.kind === 'photo' ? i.photoId : null))).toEqual(['a', 'b', 'c'])
    expect(next.items.find((i) => i.id === 'free')).toBeDefined()
  })

  it('places a photo at most once', () => {
    const next = applyTemplate(doc([]), option(3), ['a', 'a', 'b'])
    expect(photos(next).map((i) => (i.kind === 'photo' ? i.photoId : 'x'))).toEqual(['a', 'b', null])
  })

  it('background follows the template unless the user changed it', () => {
    const film = option(1, { background: { kind: 'solid', color: '#111111' } }, 'film:0')
    const a = applyTemplate(doc([]), film, ['a'])
    expect(a.background).toEqual({ kind: 'solid', color: '#111111' })
    const b = applyTemplate(a, option(1), ['a'])
    expect(b.background).toEqual({ kind: 'solid', color: '#ffffff' })
    const custom = { ...a, background: { kind: 'solid' as const, color: '#ff0000' } }
    expect(applyTemplate(custom, option(1), ['a']).background).toEqual({ kind: 'solid', color: '#ff0000' })
    expect(b.templateRef).toEqual({ templateId: 'grid:0', background: null })
  })
})

describe('photoOrder', () => {
  it('reads current slots first, then the rest, skipping photos not allowed', () => {
    const d = doc([item({ photoId: 'c', x: 500 }), item({ photoId: 'a', x: 0 }), item({ photoId: 'hidden', x: 900 })])
    expect(photoOrder(d, ['a', 'b', 'c', 'd'])).toEqual(['a', 'c', 'b', 'd'])
  })

  it('ignores hidden frames', () => {
    const d = doc([item({ photoId: 'c', x: 0, hidden: true }), item({ photoId: 'a', x: 500 })])
    expect(photoOrder(d, ['a', 'b', 'c'])).toEqual(['a', 'b', 'c'])
  })
})

describe('re-applying a template', () => {
  it('keeps every photo in its frame for every catalog template', () => {
    const bad: string[] = []
    for (const [n, slides] of [
      [5, 2],
      [10, 4],
      [20, 6],
    ]) {
      const ids = Array.from({ length: n }, (_, i) => `p${i}`)
      for (const t of listTemplates(n, slides, 'portrait')) {
        const once = applyTemplate(createProject({ slides }), t, ids)
        const twice = applyTemplate(once, t, photoOrder(once, ids))
        const at = (d: ProjectDoc) => d.items.map((i) => (i.kind === 'photo' ? `${i.photoId}@${Math.round(i.x)},${Math.round(i.y)}` : '')).join('|')
        if (at(once) !== at(twice)) bad.push(`${t.id} n=${n}`)
      }
    }
    expect(bad).toEqual([])
  })
})

describe('templatePhotos', () => {
  it('leaves out a photo used only as the background', () => {
    const d = doc([item({ photoId: 'a' })], { background: { kind: 'photo', photoId: 'd', blur: 0, dim: 0 } })
    expect(templatePhotos(d, ['a', 'd']).ids).toEqual(['a'])
  })

  it('keeps a background photo that is also framed', () => {
    const d = doc([item({ photoId: 'a' }), item({ photoId: 'd', x: 400 })], { background: { kind: 'photo', photoId: 'd', blur: 0, dim: 0 } })
    expect(templatePhotos(d, ['a', 'd']).ids).toEqual(['a', 'd'])
  })

  it('counts empty frames so template-first projects keep their slots', () => {
    const d = doc([item(), item({ x: 300 }), item({ x: 600, photoId: 'a' })])
    expect(templatePhotos(d, ['a'])).toEqual({ ids: ['a'], count: 3 })
    expect(templatePhotos(doc([]), []).count).toBe(1)
  })
})
